import type {
	DARK_MODE,
	LIGHT_MODE,
	SYSTEM_MODE,
	WALLPAPER_BANNER,
	WALLPAPER_FULLSCREEN,
	WALLPAPER_FULLSCREEN_BANNER,
	WALLPAPER_NONE,
} from "../constants/constants";
import type { Photo } from "./album";

export type SiteConfig = {
	title: string; // 站点标题
	subtitle: string; // 站点副标题
	siteURL: string; // 站点URL，以斜杠结尾，例如：https://www.example.com/
	keywords?: string[]; // 站点关键词，用于生成 <meta name="keywords">
	siteStats: {
		siteStartDate?: string; // 站点起始日期，用于计算运行天数
		dynamicEnable?: boolean; // 启用动态更新站点统计和时间段显示
		enable12HourClock?: boolean; // 启用12小时制
	};

	timeZone: // 时区偏移量，-12 到 +12
		| -12
		| -11
		| -10
		| -9
		| -8
		| -7
		| -6
		| -5
		| -4
		| -3
		| -2
		| -1
		| 0
		| 1
		| 2
		| 3
		| 4
		| 5
		| 6
		| 7
		| 8
		| 9
		| 10
		| 11
		| 12;

	lang: "en" | "zh_CN" | "zh_TW" | "ja" | "ko" | "de" | "fr" | "ru"; // 站点语言

	appearance: {
		hue: number; // 主题色色相值
		fixed: boolean; // 是否固定色相（不允许用户调整）
		// 水波纹效果配置
		waves?: {
			enable: boolean; // 是否启用水波纹效果
			performanceMode?: boolean; // 性能模式：减少动画复杂度
		};
		// 壁纸模式配置
		wallpaperMode: {
			defaultMode: "banner" | "fullscreen" | "fullscreen-banner" | "none"; // 默认壁纸模式：banner=顶部横幅，fullscreen=全屏壁纸，fullscreen-banner=全屏横幅，none=无壁纸
			defaultBannerPosition?: "top" | "center" | "bottom"; // 默认横幅位置（banner 与 fullscreen-banner 模式时生效，支持桌面端、平板端与移动端）：top=顶部对齐，center=居中，bottom=底部对齐
			defaultFullscreenPosition?: "top" | "center" | "bottom"; // 默认壁纸位置（全屏壁纸时生效，支持桌面端、平板端与移动端）：top=顶部对齐，center=居中，bottom=底部对齐
			defaultOpacity?: number; // 默认壁纸透明度，0-1之间（全屏壁纸时生效）
			defaultBlur?: number; // 默认背景模糊程度，单位px（全屏壁纸时生效）
			defaultCardOpacity?: number; // 默认卡片透明度，0-1之间（全屏壁纸时生效）
			showModeSwitchOnMobile?: "off" | "mobile" | "desktop" | "both"; // 整体布局方案切换按钮显示设置：off=隐藏，mobile=仅移动端，desktop=仅桌面端，both=全部显示
		};
		// 文章列表布局配置
		postListLayout: {
			defaultMode: "list" | "grid"; // 默认布局模式：list=列表模式，grid=网格模式
			allowSwitch: boolean; // 是否允许用户切换布局
		};
		// 导航栏透明模式
		navbar?: {
			transparentMode?: "semi" | "full" | "semifull"; // 导航栏透明模式："semi" 半透明加圆角，"full" 完全透明，"semifull" 动态透明
			frostedBlur?: number; // 导航栏及弹出面板的毛玻璃模糊强度，有效值：0-40
		};
	};

	translate?: {
		enable: boolean; // 是否启用翻译功能
		service?: string; // 翻译服务类型
		defaultLanguage?: string; // 根据站点语言自动设置默认翻译语言
		showSelectTag?: boolean; // 是否显示语言选择下拉框
		autoDiscriminate?: boolean; // 是否自动识别用户语言
		ignoreClasses?: string[]; // 忽略翻译的CSS类名
		ignoreTags?: string[]; // 忽略翻译的HTML标签
	};

	// 特色页面开关配置
	featurePages: {
		anime: boolean; // 番剧页面开关
		diary: boolean; // 日记页面开关
		friends: boolean; // 友链页面开关
		projects: boolean; // 项目页面开关
		skills: boolean; // 技能页面开关
		timeline: boolean; // 时间线页面开关
		albums: boolean; // 相册页面开关
		devices: boolean; // 设备页面开关
		feedback: boolean; // 反馈页面开关
		sponsors: boolean; // 赞助页面开关
	};

	// 顶栏标题配置
	navbarTitle?: {
		mode?: "text-icon" | "logo"; // 显示模式："text-icon" 显示图标+文本，"logo" 仅显示Logo
		text: string; // 顶栏标题文本
		icon?: string; // 顶栏标题图标路径
		logo?: string; // 网站Logo图片路径
	};

	// 页面自动缩放配置
	pageScaling?: {
		enable: boolean; // 是否开启自动缩放
		targetWidth?: number; // 目标宽度，低于此宽度时开始缩放
	};

	// 添加字体配置
	font: {
		fontFamily: string; // 字体名称（用于 CSS font-family）
		fontWeight?: string | number; // 字体粗细
		localFonts: string[]; // 源字体文件（public/assets/font/ 下，支持 TTF / OTF / WOFF / WOFF2），构建后 Web 字体路径自动推导
		enableCompress: boolean; // 是否启用字体分块
	};

	// 番剧页面配置（整合 bangumi、bilibili 配置）
	anime?: {
		mode?: "bangumi" | "local" | "bilibili"; // 番剧页面模式
		// Bangumi 配置
		bangumi?: {
			userId?: string; // Bangumi用户ID
			fetchOnDev?: boolean; // 是否在开发环境下获取 Bangumi 数据
		};
		// Bilibili 配置
		bilibili?: {
			vmId?: string; // Bilibili用户ID (vmid)
			fetchOnDev?: boolean; // 是否在开发环境下获取 Bilibili 数据
			SESSDATA?: string; // Bilibili SESSDATA（可选，用于获取进度信息）
			coverMirror?: string; // 封面图片镜像源（可选，默认为空字符串）
			useWebp?: boolean; // 是否使用WebP格式（默认 true）
		};
	};

	// 顶部加载条配置
	progressBar?: {
		enable: boolean; // 是否启用顶部加载条
		fadeDuration?: number; // 加载完成后淡出时长（毫秒），默认 400
	};

	// Cookie 隐私协议配置
	cookieConsent?: {
		enable: boolean; // true=显示协议弹窗，false=关闭弹窗且默认同意所有权限
	};

	// 标签样式配置
	tagStyle?: {
		useNewStyle?: boolean; // 是否使用新样式（悬停高亮样式）还是旧样式（外框常亮样式）
	};

	banner: {
		src:
			| string
			| string[]
			| {
					desktop?: string | string[];
					mobile?: string | string[];
			  }; // 支持单个图片、图片数组或分别设置桌面端和移动端图片
		carousel?: {
			enable: boolean; // 是否启用轮播
			interval: number; // 轮播间隔时间（秒）
		};
		imageApi?: {
			enable: boolean; // 是否启用图片API
			url: string; // API地址，返回每行一个图片链接的文本
		};
		homeText?: {
			enable: boolean; // 是否在首页显示自定义文字
			title?: string; // 主标题
			subtitle?: string | string[]; // 副标题，支持单个字符串或字符串数组
			typewriter?: {
				enable: boolean; // 是否启用打字机效果
				speed: number; // 打字速度（毫秒）
				deleteSpeed: number; // 删除速度（毫秒）
				pauseTime: number; // 完整显示后的暂停时间（毫秒）
			};
			festivalEasterEgg?: {
				enable: boolean; // 是否启用节日彩蛋
				forceFestivalMode?: boolean; // 节日时强制切换到全屏横幅模式、启用樱花飘落特效并更改主题色色相
				dates: {
					date?: string; // 日期，格式 MM-DD 或 MM-DD~MM-DD（日期范围）
					startDate?: string; // 起始日期，格式 YYYY-MM-DD，用于周年/生日递进计算，同时提取月日进行匹配
					title?: string; // 节日横幅主标题，支持 {years} 占位符
					subtitle?: string | string[]; // 节日横幅副标题
					imageSrc?: string; // 自定义飘落图片路径，不设置则使用默认的 /assets/falling/festivalEasterEgg.png
				}[];
			};
		};
		credit: {
			enable: boolean; // 是否显示图片来源信息
			text: string; // 来源文本
			url?: string; // 来源链接
		};
	};

	fullscreenWallpaper: FullscreenWallpaperConfig; // 全屏壁纸配置

	breadcrumb: {
		enable: boolean; // 是否启用面包屑导航
	};

	toc: {
		enable: boolean; // 是否启用目录
		responsive?: {
			// 响应式目录配置
			mobile: "float"; // 手机端模式
			tablet: "float" | "sidebar"; // 平板端模式
			desktop: "float" | "sidebar"; // 桌面端模式
		};
		depth: 1 | 2 | 3; // 目录深度，1=仅h1，2=h1+h2，3=h1+h2+h3
		useJapaneseBadge?: boolean; // 使用日语假名标记（あいうえお...）代替数字
	};
	showCoverInContent: boolean; // 控制文章封面在文章内容页显示的开关
	generateOgImages: boolean; // 是否自动生成Open Graph图片
	favicon: Favicon[]; // 网站图标配置列表
	showLastModified: boolean; // 控制"上次编辑"卡片显示的开关
	thirdPartyAnalytics?: ThirdPartyAnalyticsConfig; // 第三方统计配置
	ads?: AdsConfig; // 广告配置
};

