/**
 * Rehype 插件 - 解析图片 alt 中的宽度语法（如 w-50%）并应用样式
 */

import type { Element, Root } from "hast";
import { visit } from "unist-util-visit";

// 解析图片 alt 中的宽度语法（如 w-50%）并应用样式
export function rehypeImageWidth(): (tree: Root) => void {
	const regex = / w-([0-9]+)%/;

	return (tree: Root) => {
		visit(tree, "element", (node: Element, index, parent) => {
			if (node.tagName === "img" && node.properties && node.properties.alt) {
				const alt = String(node.properties.alt);
				const match = alt.match(regex);

				if (match) {
					const width = match[1];
					node.properties.alt = alt.replace(regex, "").trim();
					node.properties.width = `${width}%`;
					node.properties.style = "display: block; margin: 0 auto;";

					const figureChildren: Element[] = [node];

					if (node.properties.title) {
						const figcaption: Element = {
							type: "element",
							tagName: "figcaption",
							properties: {
								style:
									"text-align: center; margin-top: 0.5em; font-size: 0.9em; color: var(--content-meta);",
							},
							children: [
								{
									type: "text",
									value: String(node.properties.title),
								},
							],
						};
						figureChildren.push(figcaption);
					}

					const figure: Element = {
						type: "element",
						tagName: "figure",
						properties: {
							style: "margin: 1em 0;",
						},
						children: figureChildren,
					};

					if (parent && index !== undefined) {
						parent.children[index] = figure;
					}
				}
			}
		});
	};
}
