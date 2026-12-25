import type { VersionCheckConfig } from "../../types/config";

export const userVersionCheckConfig: Partial<VersionCheckConfig> = {
	enable: true, // 启用版本检查功能
	logo: "/assets/home/home.webp", // 版本弹窗中展示的站点 Logo 图片路径
	autoCheck: true, // 自动检查更新
	apiUrl:
		"https://api.github.com/repos/Zuoyan233/BrightMoon/releases?per_page=5", // GitHub Releases API 地址
	versionPrefixPattern: "^v", // 版本号前缀匹配正则
};
