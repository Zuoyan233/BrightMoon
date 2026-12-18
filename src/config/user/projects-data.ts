import type { ProjectsDataConfig } from "../../types/config";

// 项目数据用户配置
export const userProjectsDataConfig: Partial<ProjectsDataConfig> = {
	items: [
		{
			id: "BrightMoon", // 项目唯一标识
			title: "BrightMoon", // 项目名称
			description:
				"Modern static blog theme with distinctive anime-style features. Powered by Astro framework.", // 项目描述
			image: "", // 项目封面图路径
			category: "web", // 项目分类：web=网站，mobile=移动端，desktop=桌面端，other=其他
			techStack: ["Astro", "TypeScript", "Tailwind CSS", "MongoDB", "Svelte"], // 技术栈列表
			status: "completed", // 项目状态：completed=已完成，in-progress=进行中，planned=计划中
			sourceCode: "https://github.com/Zuoyan233", // 源码仓库地址
			visitUrl: "https://github.com/Zuoyan233/BrightMoon", // 项目访问链接
			featured: true, // 是否为精选项目
		},
	],
};
