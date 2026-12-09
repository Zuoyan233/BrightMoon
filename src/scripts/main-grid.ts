/**
 * 主网格布局脚本
 */

export {};

interface MainGridConfig {
	navbarTransparentMode: string;
	defaultWallpaperMode: string;
	defaultBannerPosition: string;
	defaultPostListLayout: string;
	BANNER_HEIGHT: number;
	BANNER_HEIGHT_FULLSCREEN: number;
	responsiveTocModes: Record<string, string>;
}

interface HomepageSuggestion {
	iconSvg?: string;
	suggestionLabel?: string;
	href?: string;
	label?: string;
}

// 获取存储的图标
function getStoredIcon(id: string): string {
	return document.getElementById(id)?.innerHTML ?? "";
}

// 初始化布局
const configEl = document.documentElement;
const configStr = configEl.dataset.mainGridConfig;
const config: MainGridConfig = configStr
	? (JSON.parse(configStr) as MainGridConfig)
	: ({} as MainGridConfig);
const {
	navbarTransparentMode,
	defaultWallpaperMode,
	defaultBannerPosition,
	defaultPostListLayout,
	BANNER_HEIGHT,
	BANNER_HEIGHT_FULLSCREEN,
	responsiveTocModes,
} = config;

// 初始化半透明导航栏
if (typeof window.initSemifullScrollDetection !== "function") {
	window.initSemifullScrollDetection = () => {
		const navbar = document.getElementById("navbar");
		if (!navbar) return;

		const handleScroll = () => {
			const scrollTop = window.scrollY;
			if (scrollTop > 50) {
				navbar.classList.add("navbar-solid");
			} else {
				navbar.classList.remove("navbar-solid");
			}
		};

		window.addEventListener("scroll", handleScroll);
		handleScroll();
	};
}

// 更新 TOC 显示
function updateTOCDisplay() {
	const width = window.innerWidth;
	let deviceType = "desktop";

	if (width < 768) {
		deviceType = "mobile";
	} else if (width >= 768 && width < 1280) {
		deviceType = "tablet";
	}

	const currentMode = responsiveTocModes[deviceType];

	const tocWidget = document.querySelector(
		'widget-layout[data-id="toc-widget"]',
	) as HTMLElement | null;
	if (deviceType === "mobile") {
		const floatingTOC = document.querySelector(
			".floating-toc-wrapper",
		) as HTMLElement | null;
		if (floatingTOC) {
			floatingTOC.style.display = "";
		}
		if (tocWidget) {
			tocWidget.dataset.hiddenByToc = "true";
			tocWidget.style.display = "none";
		}
		return;
	}

	if (deviceType === "tablet") {
		document.body.setAttribute("data-toc-mode", currentMode);

		if (currentMode === "sidebar") {
			const floatingTOC = document.querySelector(
				".floating-toc-wrapper",
			) as HTMLElement | null;
			if (floatingTOC) {
				floatingTOC.style.display = "none";
			}
			if (tocWidget) {
				const isPostPage =
					window.location.pathname.includes("/posts/") ||
					document.querySelector(".custom-md, .markdown-content") !== null;
				if (isPostPage) {
					if (tocWidget.dataset.hiddenByToc === "true") {
						tocWidget.dataset.hiddenByToc = "";
						tocWidget.style.display = "";
					}
				} else {
					tocWidget.style.display = "none";
					tocWidget.dataset.hiddenByToc = "false";
				}
			}
		} else {
			const floatingTOC = document.querySelector(
				".floating-toc-wrapper",
			) as HTMLElement | null;
			if (floatingTOC) {
				floatingTOC.style.display = "";
			}
			if (tocWidget) {
				tocWidget.dataset.hiddenByToc = "true";
				tocWidget.style.display = "none";
			}
		}

		const tocContainer = document.getElementById("responsive-toc-container");
		if (tocContainer) {
			tocContainer.setAttribute("data-current-device", deviceType);
			tocContainer.setAttribute("data-current-mode", currentMode);
		}
		return;
	}

	document.body.setAttribute("data-toc-mode", currentMode);

	if (currentMode === "float") {
		const floatingTOC = document.querySelector(
			".floating-toc-wrapper",
		) as HTMLElement | null;
		if (floatingTOC) {
			floatingTOC.style.display = "";
		}
		if (tocWidget) {
			tocWidget.dataset.hiddenByToc = "true";
			tocWidget.style.display = "none";
		}
	} else {
		const floatingTOC = document.querySelector(
			".floating-toc-wrapper",
		) as HTMLElement | null;
		if (floatingTOC) {
			floatingTOC.style.display = "none";
		}
		if (tocWidget) {
			const isPostPage =
				window.location.pathname.includes("/posts/") ||
				document.querySelector(".custom-md, .markdown-content") !== null;
			if (isPostPage) {
				if (tocWidget.dataset.hiddenByToc === "true") {
					tocWidget.dataset.hiddenByToc = "";
					tocWidget.style.display = "";
				}
			} else {
				tocWidget.style.display = "none";
				tocWidget.dataset.hiddenByToc = "false";
			}
		}
	}

	const tocContainer = document.getElementById("responsive-toc-container");
	if (tocContainer) {
		tocContainer.setAttribute("data-current-device", deviceType);
		tocContainer.setAttribute("data-current-mode", currentMode);
	}
}

