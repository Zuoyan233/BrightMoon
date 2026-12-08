/**
 * 日期工具函数 - 提供国际化日期格式化
 */

import { siteConfig } from "../config";
import { getLocaleFromConfig } from "./language-utils";

// 将日期格式化为 YYYY-MM-DD 字符串
export function formatDateToYYYYMMDD(date: Date): string {
	return date.toISOString().substring(0, 10);
}

// 国际化日期格式化函数
export function formatDateI18n(
	dateString: string,
	options: Intl.DateTimeFormatOptions = {
		year: "numeric",
		month: "long",
		day: "numeric",
	},
): string {
	const date = new Date(dateString);
	const lang = siteConfig.lang || "en";

	const locale = getLocaleFromConfig(lang);
	return date.toLocaleDateString(locale, options);
}
