/**
 * 全局布局脚本
 */

import {
	DARK_MODE,
	DEFAULT_THEME,
	SYSTEM_MODE,
	WALLPAPER_FULLSCREEN_BANNER,
} from "../constants/constants";
import {
	getHue,
	getStoredHomeTextEnabled,
	getStoredWallpaperMode,
	setHomeTextEnabled,
	setHue,
	setSakuraEnabled,
	setWallpaperMode,
} from "../utils/setting-utils";
import { pathsEqual, url } from "../utils/url-utils";

// 布局常量
const BANNER_HEIGHT = 35;
const BANNER_HEIGHT_EXTEND = 30;
const BANNER_HEIGHT_HOME = BANNER_HEIGHT + BANNER_HEIGHT_EXTEND;

import { sakuraConfig, siteConfig } from "../config";
import { initSakura, stopSakura } from "../utils/sakura-manager";
import { translationManager } from "../utils/translation-manager";

import "./code-collapse";
import "./theme-optimizer";

// 全局 setTimeout 函数
const setTimeout = (callback: () => void, delay: number) =>
	window.setTimeout(callback, delay);

// 检查是否显示banner
const bannerEnabled = !!document.getElementById("banner-wrapper");

// 初始化面板管理器
async function initializePanelManager() {
	try {
		// 导入面板管理器
		const { panelManager } = await import("../utils/panel-manager");

		// 面板关闭配置
		const panelCloseConfigs: Array<{
			panel: string;
			ignores: string[];
		}> = [];

		// 点击事件监听器
		document.addEventListener("click", async (event) => {
			const tDom = event.target;
			if (!(tDom instanceof Node)) return;
			for (const { panel, ignores } of panelCloseConfigs) {
				const panelEl = document.getElementById(panel);
				if (!panelEl || panelEl.classList.contains("float-panel-closed"))
					continue;
				let shouldClose = true;
				for (const ig of ignores) {
					const ie = document.getElementById(ig);
					if (ie === tDom || ie?.contains(tDom)) {
						shouldClose = false;
						break;
					}
				}
				if (shouldClose) {
					await panelManager.closePanel(
						panel as Parameters<typeof panelManager.closePanel>[0],
					);
				}
			}
		});

		// 配置面板关闭
		panelCloseConfigs.push({
			panel: "display-setting",
			ignores: ["display-setting", "display-settings-switch"],
		});
		panelCloseConfigs.push({
			panel: "nav-menu-panel",
			ignores: ["nav-menu-panel", "nav-menu-switch"],
		});
		panelCloseConfigs.push({
			panel: "search-panel",
			ignores: ["search-panel", "search-bar", "search-switch"],
		});
		panelCloseConfigs.push({
			panel: "wallpaper-mode-panel",
			ignores: ["wallpaper-mode-panel", "wallpaper-mode-switch"],
		});
		panelCloseConfigs.push({
			panel: "music-player-panel",
			ignores: ["music-player-panel", "music-player-switch"],
		});

		return panelManager;
	} catch (error) {
		console.error("Failed to initialize panel manager:", error);
		return null;
	}
}

// 初始化面板管理器
initializePanelManager();

// 初始化自定义滚动条
function initCustomScrollbar() {
	// 查找所有需要自定义滚动条的元素
	const katexElements = document.querySelectorAll(
		".katex-display:not([data-scrollbar-initialized])",
	);

	// 初始化自定义滚动条
	katexElements.forEach((element) => {
		if (!element.parentNode) return;

		// 创建自定义滚动条容器
		const container = document.createElement("div");
		container.className = "katex-display-container";
		element.parentNode.insertBefore(container, element);
		container.appendChild(element);

		container.style.cssText = `
            overflow-x: auto;
            scrollbar-width: thin;
            scrollbar-color: rgba(0,0,0,0.3) transparent;
        `;

		// 添加自定义滚动条样式
		const style = document.createElement("style");
		style.textContent = `
            .katex-display-container::-webkit-scrollbar {
                height: 6px;
            }
            .katex-display-container::-webkit-scrollbar-track {
                background: transparent;
            }
            .katex-display-container::-webkit-scrollbar-thumb {
                background: rgba(0,0,0,0.3);
                border-radius: 3px;
            }
            .katex-display-container::-webkit-scrollbar-thumb:hover {
                background: rgba(0,0,0,0.5);
            }
        `;

		// 检查是否已添加自定义滚动条样式
		if (!document.head.querySelector("style[data-katex-scrollbar]")) {
			style.setAttribute("data-katex-scrollbar", "true");
			document.head.appendChild(style);
		}

		// 标记元素已初始化自定义滚动条
		element.setAttribute("data-scrollbar-initialized", "true");
	});
}

