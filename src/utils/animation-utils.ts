/**
 * 动画工具类 - Swup 页面切换动画协调 + GPU 层自动清理 + 内容重播
 */

export class AnimationManager {
	private static instance: AnimationManager;
	private initialized = false;
	private gpuCleanupRegistered = false;

	static getInstance(): AnimationManager {
		if (!AnimationManager.instance) {
			AnimationManager.instance = new AnimationManager();
		}
		return AnimationManager.instance;
	}

	/**
	 * 初始化动画系统
	 */
	init(): void {
		if (this.initialized) return;
		this.initialized = true;
		this.setupSwupIntegration();
		this.setupGPUCleanup();
		console.log("Animation Manager initialized successfully");
	}

	/**
	 * 注册全局 GPU 层自动清理
	 */
	private setupGPUCleanup(): void {
		if (this.gpuCleanupRegistered) return;
		this.gpuCleanupRegistered = true;

		const cleanupTargets = ".onload-animation";

		// animationend: 处理 CSS animation
		document.addEventListener(
			"animationend",
			(e: Event) => {
				const target = e.target as HTMLElement;
				// 只处理目标自身匹配的元素，避免子元素动画冒泡误标父容器
				if (target?.matches(cleanupTargets)) {
					target.classList.add("animation-complete");
				}
			},
			{ passive: true },
		);

		// transitionend 目前无匹配元素（onload-animation 是 CSS animation），保留以防复用
		document.addEventListener(
			"transitionend",
			(e: Event) => {
				const target = e.target as HTMLElement;
				if (
					target?.matches(cleanupTargets) &&
					e instanceof TransitionEvent &&
					(e.propertyName === "transform" || e.propertyName === "opacity")
				) {
					target.classList.add("animation-complete");
				}
			},
			{ passive: true },
		);
	}

	/**
	 * 设置 Swup 集成
	 */
	private setupSwupIntegration(): void {
		if (typeof window === "undefined") return;

		const registerHooks = () => {
			const swup = window.swup;
			if (!swup) return;

			// 内容替换后重新初始化动画
			swup.hooks.on("content:replace", () => {
				setTimeout(() => {
					this.initializePageAnimations();
				}, 50);
			});
		};

		if (window.swup) {
			registerHooks();
		} else {
			// Swup 由 @swup/astro 异步初始化，未就绪时等待启用事件
			document.addEventListener("swup:enable", registerHooks, {
				once: true,
			});
		}
	}

	/**
	 * 初始化页面动画（Swup 内容替换后调用）
	 */
	private initializePageAnimations(): void {
		// 只重播 swup 容器内的元素，避免 #navbar 等容器外元素闪烁
		const animatedElements = document.querySelectorAll<HTMLElement>(
			"#swup-container .onload-animation",
		);

		// Phase 1: 批量移除动画状态，清理 GPU 层标记
		for (const el of animatedElements) {
			el.classList.remove("animation-complete");
			el.style.animation = "none";
		}

		// Phase 2: 双帧 RAF，让浏览器在帧间隙自然完成布局，然后恢复动画
		requestAnimationFrame(() => {
			requestAnimationFrame(() => {
				for (const el of animatedElements) {
					el.style.animation = "";
				}
			});
		});
	}
}

// 导出单例实例
export const animationManager: AnimationManager =
	AnimationManager.getInstance();

// 自动初始化
if (typeof window !== "undefined") {
	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", () => {
			animationManager.init();
		});
	} else {
		animationManager.init();
	}
}