export type Favicon = {
	src: string; // 图标文件路径
	theme?: "light" | "dark"; // 适用的主题模式，light=浅色模式，dark=暗色模式
	sizes?: string; // 图标尺寸，例如 "32x32"
};

export enum LinkPreset {
	Home = 0, // 首页
	Archive = 1, // 归档
	About = 2, // 关于
	Friends = 3, // 友链
	Anime = 4, // 番剧
	Diary = 5, // 日记
	Albums = 6, // 相册
	Projects = 7, // 项目
	Skills = 8, // 技能
	Timeline = 9, // 时间线
	Sponsors = 10, // 赞助
	Devices = 11, // 设备
	Feedback = 12, // 反馈
	RSS = 13, // RSS 订阅
	Atom = 14, // Atom 订阅
}

export type NavBarLink = {
	name: string; // 菜单项名称
	url: string; // 菜单项链接
	external?: boolean; // 是否为外部链接（新窗口打开）
	icon?: string; // 菜单项图标
	children?: (NavBarLink | LinkPreset)[]; // 支持子菜单，可以是NavBarLink或LinkPreset
};

export type NavBarConfig = {
	links: (NavBarLink | LinkPreset)[]; // 导航栏链接列表
};

export type ProfileConfig = {
	avatar?: string; // 头像图片路径
	name: string; // 昵称
	bio?: string; // 个人简介
	links: {
		// 社交链接列表
		name: string; // 链接名称
		url: string; // 链接地址
		icon: string; // 链接图标
	}[];
	typewriter?: {
		enable: boolean; // 是否启用打字机效果
		speed?: number; // 打字速度（毫秒）
	};
};