// 监听窗口大小变化
let resizeTimeout: number | undefined;
window.addEventListener("resize", () => {
	clearTimeout(resizeTimeout);
	resizeTimeout = window.setTimeout(() => {
		requestAnimationFrame(updateTOCDisplay);
	}, 150);
});

// 检查是否为首页或分页首页
function isHomeOrPaginatedHome() {
	const p = window.location.pathname;
	if (p === "/" || p === "") return true;
	const cleaned = p.replace(/^\/+|\/+$/g, "");
	return /^\d+$/.test(cleaned);
}

// 检查是否需要滚动到主面板
function scrollToMainPanelIfNeeded(isNavigation = false) {
	if (window.innerWidth < 1280) return;

	const wallpaperMode =
		localStorage.getItem("wallpaperMode") || defaultWallpaperMode;
	if (wallpaperMode !== "fullscreen-banner") return;

	if (!isNavigation) {
		const p = window.location.pathname;
		if (p === "/" || p === "") return;
	}

	const mainPanel = document.querySelector(
		".absolute.w-full.z-30.pointer-events-none",
	) as HTMLElement | null;
	if (!mainPanel) return;

	const targetY = Math.max(0, mainPanel.offsetTop - 60);
	if (window.scrollY < targetY) {
		window.scrollTo({ top: targetY, behavior: "smooth" });
	}
}

// 检查是否需要滚动到主面板，确保滚动到正确位置
function scrollToMainPanelReliably() {
	if (window.innerWidth < 1280) return;

	const wallpaperMode =
		localStorage.getItem("wallpaperMode") || defaultWallpaperMode;
	if (wallpaperMode !== "fullscreen-banner") return;

	const maxRetries = 6;
	const retryInterval = 100;
	let retryCount = 0;
	let lastTargetY = -1;

	function attemptScroll() {
		const mainPanel = document.querySelector(
			".absolute.w-full.z-30.pointer-events-none",
		) as HTMLElement | null;
		if (!mainPanel) {
			retryCount++;
			if (retryCount < maxRetries) {
				setTimeout(attemptScroll, retryInterval);
			}
			return;
		}

		const rect = mainPanel.getBoundingClientRect();
		const targetY = Math.max(0, rect.top + window.scrollY - 60);

		if (targetY <= 0) {
			return;
		}

		if (targetY === lastTargetY) {
			window.scrollTo({ top: targetY, behavior: "smooth" });
			return;
		}

		lastTargetY = targetY;
		retryCount++;
		if (retryCount < maxRetries) {
			setTimeout(attemptScroll, retryInterval);
		} else {
			window.scrollTo({ top: targetY, behavior: "smooth" });
		}
	}

	setTimeout(attemptScroll, 150);
}

// 处理页面视图切换
const handleSwupPageView = () => {
	applyWallpaperMode();

	scrollToMainPanelReliably();

	setTimeout(() => {
		updateTOCDisplay();
	}, 150);

	requestAnimationFrame(() => {
		const mainGrid = document.getElementById("main-grid");
		if (mainGrid) {
			const savedLayout = localStorage.getItem("postListLayout");
			const currentLayout = savedLayout || defaultPostListLayout;
			mainGrid.setAttribute("data-layout-mode", currentLayout);

			const rightSidebar = document.querySelector(
				".right-sidebar-container",
			) as HTMLElement | null;
			if (rightSidebar) {
				if (currentLayout === "grid") {
					rightSidebar.classList.add("hidden-in-grid-mode");
					if (window.innerWidth >= 1280) {
						rightSidebar.style.display = "none";
					}
				} else {
					rightSidebar.classList.remove("hidden-in-grid-mode");
					rightSidebar.style.display = "";
				}
			}
		}

		if (isHomeOrPaginatedHome()) {
			if (typeof window.injectHomepageSuggestion === "function") {
				window.injectHomepageSuggestion();
			}
		}
	});
};

