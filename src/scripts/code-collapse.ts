/**
 * 代码块折叠脚本 - 自动折叠超长代码块，支持展开/收起切换
 */

// 代码块折叠脚本类
class CodeBlockCollapser {
	processedBlocks: WeakSet<Element>;
	observer: MutationObserver | null;
	themeObserver: MutationObserver | null;
	isThemeChanging: boolean;
	debug: boolean;
	_swupPageViewHandler: (() => void) | null;
	_themeOptimizerReadyHandler: (() => void) | null;

	// 构造函数
	constructor() {
		this.processedBlocks = new WeakSet();
		this.observer = null;
		this.themeObserver = null;
		this.isThemeChanging = false;
		this.debug = false;
		this._swupPageViewHandler = null;
		this._themeOptimizerReadyHandler = null;
		this.init();
	}

	// 日志记录函数
	log(...args: unknown[]): void {
		if (this.debug) {
			console.log("[CodeBlockCollapser]", ...args);
		}
	}

	// 初始化函数
	init(): void {
		this.log("Initializing...");
		if (document.readyState === "loading") {
			document.addEventListener("DOMContentLoaded", () => {
				this.log("DOMContentLoaded - setting up code blocks");
				this.setupCodeBlocks();
			});
		} else {
			this.log("Document already loaded - setting up code blocks");
			this.setupCodeBlocks();
		}
		this.observePageChanges();
		this.setupThemeChangeListener();
		this.setupThemeOptimizerSync();
	}

	// 设置主题优化器同步函数
	setupThemeOptimizerSync(): void {
		if (this._themeOptimizerReadyHandler) {
			document.removeEventListener(
				"themeOptimizerReady",
				this._themeOptimizerReadyHandler,
			);
		}
		if (this._swupPageViewHandler) {
			document.removeEventListener("swup:pageView", this._swupPageViewHandler);
		}

		this.syncWithThemeOptimizer();

		this._themeOptimizerReadyHandler = () => {
			this.log("Theme optimizer ready, syncing code block behavior");
			this.syncWithThemeOptimizer();
		};
		document.addEventListener(
			"themeOptimizerReady",
			this._themeOptimizerReadyHandler,
		);

		this._swupPageViewHandler = () => {
			setTimeout(() => {
				this.syncWithThemeOptimizer();
			}, 150);
		};
		document.addEventListener("swup:pageView", this._swupPageViewHandler);
	}

	// 同步主题优化器函数
	syncWithThemeOptimizer(): void {
		if (window.themeOptimizer) {
			const shouldHideDuringTransition =
				window.themeOptimizer.hideCodeBlocksDuringTransition;

			const codeBlocks = document.querySelectorAll(".expressive-code");
			codeBlocks.forEach((block) => {
				if (shouldHideDuringTransition) {
					block.classList.add("hide-during-transition");
				} else {
					block.classList.remove("hide-during-transition");
				}
			});

			this.log(
				`Synced with theme optimizer: hide code blocks during transition = ${shouldHideDuringTransition}`,
			);
		} else {
			const codeBlocks = document.querySelectorAll(".expressive-code");
			codeBlocks.forEach((block) => {
				block.classList.add("hide-during-transition");
			});

			this.log("Theme optimizer not available, applied default behavior");
		}
	}