export type LicenseConfig = {
	enable: boolean; // 是否启用文章许可声明
	name: string; // 许可证名称，例如："CC BY-NC-SA 4.0"
	url: string; // 许可证链接地址
};

// Permalink 配置
export type PermalinkConfig = {
	enable: boolean; // 是否启用全局 permalink 功能
	/**
	 * permalink 格式模板
	 * 支持的占位符：
	 * - %year% : 4位年份 (2024)
	 * - %monthnum% : 2位月份 (01-12)
	 * - %day% : 2位日期 (01-31)
	 * - %hour% : 2位小时 (00-23)
	 * - %minute% : 2位分钟 (00-59)
	 * - %second% : 2位秒数 (00-59)
	 * - %post_id% : 文章序号（按发布时间升序排列）
	 * - %postname% : 文章文件名（slug）
	 * - %category% : 分类名（无分类时为 "uncategorized"）
	 *
	 * 示例：
	 * - "%year%-%monthnum%-%postname%" => "2024-12-my-post"
	 * - "%post_id%-%postname%" => "42-my-post"
	 * - "%category%-%postname%" => "tech-my-post"
	 *
	 * 注意：不支持斜杠 "/"，所有生成的链接都在根目录下
	 */
	format: string;
};

// 评论配置
export type CommentConfig = {
	enable: boolean; // 是否启用评论功能
	twikoo?: TwikooConfig;
};

type TwikooConfig = {
	envId: string; // Twikoo API 地址
	region?: string; // 环境地域，例如 "ap-shanghai"
	lang?: string; // 语言代码，例如 "zh-CN"
};

export type LIGHT_DARK_MODE =
	// 亮色/暗色模式类型
	typeof LIGHT_MODE | typeof DARK_MODE | typeof SYSTEM_MODE;