// 监听页面视图切换
document.addEventListener("swup:page:view", handleSwupPageView);

// 更新 TOC 显示
updateTOCDisplay();

// 监听 TOC 加载和卸载事件
document.addEventListener("toc:loaded", updateTOCDisplay);
document.addEventListener("toc:unloaded", updateTOCDisplay);

// 监听壁纸模式变化事件
window.addEventListener("wallpaper-mode-change", updateTOCDisplay);

// 注入首页建议
window.injectHomepageSuggestion = () => {
	if (!isHomeOrPaginatedHome()) return;

	const dataScript = document.getElementById("homepage-suggestion-data");
	if (!dataScript) return;
	let candidates: HomepageSuggestion[];
	try {
		candidates = JSON.parse(dataScript.textContent || "[]");
	} catch (_e) {
		return;
	}
	if (!candidates || candidates.length === 0) return;

	const breadcrumbContainer = document.querySelector(".breadcrumb-container");
	if (!breadcrumbContainer) return;

	const existingSuggestions = breadcrumbContainer.querySelectorAll(
		"[data-dynamic-suggestion]",
	);
	existingSuggestions.forEach((el) => {
		el.remove();
	});

	const chosen = candidates[Math.floor(Math.random() * candidates.length)];
	if (!chosen) return;

	const iconHtml = chosen.iconSvg
		? '<span class="flex items-center justify-center w-8 h-8 mr-2 rounded-lg bg-(--btn-plain-bg-hover) group-hover:bg-(--primary) transition-colors duration-300">' +
			chosen.iconSvg +
			"</span>"
		: "";

	const suggestionHtml = chosen.suggestionLabel
		? '<span class="suggestion-prefix shrink-0">' +
			chosen.suggestionLabel +
			'</span><span class="shrink-0">: </span>'
		: "";

	const href = chosen.href || "#";

	const itemHtml =
		'<div data-dynamic-suggestion class="flex items-center text-(--primary) opacity-50 shrink-0">' +
		getStoredIcon("js-icon-chevron-grid") +
		"</div>" +
		'<a href="' +
		href +
		'" title="' +
		chosen.label +
		'" data-dynamic-suggestion class="group flex items-center gap-1 rounded-lg transition-all duration-300 ease-out whitespace-nowrap shrink-0 px-2 py-2 cursor-pointer border-none bg-transparent text-sm text-90 no-underline hover:bg-(--btn-plain-bg-hover) hover:text-(--primary) dark:hover:text-(--primary)">' +
		iconHtml +
		'<span class="leading-none inline-flex items-center gap-1">' +
		suggestionHtml +
		"<span>" +
		chosen.label +
		"</span>" +
		"</span>" +
		"</a>";

	breadcrumbContainer.insertAdjacentHTML("beforeend", itemHtml);
};

