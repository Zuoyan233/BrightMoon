import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

//	Bangumi API 基础 URL
const API_BASE = "https://api.bgm.tv";
const CONFIG_DIR = path.join(
	path.dirname(fileURLToPath(import.meta.url)),
	"../src/config",
);

// 输出文件路径
const OUTPUT_FILE = path.join(
	path.dirname(fileURLToPath(import.meta.url)),
	"../src/config/user/bangumi-data.json",
);

// Bangumi 条目信息（仅声明用到的字段）
interface BangumiSubject {
	id: number;
	name: string;
	name_cn?: string;
	date?: string;
	score?: number;
	eps?: number;
	summary?: string;
	short_summary?: string;
	images?: { medium?: string };
	tags?: { name: string }[];
}

// Bangumi infobox 项
interface BangumiInfoboxItem {
	key: string;
	value: string | { v: string }[];
}

// Bangumi 条目详情（/v0/subjects/{id} 响应）
interface BangumiSubjectDetail {
	infobox?: BangumiInfoboxItem[];
	summary?: string;
}

// Bangumi 用户收藏条目（/v0/users/{id}/collections 响应中的条目）
interface BangumiCollectionItem {
	subject_id: number;
	rate: number;
	ep_status: number;
	subject?: BangumiSubject;
}

// 收藏接口响应
interface BangumiCollectionResponse {
	data?: BangumiCollectionItem[];
}

// 处理后的番剧数据
interface ProcessedAnime {
	title: string;
	status: string;
	rating: number;
	cover: string;
	description: string;
	episodes: string;
	year: string;
	genre: string[];
	studio: string;
	link: string;
	progress: number;
	totalEpisodes: number;
	startDate: string;
	endDate: string;
}

// 读取所有配置文件内容
async function readAllConfigContents(): Promise<string[]> {
	const dirs = ["user", "defaults"];
	const contents: string[] = [];
	for (const dir of dirs) {
		const dirPath = path.join(CONFIG_DIR, dir);
		try {
			const files = await fs.readdir(dirPath);
			for (const file of files.filter(
				(f) => f.endsWith(".ts") && f !== "index.ts",
			)) {
				contents.push(await fs.readFile(path.join(dirPath, file), "utf-8"));
			}
		} catch {}
	}
	return contents;
}

// 匹配配置文件中的正则表达式
async function matchConfig(regex: RegExp): Promise<RegExpMatchArray | null> {
	for (const content of await readAllConfigContents()) {
		const match = content.match(regex);
		if (match) return match;
	}
	return null;
}