export type WALLPAPER_MODE =
	// 壁纸模式类型
	| typeof WALLPAPER_BANNER
	| typeof WALLPAPER_FULLSCREEN
	| typeof WALLPAPER_FULLSCREEN_BANNER
	| typeof WALLPAPER_NONE;

export type BlogPostData = {
	body: string; // 文章正文内容
	title: string; // 文章标题
	published: Date; // 发布日期
	description: string; // 文章描述/摘要
	tags: string[]; // 文章标签列表
	draft?: boolean; // 是否为草稿
	image?: string; // 文章封面图片路径
	category?: string; // 文章分类
	pinned?: boolean; // 是否置顶
	prevTitle?: string; // 上一篇文章标题
	prevSlug?: string; // 上一篇文章slug
	nextTitle?: string; // 下一篇文章标题
	nextSlug?: string; // 下一篇文章slug
};

export type ExpressiveCodeConfig = {
	theme: string; // 代码高亮主题名称
	hideDuringThemeTransition?: boolean; // 是否在主题切换时隐藏代码块
};

export type DailyQuoteConfig = {
	mode: "per-day" | "per-refresh"; // "per-day" 每天固定一条，"per-refresh" 每次刷新随机一条
	quotes: {
		text: string; // 语句内容
		author?: string; // 作者
	}[];
};

export type AnnouncementConfig = {
	// enable属性已移除，现在通过sidebarLayoutConfig统一控制
	title?: string; // 公告栏标题
	content: string; // 公告栏内容
	icon?: string; // 公告栏图标
	type?: "info" | "warning" | "success" | "error"; // 公告类型
	closable?: boolean; // 是否可关闭
	link?: {
		enable: boolean; // 是否启用链接
		text: string; // 链接文字
		url: string; // 链接地址
		external?: boolean; // 是否外部链接
	};
};

export type MusicPlayerLocalSong = {
	id: number; // 歌曲唯一标识
	title: string; // 歌曲标题
	artist: string; // 歌手/艺术家
	cover: string; // 封面图片地址
	url: string; // 音频文件地址
	lrc?: string; // 歌词文件地址
	duration: number; // 歌曲时长（秒）
};

export type MusicPlayerConfig = {
	enable: boolean; // 是否启用音乐播放器功能
	mode: "meting" | "local"; // 音乐播放器模式
	meting_api: string; // Meting API 地址
	id: string; // 歌单ID
	server: string; // 音乐源服务器
	type: string; // 音乐类型
	coverProxy?: string; // 第三方封面代理地址，用于解决下载时 CORS 跨域问题
	defaultCover: string; // 默认封面图片地址，当歌曲无封面时使用
	localPlaylist: MusicPlayerLocalSong[]; // 本地播放列表，mode 为 "local" 时生效
	currentTime: number; // 当前播放时间
	duration: number; // 音乐时长
	volume: number; // 音量
	isRepeating: number; // 循环模式
	errorMessage: string; // 错误信息
	showError: boolean; // 是否显示错误信息
	isPlaying: boolean; // 播放状态
	showPlaylist: boolean; // 是否显示播放列表
	isMuted: boolean; // 是否静音
	isLoading: boolean; // 是否加载中
	isShuffled: boolean; // 是否随机播放
	showLyrics: boolean; // 是否显示歌词
};

export type FooterConfig = {
	enable: boolean; // 是否启用Footer HTML注入功能
	customHtml?: string; // 自定义HTML内容，用于添加备案号等信息
};

// 组件配置类型定义
export type WidgetComponentType =
	| "profile" // 个人资料组件
	| "announcement" // 公告组件
	| "categories" // 分类组件
	| "tags" // 标签组件
	| "toc" // 目录组件
	| "music-player" // 音乐播放器组件
	| "pio" // 看板娘组件
	| "site-stats" // 站点统计组件
	| "calendar" // 日历组件
	| "weather" // 天气组件
	| "daily-quote" // 每日一言组件
	| "custom"; // 自定义组件

export type WidgetComponentConfig = {
	type: WidgetComponentType; // 组件类型
	enable: boolean; // 是否启用该组件
	order: number; // 显示顺序，数字越小越靠前
	position: "top" | "sticky"; // 组件位置：顶部固定区域或粘性区域
	sidebar?: "left" | "right"; // 组件所在侧边栏：左侧或右侧（仅当启用双侧边栏时有效）
	class?: string; // 自定义CSS类名
	style?: string; // 自定义内联样式
	animationDelay?: number; // 动画延迟时间（毫秒）
	responsive?: {
		hidden?: ("mobile" | "tablet" | "desktop")[]; // 在指定设备上隐藏
		collapseThreshold?: number; // 折叠阈值
	};
	customProps?: Record<string, unknown>; // 自定义属性，用于扩展组件功能
};