// 应用壁纸模式
(() => {
	const wallpaperMode =
		localStorage.getItem("wallpaperMode") || defaultWallpaperMode;
	const body = document.body;

	const navbarMode =
		localStorage.getItem("navbarTransparentMode") || navbarTransparentMode;
	const navbar = document.getElementById("navbar");
	if (navbar) {
		navbar.setAttribute("data-transparent-mode", navbarMode);
	}

	switch (wallpaperMode) {
		case "banner":
			body.classList.add("enable-banner");
			body.classList.remove(
				"wallpaper-transparent",
				"fullscreen-banner",
				"no-banner-mode",
			);
			break;
		case "fullscreen":
			body.classList.remove("enable-banner");
			body.classList.add("wallpaper-transparent", "no-banner-mode");
			break;
		case "fullscreen-banner":
			body.classList.remove("wallpaper-transparent", "no-banner-mode");
			body.classList.add("enable-banner", "fullscreen-banner");
			break;
		case "none":
			body.classList.remove(
				"enable-banner",
				"wallpaper-transparent",
				"fullscreen-banner",
			);
			body.classList.add("no-banner-mode");
			break;
	}

	// 调整主内容位置
	requestAnimationFrame(() => {
		const mainContent = document.querySelector(
			".absolute.w-full.z-30.pointer-events-none",
		) as HTMLElement | null;
		if (mainContent) {
			if (wallpaperMode === "banner") {
				mainContent.style.top = `${BANNER_HEIGHT}vh`;
			} else if (wallpaperMode === "fullscreen-banner") {
				mainContent.style.top = `${BANNER_HEIGHT_FULLSCREEN}vh`;
			} else {
				mainContent.style.top = "5.5rem";
			}
		}

		const bannerCredit = document.getElementById("banner-credit");
		if (
			bannerCredit &&
			wallpaperMode !== "banner" &&
			wallpaperMode !== "fullscreen-banner"
		) {
			bannerCredit.style.display = "none";
		}

		const mainGrid = document.getElementById("main-grid");
		if (mainGrid) {
			const savedLayout = localStorage.getItem("postListLayout");
			const currentLayout = savedLayout || defaultPostListLayout;
			mainGrid.setAttribute("data-layout-mode", currentLayout);

			const rightSidebar = document.querySelector(
				".right-sidebar-container",
			) as HTMLElement | null;
			if (rightSidebar) {
				if (currentLayout === "grid") {
					rightSidebar.classList.add("hidden-in-grid-mode");
					if (window.innerWidth >= 1280) {
						rightSidebar.style.display = "none";
					}
				} else {
					rightSidebar.classList.remove("hidden-in-grid-mode");
					rightSidebar.style.display = "";
				}
			}

			const postListContainer = document.getElementById("post-list-container");
			if (postListContainer) {
				postListContainer.classList.remove("list-mode", "grid-mode");

				if (currentLayout === "grid") {
					postListContainer.classList.add("grid-mode");
					postListContainer.classList.add(
						"grid",
						"grid-cols-1",
						"xl:grid-cols-2",
						"gap-6",
					);
					postListContainer.classList.remove("flex", "flex-col");
				} else {
					postListContainer.classList.add("list-mode");
					postListContainer.classList.add("flex", "flex-col");
					postListContainer.classList.remove(
						"grid",
						"grid-cols-1",
						"xl:grid-cols-2",
						"gap-6",
					);
				}
			}
		}
	});
})();

// 监听 DOM 加载完成事件
if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", () => {
		applyWallpaperMode();
		setTimeout(scrollToMainPanelIfNeeded, 100);
	});
} else {
	applyWallpaperMode();
	setTimeout(scrollToMainPanelIfNeeded, 100);
}

