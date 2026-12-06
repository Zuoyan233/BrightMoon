import type { AlbumsDataConfig } from "../../types/config";

// 相册元数据用户配置
export const userAlbumsDataConfig: Partial<AlbumsDataConfig> = {
	albums: {
		// 示例：本地相册，对应 public/images/albums/AcgExample/ 文件夹
		AcgExample: {
			title: "Some lovely pictures", // 相册标题，默认使用文件夹名
			hidden: false, // 是否隐藏相册
			description: "The world is vast, and you have to go explore it.", // 相册描述
			date: "2025-08-01", // 相册日期（格式：YYYY-MM-DD）
			location: "Bilibili", // 拍摄地点
			tags: ["Kawai", "Cute", "Moe"], // 相册标签
			layout: "masonry", // 布局方式："grid" 或 "masonry"
			columns: 3, // 网格布局列数（2-4）
		},
		// 示例：外链相册 + 隐藏相册，无需本地文件夹
		HiddenExternalExample: {
			mode: "external", // 相册模式："external" 表示图片全部来自外链
			hidden: true, // 隐藏相册
			title: "外链相册与隐藏相册示例",
			description: "这是一个使用外链图片的隐藏相册示例，所有图片都来自外部链接",
			date: "2025-08-28",
			location: "网络",
			tags: ["外链", "示例", "测试", "隐藏"],
			layout: "masonry", 
			columns: 3,
			cover: "https://picsum.photos/800/600?random=1", // 封面图片 URL（外链模式必需）
			photos: [
				// 外链照片列表（外链模式必需，至少提供 src 字段）
				{
					id: "external-1", // 照片唯一标识，可选
					src: "https://picsum.photos/800/600?random=2", // 照片 URL（必需）
					alt: "随机图片 1", // 图片替代文本，可选
					title: "美丽的风景", // 照片标题，可选
					description: "这是一张来自外链的美丽风景图片", // 照片详细描述，可选
					tags: ["风景", "自然"], // 照片标签，可选
					width: 800, // 照片宽度（像素），可选
					height: 600, // 照片高度（像素），可选
				},
			],
		},
	},
};
