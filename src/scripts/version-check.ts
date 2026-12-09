/**
 * 版本更新检测模块
 */

// 版本更新检测哨兵值
const SENTINEL = "\uE000";

// 版本更新检测选项类型
interface VersionCheckOptions {
	currentVersion: string;
	versionCheckApiUrl: string;
	versionPrefixPattern: string;
	autoCheck: boolean;
	versionTranslations: Record<string, Record<string, string>>;
	configLang: string;
}

// 版本更新检测解析版本类型
interface ParsedVersion {
	parts: number[];
	pre: (number | string)[] | null;
}

// 版本更新检测资产类型
interface ReleaseAsset {
	name: string;
	browser_download_url: string;
}

// 版本更新检测结果类型
interface Release {
	draft: boolean;
	prerelease: boolean;
	tag_name: string;
	body?: string;
	html_url?: string;
	assets?: ReleaseAsset[];
	zipball_url?: string;
}

// 版本更新检测结果类型
type CheckResult =
	| {
			status: "newversion";
			updateTag: string;
			isBeta: boolean;
			updateBody: string;
			updateHtmlUrl: string;
			updateDownloadUrl: string;
	  }
	| { status: "uptodate" }
	| { status: "error" }
	| null;

let lastCheckResult: CheckResult = null;

// 版本更新检测小部件接口
interface VersionCheckWidget extends HTMLElement {
	_versionCheckFn?: () => void;
}

// 版本更新检测类
class VersionChecker {
	config: VersionCheckOptions;
	bodyFailedDialog: HTMLDialogElement | null;
	bodySuccessDialog: HTMLDialogElement | null;
	bodyNewDialog: HTMLDialogElement | null;

	// 构造函数
	constructor(options: Partial<VersionCheckOptions>) {
		this.config = {
			currentVersion: options.currentVersion || "",
			versionCheckApiUrl: options.versionCheckApiUrl || "",
			versionPrefixPattern: options.versionPrefixPattern || "^[vV]",
			autoCheck: options.autoCheck !== undefined ? options.autoCheck : false,
			versionTranslations: options.versionTranslations || {},
			configLang: options.configLang || "en",
		};
		this.bodyFailedDialog = null;
		this.bodySuccessDialog = null;
		this.bodyNewDialog = null;
		this.init();
	}

	// 版本更新检测解析版本
	parseVersion(v: string): ParsedVersion | null {
		const cleaned = v.replace(
			new RegExp(this.config.versionPrefixPattern, "i"),
			"",
		);
		const dashIdx = cleaned.indexOf("-");
		let preParts: (number | string)[] | null = null;
		let numericPart = cleaned;
		if (dashIdx > 0) {
			const preStr = cleaned.substring(dashIdx + 1);
			numericPart = cleaned.substring(0, dashIdx);
			preParts = preStr.split(".").map((p) => {
				const n = Number(p);
				return Number.isNaN(n) ? p : n;
			});
		}
		const parts = numericPart.split(".").map(Number);
		if (parts.length < 3) return null;
		for (let i = 0; i < parts.length; i++) {
			if (Number.isNaN(parts[i])) return null;
		}
		return { parts: parts, pre: preParts };
	}

	// 版本更新检测比较版本
	compareVersion(a: ParsedVersion | null, b: ParsedVersion | null): number {
		if (!a || !b) return 0;
		for (let i = 0; i < Math.max(a.parts.length, b.parts.length); i++) {
			const av = a.parts[i] || 0;
			const bv = b.parts[i] || 0;
			if (av > bv) return 1;
			if (av < bv) return -1;
		}
		if (!a.pre && !b.pre) return 0;
		if (!a.pre) return 1;
		if (!b.pre) return -1;
		for (let i = 0; i < Math.max(a.pre.length, b.pre.length); i++) {
			const ap = a.pre[i];
			const bp = b.pre[i];
			if (ap === undefined && bp === undefined) continue;
			if (ap === undefined) return -1;
			if (bp === undefined) return 1;
			const aIsNum = typeof ap === "number";
			const bIsNum = typeof bp === "number";
			if (aIsNum && bIsNum) {
				if (ap > bp) return 1;
				if (ap < bp) return -1;
			} else if (aIsNum) {
				return -1;
			} else if (bIsNum) {
				return 1;
			} else {
				if (ap > bp) return 1;
				if (ap < bp) return -1;
			}
		}
		return 0;
	}

