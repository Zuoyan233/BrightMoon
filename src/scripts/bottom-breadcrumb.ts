/**
 * 底部面包屑导航条脚本
 */

export {};

// 底部面包屑导航条建议候选项
interface SuggestionCandidate {
	href: string;
	label: string;
	iconSvg?: string;
	suggestionLabel?: string;
}

// 底部面包屑导航条导航栈
interface NavStack {
	paths: string[];
	index: number;
}

// 底部面包屑导航条是否初始化
let breadcrumbInitialized = false;

// 当前配置的语言
let currentConfigLang = "";

// 获取国际化文本
function getI18nText(key: string): string {
	const translations = window.__i18n?.translations || {};
	const configLang =
		currentConfigLang || (window.__i18n ? window.__i18n.resolveLang() : "en");
	return (
		translations[configLang]?.[key] ||
		translations[window.__i18n?.configLang ?? ""]?.[key] ||
		""
	);
}

// 更新面包屑导航条标题
function updateBreadcrumbTitle() {
	const pill = document.getElementById("breadcrumb-pill");
	const bar = document.getElementById("bottom-breadcrumb-bar");
	if (!pill || !bar) return;

	const isExpanded = bar.classList.contains("expanded");
	const key = isExpanded ? "breadcrumbCollapse" : "breadcrumbExpand";
	const text = getI18nText(key);
	if (text) {
		pill.setAttribute("title", text);
	}
}

// 底部面包屑导航条点击事件处理函数
let outsideClickHandler: ((e: MouseEvent) => void) | null = null;
let pillClickHandler: ((e: MouseEvent) => void) | null = null;
let linkClickHandler: ((e: MouseEvent) => void) | null = null;
let currentBar: HTMLElement | null = null;

// 绑定底部面包屑导航条点击事件处理函数
function bindBottomBreadcrumbEvents() {
	// 获取底部面包屑导航条元素
	const bar = document.getElementById("bottom-breadcrumb-bar");
	if (!bar) return;

	// 移除旧的点击事件处理函数
	if (currentBar && currentBar !== bar) {
		if (pillClickHandler)
			currentBar.removeEventListener("click", pillClickHandler);
		if (linkClickHandler)
			currentBar.removeEventListener("click", linkClickHandler);
	}
	currentBar = bar;

	// 绑定新的点击事件处理函数
	if (pillClickHandler) bar.removeEventListener("click", pillClickHandler);
	if (linkClickHandler) bar.removeEventListener("click", linkClickHandler);
	if (outsideClickHandler)
		document.removeEventListener("click", outsideClickHandler);

	// 点击面包屑导航条时的处理函数
	pillClickHandler = (e: MouseEvent) => {
		const target = e.target as HTMLElement;
		const pill = target.closest("#breadcrumb-pill");
		if (pill) {
			e.stopPropagation();
			bar.classList.toggle("expanded");
			updateBreadcrumbTitle();
		}
	};
	bar.addEventListener("click", pillClickHandler);

	// 点击面包屑导航条外部时的处理函数
	outsideClickHandler = (e: MouseEvent) => {
		const target = e.target as Node;
		if (!bar.contains(target)) {
			if (bar.classList.contains("expanded")) {
				bar.classList.remove("expanded");
				updateBreadcrumbTitle();
			}
		}
	};
	document.addEventListener("click", outsideClickHandler);

	// 点击面包屑导航条链接时的处理函数
	linkClickHandler = (e: MouseEvent) => {
		const target = e.target as HTMLElement;
		if (target.closest("a")) {
			setTimeout(() => {
				bar.classList.remove("expanded");
				updateBreadcrumbTitle();
			}, 150);
		}
	};
	bar.addEventListener("click", linkClickHandler);
}

// 初始化底部面包屑导航条
function initBottomBreadcrumb() {
	if (breadcrumbInitialized) return;
	breadcrumbInitialized = true;

	// 绑定底部面包屑导航条点击事件处理函数
	document.addEventListener("translate:applied", () => {
		currentConfigLang = window.__i18n ? window.__i18n.resolveLang() : "en";
		updateBreadcrumbTitle();
	});

	// 初始化面包屑导航条标题
	currentConfigLang = window.__i18n ? window.__i18n.resolveLang() : "en";
	updateBreadcrumbTitle();
}

// 导航栈键名
const SITE_NAV_STACK = "siteNavStack";
const SITE_NAV_PENDING = "siteNavPendingIdx";

