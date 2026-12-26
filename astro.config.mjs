import cloudflare from "@astrojs/cloudflare";
import { unified } from "@astrojs/markdown-remark";
import sitemap from "@astrojs/sitemap";
import svelte, { vitePreprocess } from "@astrojs/svelte";
import { pluginCollapsibleSections } from "@expressive-code/plugin-collapsible-sections";
import { pluginLineNumbers } from "@expressive-code/plugin-line-numbers";
import swup from "@swup/astro";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import expressiveCode from "astro-expressive-code";
import icon from "astro-icon";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeComponents from "rehype-components";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import remarkDirective from "remark-directive";
import remarkGithubAdmonitionsToDirectives from "remark-github-admonitions-to-directives";
import remarkMath from "remark-math";
import remarkSectionize from "remark-sectionize";
import { siteConfig } from "./src/config/index.ts";
import { pluginCustomCopyButton } from "./src/plugins/expressive-code/custom-copy-button.ts";
import { pluginLanguageBadge } from "./src/plugins/expressive-code/language-badge.ts";
import { AdmonitionComponent } from "./src/plugins/rehype-component-admonition.ts";
import { GithubCardComponent } from "./src/plugins/rehype-component-github-card.ts";
import { rehypeImageWidth } from "./src/plugins/rehype-image-width.ts";
import { rehypeMermaid } from "./src/plugins/rehype-mermaid.ts";
import { rehypeWrapTable } from "./src/plugins/rehype-wrap-table.ts";
import { remarkContent } from "./src/plugins/remark-content.ts";
import { parseDirectiveNode } from "./src/plugins/remark-directive-rehype.ts";
import { remarkMermaid } from "./src/plugins/remark-mermaid.ts";
import { scanAlbums } from "./src/utils/album-scanner.ts";

const adapter = process.env.CF_WORKERS
	? cloudflare({
			prerenderEnvironment: "node", // 自定义预渲染环境，根据环境选择 Node.js 或浏览器
		})
	: undefined;

const hiddenAlbumIds = (await scanAlbums())
	.filter((album) => album.hidden) // 自定义过滤隐藏相册
	.map((album) => album.id); // 自定义映射相册 ID

