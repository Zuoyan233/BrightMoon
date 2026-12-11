/**
 * Rehype 插件 - 为表格元素添加滚动包装容器
 */

import type { Element, Root } from "hast";
import { visit } from "unist-util-visit";

// 为表格元素添加滚动包装容器
export function rehypeWrapTable(): (tree: Root) => void {
	return (tree: Root) => {
		visit(tree, "element", (node: Element, index, parent) => {
			if (node.tagName === "table" && parent && index !== undefined) {
				const wrapper: Element = {
					type: "element",
					tagName: "div",
					properties: {
						className: ["table-wrapper"],
					},
					children: [node],
				};

				parent.children[index] = wrapper;
			}
		});
	};
}
