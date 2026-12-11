/**
 * Remark 插件 - 提取文章摘要、计算阅读时间和字数（支持 CJK）
 */

import type { Nodes, Root } from "mdast";
import getReadingTime from "reading-time";
import { visit } from "unist-util-visit";

// 定义 Astro 前 matter 接口
interface AstroFrontmatter {
	excerpt?: string;
	minutes?: number;
	words?: number;
	[key: string]: unknown;
}

// 定义 Astro 数据接口
interface AstroData {
	astro?: {
		frontmatter?: AstroFrontmatter;
		[key: string]: unknown;
	};
	[key: string]: unknown;
}

// 提取文章摘要、计算阅读时间和字数（支持 CJK）
export function remarkContent(): (
	tree: Root,
	{ data }: { data: AstroData },
) => void {
	// 提取文章摘要、计算阅读时间和字数（支持 CJK）
	return (tree: Root, { data }: { data: AstroData }) => {
		if (!data.astro) {
			data.astro = {};
		}
		if (!data.astro.frontmatter) {
			data.astro.frontmatter = {};
		}

		// 初始化文章正文文本和摘要
		let fullText = "";
		let excerpt = "";

		// 查找 <!-- more --> 标签
		const moreTagRegex = /<!--\s*more\s*-->/i;
		let moreTagIndex = -1;

		if (tree.children && Array.isArray(tree.children)) {
			moreTagIndex = tree.children.findIndex(
				(node) =>
					node.type === "html" && node.value && moreTagRegex.test(node.value),
			);
		}

		// 提取文章摘要
		if (moreTagIndex !== -1) {
			const excerptNodes = tree.children.slice(0, moreTagIndex);
			excerpt = excerptNodes.map(getNodeText).join("");
		} else if (tree.children && Array.isArray(tree.children)) {
			for (const node of tree.children) {
				if (node.type === "paragraph") {
					const text = getNodeText(node);
					if (text && text.trim().length > 0) {
						excerpt = text;
						break;
					}
				}
			}
		}

		// 提取文章正文文本
		visit(tree, (node) => {
			if (node.type === "code" || node.type === "inlineCode") return "skip";

			if (node.type === "text" && node.value) {
				fullText += `${node.value} `;
			}
		});

		// 计算文章正文文本中 CJK 字符的数量
		const cjkPattern =
			/[\u4e00-\u9fa5\u3040-\u309f\u30a0-\u30ff\uac00-\ud7af\u3000-\u303f\uff00-\uffef]/g;

		// 计算文章正文文本中 CJK 字符的数量
		const cjkMatches = fullText.match(cjkPattern);
		const cjkCount = cjkMatches ? cjkMatches.length : 0;

		const nonCjkText = fullText.replace(cjkPattern, " ");
		const nonCjkStats = getReadingTime(nonCjkText);

		const totalWords = nonCjkStats.words + cjkCount;

		const minutes = nonCjkStats.words / 200 + cjkCount / 400;

		const frontmatter = data.astro.frontmatter;
		frontmatter.excerpt = excerpt;
		frontmatter.minutes = Math.max(1, Math.round(minutes));
		frontmatter.words = totalWords;
	};
}

/**
 * 辅助函数：递归从节点中提取纯文本
 */
function getNodeText(node: Nodes | undefined): string {
	if (!node) return "";

	if (node.type === "text") return node.value || "";

	if (node.type === "image") return node.alt || "";

	if (
		node.type === "code" ||
		node.type === "inlineCode" ||
		node.type === "html"
	)
		return "";

	if ("children" in node && Array.isArray(node.children)) {
		return node.children.map(getNodeText).join("");
	}

	return "";
}