	// 设置主题监听器函数
	setupThemeChangeListener(): void {
		if (this.themeObserver) {
			this.themeObserver.disconnect();
		}

		// 监听主题变化
		this.themeObserver = new MutationObserver((mutations) => {
			for (const mutation of mutations) {
				if (
					mutation.type === "attributes" &&
					(mutation.attributeName === "class" ||
						mutation.attributeName === "data-theme")
				) {
					const isTransitioning = document.documentElement.classList.contains(
						"is-theme-transitioning",
					);

					if (isTransitioning && !this.isThemeChanging) {
						this.isThemeChanging = true;

						if (this.observer) {
							this.observer.disconnect();
						}

						document
							.querySelectorAll<HTMLElement>(".expressive-code")
							.forEach((block) => {
								block.style.transition = "none";
							});
					} else if (!isTransitioning && this.isThemeChanging) {
						this.isThemeChanging = false;

						requestAnimationFrame(() => {
							document
								.querySelectorAll<HTMLElement>(".expressive-code")
								.forEach((block) => {
									block.style.transition = "";
								});

							setTimeout(() => {
								this.observePageChanges();
							}, 50);
						});
					}
					break;
				}
			}
		});

		this.themeObserver.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ["class", "data-theme"],
		});
	}

	// 设置代码块函数
	setupCodeBlocks(): void {
		requestAnimationFrame(() => {
			const codeBlocks = document.querySelectorAll(".expressive-code");
			this.log(`Found ${codeBlocks.length} code blocks to process`);

			codeBlocks.forEach((codeBlock, index) => {
				if (!this.processedBlocks.has(codeBlock)) {
					this.log(`Enhancing code block ${index + 1}`);
					this.enhanceCodeBlock(codeBlock);
					this.processedBlocks.add(codeBlock);
				} else {
					this.log(`Code block ${index + 1} already processed`);
				}
			});
		});
	}

	// 代码块增强函数
	enhanceCodeBlock(codeBlock: Element): void {
		const frame = codeBlock.querySelector(".frame");
		if (!frame) {
			this.log("No frame found in code block, skipping");
			return;
		}

		if (frame.classList.contains("has-title")) {
			this.log("Code block has title, skipping collapse feature");
			return;
		}

		this.log("Adding collapse feature to code block");
		codeBlock.classList.add("collapsible", "expanded");

		const toggleBtn = this.createToggleButton();
		frame.appendChild(toggleBtn);

		this.bindToggleEvents(codeBlock, toggleBtn);
	}

	// 创建折叠/展开按钮函数
	createToggleButton(): HTMLButtonElement {
		const button = document.createElement("button");
		button.className = "collapse-toggle-btn";
		button.type = "button";
		button.setAttribute("aria-label", "折叠/展开代码块");

		button.innerHTML =
			document.getElementById("js-icon-collapse-toggle")?.innerHTML ?? "";

		return button;
	}

	// 绑定折叠/展开事件函数
	bindToggleEvents(codeBlock: Element, button: HTMLButtonElement): void {
		button.addEventListener("click", (e) => {
			e.preventDefault();
			e.stopPropagation();
			this.toggleCollapse(codeBlock);
		});

		button.addEventListener("keydown", (e) => {
			if (e.key === "Enter" || e.key === " ") {
				e.preventDefault();
				this.toggleCollapse(codeBlock);
			}
		});
	}

	// 切换折叠/展开状态函数
	toggleCollapse(codeBlock: Element): void {
		const isCollapsed = codeBlock.classList.contains("collapsed");

		requestAnimationFrame(() => {
			if (isCollapsed) {
				codeBlock.classList.remove("collapsed");
				codeBlock.classList.add("expanded");
			} else {
				codeBlock.classList.remove("expanded");
				codeBlock.classList.add("collapsed");
			}
		});

		const event = new CustomEvent("codeBlockToggle", {
			detail: { collapsed: !isCollapsed, element: codeBlock },
		});
		document.dispatchEvent(event);
	}

	// 监听页面变化函数
	observePageChanges(): void {
		if (this.isThemeChanging) return;

		if (this.observer) {
			this.observer.disconnect();
		}

		let debounceTimer: number | null = null;

		this.observer = new MutationObserver((mutations) => {
			if (this.isThemeChanging) return;

			let shouldReinit = false;

			for (const mutation of mutations) {
				if (mutation.type === "childList" && mutation.addedNodes.length > 0) {
					for (const node of mutation.addedNodes) {
						if (node.nodeType === Node.ELEMENT_NODE) {
							const el = node as Element;
							if (
								el.classList.contains("expressive-code") ||
								(el.getElementsByClassName &&
									el.getElementsByClassName("expressive-code").length > 0)
							) {
								shouldReinit = true;
								break;
							}
						}
					}
				}
				if (shouldReinit) break;
			}

			if (shouldReinit) {
				clearTimeout(debounceTimer ?? undefined);
				debounceTimer = window.setTimeout(() => this.setupCodeBlocks(), 30);
			}
		});

		this.observer.observe(document.body, {
			childList: true,
			subtree: true,
		});
	}

	// 销毁函数
	destroy(): void {
		if (this.observer) {
			this.observer.disconnect();
			this.observer = null;
		}
		if (this.themeObserver) {
			this.themeObserver.disconnect();
			this.themeObserver = null;
		}
		if (this._themeOptimizerReadyHandler) {
			document.removeEventListener(
				"themeOptimizerReady",
				this._themeOptimizerReadyHandler,
			);
			this._themeOptimizerReadyHandler = null;
		}
		if (this._swupPageViewHandler) {
			document.removeEventListener("swup:pageView", this._swupPageViewHandler);
			this._swupPageViewHandler = null;
		}
		this.processedBlocks = new WeakSet();
	}

	// 折叠所有代码块函数
	collapseAll(): void {
		const allBlocks = document.querySelectorAll(".expressive-code.expanded");
		allBlocks.forEach((block) => {
			this.toggleCollapse(block);
		});
	}

	// 展开所有代码块函数
	expandAll(): void {
		const allBlocks = document.querySelectorAll(".expressive-code.collapsed");
		allBlocks.forEach((block) => {
			this.toggleCollapse(block);
		});
	}
}

// 代码块折叠器实例
const codeBlockCollapser: CodeBlockCollapser = new CodeBlockCollapser();

// 暴露代码块折叠器实例
window.CodeBlockCollapser = CodeBlockCollapser;
window.codeBlockCollapser = codeBlockCollapser;

// 设置 Swup 钩子函数
function setupSwupHooks(): boolean {
	if (window.swup) {
		codeBlockCollapser.log("Setting up Swup hooks");

		window.swup.hooks.on("page:view", () => {
			codeBlockCollapser.log(
				"Swup page:view event - reinitializing code blocks",
			);
			codeBlockCollapser.processedBlocks = new WeakSet();
			setTimeout(() => {
				codeBlockCollapser.setupCodeBlocks();
			}, 100);
		});

		window.swup.hooks.on("content:replace", () => {
			codeBlockCollapser.log(
				"Swup content:replace event - preparing for reinitialization",
			);
			codeBlockCollapser.processedBlocks = new WeakSet();
			setTimeout(() => {
				codeBlockCollapser.setupCodeBlocks();
			}, 50);
		});

		return true;
	}
	return false;
}

// 初始化 Swup 钩子
if (!setupSwupHooks()) {
	codeBlockCollapser.log("Swup not ready, waiting for initialization");

	document.addEventListener("swup:enable", () => {
		codeBlockCollapser.log("Swup enabled, setting up hooks");
		setupSwupHooks();
	});

	const retryInterval = setInterval(() => {
		if (setupSwupHooks()) {
			codeBlockCollapser.log("Swup hooks set up successfully via retry");
			clearInterval(retryInterval);
		}
	}, 100);

	setTimeout(() => {
		clearInterval(retryInterval);
	}, 2000);
}