// 从配置文件中获取用户 ID
async function getUserIdFromConfig(): Promise<string> {
	const userIdRegex =
		/anime:\s*\{[\s\S]*?bangumi:\s*\{[\s\S]*?userId:\s*["']([^"']+)["']/;

	const match = await matchConfig(userIdRegex);
	if (match && match[1] !== "your-bangumi-id" && match[1] !== "your-user-id") {
		return match[1];
	}

	throw new Error("Could not find anime.bangumi.userId in config files");
}

async function getAnimeModeFromConfig(): Promise<string> {
	const modeRegex = /anime:\s*\{[^{}]*?mode:\s*["']([^"']*)["']/;

	const match = await matchConfig(modeRegex);
	return match ? match[1] || "local" : "local";
}

// 模拟延迟防止 API 限制
const delay = (ms: number): Promise<void> =>
	new Promise((resolve) => setTimeout(resolve, ms));

// 获取动画详情
async function fetchSubjectDetail(
	subjectId: number,
): Promise<BangumiSubjectDetail | null> {
	try {
		const response = await fetch(`${API_BASE}/v0/subjects/${subjectId}`);
		if (!response.ok) return null;
		return await response.json();
	} catch {
		return null;
	}
}

// 从动画详情中提取制作公司
function getStudioFromInfobox(
	infobox: BangumiInfoboxItem[] | undefined,
): string {
	if (!Array.isArray(infobox)) return "Unknown";

	const targetKeys = ["动画制作", "制作", "製作", "开发"];

	for (const key of targetKeys) {
		const item = infobox.find((i) => i.key === key);
		if (item) {
			if (typeof item.value === "string") {
				return item.value;
			}
			if (Array.isArray(item.value)) {
				const validItem = item.value.find((v) => v.v);
				if (validItem) return validItem.v;
			}
		}
	}
	return "Unknown";
}

// 获取用户收藏数据
async function fetchCollection(
	userId: string,
	type: number,
): Promise<BangumiCollectionItem[]> {
	let allData: BangumiCollectionItem[] = [];
	let offset = 0;
	const limit = 50;
	let hasMore = true;

	console.log(`Fetching type: ${type}...`);

	while (hasMore) {
		const url = `${API_BASE}/v0/users/${userId}/collections?subject_type=2&type=${type}&limit=${limit}&offset=${offset}`;
		try {
			const response = await fetch(url);

			if (!response.ok) {
				if (response.status === 404) {
					console.log(
						`User ${userId} does not exist or has no data of this type.\n`,
					);
					return [];
				}
				throw new Error(`API Error ${response.status}`);
			}

			const data: BangumiCollectionResponse = await response.json();

			if (data.data && data.data.length > 0) {
				allData = [...allData, ...data.data];
				process.stdout.write(`Fetched ${allData.length} records...\r`);
			}

			if (!data.data || data.data.length < limit) {
				hasMore = false;
			} else {
				offset += limit;
				await delay(300);
			}
		} catch (e) {
			console.error(`Fetch failed (Type ${type}):`, e instanceof Error ? e.message : e);
			hasMore = false;
		}
	}
	console.log("");
	return allData;
}

// 处理数据
async function processData(
	items: BangumiCollectionItem[],
	status: string,
): Promise<ProcessedAnime[]> {
	const results: ProcessedAnime[] = [];
	let count = 0;
	const total = items.length;

	for (const item of items) {
		count++;
		process.stdout.write(
			`[${status}] Processing progress: ${count}/${total} (${item.subject_id})\r`,
		);

		const subjectDetail = await fetchSubjectDetail(item.subject_id);
		await delay(150);

		const year = item.subject?.date ? item.subject.date.slice(0, 4) : "Unknown";

		const rating = item.rate
			? Number.parseFloat(item.rate.toFixed(1))
			: item.subject?.score
				? Number.parseFloat(item.subject.score.toFixed(1))
				: 0;

		const progress = item.ep_status || 0;
		const totalEpisodes = item.subject?.eps || progress;

		const studio = subjectDetail
			? getStudioFromInfobox(subjectDetail.infobox)
			: "Unknown";

		const description = (
			subjectDetail?.summary ||
			item.subject?.short_summary ||
			item.subject?.name_cn ||
			""
		).trimStart();

		results.push({
			title: item.subject?.name_cn || item.subject?.name || "Unknown Title",
			status: status,
			rating: rating,
			cover: item.subject?.images?.medium || "/assets/anime/default.webp",
			description: description,
			episodes: `${totalEpisodes} episodes`,
			year: year,
			genre: item.subject?.tags
				? item.subject.tags.slice(0, 3).map((tag) => tag.name)
				: ["Unknown"],
			studio: studio,
			link: item.subject?.id
				? `https://bgm.tv/subject/${item.subject.id}`
				: "#",
			progress: progress,
			totalEpisodes: totalEpisodes,
			startDate: item.subject?.date || "",
			endDate: item.subject?.date || "",
		});
	}
	console.log(`✓ Completed ${status} list processing.\n`);
	return results;
}

// 主函数
async function main(): Promise<void> {
	console.log("Initializing Bangumi data update script...\n");

	const animeMode = await getAnimeModeFromConfig();
	if (animeMode !== "bangumi") {
		console.log(
			`Detected current anime mode is "${animeMode}", skipping Bangumi data update.\n`,
		);
		return;
	}

	const USER_ID = await getUserIdFromConfig();
	console.log(`Read User ID: ${USER_ID}\n`);

	const collections = [
		{ type: 3, status: "watching" },
		{ type: 1, status: "planned" },
		{ type: 2, status: "completed" },
		{ type: 4, status: "onhold" },
		{ type: 5, status: "dropped" },
	];

	let finalAnimeList: ProcessedAnime[] = [];

	for (const c of collections) {
		const rawData = await fetchCollection(USER_ID, c.type);
		if (rawData.length > 0) {
			const processed = await processData(rawData, c.status);
			finalAnimeList = [...finalAnimeList, ...processed];
		}
	}

	const dir = path.dirname(OUTPUT_FILE);
	try {
		await fs.access(dir);
	} catch {
		await fs.mkdir(dir, { recursive: true });
	}

	await fs.writeFile(OUTPUT_FILE, JSON.stringify(finalAnimeList, null, 2));
	console.log(`Total collected: ${finalAnimeList.length} anime series:`);
	console.log(`Update complete! Data saved to: ${OUTPUT_FILE}\n`);
}

// 处理异常
main().catch((err: unknown) => {
	console.error("✘ Script execution error:");
	console.error(err);
	process.exit(1);
});