export type SidebarLayoutConfig = {
	position: "unilateral" | "both"; // 侧边栏位置：单侧或双侧
	components: WidgetComponentConfig[]; // 组件配置列表
	defaultAnimation: {
		enable: boolean; // 是否启用默认动画
		baseDelay: number; // 基础延迟时间（毫秒）
		increment: number; // 每个组件递增的延迟时间（毫秒）
	};
	responsive: {
		breakpoints: {
			mobile: number; // 移动端断点（px）
			tablet: number; // 平板端断点（px）
			desktop: number; // 桌面端断点（px）
		};
		layout: {
			mobile: "hidden" | "sidebar"; // 移动端布局模式
			tablet: "hidden" | "sidebar"; // 平板端布局模式
			desktop: "sidebar"; // 桌面端布局模式
		};
	};
};

export type SakuraConfig = {
	enable: boolean; // 启用樱花特效（Appearance UI 中显示开关）
	uiDefaultEnabled: boolean; // 默认开启樱花特效 （已开启 Appearance UI 生效）
	sakuraNum: number; // 樱花数量，默认21
	limitTimes: number; // 樱花越界限制次数，-1为无限循环
	size: {
		min: number; // 樱花最小尺寸倍数
		max: number; // 樱花最大尺寸倍数
	};
	opacity: {
		min: number; // 樱花最小不透明度
		max: number; // 樱花最大不透明度
	};
	speed: {
		horizontal: {
			min: number; // 水平移动速度最小值
			max: number; // 水平移动速度最大值
		};
		vertical: {
			min: number; // 垂直移动速度最小值
			max: number; // 垂直移动速度最大值
		};
		rotation: number; // 旋转速度
		fadeSpeed: number; // 消失速度
	};
	zIndex: number; // 层级，确保樱花在合适的层级显示
};

export type FullscreenWallpaperConfig = {
	src:
		| string
		| string[]
		| {
				desktop?: string | string[];
				mobile?: string | string[];
		  }; // 支持单个图片、图片数组或分别设置桌面端和移动端图片
	carousel?: {
		enable: boolean; // 是否启用轮播
		interval: number; // 轮播间隔时间（秒）
	};
};

/**
 * Pio 看板娘配置
 */
export type PioConfig = {
	enable: boolean; // 是否启用看板娘
	models?: string[]; // 模型文件路径数组
	position?: "left" | "right"; // 看板娘位置
	width?: number; // 看板娘宽度
	height?: number; // 看板娘高度
	mode?: "static" | "fixed" | "draggable"; // 展现模式
	hiddenOnMobile?: boolean; // 是否在移动设备上隐藏
	dialog?: {
		welcome?: string | string[]; // 欢迎词
		touch?: string | string[]; // 触摸提示
		home?: string; // 首页提示
		skin?: [string, string]; // 换装提示 [切换前, 切换后]
		close?: string; // 关闭提示
		link?: string; // 关于链接
		custom?: Array<{
			selector: string; // CSS选择器
			type: "read" | "link"; // 类型
			text?: string; // 自定义文本
		}>;
	};
};

/**
 * 分享组件配置
 */
export type ShareConfig = {
	enable: boolean; // 是否启用分享功能
};

/**
 * 外部链接确认配置
 */
export type ExternalLinkConfirmConfig = {
	enable: boolean; // 是否启用外部链接跳转确认
};

/**
 * 联系站长电子邮箱配置
 */
export type ContactEmailConfig = {
	emails: {
		// 邮箱列表
		email: string; // 邮箱地址
		link: string; // 邮箱链接（mailto:地址）
	}[];
};

/**
 * 支付方式配置
 */
export type PaymentMethod = {
	name: string; // 支付方式名称
	icon: string; // 图标名称，支持 astro-icon，例如 "simple-icons:alipay"
	qrCode: string; // 支付码图片路径
	color: string; // 图标背景色，例如 "bg-blue-500"
};

/**
 * 添加赞助支付二维码配置
 */
export type AddpaymentConfig = {
	methods: PaymentMethod[]; // 支付方式列表
};