// 应用壁纸模式
function applyWallpaperMode() {
	const wallpaperMode =
		localStorage.getItem("wallpaperMode") || defaultWallpaperMode;
	const bannerWrapper = document.getElementById(
		"banner-wrapper",
	) as HTMLElement | null;
	const fullscreenWallpaper = document.querySelector(
		"[data-fullscreen-wallpaper]",
	);
	const navbar = document.getElementById("navbar");
	const body = document.body;
	const mainContent = document.querySelector(
		".absolute.w-full.z-30.pointer-events-none",
	) as HTMLElement | null;
	const bannerCredit = document.getElementById("banner-credit");
	let userNavbarMode: string;

	if (mainContent) {
		mainContent.classList.remove("no-banner-layout");
	}

	switch (wallpaperMode) {
		case "banner":
			if (bannerWrapper) {
				bannerWrapper.style.opacity = "1";
				bannerWrapper.style.pointerEvents = "";
			}
			if (fullscreenWallpaper) {
				fullscreenWallpaper.classList.add("wallpaper-hiding");
			}
			if (bannerCredit) {
				bannerCredit.style.display = "";
			}
			if (mainContent) {
				mainContent.style.removeProperty("top");
			}
			body.classList.remove("wallpaper-transparent");
			body.classList.remove("no-banner-mode");
			body.classList.remove("fullscreen-banner");
			body.classList.add("enable-banner");
			if (navbar) {
				navbar.removeAttribute("data-dynamic-transparent");
				userNavbarMode =
					localStorage.getItem("navbarTransparentMode") ||
					navbarTransparentMode;
				navbar.setAttribute("data-transparent-mode", userNavbarMode);
				if (
					userNavbarMode === "semifull" &&
					window.initSemifullScrollDetection
				) {
					window.initSemifullScrollDetection();
				} else {
					navbar.classList.remove("scrolled");
				}
			}
			break;

		case "fullscreen":
			if (bannerWrapper) {
				bannerWrapper.style.opacity = "0";
				bannerWrapper.style.pointerEvents = "none";
			}
			if (fullscreenWallpaper) {
				fullscreenWallpaper.classList.remove("wallpaper-hiding");
			}
			if (bannerCredit) {
				bannerCredit.style.display = "none";
			}
			if (mainContent) {
				mainContent.style.removeProperty("top");
			}
			body.classList.remove("enable-banner", "fullscreen-banner");
			body.classList.add("wallpaper-transparent");
			body.classList.add("no-banner-mode");
			if (navbar) {
				navbar.setAttribute("data-dynamic-transparent", "semi");
				navbar.removeAttribute("data-transparent-mode");
			}
			break;

		case "fullscreen-banner":
			if (bannerWrapper) {
				bannerWrapper.style.opacity = "1";
				bannerWrapper.style.pointerEvents = "";
			}
			if (fullscreenWallpaper) {
				fullscreenWallpaper.classList.add("wallpaper-hiding");
			}
			if (bannerCredit) {
				bannerCredit.style.display = "";
			}
			if (mainContent) {
				mainContent.style.removeProperty("top");
			}
			body.classList.remove("wallpaper-transparent", "no-banner-mode");
			body.classList.add("enable-banner", "fullscreen-banner");
			if (navbar) {
				navbar.removeAttribute("data-dynamic-transparent");
				userNavbarMode =
					localStorage.getItem("navbarTransparentMode") ||
					navbarTransparentMode;
				navbar.setAttribute("data-transparent-mode", userNavbarMode);
				if (
					userNavbarMode === "semifull" &&
					window.initSemifullScrollDetection
				) {
					window.initSemifullScrollDetection();
				} else {
					navbar.classList.remove("scrolled");
				}
			}
			break;

		case "none":
			if (bannerWrapper) {
				bannerWrapper.style.opacity = "0";
				bannerWrapper.style.pointerEvents = "none";
			}
			if (fullscreenWallpaper) {
				fullscreenWallpaper.classList.add("wallpaper-hiding");
			}
			if (bannerCredit) {
				bannerCredit.style.display = "none";
			}
			if (mainContent) {
				mainContent.style.removeProperty("top");
			}
			body.classList.remove(
				"enable-banner",
				"wallpaper-transparent",
				"fullscreen-banner",
			);
			body.classList.add("no-banner-mode");
			if (navbar) {
				navbar.setAttribute("data-dynamic-transparent", "none");
				navbar.removeAttribute("data-transparent-mode");
			}
			break;
	}

	// 检查首页文本是否启用
	const homeTextEnabled = (() => {
		const configCarrier = document.getElementById("config-carrier");
		if (configCarrier && configCarrier.dataset.appearanceFixed === "true") {
			return configCarrier.dataset.homeTextAvailable === "true";
		}
		const stored = localStorage.getItem("homeTextEnabled");
		if (stored !== null) {
			return stored === "true";
		}
		return configCarrier
			? configCarrier.dataset.homeTextAvailable === "true"
			: true;
	})();

	const bannerTextOverlay = document.getElementById("banner-text-overlay");
	if (bannerTextOverlay) {
		if (
			homeTextEnabled &&
			(wallpaperMode === "fullscreen-banner" || isHomeOrPaginatedHome())
		) {
			bannerTextOverlay.classList.remove("banner-text-hidden");
		} else {
			bannerTextOverlay.classList.add("banner-text-hidden");
		}
	}
}

// 监听壁纸模式变化事件
window.addEventListener("wallpaper-mode-change", (_event) => {
	applyWallpaperMode();
});

// 应用 banner 位置
function applyBannerPosition(position: string) {
	const bannerWrapper = document.getElementById("banner-wrapper");
	if (!bannerWrapper) return;
	const images = bannerWrapper.querySelectorAll("img");
	images.forEach((img) => {
		img.style.objectPosition = position;
	});
	const BANNER_HEIGHT_EXTEND = 30;
	const offsets: Record<string, string> = {
		top: `${BANNER_HEIGHT_EXTEND}vh`,
		center: `${BANNER_HEIGHT_EXTEND / 2}vh`,
		bottom: "0",
	};
	document.documentElement.style.setProperty(
		"--bannerOffset",
		offsets[position] || offsets.center,
	);
}