	// 简单 Markdown 解析
	simpleMarkdown(md: string): string {
		if (!md) return "";
		let html = "";
		const codeBlocks: string[] = [];
		const processedMd = md.replace(/```[\s\S]*?```/g, (m) => {
			const idx = codeBlocks.length;
			let content = m.slice(3, -3);
			const firstNewline = content.indexOf("\n");
			let lang = "";
			if (firstNewline > 0 && !/\s/.test(content.substring(0, firstNewline))) {
				lang = content.substring(0, firstNewline).trim();
				content = content.substring(firstNewline + 1);
			} else if (firstNewline === 0) {
				content = content.substring(1);
			}
			const escaped = content
				.replace(/&/g, "&amp;")
				.replace(/</g, "&lt;")
				.replace(/>/g, "&gt;");
			codeBlocks.push(
				'<pre class="overflow-x-auto text-[0.85rem] leading-snug bg-black/5 dark:bg-white/5 rounded-lg p-2 my-1 text-(--btn-plain)"><code' +
					(lang ? ` class="language-${lang}"` : "") +
					">" +
					escaped +
					"</code></pre>",
			);
			return `${SENTINEL}CB${idx}${SENTINEL}`;
		});
		const lines = processedMd.split("\n");
		let i = 0;
		const cbPattern = new RegExp(`^${SENTINEL}CB(\\d+)${SENTINEL}$`);
		const cbTestPattern = new RegExp(`^${SENTINEL}CB`);
		while (i < lines.length) {
			const line = lines[i];
			const cbMatch = line.match(cbPattern);
			if (cbMatch) {
				html += codeBlocks[Number.parseInt(cbMatch[1], 10)];
				i++;
				continue;
			}
			const headingMatch = line.match(/^(#{1,6})\s+(.*)/);
			if (headingMatch) {
				const lvl = headingMatch[1].length;
				html +=
					"<h" +
					lvl +
					' class="text-[1rem] font-bold mt-3 mb-1 text-[#111827] dark:text-[#FFFFFF]">' +
					this.inlineFormat(headingMatch[2]) +
					"</h" +
					lvl +
					">";
				i++;
				continue;
			}
			const listMatch = line.match(/^(\s*)[-*]\s/);
			if (listMatch) {
				const baseIndent = listMatch[1].length;
				const items: Array<{ text: string; indent: number }> = [];
				while (i < lines.length) {
					const m = lines[i].match(/^(\s*)[-*]\s/);
					if (!m) break;
					const indent = m[1].length;
					if (indent < baseIndent) break;
					items.push({ text: lines[i].replace(/^\s*[-*]\s+/, ""), indent });
					i++;
				}
				html += this.buildNestedList(items, "ul");
				continue;
			}
			if (/^\d+\.\s/.test(line)) {
				const items: string[] = [];
				while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
					items.push(lines[i].replace(/^\d+\.\s+/, ""));
					i++;
				}
				html +=
					'<ol class="list-decimal pl-5 my-1 text-75 marker:text-(--primary) dark:marker:text-(--primary)">' +
					items.map((it) => `<li>${this.inlineFormat(it)}</li>`).join("") +
					"</ol>";
				continue;
			}
			if (line.trim() === "") {
				i++;
				continue;
			}
			const paraLines: string[] = [];
			while (
				i < lines.length &&
				lines[i].trim() !== "" &&
				!/^#{1,6}\s/.test(lines[i]) &&
				!/^[-*]\s/.test(lines[i]) &&
				!/^\d+\.\s/.test(lines[i]) &&
				!cbTestPattern.test(lines[i])
			) {
				paraLines.push(lines[i]);
				i++;
			}
			if (paraLines.length > 0)
				html +=
					'<p class="my-1">' +
					paraLines.map((line) => this.inlineFormat(line)).join("<br>") +
					"</p>";
		}
		return html;
	}

	// 内联格式化文本
	inlineFormat(text: string): string {
		return text
			.replace(/&/g, "&amp;")
			.replace(/</g, "&lt;")
			.replace(/>/g, "&gt;")
			.replace(
				/`([^`]+)`/g,
				'<code class="text-[0.85em] bg-(--inline-code-bg) text-(--inline-code-color) px-1 py-0.5 rounded-lg font-mono">$1</code>',
			)
			.replace(
				/\*\*(.+?)\*\*/g,
				'<strong class="text-[#111827] dark:text-[#FFFFFF]">$1</strong>',
			)
			.replace(/__(.+?)__/g, '<strong class="text-[#111827] dark:text-[#FFFFFF]">$1</strong>')
			.replace(/(?<!\*)\*([^*]+?)\*(?!\*)/g, "<em>$1</em>")
			.replace(/(?<!_)_([^_]+?)_(?!_)/g, "<em>$1</em>")
			.replace(/~~(.+?)~~/g, '<del class="opacity-50">$1</del>')
			.replace(
				/\[([^\]]+)\]\(([^)]+)\)/g,
				'<a href="$2" target="_blank" rel="noopener noreferrer" class="text-(--primary) font-medium underline decoration-(--link-underline) decoration-1 decoration-dashed underline-offset-4 hover:bg-(--btn-plain-bg-hover) hover:decoration-transparent">$1</a>',
			);
	}

	// 构建嵌套列表
	buildNestedList(
		items: Array<{ text: string; indent: number }>,
		tag: string,
	): string {
		let html = `<${tag} class="list-disc pl-5 my-1 text-[#374151] dark:text-[#D1D5DB] marker:text-(--primary) dark:marker:text-(--primary)">`;
		let idx = 0;
		while (idx < items.length) {
			const item = items[idx];
			const nextItems: Array<{ text: string; indent: number }> = [];
			let j = idx + 1;
			while (j < items.length && items[j].indent > item.indent) {
				nextItems.push(items[j]);
				j++;
			}
			if (nextItems.length > 0) {
				html += `<li>${this.inlineFormat(item.text)}${this.buildNestedList(nextItems, tag)}</li>`;
				idx = j;
			} else {
				html += `<li>${this.inlineFormat(item.text)}</li>`;
				idx++;
			}
		}
		html += `</${tag}>`;
		return html;
	}

	// 获取下载 URL
	getDownloadUrl(r: Release): string {
		if (r.assets && r.assets.length > 0) {
			let zipAsset: ReleaseAsset | null = null;
			for (let i = 0; i < r.assets.length; i++) {
				if (r.assets[i].name.endsWith(".zip")) {
					zipAsset = r.assets[i];
					break;
				}
			}
			return zipAsset
				? zipAsset.browser_download_url
				: r.assets[0].browser_download_url;
		}
		return r.zipball_url ?? "";
	}

	// 处理发布数据
	processReleaseData(releases: Release[]): Exclude<CheckResult, null> {
		let stable: Release | null = null;
		let pre: Release | null = null;
		for (let i = 0; i < releases.length; i++) {
			if (!releases[i].draft && !releases[i].prerelease && !stable)
				stable = releases[i];
			if (!releases[i].draft && releases[i].prerelease && !pre)
				pre = releases[i];
		}
		const curVer = this.parseVersion(this.config.currentVersion);
		let stableUpdate: { release: Release; ver: ParsedVersion } | null = null;
		let preUpdate: { release: Release; ver: ParsedVersion } | null = null;

		if (stable) {
			const stableVer = this.parseVersion(stable.tag_name);
			if (stableVer && this.compareVersion(stableVer, curVer) > 0) {
				stableUpdate = { release: stable, ver: stableVer };
			}
		}

		if (pre) {
			const preVer = this.parseVersion(pre.tag_name);
			if (preVer && this.compareVersion(preVer, curVer) > 0) {
				preUpdate = { release: pre, ver: preVer };
			}
		}

		let best: { rel: Release; isBeta: boolean } | null = null;
		if (stableUpdate && preUpdate) {
			best =
				this.compareVersion(preUpdate.ver, stableUpdate.ver) > 0
					? { rel: preUpdate.release, isBeta: true }
					: { rel: stableUpdate.release, isBeta: false };
		} else if (stableUpdate) {
			best = { rel: stableUpdate.release, isBeta: false };
		} else if (preUpdate) {
			best = { rel: preUpdate.release, isBeta: true };
		}

		if (best) {
			return {
				status: "newversion",
				updateTag: best.rel.tag_name,
				isBeta: best.isBeta,
				updateBody: best.rel.body || "",
				updateHtmlUrl: best.rel.html_url || "",
				updateDownloadUrl: this.getDownloadUrl(best.rel),
			};
		}

		return { status: "uptodate" };
	}

	// 获取当前语言
	getLang(): string {
		return window.__i18n ? window.__i18n.resolveLang() : this.config.configLang;
	}

	// 获取翻译
	getTr(key: string): string {
		const lang = this.getLang();
		return (
			this.config.versionTranslations[lang]?.[key] ||
			this.config.versionTranslations[this.config.configLang]?.[key] ||
			""
		);
	}

	// 显示对话框
	showDialog(dialog: HTMLDialogElement | null) {
		if (!dialog) return;
		dialog.showModal();
		requestAnimationFrame(() => {
			dialog.classList.add("dialog-show");
		});
	}

	// 隐藏对话框
	hideDialog(dialog: HTMLDialogElement | null) {
		if (!dialog) return;
		dialog.classList.remove("dialog-show");
		setTimeout(() => {
			dialog.close();
		}, 250);
	}

	// 设置对话框
	setupDialogs() {
		const allFailedDialogs = document.querySelectorAll<HTMLDialogElement>(
			".version-check-failed-dialog",
		);
		for (let d = 0; d < allFailedDialogs.length; d++) {
			if (d === 0) {
				this.bodyFailedDialog = allFailedDialogs[d];
				this.bodyFailedDialog.remove();
				document.body.appendChild(this.bodyFailedDialog);
			} else {
				allFailedDialogs[d].remove();
			}
		}

		// 设置成功对话框
		const allSuccessDialogs = document.querySelectorAll<HTMLDialogElement>(
			".version-check-success-dialog",
		);
		for (let d = 0; d < allSuccessDialogs.length; d++) {
			if (d === 0) {
				this.bodySuccessDialog = allSuccessDialogs[d];
				this.bodySuccessDialog.remove();
				document.body.appendChild(this.bodySuccessDialog);
			} else {
				allSuccessDialogs[d].remove();
			}
		}

		// 设置新版本对话框
		const allNewDialogs = document.querySelectorAll<HTMLDialogElement>(
			".version-check-new-dialog",
		);
		for (let d = 0; d < allNewDialogs.length; d++) {
			if (d === 0) {
				this.bodyNewDialog = allNewDialogs[d];
				this.bodyNewDialog.remove();
				document.body.appendChild(this.bodyNewDialog);
			} else {
				allNewDialogs[d].remove();
			}
		}
	}

	// 设置对话框事件监听器
	setupDialogEventListeners() {
		if (this.bodyFailedDialog) {
			const failedClose = this.bodyFailedDialog.querySelector(
				".version-check-failed-close",
			) as HTMLElement | null;
			const closeFailed = () => {
				this.hideDialog(this.bodyFailedDialog);
				lastCheckResult = null;
				this.resetAllWidgets();
			};
			if (failedClose) {
				failedClose.onclick = closeFailed;
			}
			this.bodyFailedDialog.onclick = (event) => {
				if (event.target === this.bodyFailedDialog) closeFailed();
			};
		}

		// 设置成功对话框事件监听器
		if (this.bodySuccessDialog) {
			const successClose = this.bodySuccessDialog.querySelector(
				".version-check-success-close",
			) as HTMLElement | null;
			const closeSuccess = () => {
				this.hideDialog(this.bodySuccessDialog);
				lastCheckResult = null;
				this.resetAllWidgets();
			};
			if (successClose) {
				successClose.onclick = closeSuccess;
			}
			this.bodySuccessDialog.onclick = (event) => {
				if (event.target === this.bodySuccessDialog) closeSuccess();
			};
		}

		// 设置新版本对话框事件监听器
		if (this.bodyNewDialog) {
			const newClose = this.bodyNewDialog.querySelector(
				".version-check-new-close",
			) as HTMLElement | null;
			if (newClose) {
				newClose.onclick = () => {
					this.hideDialog(this.bodyNewDialog);
					lastCheckResult = null;
					this.resetAllWidgets();
				};
			}
			this.bodyNewDialog.onclick = (event) => {
				if (event.target === this.bodyNewDialog) {
					this.hideDialog(this.bodyNewDialog);
					lastCheckResult = null;
					this.resetAllWidgets();
				}
			};
		}
	}

	// 重置所有小部件
	resetAllWidgets() {
		const widgets = document.querySelectorAll(".version-check-widget");
		for (let w = 0; w < widgets.length; w++) {
			const widget = widgets[w];
			const textEl = widget.querySelector(
				".version-check-text",
			) as HTMLElement | null;
			const btn = widget.querySelector(
				".version-check-btn",
			) as HTMLElement | null;
			const iconDefault = widget.querySelector(
				".icon-default",
			) as HTMLElement | null;
			const iconUpToDate = widget.querySelector(
				".icon-uptodate",
			) as HTMLElement | null;
			const iconNew = widget.querySelector(".icon-new") as HTMLElement | null;
			const iconError = widget.querySelector(
				".icon-error",
			) as HTMLElement | null;
			const dot = widget.querySelector(".version-dot") as HTMLElement | null;

			[iconDefault, iconUpToDate, iconNew, iconError].forEach((el) => {
				if (el) el.classList.add("hidden");
			});
			if (iconDefault) iconDefault.classList.remove("hidden");

			if (textEl) {
				textEl.setAttribute("data-i18n-key", "versionCheck");
				textEl.textContent = this.getTr("versionCheck");
			}
			if (btn) {
				btn.title = this.getTr("versionCheck");
				const widgetCast = widget as VersionCheckWidget;
				if (widgetCast._versionCheckFn) {
					btn.onclick = widgetCast._versionCheckFn;
				}
			}
			if (dot) dot.classList.add("hidden");
		}
	}

	// 设置所有小部件
	setupWidgets() {
		const self = this;
		const widgets = document.querySelectorAll(".version-check-widget");
		for (let w = 0; w < widgets.length; w++) {
			((widget) => {
				const btn = widget.querySelector(
					".version-check-btn",
				) as HTMLElement | null;
				const textEl = widget.querySelector(
					".version-check-text",
				) as HTMLElement | null;
				const iconDefault = widget.querySelector(
					".icon-default",
				) as HTMLElement | null;
				const iconUpToDate = widget.querySelector(
					".icon-uptodate",
				) as HTMLElement | null;
				const iconNew = widget.querySelector(".icon-new") as HTMLElement | null;
				const iconError = widget.querySelector(
					".icon-error",
				) as HTMLElement | null;
				const dot = widget.querySelector(".version-dot") as HTMLElement | null;

				function showIcon(iconEl: HTMLElement | null) {
					[iconDefault, iconUpToDate, iconNew, iconError].forEach((el) => {
						if (el) el.classList.add("hidden");
					});
					if (iconEl) iconEl.classList.remove("hidden");
				}

				function restoreLastCheckResult() {
					if (!lastCheckResult) return;
					if (lastCheckResult.status === "newversion") {
						textElEl.setAttribute("data-i18n-key", "versionNewVersion");
						textElEl.textContent = self.getTr("versionNewVersion");
						btnEl.title = self.getTr("versionNewVersion");
						showIcon(iconNew);
						if (dot) dot.classList.remove("hidden");
						btnEl.onclick = () => {
							if (!self.bodyNewDialog) return;
							const titleEl = self.bodyNewDialog.querySelector(
								".version-new-dialog-title",
							) as HTMLElement | null;
							const bodyEl = self.bodyNewDialog.querySelector(
								".version-new-dialog-body",
							) as HTMLElement | null;
							const downloadLink = self.bodyNewDialog.querySelector(
								".version-check-new-download",
							) as HTMLElement | null;
							const githubLink = self.bodyNewDialog.querySelector(
								".version-check-new-github",
							) as HTMLElement | null;
							const newTagEl = self.bodyNewDialog.querySelector(
								".version-new-tag",
							) as HTMLElement | null;
							const preBadgeEl = self.bodyNewDialog.querySelector(
								".version-pre-badge",
							) as HTMLElement | null;
							if (titleEl)
								titleEl.textContent = self.getTr("versionNewVersion");
							if (newTagEl)
								newTagEl.textContent = `BrightMoon ${(lastCheckResult as Extract<CheckResult, { status: "newversion" }>).updateTag}`;
							if (preBadgeEl) {
								if (
									(
										lastCheckResult as Extract<
											CheckResult,
											{ status: "newversion" }
										>
									).isBeta
								) {
									preBadgeEl.classList.remove("hidden");
								} else {
									preBadgeEl.classList.add("hidden");
								}
							}
							const nc = lastCheckResult as Extract<
								CheckResult,
								{ status: "newversion" }
							>;
							if (bodyEl)
								bodyEl.innerHTML =
									self.simpleMarkdown(nc.updateBody) ||
									`<p>${self.getTr("versionNewVersion")}</p>`;
							if (downloadLink)
								downloadLink.onclick = () => {
									window.open(
										nc.updateDownloadUrl || nc.updateHtmlUrl,
										"_blank",
										"noopener,noreferrer",
									);
								};
							if (githubLink) {
								(githubLink as HTMLAnchorElement).href = nc.updateHtmlUrl;
							}
							self.showDialog(self.bodyNewDialog);
							if (window.translationManager?.isActive()) {
								setTimeout(() => {
									const t = window.translate;
									const el = self.bodyNewDialog;
									if (t?.execute && el) {
										t.execute([el]);
									}
								}, 300);
							}
						};
					} else if (lastCheckResult.status === "uptodate") {
						textElEl.setAttribute("data-i18n-key", "versionLatest");
						textElEl.textContent = self.getTr("versionLatest");
						btnEl.title = self.getTr("versionLatest");
						showIcon(iconUpToDate);
						btnEl.onclick = () => {
							self.showDialog(self.bodySuccessDialog);
						};
					} else if (lastCheckResult.status === "error") {
						textElEl.setAttribute("data-i18n-key", "versionCheckError");
						textElEl.textContent = self.getTr("versionCheckError");
						btnEl.title = self.getTr("versionCheckFailedTitle");
						showIcon(iconError);
						btnEl.onclick = () => {
							self.showDialog(self.bodyFailedDialog);
						};
					}
				}

				let checking = false;

				// 检查更新
				function checkForUpdates() {
					if (checking) return;
					checking = true;

					if (!self.config.versionCheckApiUrl) {
						textElEl.setAttribute("data-i18n-key", "versionCheckError");
						textElEl.textContent = self.getTr("versionCheckError");
						btnEl.title = self.getTr("versionCheckFailedTitle");
						showIcon(iconError);
						btnEl.onclick = () => {
							self.showDialog(self.bodyFailedDialog);
						};
						checking = false;
						return;
					}

					textElEl.setAttribute("data-i18n-key", "versionChecking");
					textElEl.textContent = self.getTr("versionChecking");
					showIcon(iconDefault);

					fetch(self.config.versionCheckApiUrl, {
						headers: { Accept: "application/vnd.github.v3+json" },
					})
						.then((resp) => {
							if (!resp.ok) throw new Error("API request failed");
							return resp.json();
						})
						.then((releases) => {
							if (!Array.isArray(releases) || releases.length === 0)
								throw new Error("No releases");
							const result = self.processReleaseData(releases as Release[]);
							lastCheckResult = result;

							if (result.status === "newversion") {
								const newResult = result;
								textElEl.setAttribute("data-i18n-key", "versionNewVersion");
								textElEl.textContent = self.getTr("versionNewVersion");
								btnEl.title = self.getTr("versionNewVersion");
								showIcon(iconNew);
								if (dot) dot.classList.remove("hidden");

								btnEl.onclick = () => {
									if (!self.bodyNewDialog) return;
									const titleEl = self.bodyNewDialog.querySelector(
										".version-new-dialog-title",
									) as HTMLElement | null;
									const bodyEl = self.bodyNewDialog.querySelector(
										".version-new-dialog-body",
									) as HTMLElement | null;
									const downloadLink = self.bodyNewDialog.querySelector(
										".version-check-new-download",
									) as HTMLElement | null;
									const githubLink = self.bodyNewDialog.querySelector(
										".version-check-new-github",
									) as HTMLElement | null;
									const newTagEl = self.bodyNewDialog.querySelector(
										".version-new-tag",
									) as HTMLElement | null;
									const preBadgeEl = self.bodyNewDialog.querySelector(
										".version-pre-badge",
									) as HTMLElement | null;
									if (titleEl)
										titleEl.textContent = self.getTr("versionNewVersion");
									if (newTagEl) newTagEl.textContent = newResult.updateTag;
									if (preBadgeEl) {
										if (newResult.isBeta) {
											preBadgeEl.classList.remove("hidden");
										} else {
											preBadgeEl.classList.add("hidden");
										}
									}
									if (bodyEl)
										bodyEl.innerHTML =
											self.simpleMarkdown(newResult.updateBody) ||
											`<p>${self.getTr("versionNewVersion")}</p>`;
									if (downloadLink)
										downloadLink.onclick = () => {
											window.open(
												newResult.updateDownloadUrl || newResult.updateHtmlUrl,
												"_blank",
												"noopener,noreferrer",
											);
										};
									if (githubLink) {
										(githubLink as HTMLAnchorElement).href =
											newResult.updateHtmlUrl;
									}
									self.showDialog(self.bodyNewDialog);
									if (window.translationManager?.isActive()) {
										setTimeout(() => {
											const t = window.translate;
											const el = self.bodyNewDialog;
											if (t?.execute && el) {
												t.execute([el]);
											}
										}, 300);
									}
								};
							} else {
								textElEl.setAttribute("data-i18n-key", "versionLatest");
								textElEl.textContent = self.getTr("versionLatest");
								btnEl.title = self.getTr("versionLatest");
								showIcon(iconUpToDate);

								btnEl.onclick = () => {
									self.showDialog(self.bodySuccessDialog);
								};
							}
						})
						.catch(() => {
							lastCheckResult = { status: "error" };
							textElEl.setAttribute("data-i18n-key", "versionCheckError");
							textElEl.textContent = self.getTr("versionCheckError");
							btnEl.title = self.getTr("versionCheckFailedTitle");
							showIcon(iconError);

							btnEl.onclick = () => {
								self.showDialog(self.bodyFailedDialog);
							};
						})
						.finally(() => {
							checking = false;
						});
				}

				if (!btn || !textEl) return;

				const btnEl = btn;
				const textElEl = textEl;

				const widgetCast = widget as VersionCheckWidget;
				widgetCast._versionCheckFn = checkForUpdates;
				btn.onclick = checkForUpdates;
				restoreLastCheckResult();

				if (self.config.autoCheck && self.config.versionCheckApiUrl) {
					setTimeout(() => {
						checkForUpdates();
					}, 500);
				}
			})(widgets[w]);
		}
	}

	// 注册版本检查渲染器
	registerVersionCheckRenderer() {
		const self = this;
		function renderer() {
			const allWidgets = document.querySelectorAll(".version-check-widget");
			for (let i = 0; i < allWidgets.length; i++) {
				const textEl = allWidgets[i].querySelector(
					".version-check-text",
				) as HTMLElement | null;
				const btn = allWidgets[i].querySelector(
					".version-check-btn",
				) as HTMLElement | null;
				if (textEl) {
					const key = textEl.getAttribute("data-i18n-key");
					if (key === "versionCheckError" && btn) {
						textEl.textContent = self.getTr("versionCheckError");
						btn.title = self.getTr("versionCheckFailedTitle");
					} else if (key) {
						textEl.textContent = self.getTr(key);
						if (btn) btn.title = self.getTr(key);
					}
				}
			}
		}

		if (!window.translationManager) return;
		window.translationManager.onRefresh("versionCheck", renderer);
	}

	// 初始化版本检查器
	init() {
		if (document.readyState === "loading") {
			document.addEventListener("DOMContentLoaded", () => {
				this.setupDialogs();
				this.setupDialogEventListeners();
				this.setupWidgets();
				this.registerVersionCheckRenderer();
				this.reinitializeOnSwupContentReplace();
			});
		} else {
			this.setupDialogs();
			this.setupDialogEventListeners();
			this.setupWidgets();
			this.registerVersionCheckRenderer();
			this.reinitializeOnSwupContentReplace();
		}
		document.addEventListener(
			"translation-manager:ready",
			() => {
				this.registerVersionCheckRenderer();
			},
			{ once: true },
		);
	}

	// 尝试自动检查更新
	tryAutoCheck() {
		if (!this.config.autoCheck) return;
		if (!this.config.versionCheckApiUrl) return;
		const btn = document.querySelector(
			".version-check-btn",
		) as HTMLElement | null;
		if (btn) {
			setTimeout(() => {
				btn.click();
			}, 500);
		}
	}

	// 在 Swup 内容替换时重新初始化版本检查器
	reinitializeOnSwupContentReplace() {
		if (typeof window !== "undefined" && window.swup && window.swup.hooks) {
			window.swup.hooks.on("content:replace", () => {
				setTimeout(() => {
					this.setupDialogs();
					this.setupDialogEventListeners();
					this.setupWidgets();
					this.registerVersionCheckRenderer();
				}, 0);
			});
		}
		document.addEventListener("astro:page-load", () => {
			this.setupDialogs();
			this.setupDialogEventListeners();
			this.setupWidgets();
			this.registerVersionCheckRenderer();
		});
	}
}

// 导出 VersionChecker 类
export default VersionChecker;