/**
 * 添加添加好友二维码配置
 */
export type ContactMethod = {
	method: string; // 社交平台名称
	label: string; // 显示名称（用于标签按钮）
	icon: string; // 图标名称
	qrCode: string; // 二维码图片路径
	account?: string; // 账号ID
	link?: string; // 跳转链接，用于打开App添加好友
	tip: string; // 提示文字
};

export type ContactMethods = ContactMethod[]; // 联系方式列表

/**
 * 天气组件配置
 */
export type WeatherConfig = {
	enable: boolean; // 是否启用天气组件
	apiKey: string; // WeatherAPI API Key
	defaultLocation?: string; // 默认位置，留空则根据IP自动检测
	unit?: "celsius" | "fahrenheit"; // 温度单位，默认摄氏度
};

export type ImageOptimizeTaskConfig = {
	name: string; // 任务名称
	dir: string; // 输出目录
	sourceDir?: string; // 源目录（可选，用于匹配源文件到输出目录）
	maxWidth: number; // 最大宽度
	maxHeight: number; // 最大高度
	recursive?: boolean; // 是否递归处理子目录
	formats?: ("webp" | "avif")[]; // 目标转换格式
};

export type ImageOptimizeConfig = {
	imageQuality: number; // 图片压缩质量 (1-100)
	tasks: ImageOptimizeTaskConfig[]; // 图片优化任务列表
};

export type DistCompressConfig = {
	enable: boolean; // 是否启用构建后预压缩（生成 .br/.gz 文件）
	output: "both" | "brotli" | "gzip"; // 压缩输出格式：both=同时生成 .br 与 .gz，brotli=仅 .br，gzip=仅 .gz
	brotliQuality: number; // Brotli 压缩等级 (0-11)，等级越高体积越小但构建越慢
	gzipLevel: number; // Gzip 压缩等级 (0-9)
	minSize: number; // 小于该值的文件跳过压缩（bytes）
	maxSize: number; // 大于该值的文件跳过压缩（bytes）
	excludeExtensions: string[]; // 排除的扩展名列表（已是压缩格式的文件无需再压）
};

export type VersionCheckConfig = {
	enable: boolean; // 是否启用版本检测按钮
	logo: string; // 版本弹窗中展示的站点 Logo 图片路径
	autoCheck: boolean; // 是否启用自动检测更新
	apiUrl: string; // 获取远程仓库 API 地址，用于获取最新版本信息
	versionPrefixPattern: string; // 版本号前缀正则模式，用于从 Release tag 中提取纯数字版本号
};

export type BrowserSupportConfig = {
	enable: boolean; // 是否启用浏览器内核检测
	logo: string; // 站点 Logo 图片路径
	minVersions: {
		chrome: number; // Chrome 最低内核版本号
		firefox: number; // Firefox 最低内核版本号
		safari: number; // Safari 最低内核版本号
	};
};

export type UpgradeConfig = {
	protected: string[]; // 升级时受保护的文件列表，这些文件不会被覆盖或删除
	ignore: string[]; // 升级时忽略的文件列表，这些文件不参与同步
	httpTimeout: number; // HTTP 请求超时时间（毫秒）
};

/**
 * 第三方统计配置（可能影响 Lighthouse 评分）
 */
export type ThirdPartyAnalyticsConfig = {
	enable: boolean; // 是否启用第三方统计，默认关闭
	gtmId?: string; // Google Tag Manager 容器 ID，留空则不加载 GTM
	clarityId?: string; // Clarity 项目 ID，留空则不加载 Clarity
};

/**
 * Ads 脚本配置
 */
export type AdsConfig = {
	enable: boolean; // 是否启用 Ads 脚本
	googleAdsenseId?: string; // Google AdSense 发布商 ID，例如 "ca-pub-xxxxxxxxxxxxxxxx"
	onlyProduction?: boolean; // 开发模式自动关闭 Ads 脚本 (非必要不要关闭，避免无效流量警告)
};

export type AnimeItem = {
	title: string; // 番剧标题
	status: "watching" | "completed" | "planned"; // 观看状态
	rating: number; // 个人评分（0-10）
	cover: string; // 封面图片路径
	description: string; // 番剧简介
	episodes: string; // 集数信息
	year: string; // 播出年份
	genre: string[]; // 标签 / 类型
	studio: string; // 制作公司
	link: string; // 番剧页面链接
	progress: number; // 当前观看进度
	totalEpisodes: number; // 总集数
	startDate: string; // 开始播出日期
	endDate: string; // 完结日期
};

