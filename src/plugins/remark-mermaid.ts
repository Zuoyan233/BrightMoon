/**
 * Remark 插件 - 将 mermaid 代码块转换为自定义节点类型
 */

import type { Root } from "mdast";
import { visit } from "unist-util-visit";

// 定义 Remark 插件函数
export function remarkMermaid(): (tree: Root) => void {
	return (tree: Root) => {
		visit(tree, "code", (node) => {
			if (node.lang === "mermaid") {
				const mermaidNode = node as typeof node & {
					data?: Record<string, unknown>;
				};
				mermaidNode.type = "mermaid" as typeof node.type;
				mermaidNode.data = {
					hName: "div",
					hProperties: {
						className: ["mermaid-container"],
						"data-mermaid-code": node.value,
					},
				};
			}
		});
	};
}