// 导航到指定索引的页面
function navigateTo(url: string, targetIndex: number) {
	sessionStorage.setItem(SITE_NAV_PENDING, String(targetIndex));
	if (window.swup) {
		try {
			window.swup.navigate(url);
			return;
		} catch (_e) {}
	}
	window.location.href = url;
}

// 绑定导航按钮点击事件处理函数
function bindNavButtons(container: HTMLElement) {
	// 获取导航按钮元素
	const backBtn = container.querySelector(
		"#nav-back",
	) as HTMLButtonElement | null;
	const forwardBtn = container.querySelector(
		"#nav-forward",
	) as HTMLButtonElement | null;
	if (!backBtn || !forwardBtn) return;

	// 获取当前页面路径
	const currentPath = window.location.pathname + window.location.search;

	// 获取导航栈
	let navStack: NavStack | null = null;
	try {
		navStack = JSON.parse(
			sessionStorage.getItem(SITE_NAV_STACK) || "null",
		) as NavStack | null;
	} catch (_e) {
		navStack = null;
	}

	// 获取待处理索引
	let pendingIdx: number | null = null;
	try {
		// 解析待处理索引
		const parsed = Number.parseInt(
			sessionStorage.getItem(SITE_NAV_PENDING) || "",
			10,
		);
		pendingIdx = Number.isNaN(parsed) ? null : parsed;
		sessionStorage.removeItem(SITE_NAV_PENDING);
	} catch (_e) {}

	// 处理待处理索引
	if (
		pendingIdx !== null &&
		navStack &&
		navStack.paths[pendingIdx] === currentPath
	) {
		navStack.index = pendingIdx;
	} else if (!navStack || !Array.isArray(navStack.paths)) {
		navStack = { paths: [currentPath], index: 0 };
	} else if (
		navStack.index > 0 &&
		navStack.paths[navStack.index - 1] === currentPath
	) {
		navStack.index--;
	} else if (
		navStack.index < navStack.paths.length - 1 &&
		navStack.paths[navStack.index + 1] === currentPath
	) {
		navStack.index++;
	} else if (navStack.paths[navStack.index] === currentPath) {
		// same page
	} else {
		navStack.paths = navStack.paths.slice(0, navStack.index + 1);
		navStack.paths.push(currentPath);
		navStack.index = navStack.paths.length - 1;
	}

	// 更新导航栈
	sessionStorage.setItem(SITE_NAV_STACK, JSON.stringify(navStack));

	// 更新导航按钮状态
	backBtn.disabled = navStack.index <= 0;
	forwardBtn.disabled = navStack.index >= navStack.paths.length - 1;

	// 绑定导航按钮点击事件处理函数
	backBtn.onclick = () => {
		let stack: NavStack | null = null;
		try {
			stack = JSON.parse(
				sessionStorage.getItem(SITE_NAV_STACK) || "null",
			) as NavStack | null;
		} catch (_e) {
			stack = null;
		}
		if (stack && stack.index > 0) {
			navigateTo(stack.paths[stack.index - 1], stack.index - 1);
		}
	};

	// 绑定导航按钮点击事件处理函数
	forwardBtn.onclick = () => {
		let stack: NavStack | null = null;
		try {
			stack = JSON.parse(
				sessionStorage.getItem(SITE_NAV_STACK) || "null",
			) as NavStack | null;
		} catch (_e) {
			stack = null;
		}
		if (stack && stack.index < stack.paths.length - 1) {
			navigateTo(stack.paths[stack.index + 1], stack.index + 1);
		}
	};
}

// 检查当前页面是否为首页或分页首页
function isHomeOrPaginatedHome() {
	const p = window.location.pathname;
	if (p === "/" || p === "") return true;
	const cleaned = p.replace(/^\/+|\/+$/g, "");
	if (cleaned === "404") return false;
	return /^\d+$/.test(cleaned);
}

