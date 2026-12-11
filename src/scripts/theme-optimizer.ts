/**
 * 主题切换综合性能优化器
 */

// 隐藏元素接口
interface HiddenElement {
	element: HTMLElement;
	originalVisibility: string;
}

// 合成元素接口
interface CompositedElement {
	element: HTMLElement;
	original: string;
}

// 主题优化器类
class ThemeOptimizer {
	visibleBlocks: Set<Element>;
	pendingThemeUpdate: string | null;
	codeBlockObserver: IntersectionObserver | null;
	hideCodeBlocksDuringTransition: boolean;
	isOptimizing: boolean;
	heavySelectors: string[];
	tempStyleSheet: HTMLStyleElement | null = null;
	useViewTransition = false;
	hiddenElements: HiddenElement[] | null = null;
	compositedElements: CompositedElement[] | null = null;

	// 构造函数
	constructor() {
		this.visibleBlocks = new Set();
		this.pendingThemeUpdate = null;
		this.codeBlockObserver = null;

		this.hideCodeBlocksDuringTransition = true;
		this.initFromConfig();

		this.isOptimizing = false;
		this.heavySelectors = [
			".float-panel",
			"#navbar",
			".music-player",
			"#nav-menu-panel",
			"#search-panel",
			".dropdown-content",
			".widget",
			".post-card",
			".custom-md",
		];

		this.init();
	}

	// 初始化主题优化器
	init(): void {
		this.initFromConfig();
		this.initCodeBlockOptimization();
		this.interceptThemeSwitch();
		this.applyCodeBlockTransitionBehavior();
		this.setupSwupHooks();

		document.dispatchEvent(new CustomEvent("themeOptimizerReady"));
	}

	// 设置 Swup 钩子
	setupSwupHooks(): void {
		const setupHooks = () => {
			if (window.swup) {
				window.swup.hooks.on("page:view", () => {
					setTimeout(() => {
						this.observeCodeBlocks();
						this.applyCodeBlockTransitionBehavior();
					}, 100);
				});

				window.swup.hooks.on("content:replace", () => {
					setTimeout(() => {
						this.applyCodeBlockTransitionBehavior();
						this.forceApplyThemeTransitionStyles();
					}, 50);
				});

				return true;
			}
			return false;
		};

		if (!setupHooks()) {
			document.addEventListener("swup:enable", () => {
				setupHooks();
			});

			const retryInterval = setInterval(() => {
				if (setupHooks()) {
					clearInterval(retryInterval);
				}
			}, 100);

			setTimeout(() => {
				clearInterval(retryInterval);
			}, 2000);
		}
	}

	// 强制应用主题过渡样式
	forceApplyThemeTransitionStyles(): void {
		const codeBlocks =
			document.querySelectorAll<HTMLElement>(".expressive-code");

		const isTransitioning = document.documentElement.classList.contains(
			"is-theme-transitioning",
		);

		codeBlocks.forEach((block) => {
			if (this.hideCodeBlocksDuringTransition) {
				block.classList.add("hide-during-transition");
			} else {
				block.classList.remove("hide-during-transition");
			}
		});

		if (isTransitioning) {
			if (codeBlocks.length > 0) {
				void codeBlocks[0].parentElement?.offsetHeight;
			}
			codeBlocks.forEach((block) => {
				if (block.classList.contains("hide-during-transition")) {
					block.style.setProperty("content-visibility", "hidden", "important");
					block.style.setProperty("opacity", "0.99", "important");
				}
			});
		} else {
			codeBlocks.forEach((block) => {
				block.style.removeProperty("content-visibility");
				block.style.removeProperty("opacity");
			});
		}
	}

	// 从配置中初始化主题优化器
	initFromConfig(): void {
		try {
			const configCarrier = document.getElementById("config-carrier");
			if (
				configCarrier &&
				configCarrier.dataset.hideCodeBlocksDuringTransition !== undefined
			) {
				this.hideCodeBlocksDuringTransition =
					configCarrier.dataset.hideCodeBlocksDuringTransition === "true";
			}
		} catch {
			this.hideCodeBlocksDuringTransition = true;
		}
	}

	// 应用代码块过渡行为
	applyCodeBlockTransitionBehavior(): void {
		const codeBlocks = document.querySelectorAll(".expressive-code");

		codeBlocks.forEach((block) => {
			if (this.hideCodeBlocksDuringTransition) {
				block.classList.add("hide-during-transition");
			} else {
				block.classList.remove("hide-during-transition");
			}
		});

		this.updateTempStyleSheet();
	}

