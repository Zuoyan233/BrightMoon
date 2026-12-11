/**
 * Rehype 插件 - 将 Mermaid 容器转换为可渲染的 Mermaid 图表结构
 */

import type { Element, Root } from "hast";
import { h } from "hastscript";
import { visit } from "unist-util-visit";
import mermaidRenderScript from "./mermaid-render-script.ts?raw";

// 解析 Mermaid 容器并转换为可渲染的 Mermaid 图表结构
export function rehypeMermaid(): (tree: Root) => void {
	return (tree: Root) => {
		visit(tree, "element", (node: Element) => {
			if (
				node.tagName === "div" &&
				node.properties &&
				Array.isArray(node.properties.className) &&
				node.properties.className.includes("mermaid-container")
			) {
				const mermaidCode = String(node.properties["data-mermaid-code"] || "");
				const mermaidId = `mermaid-${Math.random().toString(36).slice(-6)}`;

				const mermaidContainer = h(
					"div",
					{
						class: "mermaid-wrapper",
						id: mermaidId,
					},
					[
						h(
							"div",
							{
								class: "mermaid",
								"data-mermaid-code": mermaidCode,
							},
							mermaidCode,
						),
					],
				);

				const renderScript = h(
					"script",
					{
						type: "text/javascript",
					},
					mermaidRenderScript,
				);

				node.tagName = "div";
				node.properties = { class: "mermaid-diagram-container" };
				node.children = [mermaidContainer, renderScript];
			}
		});
	};
}