// 同步底部面包屑导航条
function syncBottomBreadcrumb() {
	// 获取面包屑导航条源元素、面包屑导航条元素
	const source = document.getElementById("breadcrumb-source");
	const bar = document.getElementById("bottom-breadcrumb-bar");
	const contentDiv = document.getElementById("breadcrumb-full-content");
	if (!contentDiv) return;

	// 检查面包屑导航条源元素、面包屑导航条元素是否存在
	if (!source || !bar) {
		if (bar) bar.style.display = "none";
		return;
	}

	// 显示面包屑导航条
	bar.style.display = "flex";

	// 克隆面包屑导航条内容
	const breadcrumbEl = source.querySelector(".breadcrumb-container");
	if (breadcrumbEl) {
		const cloned = breadcrumbEl.cloneNode(true);
		contentDiv.innerHTML = "";
		contentDiv.appendChild(cloned);
	} else {
		contentDiv.innerHTML = source.innerHTML;
	}

	// 绑定导航按钮点击事件处理函数
	bindNavButtons(contentDiv);

	// 注入首页建议链接
	const dataEl = document.getElementById("homepage-suggestion-data");
	if (dataEl && isHomeOrPaginatedHome()) {
		const existingContainer = contentDiv.querySelector(".breadcrumb-container");
		if (existingContainer) {
			const existingLinks = existingContainer.querySelectorAll("a");
			existingLinks.forEach((link) => {
				if (link.querySelector(".suggestion-prefix")) {
					const prev = link.previousElementSibling;
					if (prev && prev.tagName === "DIV") prev.remove();
					link.remove();
				}
			});
		}
		injectHomepageSuggestion(dataEl);
	}
}

// 注入首页建议链接
function injectHomepageSuggestion(dataEl: HTMLElement) {
	// 获取面包屑导航条容器
	const container = document.getElementById("breadcrumb-full-content");
	if (!container) return;

	// 从数据元素中解析建议候选列表
	let candidates: SuggestionCandidate[] = [];
	try {
		candidates = JSON.parse(
			dataEl.textContent || "[]",
		) as SuggestionCandidate[];
	} catch {
		return;
	}

	// 检查建议候选列表是否为空
	if (candidates.length === 0) return;

	// 随机选取建议候选
	const randomCandidate =
		candidates[Math.floor(Math.random() * candidates.length)];
	if (!randomCandidate) return;

	// 生成建议链接
	const suggestionText = getI18nText("suggestion");

	// 创建建议链接元素
	const suggestionLink = document.createElement("a");
	suggestionLink.href = randomCandidate.href;
	suggestionLink.title = randomCandidate.label;
	suggestionLink.className =
		"group flex items-center gap-1 rounded-lg transition-all duration-300 ease-out whitespace-nowrap shrink-0 px-2 py-2 cursor-pointer border-none bg-transparent text-sm text-75 no-underline hover:bg-(--btn-plain-bg-hover) hover:text-(--primary) dark:hover:text-(--primary)";

	// 添加建议链接图标
	if (randomCandidate.iconSvg) {
		const iconSpan = document.createElement("span");
		iconSpan.className =
			"flex items-center justify-center w-8 h-8 mr-2 rounded-lg bg-(--btn-plain-bg-hover) group-hover:bg-(--primary) transition-colors duration-300";
		iconSpan.innerHTML = randomCandidate.iconSvg;
		suggestionLink.appendChild(iconSpan);
	}

	// 添加建议链接文本
	const textSpan = document.createElement("span");
	textSpan.className = "leading-none inline-flex items-center gap-1";
	const itemSuggestionLabel = randomCandidate.suggestionLabel || suggestionText;
	textSpan.innerHTML =
		'<span class="suggestion-prefix shrink-0">' +
		itemSuggestionLabel +
		'</span><span class="shrink-0">: </span><span>' +
		randomCandidate.label +
		"</span>";

	suggestionLink.appendChild(textSpan);

	// 添加建议链接分隔符
	const separator = document.createElement("div");
	separator.className =
		"flex items-center text-(--primary) opacity-50 shrink-0";
	separator.innerHTML =
		document.getElementById("js-icon-chevron-breadcrumb")?.innerHTML ?? "";

	// 插入建议链接到面包屑导航条容器
	const breadcrumbContainer = container.querySelector(".breadcrumb-container");
	if (breadcrumbContainer) {
		breadcrumbContainer.appendChild(separator);
		breadcrumbContainer.appendChild(suggestionLink);
	}
}

// 页面加载时同步底部面包屑导航条
function onPageChange() {
	syncBottomBreadcrumb();
	bindBottomBreadcrumbEvents();
	initBottomBreadcrumb();
	updateBreadcrumbTitle();
}

// 页面加载时同步底部面包屑导航条
onPageChange();

// 页面内容替换时同步底部面包屑导航条
document.addEventListener("swup:contentReplaced", onPageChange);
document.addEventListener("astro:page-load", onPageChange);