// 显示banner
function showBanner() {
	// 等待 DOM 更新完成
	requestAnimationFrame(() => {
		const banner = document.getElementById("banner");
		if (banner) {
			banner.classList.remove("opacity-0", "scale-105");
		}

		// 显示移动端 banner
		const mobileBanner = document.querySelector(
			'.block.md\\:hidden[alt="Mobile banner image of the blog"]',
		);
		if (mobileBanner && !document.getElementById("banner-carousel")) {
			mobileBanner.classList.remove("opacity-0", "scale-105");
			mobileBanner.classList.add("opacity-100");
		}

		const carousel = document.getElementById("banner-carousel");
		if (carousel) {
			initCarousel();
		}
	});
}

// 初始化 banner 轮播图
function initCarousel() {
	const carouselItems = document.querySelectorAll(".carousel-item");
	const isMobile = window.innerWidth < 768;
	const validItems = Array.from(carouselItems).filter((item) => {
		if (isMobile) {
			return item.querySelector(".block.md\\:hidden");
		}
		return item.querySelector(".hidden.md\\:block");
	});

	if (validItems.length > 1 && siteConfig.banner.carousel?.enable) {
		let currentIndex = 0;
		const interval = siteConfig.banner.carousel?.interval || 6;
		let carouselInterval: number | undefined;
		let isPaused = false;

		let startX = 0;
		let startY = 0;
		let isSwiping = false;

		const carousel = document.getElementById("banner-carousel");

		function switchToSlide(index: number) {
			const currentItem = validItems[currentIndex];
			currentItem.classList.remove("opacity-100", "scale-100");
			currentItem.classList.add("opacity-0", "scale-110");

			currentIndex = index;

			const nextItem = validItems[currentIndex];
			nextItem.classList.add("opacity-100", "scale-100");
			nextItem.classList.remove("opacity-0", "scale-110");
		}

		carouselItems.forEach((item) => {
			item.classList.add("opacity-0", "scale-110");
			item.classList.remove("opacity-100", "scale-100");
		});

		if (validItems.length > 0) {
			validItems[0].classList.add("opacity-100", "scale-100");
			validItems[0].classList.remove("opacity-0", "scale-110");
		}

		if (carousel && "ontouchstart" in window) {
			carousel.addEventListener(
				"touchstart",
				(e: TouchEvent) => {
					startX = e.touches[0].clientX;
					startY = e.touches[0].clientY;
					isSwiping = false;
					isPaused = true;
					clearInterval(carouselInterval);
				},
				{ passive: true },
			);

			carousel.addEventListener(
				"touchmove",
				(e: TouchEvent) => {
					if (!startX || !startY) return;

					const diffX = Math.abs(e.touches[0].clientX - startX);
					const diffY = Math.abs(e.touches[0].clientY - startY);

					if (diffX > diffY && diffX > 30) {
						isSwiping = true;
						e.preventDefault();
					}
				},
				{ passive: false },
			);

			carousel.addEventListener(
				"touchend",
				(e: TouchEvent) => {
					if (!startX || !startY || !isSwiping) {
						isPaused = false;
						startCarousel();
						return;
					}

					const endX = e.changedTouches[0].clientX;
					const diffX = startX - endX;

					if (Math.abs(diffX) > 50) {
						if (diffX > 0) {
							const nextIndex = (currentIndex + 1) % validItems.length;
							switchToSlide(nextIndex);
						} else {
							const prevIndex =
								(currentIndex - 1 + validItems.length) % validItems.length;
							switchToSlide(prevIndex);
						}
					}

					startX = 0;
					startY = 0;
					isSwiping = false;
					isPaused = false;
					startCarousel();
				},
				{ passive: true },
			);
		}

		// 开始轮播图
		function startCarousel() {
			clearInterval(carouselInterval);
			carouselInterval = window.setInterval(() => {
				if (!isPaused) {
					const nextIndex = (currentIndex + 1) % validItems.length;
					switchToSlide(nextIndex);
				}
			}, interval * 1000);
		}

		// 鼠标悬停时暂停轮播图
		const bannerWrapper = document.getElementById("banner-wrapper");
		if (bannerWrapper) {
			bannerWrapper.addEventListener("mouseenter", () => {
				isPaused = true;
				clearInterval(carouselInterval);
			});
			bannerWrapper.addEventListener("mouseleave", () => {
				isPaused = false;
				startCarousel();
			});
		}

		startCarousel();
	}
}