// https://astro.build/config
export default defineConfig({
	site: siteConfig.siteURL, // 自定义站点 URL
	base: "/", // 自定义基础路径，根据环境选择是否添加斜杠
	trailingSlash: "always", // 自定义 URL 结尾是否添加斜杠
	compressHTML: true, // 自定义 HTML 压缩，根据环境选择是否压缩

	output: "static", // 自定义输出目录，根据环境选择静态输出

	adapter, // 自定义适配器，根据环境选择 Cloudflare 或静态输出

	integrations: [
		swup({
			theme: false, // 禁用默认主题切换
			animationClass: "transition-swup-", // 自定义动画类名
			containers: ["main"], // 自定义容器选择器
			smoothScrolling: false, // 禁用平滑滚动以提升性能，避免与锚点导航冲突
			cache: true, // 开启缓存，避免重复加载相同页面
			preload: true, // swup 默认鼠标悬停预加载
			accessibility: true, // 开启无障碍性优化
			updateHead: true, // 开启更新标题和元数据
			updateBodyClass: false, // 禁用更新 body 类名
			globalInstance: true, // 开启全局实例，避免重复加载相同页面

			// 滚动相关配置优化
			resolveUrl: (url) => url, // 自定义 URL 解析函数，避免与锚点导航冲突
			animateHistoryBrowsing: false, // 禁用历史记录动画，避免与锚点导航冲突
			skipPopStateHandling: (event) => {
				return event.state?.url?.includes("#"); // 跳过锚点链接的处理，让浏览器原生处理
			},
		}),
		icon({
			iconDir: "src/assets", // 自定义图标目录
		}),
		expressiveCode({
			themes: ["github-light", "github-dark"], // 自定义代码块主题
			shiki: {
				langs: [import("shiki/langs/elixir-heex.mjs")], // markdown 内嵌语言 elixir-heex 依赖链
			},
			plugins: [
				pluginCollapsibleSections(), // 自定义可折叠代码块插件
				pluginLineNumbers(), // 自定义行号插件
				pluginLanguageBadge(), // 自定义语言标签插件
				pluginCustomCopyButton(), // 自定义复制按钮插件
			],
			defaultProps: {
				wrap: true, // 自定义代码块是否换行
				overridesByLang: {
					shellsession: { showLineNumbers: false }, // 自定义 shellsession 代码块是否显示行号
					bash: { frame: "code" }, // 自定义 bash 代码块是否显示行号
					shell: { frame: "code" }, // 自定义 shell 代码块是否显示行号
					sh: { frame: "code" }, // 自定义 sh 代码块是否显示行号
					zsh: { frame: "code" }, // 自定义 zsh 代码块是否显示行号
				},
			},
			styleOverrides: {
				codeBackground: "var(--codeblock-bg)", // 自定义代码块背景颜色
				borderRadius: "0.75rem", // 自定义代码块边框圆角
				borderColor: "none", // 自定义代码块边框颜色
				codeFontSize: "0.875rem", // 自定义代码块字体大小
				codeFontFamily:
					"'JetBrains Mono Variable', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace", // 自定义代码块字体
				codeLineHeight: "1.5rem", // 自定义代码块行高
				frames: {
					editorBackground: "var(--codeblock-bg)", // 自定义代码块编辑器背景颜色
					terminalBackground: "var(--codeblock-bg)", // 自定义代码块终端背景颜色
					terminalTitlebarBackground: "var(--codeblock-bg)", // 自定义代码块终端标题栏背景颜色
					editorTabBarBackground: "var(--codeblock-bg)", // 自定义代码块编辑器标签栏背景颜色
					editorActiveTabBackground: "none", // 自定义代码块编辑器活动标签背景颜色
					editorActiveTabIndicatorBottomColor: "var(--primary)", // 自定义代码块编辑器活动标签指示器底部颜色
					editorActiveTabIndicatorTopColor: "none", // 自定义代码块编辑器活动标签指示器顶部颜色
					editorTabBarBorderBottomColor: "var(--codeblock-bg)", // 自定义代码块编辑器标签栏边框颜色
					terminalTitlebarBorderBottomColor: "none", // 自定义代码块终端标题栏边框颜色
				},
				textMarkers: {
					delHue: 0, // 自定义代码块删除行颜色
					insHue: 180, // 自定义代码块插入行颜色
					markHue: 250, // 自定义代码块标记行颜色
				},
			},
			frames: {
				showCopyToClipboardButton: false, // 自定义代码块是否显示复制按钮
			},
		}),
		svelte({
			preprocess: vitePreprocess(), // 自定义 Svelte 预处理
		}),
		sitemap({
			filter: (page) => {
				const hiddenAlbumPrefixes = hiddenAlbumIds.map(
					(id) => `${siteConfig.siteURL}albums/${id}/`, // 自定义 Sitemap 过滤隐藏相册页面前缀
				);
				return !hiddenAlbumPrefixes.some((prefix) => page.startsWith(prefix)); // 自定义 Sitemap 过滤隐藏相册页面
			},
		}),
	],

	// 自定义 Markdown 配置
	markdown: {
		processor: unified({
			remarkPlugins: [
				remarkMath, // 自定义数学公式插件
				remarkContent, // 自定义内容插件
				remarkGithubAdmonitionsToDirectives, // 自定义 GitHub 说明插件
				remarkDirective, // 自定义指令插件
				remarkSectionize, // 自定义章节插件
				parseDirectiveNode, // 自定义解析指令节点插件
				remarkMermaid, // 自定义 Mermaid 插件
			],

			// 自定义 Rehype 插件
			rehypePlugins: [
				rehypeKatex, // 自定义 Katex 插件
				rehypeSlug, // 自定义标题插件
				rehypeWrapTable, // 自定义表格插件
				rehypeMermaid, // 自定义 Mermaid 插件
				rehypeImageWidth, // 自定义图片宽度插件
				[
					rehypeComponents, // 自定义组件插件
					{
						components: {
							github: GithubCardComponent, // 自定义 GitHub 卡片组件
							note: (x, y) => AdmonitionComponent(x, y, "note"), // 自定义注意组件
							tip: (x, y) => AdmonitionComponent(x, y, "tip"), // 自定义提示组件
							important: (x, y) => AdmonitionComponent(x, y, "important"), // 自定义重要组件
							caution: (x, y) => AdmonitionComponent(x, y, "caution"), // 自定义警告组件
							warning: (x, y) => AdmonitionComponent(x, y, "warning"), // 自定义警告组件
						},
					},
				],
				[
					rehypeAutolinkHeadings, // 自定义标题自动链接插件
					{
						behavior: "append", // 自定义标题自动链接插件行为
						properties: {
							className: ["anchor"], // 自定义标题自动链接插件类名
						},
						content: {
							type: "element", // 自定义标题自动链接插件内容类型
							tagName: "span", // 自定义标题自动链接插件内容标签名
							properties: {
								className: ["anchor-icon"], // 自定义标题自动链接插件内容类名
								"data-pagefind-ignore": true, // 自定义标题自动链接插件内容数据属性
							},
							children: [{ type: "text", value: "#" }], // 自定义标题自动链接插件内容文本
						},
					},
				],
			],
		}),
	},
	vite: {
		plugins: [tailwindcss()], // 自定义 Vite 插件
		build: {
			cssMinify: "lightningcss", // 默认使用 lightningcss 压缩 CSS

			// 静态资源处理优化，防止小图片转 base64 导致 HTML 体积过大（可选，根据需要调整）
			assetsInlineLimit: 4096,

			// 配置 Rollup 警告过滤，避免动态导入静态资源时的警告
			rollupOptions: {
				onwarn(warning, warn) {
					if (
						warning.message.includes("is dynamically imported by") &&
						warning.message.includes("but also statically imported by")
					) {
						return;
					}
					warn(warning);
				},
			},
		},
	},
});