// 监听 banner 位置变化事件
(() => {
	const storedBannerPosition = localStorage.getItem("bannerPosition");
	const bannerPosition = storedBannerPosition || defaultBannerPosition;
	applyBannerPosition(bannerPosition);
})();

// 监听 banner 位置变化事件
window.addEventListener("banner-position-change", (event: Event) => {
	const detail = (event as CustomEvent<{ position?: string }>).detail;
	if (detail?.position) {
		applyBannerPosition(detail.position);
	}
});

// 监听导航栏透明模式变化事件
window.addEventListener("navbar-transparent-mode-change", (event: Event) => {
	const detail = (event as CustomEvent<{ mode?: string }>).detail;
	let mode: string | undefined;
	let navbar: HTMLElement | null;
	if (detail?.mode) {
		mode = detail.mode;
		navbar = document.getElementById("navbar");
		if (navbar) {
			navbar.removeAttribute("data-dynamic-transparent");
			navbar.setAttribute("data-transparent-mode", mode);
			if (mode === "semifull" && window.initSemifullScrollDetection) {
				window.initSemifullScrollDetection();
			}
			if (mode !== "semifull") {
				navbar.classList.remove("scrolled");
			}
		}
	}
});

// 监听 Swup 布局同步事件
function setupSwupLayoutSync() {
	if (typeof window !== "undefined" && window.swup) {
		window.swup.hooks.on("animation:out:start", () => {
			const savedLayout = localStorage.getItem("postListLayout");
			if (savedLayout) {
				window.__pendingLayoutMode = savedLayout;
			}
		});

		window.swup.hooks.on("content:replace", () => {
			const mainGrid = document.getElementById("main-grid");
			if (mainGrid) {
				const currentLayout =
					window.__pendingLayoutMode ||
					localStorage.getItem("postListLayout") ||
					defaultPostListLayout;
				mainGrid.setAttribute("data-layout-mode", currentLayout);

				const rightSidebar = document.querySelector(
					".right-sidebar-container",
				) as HTMLElement | null;
				if (rightSidebar) {
					if (currentLayout === "grid") {
						rightSidebar.classList.add("hidden-in-grid-mode");
						if (window.innerWidth >= 1280) {
							rightSidebar.style.display = "none";
						}
					} else {
						rightSidebar.classList.remove("hidden-in-grid-mode");
						rightSidebar.style.display = "";
					}
				}

				const postListContainer = document.getElementById(
					"post-list-container",
				);
				if (postListContainer) {
					postListContainer.classList.remove("list-mode", "grid-mode");

					if (currentLayout === "grid") {
						postListContainer.classList.add("grid-mode");
						postListContainer.classList.add(
							"grid",
							"grid-cols-1",
							"xl:grid-cols-2",
							"gap-6",
						);
						postListContainer.classList.remove("flex", "flex-col");
					} else {
						postListContainer.classList.add("list-mode");
						postListContainer.classList.add("flex", "flex-col");
						postListContainer.classList.remove(
							"grid",
							"grid-cols-1",
							"xl:grid-cols-2",
							"gap-6",
						);
					}
				}

				delete window.__pendingLayoutMode;
			}
		});

		return true;
	}
	return false;
}

// 监听 Swup 布局同步事件
if (!setupSwupLayoutSync()) {
	const checkSwup = setInterval(() => {
		if (setupSwupLayoutSync()) {
			clearInterval(checkSwup);
		}
	}, 50);

	setTimeout(() => {
		clearInterval(checkSwup);
	}, 2000);
}

// 监听 DOM 加载完成事件
if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", () => {
		const mainGrid = document.getElementById("main-grid");
		if (mainGrid) {
			const savedLayout = localStorage.getItem("postListLayout");
			const currentLayout = savedLayout || defaultPostListLayout;
			mainGrid.setAttribute("data-layout-mode", currentLayout);

			if (currentLayout === "grid") {
				const rightSidebar = document.querySelector(
					".right-sidebar-container",
				) as HTMLElement | null;
				if (rightSidebar) {
					rightSidebar.classList.add("hidden-in-grid-mode");
					if (window.innerWidth >= 1280) {
						rightSidebar.style.display = "none";
					}
				}
			}
		}
	});
}
