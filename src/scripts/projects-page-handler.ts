// 项目页面筛选脚本
// 以经典脚本内联引用，Swup 每次切换页面后由 ScriptsPlugin 重新执行，确保事件正常绑定

(() => {
	// 初始化筛选功能
	function initProjectsFilter() {
		const filterBtns = document.querySelectorAll<HTMLElement>(
			"#projects-filter-tabs .filter-tag",
		);
		if (filterBtns.length === 0) {
			return false;
		}
		const projectCategories = document.querySelectorAll(".project-category");
		const featuredSection = document.getElementById("projects-featured");
		const contentWrapper = document.getElementById("projects-content");
		const emptyState = document.getElementById("projects-empty");

		filterBtns.forEach((btn) => {
			// 防止重复绑定
			if (!btn.dataset.filterBound) {
				btn.dataset.filterBound = "1";

				btn.addEventListener("click", () => {
					const filter = btn.getAttribute("data-filter");

					// 更新按钮状态
					filterBtns.forEach((b) => {
						b.classList.remove("active");
					});
					btn.classList.add("active");

					// 筛选项目分类，并统计可见分类数量
					let visibleCount = 0;
					projectCategories.forEach((category) => {
						const categoryType = category.getAttribute("data-category");
						if (filter === "all" || categoryType === filter) {
							category.classList.remove("hidden-category");
							visibleCount++;
						} else {
							category.classList.add("hidden-category");
						}
					});

					// 非"全部"时隐藏精选项目区域
					if (featuredSection) {
						if (filter === "all") {
							featuredSection.classList.remove("hidden-category");
							visibleCount++;
						} else {
							featuredSection.classList.add("hidden-category");
						}
					}

					// 无可见分类时显示空状态
					if (emptyState) {
						if (visibleCount === 0) {
							emptyState.classList.remove("hidden");
							contentWrapper?.classList.add("hidden");
						} else {
							emptyState.classList.add("hidden");
							contentWrapper?.classList.remove("hidden");
						}
					}
				});
			}
		});

		return true;
	}

	// 页面初始化
	const initProjectsPage = (() => {
		if (initProjectsFilter()) {
			return;
		}
		// 页面 DOM 尚未就绪时重试
		if (initProjectsPage.retryCount === undefined) {
			initProjectsPage.retryCount = 0;
		}
		if (initProjectsPage.retryCount < 5) {
			initProjectsPage.retryCount++;
			setTimeout(initProjectsPage, 100);
		}
	}) as (() => void) & { retryCount?: number };

	// DOM 就绪时执行（脚本位于页面底部，通常直接执行）
	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", initProjectsPage);
	} else {
		initProjectsPage();
	}

	document.addEventListener("astro:page-load", () => {
		initProjectsPage.retryCount = 0;
		initProjectsPage();
	});
	document.addEventListener("swup:page:view", () => {
		initProjectsPage.retryCount = 0;
		initProjectsPage();
	});
})();

export {};