// 初始化 Sakura
function setupSakura() {
	if (!sakuraConfig) return;
	if (window.sakuraInitialized) return;

	const shouldEnable = siteConfig.appearance.fixed
		? sakuraConfig.enable
		: localStorage.getItem("sakuraEnabled") !== null
			? localStorage.getItem("sakuraEnabled") === "true"
			: (sakuraConfig.uiDefaultEnabled ?? false);

	if (!shouldEnable) {
		initSakura({ ...sakuraConfig, enable: false });
	} else {
		initSakura(sakuraConfig);
	}
	window.sakuraInitialized = true;
}

if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", setupSakura);
} else {
	setupSakura();
}

// 初始化节日彩蛋
function setupFestivalEasterEgg() {
	const festivalConfig = window.siteConfig?.festivalEasterEgg as
		| {
				enable?: boolean;
				forceFestivalMode?: boolean;
				dates?: Array<{
					date?: string;
					startDate?: string;
					title?: string;
					subtitle?: string | string[];
					imageSrc?: string;
				}>;
		  }
		| undefined;
	if (!festivalConfig?.enable || !festivalConfig.dates?.length) return;

	const FESTIVAL_BACKUP_KEY = "festivalEasterEgg_backup";

	const now = new Date();
	const today = `${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

	let matchedItem: (typeof festivalConfig.dates)[number] | null = null;
	for (const item of festivalConfig.dates) {
		let matched = false;
		if (item.startDate) {
			const mmdd = item.startDate.slice(5);
			matched = today === mmdd;
		} else if (item.date) {
			if (item.date.includes("~")) {
				const [start, end] = item.date.split("~");
				matched = today >= start && today <= end;
			} else {
				matched = today === item.date;
			}
		}
		if (matched) {
			matchedItem = item;
			break;
		}
	}

	if (!matchedItem) {
		const backup = localStorage.getItem(FESTIVAL_BACKUP_KEY);
		if (backup) {
			try {
				const {
					wallpaperMode,
					sakuraEnabled,
					hue,
					homeTextEnabled,
					sakuraAvailable,
					homeTextAvailable,
				} = JSON.parse(backup);
				if (wallpaperMode) {
					setWallpaperMode(wallpaperMode);
				}
				if (sakuraEnabled === "true") {
					setSakuraEnabled(true);
					initSakura({ ...sakuraConfig, enable: true }, "/sakura.png");
				} else {
					setSakuraEnabled(false);
					stopSakura();
				}
				window.dispatchEvent(new CustomEvent("sakura-status-change"));
				if (typeof hue === "number") {
					setHue(hue);
				}
				if (typeof homeTextEnabled === "boolean") {
					setHomeTextEnabled(homeTextEnabled);
					const bannerTextOverlay = document.getElementById(
						"banner-text-overlay",
					);
					if (bannerTextOverlay) {
						if (homeTextEnabled) {
							bannerTextOverlay.classList.remove("banner-text-hidden");
						} else {
							bannerTextOverlay.classList.add("banner-text-hidden");
						}
					}
				}
				window.dispatchEvent(
					new CustomEvent("festival-restore", {
						detail: {
							sakuraAvailable: !!sakuraAvailable,
							homeTextAvailable: !!homeTextAvailable,
							hue: typeof hue === "number" ? hue : undefined,
						},
					}),
				);
			} catch {}
			localStorage.removeItem(FESTIVAL_BACKUP_KEY);
			localStorage.removeItem("festivalEasterEgg_forcedBanner");
		}

		const homeText = siteConfig.banner?.homeText;
		if (homeText?.title) {
			const bannerTitleEl = document.querySelector(".banner-title");
			if (bannerTitleEl) {
				bannerTitleEl.textContent = homeText.title;
			}
		}
		if (homeText?.subtitle) {
			const typewriterEl = document.querySelector<HTMLElement>(
				".banner-subtitle .typewriter",
			);
			if (typewriterEl) {
				const newTexts = Array.isArray(homeText.subtitle)
					? homeText.subtitle
					: [homeText.subtitle];
				typewriterEl.dataset.text = JSON.stringify(newTexts);
				const sourceContainer =
					typewriterEl.querySelector(".typewriter-source");
				if (sourceContainer) {
					sourceContainer.innerHTML = newTexts
						.map((t, i) => `<span data-index="${i}">${t}</span>`)
						.join("");
				}
				document.dispatchEvent(new CustomEvent("translate:applied"));
			} else {
				const bannerSubtitleEl = document.querySelector(
					".banner-subtitle span",
				);
				if (bannerSubtitleEl) {
					const subtitleText = Array.isArray(homeText.subtitle)
						? homeText.subtitle[0]
						: homeText.subtitle;
					bannerSubtitleEl.textContent = subtitleText;
				}
			}
		}

		return;
	}

	let festivalTitle = matchedItem.title;
	if (festivalTitle?.includes("{years}") && matchedItem.startDate) {
		const start = new Date(matchedItem.startDate);
		const diff = now.getFullYear() - start.getFullYear();
		const years = diff > 0 ? diff : 1;
		festivalTitle = festivalTitle.replace("{years}", String(years));
	}
	if (festivalTitle?.includes("{year}")) {
		festivalTitle = festivalTitle.replace("{year}", String(now.getFullYear()));
	}
	const festivalSubtitle = matchedItem.subtitle;

	const bannerTitleEl = document.querySelector(".banner-title");
	if (bannerTitleEl && festivalTitle) {
		bannerTitleEl.textContent = festivalTitle;
	}

	if (festivalSubtitle) {
		const typewriterEl = document.querySelector<HTMLElement>(
			".banner-subtitle .typewriter",
		);
		if (typewriterEl) {
			const newTexts = Array.isArray(festivalSubtitle)
				? festivalSubtitle
				: [festivalSubtitle];
			typewriterEl.dataset.text = JSON.stringify(newTexts);
			const sourceContainer = typewriterEl.querySelector(".typewriter-source");
			if (sourceContainer) {
				sourceContainer.innerHTML = newTexts
					.map((t, i) => `<span data-index="${i}">${t}</span>`)
					.join("");
			}
			document.dispatchEvent(new CustomEvent("translate:applied"));
		} else {
			const bannerSubtitleEl = document.querySelector(".banner-subtitle span");
			if (bannerSubtitleEl) {
				const subtitleText = Array.isArray(festivalSubtitle)
					? festivalSubtitle[0]
					: festivalSubtitle;
				bannerSubtitleEl.textContent = subtitleText;
			}
		}
	}

	const shouldForceFestivalMode = festivalConfig.forceFestivalMode ?? true;
	const FESTIVAL_FORCED_BANNER_KEY = "festivalEasterEgg_forcedBanner";

	if (shouldForceFestivalMode) {
		const isFirstEntry = !localStorage.getItem(FESTIVAL_BACKUP_KEY);

		if (isFirstEntry) {
			const configCarrier = document.getElementById("config-carrier");
			const backupData = {
				wallpaperMode: getStoredWallpaperMode(),
				sakuraEnabled:
					localStorage.getItem("sakuraEnabled") ??
					(sakuraConfig.uiDefaultEnabled ? "true" : "false"),
				hue: getHue(),
				homeTextEnabled: localStorage.getItem("homeTextEnabled") === "true",
				sakuraAvailable: configCarrier?.dataset.sakuraAvailable === "true",
				homeTextAvailable: configCarrier?.dataset.homeTextAvailable === "true",
			};
			localStorage.setItem(FESTIVAL_BACKUP_KEY, JSON.stringify(backupData));

			const currentMode = getStoredWallpaperMode();
			if (currentMode !== WALLPAPER_FULLSCREEN_BANNER) {
				setWallpaperMode(WALLPAPER_FULLSCREEN_BANNER);
			}

			if (getHue() !== 0) {
				setHue(0);
			}

			setHomeTextEnabled(true);
			const bannerTextOverlay = document.getElementById("banner-text-overlay");
			if (bannerTextOverlay) {
				bannerTextOverlay.classList.remove("banner-text-hidden");
			}

			if (sakuraConfig) {
				setSakuraEnabled(true);
				const festivalImage =
					matchedItem.imageSrc || "/assets/falling/sakura.png";
				initSakura({ ...sakuraConfig, enable: true }, festivalImage);
			}
		}

		localStorage.setItem(FESTIVAL_FORCED_BANNER_KEY, "true");

		if (!isFirstEntry && sakuraConfig) {
			const festivalImage =
				matchedItem.imageSrc || "/assets/falling/sakura.png";
			const shouldEnableSakura = siteConfig.appearance.fixed
				? sakuraConfig.enable
				: localStorage.getItem("sakuraEnabled") !== null
					? localStorage.getItem("sakuraEnabled") === "true"
					: (sakuraConfig.uiDefaultEnabled ?? false);
			if (shouldEnableSakura) {
				initSakura({ ...sakuraConfig, enable: true }, festivalImage);
			} else {
				initSakura({ ...sakuraConfig, enable: false }, festivalImage);
			}
		}

		window.dispatchEvent(
			new CustomEvent("festival-force-change", {
				detail: { firstEntry: isFirstEntry, hue: getHue() },
			}),
		);
	}
}

// 初始化节日彩蛋
function initFestivalEasterEgg() {
	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", setupFestivalEasterEgg);
	} else {
		setupFestivalEasterEgg();
	}

	if (window?.swup?.hooks) {
		window.swup.hooks.on("page:view", setupFestivalEasterEgg);
	} else {
		document.addEventListener("swup:enable", () => {
			window.swup.hooks.on("page:view", setupFestivalEasterEgg);
		});
	}
}

initFestivalEasterEgg();

// 初始化 waves
function setupWaves() {
	if (window.wavesInitialized) return;

	const headerWaves = document.getElementById("header-waves");
	if (!headerWaves) return;

	const shouldEnable = siteConfig.appearance.fixed
		? siteConfig.appearance.waves?.enable
		: localStorage.getItem("wavesEnabled") !== null
			? localStorage.getItem("wavesEnabled") === "true"
			: siteConfig.appearance.waves?.enable;

	if (!shouldEnable) {
		headerWaves.style.display = "none";
	}

	const shouldPerformanceMode = siteConfig.appearance.fixed
		? siteConfig.appearance.waves?.performanceMode
		: localStorage.getItem("wavesPerformanceMode") !== null
			? localStorage.getItem("wavesPerformanceMode") === "true"
			: siteConfig.appearance.waves?.performanceMode;

	if (shouldPerformanceMode) {
		headerWaves.classList.add("waves-performance-mode");
	}

	window.wavesInitialized = true;
}

if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", setupWaves);
} else {
	setupWaves();
}

let fancyboxSelectors: string[] = [];
let Fancybox: typeof import("@fancyapps/ui").Fancybox | undefined;

function checkKatex() {
	if (document.querySelector(".katex")) {
		import("katex/dist/katex.css");
	}
}

// 初始化 fancybox
async function initFancybox() {
	const albumImagesSelector =
		".custom-md img, #post-cover img, .moment-images img";
	const albumLinksSelector = ".moment-images a[data-fancybox]";
	const singleFancyboxSelector = "[data-fancybox]:not(.moment-images a)";

	const hasImages =
		document.querySelector(albumImagesSelector) ||
		document.querySelector(albumLinksSelector) ||
		document.querySelector(singleFancyboxSelector);

	if (!hasImages) return;

	if (!Fancybox) {
		const mod = await import("@fancyapps/ui");
		Fancybox = mod.Fancybox;
	}

	cleanupFancybox();

	const commonConfig = {
		Thumbs: { autoStart: true, showOnStart: "yes" },
		Toolbar: {
			display: {
				left: ["infobar"],
				middle: [
					"zoomIn",
					"zoomOut",
					"toggle1to1",
					"rotateCCW",
					"rotateCW",
					"flipX",
					"flipY",
				],
				right: ["slideshow", "thumbs", "close"],
			},
		},
		animated: true,
		dragToClose: true,
		hideScrollbar: false,
		keyboard: {
			Escape: "close",
			Delete: "close",
			Backspace: "close",
			PageUp: "next",
			PageDown: "prev",
			ArrowUp: "next",
			ArrowDown: "prev",
			ArrowRight: "next",
			ArrowLeft: "prev",
		},
		fitToView: true,
		preload: 3,
		infinite: true,
		Panzoom: { maxScale: 3, minScale: 1 },
		caption: false,
	};

	Fancybox.bind(albumImagesSelector, {
		...commonConfig,
		groupAll: true,
		Carousel: {
			transition: "slide",
			preload: 2,
		},
	} as unknown as Partial<import("@fancyapps/ui").FancyboxOptions>);
	fancyboxSelectors.push(albumImagesSelector);

	Fancybox.bind(albumLinksSelector, {
		...commonConfig,
		source: (el: HTMLElement) => {
			return el.getAttribute("data-src") || el.getAttribute("href");
		},
	} as unknown as Partial<import("@fancyapps/ui").FancyboxOptions>);
	fancyboxSelectors.push(albumLinksSelector);

	Fancybox.bind(
		singleFancyboxSelector,
		commonConfig as unknown as Partial<import("@fancyapps/ui").FancyboxOptions>,
	);
	fancyboxSelectors.push(singleFancyboxSelector);
}

// 清理 fancybox
function cleanupFancybox() {
	if (!Fancybox) return;
	fancyboxSelectors.forEach((selector) => {
		Fancybox?.unbind(selector);
	});
	fancyboxSelectors = [];
}

let translateTimer: number | null = null;

// 初始化布局
const setup = () => {
	window.swup.hooks.on("link:click", () => {
		document.documentElement.style.setProperty("--content-delay", "0ms");

		if (bannerEnabled) {
			const navbar = document.getElementById("navbar-wrapper");
			if (navbar && document.body.classList.contains("lg:is-home")) {
				const threshold = window.innerHeight * (BANNER_HEIGHT / 100) - 88;
				if (document.documentElement.scrollTop >= threshold) {
					navbar.classList.add("navbar-hidden");
				}
			}
		}
	});

	window.swup.hooks.on("content:replace", () => {
		initFancybox();
		checkKatex();
		initCustomScrollbar();

		if (translateTimer) clearTimeout(translateTimer);
		translateTimer = setTimeout(() => {
			if (siteConfig.translate?.enable) {
				requestAnimationFrame(() => {
					void translationManager.refresh({
						root: document.body,
						reason: "swup-content-replace",
					});
				});
			}
		}, 0);

		const navbar = document.getElementById("navbar");
		if (navbar) {
			const transparentMode = navbar.getAttribute("data-transparent-mode");
			if (transparentMode === "semifull") {
				if (typeof window.initSemifullScrollDetection === "function") {
					window.initSemifullScrollDetection();
				}
			}
		}
	});

	window.swup.hooks.on("visit:start", (...args: unknown[]) => {
		const visit = args[0] as { to?: { url?: string } } | undefined;
		if (!visit) return;
		if (translateTimer) {
			clearTimeout(translateTimer);
			translateTimer = null;
		}
		cleanupFancybox();

		window.scrollTo({ top: 0, behavior: "smooth" });

		const bodyElement = document.querySelector("body");
		const isHomePage = pathsEqual(visit.to?.url ?? "", url("/"));
		if (bodyElement) {
			if (isHomePage) {
				bodyElement.classList.add("lg:is-home");
				bodyElement.setAttribute("data-is-home", "true");
			} else {
				bodyElement.classList.remove("lg:is-home");
				bodyElement.setAttribute("data-is-home", "false");
			}
		}

		const bannerTextOverlay = document.querySelector(".banner-text-overlay");
		if (bannerTextOverlay) {
			const wallpaperMode = localStorage.getItem("wallpaperMode") || "banner";
			const homeTextEnabled = getStoredHomeTextEnabled();
			const shouldShowBannerText =
				homeTextEnabled &&
				(wallpaperMode === "fullscreen-banner" || isHomePage);
			if (shouldShowBannerText) {
				bannerTextOverlay.classList.remove("banner-text-hidden");
			} else {
				bannerTextOverlay.classList.add("banner-text-hidden");
			}
		}

		const navbar = document.getElementById("navbar");
		if (navbar) {
			navbar.setAttribute("data-is-home", isHomePage.toString());
			const transparentMode = navbar.getAttribute("data-transparent-mode");
			if (transparentMode === "semifull") {
				if (typeof window.initSemifullScrollDetection === "function") {
					window.initSemifullScrollDetection();
				}
			}
		}

		const bannerWrapper = document.getElementById("banner-wrapper");
		const mainContentWrapper = document.querySelector(".absolute.w-full.z-30");

		if (bannerWrapper && mainContentWrapper) {
			if (isHomePage) {
				setTimeout(() => {
					bannerWrapper.classList.remove("mobile-hide-banner");
				}, 100);
				setTimeout(() => {
					mainContentWrapper.classList.remove("mobile-main-no-banner");
				}, 150);
			} else {
				bannerWrapper.classList.add("mobile-hide-banner");
				setTimeout(() => {
					mainContentWrapper.classList.add("mobile-main-no-banner");
				}, 100);
			}
		}

		const heightExtend = document.getElementById("page-height-extend");
		if (heightExtend) {
			heightExtend.classList.remove("hidden");
		}
	});

	window.swup.hooks.on("page:view", () => {
		document.dispatchEvent(
			new CustomEvent("swup:page:view", {
				detail: { url: window.location.pathname },
			}),
		);

		const heightExtend = document.getElementById("page-height-extend");
		if (heightExtend) {
			heightExtend.classList.remove("hidden");
		}

		const wallpaperMode = localStorage.getItem("wallpaperMode") || "banner";
		if (wallpaperMode !== "fullscreen-banner") {
			window.scrollTo({
				top: 0,
				behavior: "smooth",
			});
		}

		const storedTheme = localStorage.getItem("theme") || DEFAULT_THEME;
		let isDark: boolean;
		switch (storedTheme) {
			case DARK_MODE:
				isDark = true;
				break;
			case SYSTEM_MODE:
				isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
				break;
			default:
				isDark = false;
				break;
		}
		const expectedTheme = isDark ? "github-dark" : "github-light";

		const currentTheme = document.documentElement.getAttribute("data-theme");
		const hasDarkClass = document.documentElement.classList.contains("dark");

		if (currentTheme !== expectedTheme || hasDarkClass !== isDark) {
			requestAnimationFrame(() => {
				if (currentTheme !== expectedTheme) {
					document.documentElement.setAttribute("data-theme", expectedTheme);
				}
				if (hasDarkClass !== isDark) {
					if (isDark) {
						document.documentElement.classList.add("dark");
					} else {
						document.documentElement.classList.remove("dark");
					}
				}
			});
		}

		setTimeout(() => {
			if (document.getElementById("tcomment")) {
				const pageLoadedEvent = new CustomEvent("brightmoon:page:loaded", {
					detail: {
						path: window.location.pathname,
						timestamp: Date.now(),
					},
				});
				document.dispatchEvent(pageLoadedEvent);
				console.log(
					"Layout: Triggers brightmoon:page:loaded event, path:",
					window.location.pathname,
				);
			}
		}, 300);
	});

	window.swup.hooks.on("visit:end", () => {
		setTimeout(() => {
			const heightExtend = document.getElementById("page-height-extend");
			if (heightExtend) {
				heightExtend.classList.add("hidden");
			}
		}, 200);
	});
};

if (window?.swup?.hooks) {
	initFancybox();
	checkKatex();
	setup();
} else {
	document.addEventListener("swup:enable", setup);
	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", () => {
			initFancybox();
			checkKatex();
		});
	} else {
		initFancybox();
		checkKatex();
	}
}

const backToTopBtn = document.getElementById("back-to-top-btn");
const navbar = document.getElementById("navbar-wrapper");

function throttle<T extends (...args: never[]) => void>(
	func: T,
	limit: number,
): (...args: Parameters<T>) => void {
	let inThrottle: boolean;
	return function (this: unknown, ...args: Parameters<T>) {
		if (!inThrottle) {
			func.apply(this, args);
			inThrottle = true;
			setTimeout(() => (inThrottle = false), limit);
		}
	};
}

// 滚动函数
function scrollFunction() {
	const scrollTop = document.documentElement.scrollTop;
	const bannerHeight = window.innerHeight * (BANNER_HEIGHT / 100);

	const contentWrapper = document.getElementById("content-wrapper");
	let showBackToTopThreshold = bannerHeight + 100;

	if (contentWrapper) {
		const rect = contentWrapper.getBoundingClientRect();
		const absoluteTop = rect.top + scrollTop;
		showBackToTopThreshold = absoluteTop + window.innerHeight / 4;
	}

	requestAnimationFrame(() => {
		if (backToTopBtn) {
			if (scrollTop > showBackToTopThreshold) {
				backToTopBtn.classList.remove("hide");
			} else {
				backToTopBtn.classList.add("hide");
			}
		}

		if (bannerEnabled && navbar) {
			const isHome =
				document.body.classList.contains("lg:is-home") &&
				window.innerWidth >= 1024;
			const currentBannerHeight = isHome ? BANNER_HEIGHT_HOME : BANNER_HEIGHT;

			const threshold = window.innerHeight * (currentBannerHeight / 100) - 88;
			if (scrollTop >= threshold) {
				navbar.classList.add("navbar-hidden");
			} else {
				navbar.classList.remove("navbar-hidden");
			}
		}
	});
}

window.onscroll = throttle(scrollFunction, 16);

// 重置 banner 高度
window.onresize = () => {
	let offset = Math.floor(window.innerHeight * (BANNER_HEIGHT_EXTEND / 100));
	offset = offset - (offset % 4);
	document.documentElement.style.setProperty(
		"--banner-height-extend",
		`${offset}px`,
	);
};

if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", async () => {
		showBanner();
		try {
			await import("../utils/panel-manager");
			console.log("Panel manager initialized");
		} catch (error) {
			console.error("Failed to initialize panel manager:", error);
		}
	});
} else {
	showBanner();
	(async () => {
		try {
			await import("../utils/panel-manager");
			console.log("Panel manager initialized");
		} catch (error) {
			console.error("Failed to initialize panel manager:", error);
		}
	})();
}
