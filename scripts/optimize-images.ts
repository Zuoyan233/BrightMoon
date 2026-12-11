import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

// 获取项目根目录
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");

// 配置目录
const CONFIG_DIR = path.join(__dirname, "../src/config");

// 单个图像优化任务配置（由正则从配置文件解析，字段均可能缺失）
type ImageTaskConfig = {
	name: string;
	dir: string;
	sourceDir?: string;
	maxWidth?: number;
	maxHeight?: number;
	recursive?: boolean;
	formats?: string[];
	singleFile?: string;
	files?: FilePatternConfig[];
};

// files 模式中的单个文件配置
type FilePatternConfig = {
	pattern: string;
	maxWidth?: number;
	maxHeight?: number;
};

// 读取配置文件内容
function readConfigContents(): string[] {
	const dirs = ["user", "defaults"];
	const contents: string[] = [];
	for (const dir of dirs) {
		const dirPath = path.join(CONFIG_DIR, dir);
		if (!fs.existsSync(dirPath) || !fs.statSync(dirPath).isDirectory())
			continue;
		const files = fs
			.readdirSync(dirPath)
			.filter((f) => f.endsWith(".ts") && f !== "index.ts");
		for (const file of files) {
			const raw = fs.readFileSync(path.join(dirPath, file), "utf-8");
			contents.push(raw.replace(/\/\/.*$/gm, ""));
		}
	}
	return contents;
}

// 匹配配置文件中的正则表达式
function matchConfig(regex: RegExp): RegExpMatchArray | null {
	for (const content of readConfigContents()) {
		const match = content.match(regex);
		if (match) return match;
	}
	return null;
}

