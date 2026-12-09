// 友情链接页面处理脚本
// 此脚本作为全局脚本加载，不受 Swup 页面切换影响

(() => {
	console.log("[Friends Global] Script loaded");

	// 使用全局变量存储状态
	if (typeof window.friendsPageState === "undefined") {
		window.friendsPageState = {
			initialized: false,
			eventListeners: [],
			mutationObserver: null,
		};
	}

	const state = window.friendsPageState as NonNullable<
		typeof window.friendsPageState
	>;

	// 初始化函数
	function initFriendsPage() {
		console.log("[Friends Global] initFriendsPage called");

		var searchInput = document.getElementById(
			"friend-search",
		) as HTMLInputElement | null;
		var friendsGrid = document.getElementById("friends-grid");
		var noResults = document.getElementById("no-results");

		// 如果关键元素不存在，直接返回
		if (!searchInput || !friendsGrid || !noResults) {
			return false;
		}

		const gridEl = friendsGrid;
		const emptyEl = noResults;

		var tagFilters = document.querySelectorAll(".filter-tag");
		var friendCards = document.querySelectorAll(".friend-card");
		var copyButtons = document.querySelectorAll(".copy-link-btn");

		console.log("[Friends Global] Found elements:", {
			cards: friendCards.length,
			filters: tagFilters.length,
			copyButtons: copyButtons.length,
		});

		// 清理旧的事件监听器
		if (state.eventListeners.length > 0) {
			console.log(
				"[Friends Global] Cleaning",
				state.eventListeners.length,
				"old listeners",
			);
			for (let i = 0; i < state.eventListeners.length; i++) {
				const listener = state.eventListeners[i];
				const element = listener[0];
				const type = listener[1];
				const handler = listener[2];
				if (element?.removeEventListener) {
					element.removeEventListener(type, handler);
				}
			}
			state.eventListeners = [];
		}

		var currentTag = "all";
		var searchTerm = "";

		// 过滤函数
		function filterFriends() {
			let visibleCount = 0;
			for (let i = 0; i < friendCards.length; i++) {
				const card = friendCards[i] as HTMLElement;
				const title = (card.getAttribute("data-title") || "").toLowerCase();
				const desc = (card.getAttribute("data-desc") || "").toLowerCase();
				const tags = card.getAttribute("data-tags") || "";

				const matchesSearch =
					!searchTerm ||
					title.indexOf(searchTerm) >= 0 ||
					desc.indexOf(searchTerm) >= 0;
				const matchesTag =
					currentTag === "all" || tags.split(",").indexOf(currentTag) >= 0;

				if (matchesSearch && matchesTag) {
					card.style.display = "";
					visibleCount++;
				} else {
					card.style.display = "none";
				}
			}

			if (visibleCount === 0) {
				emptyEl.classList.remove("hidden");
				gridEl.classList.add("hidden");
			} else {
				emptyEl.classList.add("hidden");
				gridEl.classList.remove("hidden");
			}
		}

		// 搜索功能
		var searchHandler = (e: Event) => {
			searchTerm = (e.target as HTMLInputElement).value.toLowerCase();
			filterFriends();
		};
		searchInput.addEventListener("input", searchHandler);
		state.eventListeners.push([searchInput, "input", searchHandler]);

		// 标签筛选
		for (let i = 0; i < tagFilters.length; i++) {
			((button: Element) => {
				const btn = button as HTMLElement;
				const clickHandler = () => {
					// 更新选中状态
					for (let j = 0; j < tagFilters.length; j++) {
						const b = tagFilters[j];
						b.classList.remove("active");
					}
					btn.classList.add("active");

					currentTag = btn.getAttribute("data-tag") || "all";
					filterFriends();
				};
				btn.addEventListener("click", clickHandler);
				state.eventListeners.push([btn, "click", clickHandler]);
			})(tagFilters[i]);
		}

		// 复制链接功能
		for (let i = 0; i < copyButtons.length; i++) {
			((button: Element) => {
				const btn = button as HTMLElement;
				const clickHandler = () => {
					const url = btn.getAttribute("data-url");
					if (!url) return;

					if (navigator.clipboard?.writeText) {
						navigator.clipboard
							.writeText(url)
							.then(() => {
								const copyIcon = btn.querySelector(
									".copy-icon",
								) as HTMLElement | null;
								const checkIcon = btn.querySelector(
									".check-icon",
								) as HTMLElement | null;
								if (copyIcon) copyIcon.style.display = "none";
								if (checkIcon) checkIcon.style.display = "block";
								btn.style.backgroundColor = "var(--success-color)";
								btn.style.color = "#fff";
								setTimeout(() => {
									if (copyIcon) copyIcon.style.display = "block";
									if (checkIcon) checkIcon.style.display = "none";
									btn.style.backgroundColor = "";
									btn.style.color = "";
								}, 2000);
							})
							.catch((err) => {
								console.error("[Friends Global] Copy failed:", err);
							});
					}
				};
				btn.addEventListener("click", clickHandler);
				state.eventListeners.push([btn, "click", clickHandler]);
			})(copyButtons[i]);
		}

		// 复制友链申请模板功能
		var copyTemplateBtn = document.getElementById("copy-template-btn");
		var templateCode = document.getElementById("friend-template-code");
		if (copyTemplateBtn && templateCode) {
			const btn = copyTemplateBtn;
			const codeEl = templateCode;
			const templateClickHandler = () => {
				var text = codeEl.textContent;
				if (!text) return;

				if (navigator.clipboard?.writeText) {
					navigator.clipboard
						.writeText(text)
						.then(() => {
							const copyIcon = btn.querySelector(
								".copy-icon",
							) as HTMLElement | null;
							const checkIcon = btn.querySelector(
								".check-icon",
							) as HTMLElement | null;
							if (copyIcon) copyIcon.style.display = "none";
							if (checkIcon) checkIcon.style.display = "block";
							btn.style.backgroundColor = "var(--success-color)";
							btn.style.color = "#fff";
							setTimeout(() => {
								if (copyIcon) copyIcon.style.display = "block";
								if (checkIcon) checkIcon.style.display = "none";
								btn.style.backgroundColor = "";
								btn.style.color = "";
							}, 2000);
						})
						.catch((err) => {
							console.error("[Friends Global] Copy template failed:", err);
						});
				}
			};
			btn.addEventListener("click", templateClickHandler);
			state.eventListeners.push([btn, "click", templateClickHandler]);
		}

		state.initialized = true;
		console.log(
			"[Friends Global] ✅ Initialization complete with",
			state.eventListeners.length,
			"listeners",
		);
		return true;
	}

	// 带重试的初始化
	function tryInit(retries?: number) {
		const count = retries ?? 0;
		if (initFriendsPage()) {
			console.log("[Friends Global] Init succeeded");
			return;
		}
		if (count < 5) {
			setTimeout(() => {
				tryInit(count + 1);
			}, 100);
		}
	}

	// MutationObserver 监听 DOM 变化
	function setupMutationObserver() {
		if (state.mutationObserver) {
			state.mutationObserver.disconnect();
		}

		state.mutationObserver = new MutationObserver((mutations) => {
			let shouldInit = false;
			for (let i = 0; i < mutations.length; i++) {
				const mutation = mutations[i];
				if (mutation.addedNodes && mutation.addedNodes.length > 0) {
					for (let j = 0; j < mutation.addedNodes.length; j++) {
						const node = mutation.addedNodes[j] as HTMLElement;
						if (node.nodeType === 1) {
							if (
								node.id === "friends-grid" ||
								node.id === "friend-search" ||
								node.querySelector?.("#friends-grid")
							) {
								shouldInit = true;
								break;
							}
						}
					}
				}
				if (shouldInit) break;
			}

			if (shouldInit) {
				console.log("[Friends Global] DOM mutation detected");
				state.initialized = false;
				setTimeout(() => {
					tryInit();
				}, 50);
			}
		});

		state.mutationObserver.observe(document.body, {
			childList: true,
			subtree: true,
		});
	}

	// 页面加载时初始化
	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", () => {
			console.log("[Friends Global] DOMContentLoaded");
			tryInit();
		});
	} else {
		tryInit();
	}

	// 启动 MutationObserver
	setupMutationObserver();

	// 监听所有可能的页面切换事件
	var events = [
		"swup:contentReplaced",
		"swup:pageView",
		"astro:page-load",
		"astro:after-swap",
	];

	for (let i = 0; i < events.length; i++) {
		((eventName: string) => {
			document.addEventListener(eventName, () => {
				console.log("[Friends Global] Event:", eventName);
				state.initialized = false;
				setTimeout(() => {
					tryInit();
				}, 100);
			});
		})(events[i]);
	}

	console.log("[Friends Global] All listeners registered");
})();

export {};
