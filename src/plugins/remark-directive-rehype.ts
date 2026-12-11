/**
 * Remark 插件 - 解析自定义指令节点并转换为 HAST 元素
 */

import { h } from "hastscript";
import type { Root } from "mdast";
import { visit } from "unist-util-visit";

// 定义自定义指令节点接口
interface DirectiveNode {
	type: string;
	name: string;
	attributes?: Record<string, string | null | undefined>;
	children: DirectiveChild[];
	data?: Record<string, unknown>;
}

interface DirectiveChild {
	data?: { directiveLabel?: boolean };
	[key: string]: unknown;
}

// 解析自定义指令节点
export function parseDirectiveNode(): (tree: Root) => void {
	return (tree: Root) => {
		visit(tree, (node) => {
			const nodeType = (node as { type: string }).type;
			if (
				nodeType === "containerDirective" ||
				nodeType === "leafDirective" ||
				nodeType === "textDirective"
			) {
				const directive = node as unknown as DirectiveNode;
				// biome-ignore lint/suspicious/noAssignInExpressions: <check later>
				const data = directive.data || (directive.data = {});
				directive.attributes = directive.attributes || {};
				if (
					directive.children.length > 0 &&
					directive.children[0].data &&
					directive.children[0].data.directiveLabel
				) {
					directive.attributes["has-directive-label"] = "true";
				}
				const hast = h(directive.name, directive.attributes);

				data.hName = hast.tagName;
				data.hProperties = hast.properties;
			}
		});
	};
}