export type AnimeDataConfig = {
	localList: AnimeItem[]; // 本地番剧列表
};

export type Device = {
	name: string; // 设备名称
	image: string; // 设备图片路径
	specs: string; // 规格配置
	description: string; // 设备描述
	link: string; // 产品官网链接
};

export type DeviceCategory = {
	[categoryName: string]: Device[];
};

export type DevicesDataConfig = DeviceCategory; // 设备展示页面数据配置

export type DiaryItem = {
	id: number; // 唯一标识
	content: string; // 日记内容
	date: string; // 发布日期（ISO 格式）
	images?: string[]; // 配图路径列表
	location?: string; // 地理位置
	mood?: string; // 心情
	tags?: string[]; // 标签列表
};

export type DiaryDataConfig = {
	items: DiaryItem[]; // 日记列表
};

export type FriendItem = {
	id: number; // 唯一标识
	title: string; // 网站标题
	imgurl: string; // 网站图标或头像链接
	desc: string; // 网站描述
	siteurl: string; // 网站地址
	tags: string[]; // 分类标签
};

export type FriendsDataConfig = {
	items: FriendItem[]; // 友链列表
};

export type Project = {
	id: string; // 项目唯一标识
	title: string; // 项目名称
	description: string; // 项目描述
	image: string; // 项目封面图路径
	category: "web" | "mobile" | "desktop" | "other"; // 项目分类
	techStack: string[]; // 技术栈列表
	status: "completed" | "in-progress" | "planned"; // 项目状态
	sourceCode?: string; // 源码仓库地址
	visitUrl?: string; // 项目访问链接
	featured?: boolean; // 是否为精选项目
};

export type ProjectsDataConfig = {
	items: Project[]; // 项目列表
};

export type Skill = {
	id: string; // 技能唯一标识
	name: string; // 技能名称
	description: string; // 技能描述
	icon: string; // Iconify 图标名称
	category: "frontend" | "backend" | "database" | "tools" | "other"; // 技能分类
	level: "beginner" | "intermediate" | "advanced" | "expert"; // 掌握程度
	experience: {
		years: number; // 经验年数
		months: number; // 经验月数
	};
	projects?: string[]; // 关联的项目 ID
	certifications?: string[]; // 相关证书
	color?: string; // 卡片主题色，格式为 #RRGGBB
};

export type SkillsDataConfig = {
	items: Skill[]; // 技能列表
};

export type TimelineItem = {
	id: string; // 时间线项目唯一标识
	title: string; // 标题
	description: string; // 描述
	type: "education" | "work" | "project" | "achievement"; // 类型
	startDate: string; // 开始日期
	endDate?: string; // 结束日期
	location?: string; // 地点
	organization?: string; // 组织 / 公司 / 学校名称
	position?: string; // 职位 / 学位
	skills?: string[]; // 相关技能
	achievements?: string[]; // 成就列表
	links?: {
		name: string; // 链接名称
		url: string; // 链接地址
		type: "website" | "certificate" | "project" | "other"; // 链接类型
	}[];
	icon?: string; // Iconify 图标名称
	color?: string; // 卡片主题色，格式为 #RRGGBB
	featured?: boolean; // 是否为精选项目
};

export type TimelineDataConfig = {
	items: TimelineItem[]; // 时间线项目列表
};

export type AlbumMetaConfig = {
	title?: string; // 相册标题，默认使用文件夹名
	description?: string; // 相册描述
	cover?: string; // 封面图路径，本地模式默认为文件夹内 cover.jpg
	date?: string; // 相册日期，默认为构建日期
	location?: string; // 拍摄地点
	tags?: string[]; // 相册标签
	layout?: "grid" | "masonry"; // 照片布局方式
	columns?: number; // 网格布局列数
	hidden?: boolean; // 是否隐藏相册（不出现在列表与 sitemap 中）
	mode?: "local" | "external"; // 相册模式：local=本地文件夹图片，external=外链图片
	photos?: Photo[]; // 外链模式的照片列表
};

export type AlbumsDataConfig = {
	// 相册元数据映射：键为 public/images/albums/ 下的文件夹名（即相册 ID），
	// 外链模式相册无需本地文件夹，键可任意命名
	albums: Record<string, AlbumMetaConfig>;
};