// 获取图像优化配置
function getImageOptimizeConfig(): {
	imageQuality: number;
	tasks: ImageTaskConfig[];
} {
	// 匹配 imageQuality 配置项
	const imageQualityMatch = matchConfig(/imageQuality:\s*(\d+)/);
	if (!imageQualityMatch) throw new Error("imageQuality not found in config");
	const imageQuality = Number.parseInt(imageQualityMatch[1], 10);

	// 匹配 tasks 配置项
	const tasks: ImageTaskConfig[] = [];

	for (const content of readConfigContents()) {
		// 匹配 tasks 配置项
		const tasksBlockMatch = content.match(/tasks:\s*\[([\s\S]*?)\n\t*\],/);
		if (!tasksBlockMatch) continue;

		// 解析 tasks 配置项
		const tasksStr = tasksBlockMatch[1];
		const blockRegex = /\{[^{}]+\}/g;

		// 解析 tasks 配置项中的每个任务
		let blockMatch = blockRegex.exec(tasksStr);
		while (blockMatch !== null) {
			// 解析任务配置项
			const block = blockMatch[0];

			// 解析字符串配置项
			const getString = (key: string): string | undefined => {
				const m = block.match(new RegExp(`\\b${key}:\\s*["'](.+?)["']`));
				return m ? m[1] : undefined;
			};

			// 解析数字配置项
			const getNumber = (key: string): number | undefined => {
				const m = block.match(new RegExp(`\\b${key}:\\s*(\\d+)`));
				return m ? Number.parseInt(m[1], 10) : undefined;
			};

			// 解析数组配置项
			const getStringArray = (key: string): string[] | undefined => {
				const m = block.match(new RegExp(`\\b${key}:\\s*\\[([\\s\\S]*?)\\]`));
				if (!m) return undefined;
				return m[1]
					.split(",")
					.map((s) => s.trim().replace(/['"]/g, ""))
					.filter(Boolean);
			};

			// 解析任务配置
			const name = getString("name");
			const dir = getString("dir");
			if (name && dir) {
				const formats = getStringArray("formats");
				tasks.push({
					name,
					dir,
					sourceDir: getString("sourceDir"),
					maxWidth: getNumber("maxWidth"),
					maxHeight: getNumber("maxHeight"),
					recursive: /\brecursive:\s*true/.test(block) ? true : undefined,
					...(formats && { formats }),
				});
			}
			blockMatch = blockRegex.exec(tasksStr);
		}

		if (tasks.length > 0) break;
	}

	return { imageQuality, tasks };
}

// 获取图像优化配置
const config = getImageOptimizeConfig();
const IMAGE_QUALITY = config.imageQuality;

// 显式模式：--source 强制处理源目录，--dist 强制处理构建产物，缺省按 dist 是否存在自动判断
const forceMode = process.argv.includes("--source")
	? "source"
	: process.argv.includes("--dist")
		? "dist"
		: "auto";

// 判断是否为构建模式（处理构建产物）
function isBuiltMode(): boolean {
	if (forceMode === "source") return false;
	if (forceMode === "dist") return true;
	return fs.existsSync(path.join(projectRoot, "dist"));
}

const tasks = config.tasks.map((task) => ({
	...task,
	dir: path.join(projectRoot, task.dir),
	// 构建产物目录对应的源目录（dist/xxx -> public/xxx），用于未构建时的回退处理
	publicDir: /^[\\/]?dist[\\/]/.test(task.dir)
		? path.join(projectRoot, task.dir.replace(/^[\\/]?dist[\\/]/, "public/"))
		: undefined,
	...(task.sourceDir && { sourceDir: path.join(projectRoot, task.sourceDir) }),
}));

// 未成功处理记录（构建后未找到产物 / 文件缺失 / 处理报错），结束后统一提示
const issues: string[] = [];

// 记录文件格式转换映射（原始路径 → 新格式路径），用于后处理更新 HTML 引用
const renameMap = new Map<string, string>();

const processedPaths = new Set<string>();

function normalizePath(filePath: string): string {
	return path.resolve(filePath).toLowerCase();
}

// 安全优化图像，处理异常情况
async function safeOptimizeImage(
	taskName: string,
	filePath: string,
	maxWidth: number | undefined,
	maxHeight: number | undefined,
	formats: string[] | undefined,
): Promise<void> {
	const normalized = normalizePath(filePath);
	if (processedPaths.has(normalized)) {
		return;
	}
	processedPaths.add(normalized);
	try {
		await optimizeImage(filePath, maxWidth, maxHeight, formats);
	} catch (err) {
		const rel = path.relative(projectRoot, filePath);
		const origin = rel.startsWith("dist") ? "post-build" : "standalone";
		issues.push(
			`[error] ${taskName}: (${origin}) ${rel} (${(err as Error).message})`,
		);
		console.log(`  ✗ ${path.basename(filePath)}: ${(err as Error).message}`);
	}
}

// 优化图像
async function optimizeImage(
	filePath: string,
	maxWidth: number | undefined,
	maxHeight: number | undefined,
	formats: string[] = ["webp"],
): Promise<void> {
	// 读取图像文件
	const input = fs.readFileSync(filePath);
	const meta = await sharp(input).metadata();
	const width = meta.width ?? 0;
	const height = meta.height ?? 0;
	// 未配置尺寸限制时视为不限制（ratio 恒为 1，跳过缩放）
	const maxW = maxWidth ?? Number.POSITIVE_INFINITY;
	const maxH = maxHeight ?? Number.POSITIVE_INFINITY;
	const originalSize = input.length;
	const ext = path.extname(filePath).toLowerCase();
	const isAlbumsCover =
		/[\\/]albums[\\/]/i.test(filePath) &&
		path.basename(filePath).toLowerCase() === "cover.jpg";

	if (isAlbumsCover) {
		const ratio = Math.min(maxW / width, maxH / height, 1);
		if (ratio >= 1) {
			console.log(
				`  ✓ ${path.basename(filePath)}: already optimal (${width}x${height})`,
			);
			return;
		}
		const newWidth = Math.round(width * ratio);
		const newHeight = Math.round(height * ratio);
		const output = await sharp(input)
			.resize(newWidth, newHeight, { fit: "inside", withoutEnlargement: true })
			.jpeg()
			.toBuffer();
		fs.writeFileSync(filePath, output);
		console.log(
			`  ✓ ${path.basename(filePath)}: ${width}x${height} → ${newWidth}x${newHeight} | ${(originalSize / 1024).toFixed(1)} KiB → ${(output.length / 1024).toFixed(1)} KiB (-${((1 - output.length / originalSize) * 100).toFixed(1)}%)`,
		);
		return;
	}

	// 解析当前图像格式
	const currentFormat = ext.slice(1);
	const validFormats = formats.filter((f) => f === "webp" || f === "avif");
	const targetFormats = validFormats.length > 0 ? validFormats : ["webp"];
	const currentInTargets = targetFormats.includes(currentFormat);
	const additionalFormats = targetFormats.filter((f) => f !== currentFormat);
	const ratio = Math.min(maxW / width, maxH / height, 1);
	const needsResize = ratio < 1;

	if (!needsResize && currentInTargets && additionalFormats.length === 0) {
		console.log(
			`  ✓ ${path.basename(filePath)}: already optimal (${width}x${height})`,
		);
		return;
	}

	// 优化图像尺寸
	const newWidth = Math.round(width * ratio);
	const newHeight = Math.round(height * ratio);
	const pipeline = sharp(input).resize(newWidth, newHeight, {
		fit: "inside",
		withoutEnlargement: true,
	});

	// 优化图像格式
	const baseName = filePath.slice(0, -ext.length);
	const results: { format: string; size: number; outPath: string }[] = [];

	for (const format of targetFormats) {
		let output: Buffer;
		if (format === "webp") {
			output = await pipeline
				.clone()
				.webp({ quality: IMAGE_QUALITY })
				.toBuffer();
		} else if (format === "avif") {
			output = await pipeline
				.clone()
				.avif({ quality: IMAGE_QUALITY })
				.toBuffer();
		} else {
			continue;
		}
		const outPath = `${baseName}.${format}`;
		fs.writeFileSync(outPath, output);
		results.push({ format, size: output.length, outPath });
	}

	if (!currentInTargets) {
		fs.unlinkSync(filePath);
		if (results.length > 0) {
			renameMap.set(filePath, results[0].outPath);
		}
	}

	if (!currentInTargets) {
		for (const r of results) {
			console.log(
				`  ✓ ${path.basename(filePath)} → ${path.basename(r.outPath)}: ${width}x${height} → ${newWidth}x${newHeight} | ${(originalSize / 1024).toFixed(1)} KiB → ${(r.size / 1024).toFixed(1)} KiB (-${((1 - r.size / originalSize) * 100).toFixed(1)}%)`,
			);
		}
	} else {
		const totalOutputSize = results.reduce((sum, r) => sum + r.size, 0);
		const savings = ((1 - totalOutputSize / originalSize) * 100).toFixed(1);
		console.log(
			`  ✓ ${path.basename(filePath)}: ${width}x${height} → ${newWidth}x${newHeight} | ${(originalSize / 1024).toFixed(1)} KiB → ${(totalOutputSize / 1024).toFixed(1)} KiB (-${savings}%)`,
		);
	}
}

// 主函数
async function main(): Promise<void> {
	console.log("Optimizing images for build...\n");
	console.log(
		`Mode: ${forceMode === "auto" ? "auto-detected" : forceMode} (${isBuiltMode() ? "post-build, processing dist outputs" : "standalone, processing source dirs"})\n`,
	);
	console.log(`Image Quality: ${IMAGE_QUALITY}`);

	if (tasks.length === 0) {
		console.log(
			"\n⚠ Image optimize config not found, skipping optimization.\n",
		);
		return;
	}

	// 遍历每个任务
	for (const task of tasks) {
		console.log(`\n${task.name}:`);
		// 以模式判断结果决定处理对象
		const isBuilt = isBuiltMode();

		if (!isBuilt) {
			// 单独运行（未构建）：直接处理源目录，dist 残留产物不参与
			const isDistDir = task.publicDir !== undefined;
			const targetDir = ((task.sourceDir &&
				fs.existsSync(task.sourceDir) &&
				task.sourceDir) ||
				(isDistDir &&
					task.publicDir &&
					fs.existsSync(task.publicDir) &&
					task.publicDir) ||
				(!isDistDir && fs.existsSync(task.dir) && task.dir) ||
				null) as string | null;

			if (!targetDir) {
				console.log("  ℹ Directory not found, skipping...");
				const missingDir = task.sourceDir || task.publicDir || task.dir;
				issues.push(
					`[missing-dir] ${task.name}: (standalone, dist not built) source dir "${path.relative(projectRoot, missingDir)}" not found`,
				);
				continue;
			}

			const sourceFiles = (
				fs.readdirSync(targetDir, { recursive: true }) as string[]
			).filter((f) => /\.(webp|avif|jpg|jpeg|png)$/i.test(f));
			if (sourceFiles.length === 0) {
				console.log("  ℹ No source images found, skipping...");
				continue;
			}
			for (const file of sourceFiles) {
				await safeOptimizeImage(
					task.name,
					path.join(targetDir, file),
					task.maxWidth,
					task.maxHeight,
					task.formats,
				);
			}
			continue;
		}

		if (!fs.existsSync(task.dir)) {
			// 构建后：只处理 dist 产物，产物目录缺失直接报告，不回退源目录
			console.log("  ℹ Output directory not found, skipping...");
			const sourceDesc = task.sourceDir || task.publicDir || "n/a";
			issues.push(
				`[missing-dir] ${task.name}: (post-build) output dir "${path.relative(projectRoot, task.dir)}" not found (source: ${sourceDesc})`,
			);
			continue;
		}

		// 处理单个文件
		if (task.singleFile) {
			const filePath = path.join(task.dir, task.singleFile);
			if (fs.existsSync(filePath)) {
				await safeOptimizeImage(
					task.name,
					filePath,
					task.maxWidth,
					task.maxHeight,
					task.formats,
				);
			} else {
				console.log("  ℹ File not found, skipping...");
				issues.push(
					`[missing-file] ${task.name}: (post-build) ${path.relative(projectRoot, filePath)} not found`,
				);
			}
			continue;
		}

		// 处理源目录
		if (task.sourceDir) {
			if (!fs.existsSync(task.sourceDir)) {
				console.log("  ℹ Source directory not found, skipping...");
				// 构建后模式：dist 存在，按源目录索引产物，缺失的是源目录
				issues.push(
					`[missing-dir] ${task.name}: (post-build) source dir "${path.relative(projectRoot, task.sourceDir)}" not found`,
				);
				continue;
			}
			const sourceFiles = (
				fs.readdirSync(task.sourceDir, { recursive: true }) as string[]
			).filter((f) => /\.(webp|avif|jpg|jpeg|png)$/i.test(f));
			if (sourceFiles.length === 0) {
				console.log("  ℹ No source images found, skipping...");
				continue;
			}
			// 递归索引构建产物目录（与源目录扫描方式一致，支持子目录）
			const distFiles = (
				fs.readdirSync(task.dir, { recursive: true }) as string[]
			).filter((f) => /\.(webp|avif|jpg|jpeg|png)$/i.test(f));
			// dist/_astro 为扁平目录，哈希产物不保留源目录结构
			const isFlatAstroDir = path.basename(task.dir) === "_astro";
			for (const sourceFile of sourceFiles) {
				const sourceExt = path.extname(sourceFile);
				const basename = path.basename(sourceFile, sourceExt);
				const relDir = path.dirname(sourceFile);
				const matched = distFiles.filter((df) => {
					const dfExt = path.extname(df);
					const dfBasename = path.basename(df, dfExt);
					const dfDir = path.dirname(df);
					if (
						dfDir === relDir &&
						dfBasename === basename &&
						dfExt === sourceExt
					)
						return true;
					if (
						/\.(webp|avif)$/i.test(df) &&
						dfBasename.startsWith(`${basename}.`) &&
						(dfDir === relDir || isFlatAstroDir)
					)
						return true;
					return false;
				});
				if (matched.length === 0) {
					console.log(`  ℹ ${sourceFile}: no matching output, skipping...`);
					// 构建后模式：源文件存在，但在 dist 产物目录中找不到对应输出
					issues.push(
						`[no-output] ${task.name}: (post-build) "${sourceFile}" has no matching output in ${path.relative(projectRoot, task.dir)}`,
					);
				}
				for (const file of matched) {
					await safeOptimizeImage(
						task.name,
						path.join(task.dir, file),
						task.maxWidth,
						task.maxHeight,
						task.formats,
					);
				}
			}
			continue;
		}

		// 处理文件模式
		if (task.files) {
			for (const fc of task.files) {
				const filePath = path.join(task.dir, fc.pattern);
				if (fs.existsSync(filePath)) {
					await safeOptimizeImage(
						task.name,
						filePath,
						fc.maxWidth,
						fc.maxHeight,
						task.formats,
					);
				} else {
					console.log(`  ℹ ${fc.pattern} not found, skipping...`);
					issues.push(
						`[missing-file] ${task.name}: (post-build) ${path.relative(projectRoot, path.join(task.dir, fc.pattern))} not found`,
					);
				}
			}
			continue;
		}

		// 处理目录模式
		const files = (
			fs.readdirSync(task.dir, { recursive: task.recursive }) as string[]
		).filter((f) => /\.(webp|avif|jpg|jpeg|png)$/i.test(f));
		if (files.length === 0) {
			console.log("  ℹ No images found in directory, skipping...");
			continue;
		}
		for (const file of files) {
			await safeOptimizeImage(
				task.name,
				path.join(task.dir, file),
				task.maxWidth,
				task.maxHeight,
				task.formats,
			);
		}
	}

	// 构建后：更新 HTML 引用
	if (isBuiltMode() && renameMap.size > 0) {
		updateHtmlReferences();
	}

	// 处理未处理项
	if (issues.length > 0) {
		console.log(
			`\n⚠ Image optimization completed with ${issues.length} unprocessed item(s):`,
		);
		for (const issue of issues) {
			console.log(`  ✗ ${issue}`);
		}
		console.log(
			" \nℹ These images were not optimized. Check imageOptimizeConfig in src/config/user/image-optimize.ts if this is unexpected, or verify the files exist (missing files will be skipped).\n",
		);
	} else {
		console.log("\n✓ Image optimization complete!\n");
	}
}

// 更新 HTML 引用
function updateHtmlReferences(): void {
	const distDir = path.join(projectRoot, "dist");
	if (!fs.existsSync(distDir)) return;

	const targetFiles = (
		fs.readdirSync(distDir, { recursive: true }) as string[]
	).filter((f) => /\.(html|js|css|json|xml|svg)$/i.test(f));

	if (targetFiles.length === 0) return;

	console.log("\nUpdating references for renamed images...");

	let totalReplacements = 0;

	for (const [oldPath, newPath] of renameMap) {
		const oldRel = path.relative(projectRoot, oldPath).replace(/\\/g, "/");
		const newRel = path.relative(projectRoot, newPath).replace(/\\/g, "/");

		const oldUrl = `/${oldRel.replace(/^dist\//, "")}`;
		const newUrl = `/${newRel.replace(/^dist\//, "")}`;

		let count = 0;
		for (const file of targetFiles) {
			const filePath = path.join(distDir, file);
			let content = fs.readFileSync(filePath, "utf-8");
			if (content.includes(oldUrl)) {
				content = content.replaceAll(oldUrl, newUrl);
				fs.writeFileSync(filePath, content);
				count++;
			}
		}

		if (count > 0) {
			totalReplacements += count;
			console.log(`  ✓ ${oldUrl} → ${newUrl} (updated in ${count} file(s))`);
		}
	}

	if (totalReplacements > 0) {
		console.log(
			`  Total: ${renameMap.size} image(s) renamed, ${totalReplacements} reference(s) updated.`,
		);
	} else {
		console.log("  ℹ No references needed updating.");
	}
}

main().catch(console.error);
