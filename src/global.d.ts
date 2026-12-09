/**
 * 全局类型声明 - Window/HTMLElement 扩展与搜索结果类型
 */

declare global {
	interface HTMLElementTagNameMap {
		"table-of-contents": HTMLElement & {
			init?: () => void;
		};
	}

	interface Window {
		// 直接定义 swup 类型，因为 @swup/astro 不导出 AstroIntegration
		swup: {
			hooks: {
				on: (event: string, handler: (...args: unknown[]) => void) => void;
			};
			navigate: (url: string, options?: { history?: boolean }) => void;
			preload: (url: string) => void;
		};
		closeAnnouncement: () => void;
		panelManager: {
			togglePanel: (panelId: string, forceState?: boolean) => Promise<boolean>;
			closePanel: (panelId: string) => Promise<void>;
			closeAllPanelsExcept: (exceptPanelId?: string) => Promise<void>;
		};
		pagefind: {
			search: (query: string) => Promise<{
				results: Array<{
					data: () => Promise<SearchResult>;
				}>;
			}>;
		};

		initSemifullScrollDetection?: () => void;
		semifullScrollHandler?: (() => void) | null;
		__loadPagefind?: () => Promise<void>;
		iconifyLoaded?: boolean;
		__iconifyLoader?: {
			load: () => Promise<void>;
			addToPreloadQueue: (icons: string[]) => void;
			onLoad: (callback: () => void) => void;
			isLoaded: boolean;
		};
		siteConfig: Record<string, unknown>;
		sakuraInitialized?: boolean;
		wavesInitialized?: boolean;
		injectHomepageSuggestion?: () => void;
		__pendingLayoutMode?: string;
		rightSidebarLayout?: {
			initPageLayout: (pageType?: string) => void;
			hideRightSidebar: () => void;
			showRightSidebar: () => void;
		};
		codeBlockCollapser?: {
			processedBlocks: WeakSet<Element>;
			debug: boolean;
			log: (...args: unknown[]) => void;
			setupCodeBlocks: () => void;
			collapseAll: () => void;
			expandAll: () => void;
		};
		CodeBlockCollapser?: unknown;
		themeOptimizer?: {
			hideCodeBlocksDuringTransition: boolean;
		};
		renderMermaidDiagrams?: () => Promise<void>;
		mermaidInitialized?: boolean;
		friendsPageState?: {
			initialized: boolean;
			eventListeners: Array<[EventTarget, string, EventListener]>;
			mutationObserver: MutationObserver | null;
		};
		mermaid?: {
			initialize: (config: Record<string, unknown>) => void;
			render: (id: string, code: string) => Promise<{ svg: string }>;
		};
		CryptoJS?: {
			AES: {
				encrypt: (
					message: string,
					password: string,
				) => { toString: () => string };
				decrypt: (
					ciphertext: string,
					password: string,
				) => {
					toString: (encoder?: {
						parse: (s: string) => unknown;
						stringify: (w: unknown) => string;
					}) => string;
				};
			};
			enc: {
				Utf8: {
					parse: (s: string) => unknown;
					stringify: (w: unknown) => string;
				};
			};
		};
	}
}

interface SearchResult {
	url: string;
	meta: {
		title: string;
	};
	excerpt: string;
	content?: string;
	word_count?: number;
	filters?: Record<string, unknown>;
	anchors?: Array<{
		element: string;
		id: string;
		text: string;
		location: number;
	}>;
	weighted_locations?: Array<{
		weight: number;
		balanced_score: number;
		location: number;
	}>;
	locations?: number[];
	raw_content?: string;
	raw_url?: string;
	sub_results?: SearchResult[];
}

export type { SearchResult };
