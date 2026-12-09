/**
 * 提示框组件插件
 */

/// <reference types="mdast" />
import type { Element, Properties, RootContent } from "hast";
import { h } from "hastscript";

/**
 * 创建提示框组件
 *
 * @param properties - 组件属性
 * @param children - 子元素
 * @param type - 提示框类型
 * @returns 创建的提示框组件
 */
export function AdmonitionComponent(
	properties: Properties | undefined,
	children: RootContent[],
	type: "tip" | "note" | "important" | "caution" | "warning",
): Element {
	if (!Array.isArray(children) || children.length === 0)
		return h(
			"div",
			{ class: "hidden" },
			'Invalid admonition directive. (Admonition directives must be of block type ":::note{name="name"} <content> :::")',
		);

	let label: RootContent | null = null;
	let contentChildren = children;
	if (properties?.["has-directive-label"]) {
		label = children[0];
		contentChildren = children.slice(1);
		if ("tagName" in label) {
			label.tagName = "div";
		}
	}

	return h("blockquote", { class: `admonition bdm-${type}` }, [
		h("span", { class: "bdm-title" }, label ? label : type.toUpperCase()),
		...contentChildren,
	]);
}
