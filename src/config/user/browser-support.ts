import type { BrowserSupportConfig } from "../../types/config";

export const userBrowserSupportConfig: Partial<BrowserSupportConfig> = {
	enable: true, // 启用浏览器内核检测
	logo: "/assets/home/home.webp", // 站点 Logo 图片路径
	minVersions: {
		chrome: 111, // Chrome 最低内核版本号
		firefox: 128, // Firefox 最低内核版本号
		safari: 15.4, // Safari 最低内核版本号
	},
};
