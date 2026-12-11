/**
 * 右侧边栏布局管理器
 * 用于在网格模式下隐藏右侧边栏
 */

let _layoutAC: AbortController | null = null;

// 初始化页面布局
function initPageLayout(_pageType?: string): void {
	if (_layoutAC) {
		_layoutAC.abort();
	}
	_layoutAC = new AbortController();
	const { signal } = _layoutAC;

	// 初始化布局
	const mainGrid = document.getElementById("main-grid");
	const defaultLayoutMode = mainGrid
		? mainGrid.getAttribute("data-layout-mode")
		: "list";
	const defaultPostListLayout =
		localStorage.getItem("postListLayout") || defaultLayoutMode;

	if (defaultPostListLayout === "grid") {
		hideRightSidebar();
	} else {
		showRightSidebar();
	}

	// 监听布局变化事件
	window.addEventListener(
		"layoutChange",
		(event: Event) => {
			const detail = (event as CustomEvent<{ layout?: string }>).detail;
			if (detail?.layout === "grid") {
				hideRightSidebar();
			} else {
				showRightSidebar();
			}
		},
		{ signal },
	);

	// 监听存储变化事件
	window.addEventListener(
		"storage",
		(event: StorageEvent) => {
			if (event.key === "postListLayout") {
				if (event.newValue === "grid") {
					hideRightSidebar();
				} else {
					showRightSidebar();
				}
			}
		},
		{ signal },
	);

	// 监听 Astro 页面加载事件
	document.addEventListener(
		"astro:page-load",
		() => {
			setTimeout(() => {
				const mainGrid = document.getElementById("main-grid");
				const defaultLayoutMode = mainGrid
					? mainGrid.getAttribute("data-layout-mode")
					: "list";
				const currentLayout =
					localStorage.getItem("postListLayout") || defaultLayoutMode;
				if (currentLayout === "grid") {
					hideRightSidebar();
				} else {
					showRightSidebar();
				}
			}, 100);
		},
		{ signal },
	);

	// 监听 Swup 内容替换事件
	document.addEventListener(
		"swup:contentReplaced",
		() => {
			setTimeout(() => {
				const mainGrid = document.getElementById("main-grid");
				const defaultLayoutMode = mainGrid
					? mainGrid.getAttribute("data-layout-mode")
					: "list";
				const currentLayout =
					localStorage.getItem("postListLayout") || defaultLayoutMode;
				if (currentLayout === "grid") {
					hideRightSidebar();
				} else {
					showRightSidebar();
				}
			}, 100);
		},
		{ signal },
	);
}

// 检查是否为桌面端
function isDesktop() {
	return window.innerWidth >= 1280;
}

// 隐藏右侧边栏
function hideRightSidebar(): void {
	const rightSidebar = document.querySelector(
		".right-sidebar-container",
	) as HTMLElement | null;
	if (rightSidebar) {
		rightSidebar.classList.add("hidden-in-grid-mode");

		if (isDesktop()) {
			rightSidebar.style.display = "none";
		}

		if (isDesktop()) {
			const mainGrid = document.getElementById("main-grid");
			if (mainGrid) {
				mainGrid.style.gridTemplateColumns = "17.5rem 1fr";
			}
		}
		const mainGrid = document.getElementById("main-grid");
		if (mainGrid) {
			mainGrid.setAttribute("data-layout-mode", "grid");
		}
	}
}

// 显示右侧边栏
function showRightSidebar(): void {
	const rightSidebar = document.querySelector(
		".right-sidebar-container",
	) as HTMLElement | null;
	if (rightSidebar) {
		rightSidebar.classList.remove("hidden-in-grid-mode");

		rightSidebar.style.display = "";

		if (isDesktop()) {
			const mainGrid = document.getElementById("main-grid");
			if (mainGrid) {
				mainGrid.style.gridTemplateColumns = "";
			}
		}
		const mainGrid = document.getElementById("main-grid");
		if (mainGrid) {
			mainGrid.setAttribute("data-layout-mode", "list");
		}
	}
}

// 初始化右侧边栏布局
function initialize() {
	const pageType =
		document.documentElement.getAttribute("data-page-type") || "projects";
	initPageLayout(pageType);
}

if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", initialize);
} else {
	initialize();
}

if (typeof window !== "undefined") {
	window.rightSidebarLayout = {
		initPageLayout,
		hideRightSidebar,
		showRightSidebar,
	};
}

// 导出函数
export { hideRightSidebar, initPageLayout, showRightSidebar };