	// 更新临时样式表
	updateTempStyleSheet(): void {
		if (this.tempStyleSheet) {
			let content = this.tempStyleSheet.textContent ?? "";

			const hideRule = `.is-theme-transitioning .expressive-code {
        content-visibility: hidden !important;
        opacity: 0.99;
      }`;

			const showRule = `.is-theme-transitioning .expressive-code:not(.hide-during-transition) {
        content-visibility: visible !important;
        opacity: 1 !important;
      }`;

			if (!content.includes(".is-theme-transitioning .expressive-code")) {
				content += `\n${hideRule}\n${showRule}`;
				this.tempStyleSheet.textContent = content;
			}
		}
	}

	// 初始化代码块优化
	initCodeBlockOptimization(): void {
		this.codeBlockObserver = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						this.visibleBlocks.add(entry.target);
						if (this.pendingThemeUpdate) {
							this.applyThemeToBlock(entry.target, this.pendingThemeUpdate);
						}
					} else {
						this.visibleBlocks.delete(entry.target);
					}
				});
			},
			{
				rootMargin: "50px 0px",
				threshold: 0.01,
			},
		);

		// 初始化时观察所有代码块
		this.observeCodeBlocks();

		// 设置主题切换监听器
		this.setupThemeListener();

		// 监听 Swup 页面视图事件
		if (window.swup) {
			window.swup.hooks.on("page:view", () => {
				setTimeout(() => this.observeCodeBlocks(), 100);
			});
		}
	}

	// 观察所有代码块
	observeCodeBlocks(): void {
		this.visibleBlocks.clear();

		requestAnimationFrame(() => {
			const codeBlocks = document.querySelectorAll(".expressive-code");
			codeBlocks.forEach((block) => {
				this.codeBlockObserver?.observe(block);

				if (this.hideCodeBlocksDuringTransition) {
					block.classList.add("hide-during-transition");
				} else {
					block.classList.remove("hide-during-transition");
				}
			});
		});
	}

	// 设置主题切换监听器
	setupThemeListener(): void {
		const themeObserver = new MutationObserver((mutations) => {
			for (const mutation of mutations) {
				if (
					mutation.type === "attributes" &&
					mutation.attributeName === "data-theme"
				) {
					const newTheme = document.documentElement.getAttribute("data-theme");
					this.handleThemeChange(newTheme);
					break;
				}
			}
		});

		// 监听主题切换事件
		themeObserver.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ["data-theme"],
		});
	}

	// 处理主题切换事件
	handleThemeChange(newTheme: string | null): void {
		this.pendingThemeUpdate = newTheme;

		const visibleBlocksArray = Array.from(this.visibleBlocks);

		if (visibleBlocksArray.length === 0) return;

		this.batchUpdateBlocks(visibleBlocksArray, newTheme);
	}

	// 批量更新代码块主题
	batchUpdateBlocks(blocks: Element[], theme: string | null): void {
		const batchSize = 3;
		let currentIndex = 0;

		const processBatch = () => {
			const batch = blocks.slice(currentIndex, currentIndex + batchSize);

			requestAnimationFrame(() => {
				batch.forEach((block) => {
					this.applyThemeToBlock(block, theme);
				});

				currentIndex += batchSize;

				if (currentIndex < blocks.length) {
					setTimeout(processBatch, 0);
				}
			});
		};

		processBatch();
	}

	// 应用主题到代码块
	applyThemeToBlock(block: Element, theme: string | null): void {
		if (theme !== null) {
			(block as HTMLElement).dataset.themeUpdated = theme;
		} else {
			delete (block as HTMLElement).dataset.themeUpdated;
		}
	}

	// 拦截主题切换
	interceptThemeSwitch(): void {
		const observer = new MutationObserver((mutations) => {
			for (const mutation of mutations) {
				if (
					mutation.type === "attributes" &&
					mutation.attributeName === "class" &&
					mutation.target === document.documentElement
				) {
					const classList = document.documentElement.classList;
					const isTransitioning = classList.contains("is-theme-transitioning");
					const useViewTransition = classList.contains("use-view-transition");

					if (isTransitioning && !this.isOptimizing) {
						this.optimizeThemeSwitch(useViewTransition);
					} else if (!isTransitioning && this.isOptimizing) {
						this.restoreAfterThemeSwitch(useViewTransition);
					}
				}
			}
		});

		// 监听主题切换事件
		observer.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ["class"],
		});
	}

	// 优化主题切换
	optimizeThemeSwitch(useViewTransition = false): void {
		this.isOptimizing = true;
		this.useViewTransition = useViewTransition;

		if (useViewTransition) {
			return;
		}

		this.disableHeavyAnimations();
		this.hideOffscreenHeavyElements();
		this.forceCompositing();
	}

	// 禁用重型元素的过渡和动画
	disableHeavyAnimations(): void {
		if (!this.tempStyleSheet) {
			this.tempStyleSheet = document.createElement("style");
			this.tempStyleSheet.id = "theme-optimizer-temp";
			document.head.appendChild(this.tempStyleSheet);
		}

		this.tempStyleSheet.textContent = `
      /* 临时禁用重型元素的过渡和动画 */
      .is-theme-transitioning .float-panel:not(.float-panel-closed),
      .is-theme-transitioning .music-player,
      .is-theme-transitioning .widget,
      .is-theme-transitioning .post-card,
      .is-theme-transitioning #navbar *,
      .is-theme-transitioning .dropdown-content,
      .is-theme-transitioning .custom-md * {
        transition: none !important;
        animation: none !important;
      }
      
      /* 强制隔离渲染上下文 */
      .is-theme-transitioning .float-panel,
      .is-theme-transitioning .post-card,
      .is-theme-transitioning .widget {
        contain: layout style paint !important;
      }
      
      /* 隐藏装饰性元素 */
      .is-theme-transitioning .gradient-overlay,
      .is-theme-transitioning .decoration,
      .is-theme-transitioning .animation-element {
        visibility: hidden !important;
      }
      
      /* 在主题切换期间临时隐藏代码块以提升性能 */
      /* 这个行为可以通过配置文件中的 expressiveCodeConfig.hideDuringThemeTransition 控制 */
      .is-theme-transitioning .expressive-code {
        content-visibility: hidden !important;
        /* 避免闪烁 */
        opacity: 0.99;
      }
      
      /* 当禁用隐藏代码块功能时（通过JavaScript动态控制） */
      .is-theme-transitioning .expressive-code:not(.hide-during-transition) {
        /* 保持代码块可见，但禁用过渡效果 */
        content-visibility: visible !important;
        opacity: 1 !important;
      }
      
      /* 确保打开的TOC面板在主题切换期间保持可点击 */
      .is-theme-transitioning .float-panel:not(.float-panel-closed) {
        pointer-events: auto !important;
      }
    `;
	}

	// 隐藏离屏重型元素
	hideOffscreenHeavyElements(): void {
		const viewportHeight = window.innerHeight;
		const scrollTop = window.scrollY;

		this.hiddenElements = [];

		this.heavySelectors.forEach((selector) => {
			const elements = document.querySelectorAll<HTMLElement>(selector);
			elements.forEach((element) => {
				const rect = element.getBoundingClientRect();
				const elementTop = rect.top + scrollTop;
				const elementBottom = elementTop + rect.height;

				if (
					elementBottom < scrollTop - 200 ||
					elementTop > scrollTop + viewportHeight + 200
				) {
					const originalVisibility = element.style.contentVisibility;
					element.style.contentVisibility = "hidden";
					this.hiddenElements?.push({ element, originalVisibility });
				}
			});
		});
	}

	// 强制合成层
	forceCompositing(): void {
		const criticalElements = document.querySelectorAll<HTMLElement>(`
      .expressive-code,
      .post-card,
      .widget,
      #navbar
    `);

		this.compositedElements = [];

		criticalElements.forEach((element) => {
			const original = element.style.transform;
			element.style.transform = "translateZ(0)";
			element.style.willChange = "transform";

			this.compositedElements?.push({ element, original });
		});
	}

	// 恢复主题切换后的状态
	restoreAfterThemeSwitch(useViewTransition = false): void {
		this.isOptimizing = false;

		if (useViewTransition) {
			this.useViewTransition = false;
			return;
		}

		requestAnimationFrame(() => {
			requestAnimationFrame(() => {
				if (this.tempStyleSheet?.parentNode) {
					this.tempStyleSheet.remove();
					this.tempStyleSheet = null;
				}

				if (this.hiddenElements) {
					this.hiddenElements.forEach(({ element, originalVisibility }) => {
						element.style.contentVisibility = originalVisibility || "";
					});
					this.hiddenElements = null;
				}

				if (this.compositedElements) {
					this.compositedElements.forEach(({ element, original }) => {
						element.style.transform = original || "";
						element.style.willChange = "";
					});
					this.compositedElements = null;
				}
			});
		});
	}

	// 销毁主题优化器
	destroy(): void {
		if (this.codeBlockObserver) {
			this.codeBlockObserver.disconnect();
		}
		this.visibleBlocks.clear();
	}
}

// 创建主题优化器实例
const themeOptimizer: ThemeOptimizer = new ThemeOptimizer();

// 暴露主题优化器实例
window.themeOptimizer = themeOptimizer;
