import Key from "../i18nKey";
import type { Translation } from "../translation";

export const zh_CN: Translation = {
	[Key.home]: "主页",
	[Key.about]: "关于我们",
	[Key.archive]: "归档",
	[Key.search]: "搜索",
	[Key.feedback]: "反馈",
	[Key.other]: "其他",

	// 翻译面板标题
	[Key.translateHeader]: "选择语言",

	// 导航栏标题
	[Key.navLinks]: "链接",
	[Key.navMy]: "我的",
	[Key.navAbout]: "关于",
	[Key.sponsors]: "赞助",
	[Key.navOthers]: "其他",

	[Key.tags]: "标签",
	[Key.categories]: "分类",
	[Key.recentPosts]: "最新文章",

	// 目录
	[Key.tocTitle]: "目录",

	// 公告栏
	[Key.announcement]: "公告",
	[Key.announcementClose]: "关闭",

	// 每日一言
	[Key.dailyQuote]: "每日一言",

	[Key.comments]: "评论",
	[Key.friends]: "友链",
	[Key.friendsSubtitle]: "发现更多优质网站",
	[Key.friendsSearchPlaceholder]: "搜索友链名称或描述...",
	[Key.friendsFilterAll]: "全部",
	[Key.friendsNoResults]: "未找到匹配的友链",
	[Key.friendsVisit]: "访问",
	[Key.friendsCopyLink]: "复制链接",
	[Key.friendsTags]: "标签",
	[Key.friendsNoticeTitle]: "注意事项",
	[Key.friendsNoticeReciprocal]:
		"请先将本站添加到您的友链页面，确认后会添加您的友链。",
	[Key.friendsNoticeMaintenance]:
		"友链网站长期无法访问或内容违规，将会被移除。",
	[Key.friendsNoticeContent]:
		"内容积极向上，不含有任何含色情/反动/暴力等违法违规内容。",
	[Key.friendsNoticeHttps]:
		"支持 HTTPS，以原创内容为主，能够正常访问且有持续更新。",
	[Key.friendsApplyTemplate]: "友链申请模板",
	[Key.friendsApplyHint]: "请在下方评论区留言申请友链，使用以下格式：",
	[Key.untitled]: "无标题",
	[Key.uncategorized]: "未分类",
	[Key.noTags]: "无标签",
	[Key.showAllTags]: "显示全部标签",
	[Key.hideAllTags]: "收起全部标签",

	[Key.wordCount]: "字",
	[Key.wordsCount]: "字",
	[Key.minuteCount]: "分钟",
	[Key.minutesCount]: "分钟",
	[Key.postCount]: "篇文章",
	[Key.postsCount]: "篇文章",

	[Key.appearance]: "个性化",
	[Key.themeSwitch]: "主题切换",
	[Key.themeColor]: "主题色",
	[Key.sakuraEffect]: "樱花特效",
	[Key.wavesEffect]: "水波纹特效",
	[Key.wavesPerformanceMode]: "性能模式",
	[Key.homeText]: "横幅显示",

	[Key.lightMode]: "亮色",
	[Key.darkMode]: "暗色",
	[Key.systemMode]: "跟随系统",

	[Key.more]: "更多",
	[Key.collapse]: "收起",

	[Key.author]: "作者",
	[Key.publishedAt]: "发布于",
	[Key.license]: "许可协议",
	[Key.anime]: "追番",
	[Key.diary]: "日记",

	// 番剧页面
	[Key.animeSubtitle]: "记录我的二次元之旅",
	[Key.animeStatusWatching]: "在看",
	[Key.animeStatusCompleted]: "已看完",
	[Key.animeStatusPlanned]: "计划观看",
	[Key.animeStatusOnHold]: "搁置",
	[Key.animeStatusDropped]: "抛弃",
	[Key.animeFilterAll]: "全部",
	[Key.animeYear]: "年份",
	[Key.animeStudio]: "制作",
	[Key.animeEmpty]: "暂无追番数据",
	[Key.animeEmptyBangumi]: "请检查 Bangumi 配置或网络连接",
	[Key.animeEmptyBilibili]:
		"Bilibili 数据为空，请运行 pnpm run update-bilibili 获取数据",
	[Key.animeSetBangumiUserId]:
		"请在 src/config/user/site.ts 文件中设置你的 Bangumi userID",
	[Key.animeSetBilibiliVmId]:
		"请在 src/config/user/site.ts 文件中设置你的 Bilibili vmID",
	[Key.animeEmptyLocal]:
		"请在 src/config/user/anime-data.ts 文件中添加番剧信息",
	[Key.animeFilterEmpty]: "该分类下暂无番剧",

	// 短文页面
	[Key.diarySubtitle]: "随时随地，分享生活",
	[Key.diaryCount]: "条短文",
	[Key.diaryReply]: "回复",
	[Key.diaryMinutesAgo]: "分钟前",
	[Key.diaryHoursAgo]: "小时前",
	[Key.diaryDaysAgo]: "天前",

	// 404页面
	[Key.notFound]: "404",
	[Key.notFoundTitle]: "页面未找到",
	[Key.notFoundDescription]: "抱歉，您访问的页面不存在或已被移动。",
	[Key.backToHome]: "返回首页",

	// 音乐播放器
	[Key.musicPlayer]: "音乐播放器",
	[Key.musicPlayerPause]: "暂停",
	[Key.musicPlayerPlay]: "播放",
	[Key.musicPlayerPrevious]: "上一首",
	[Key.musicPlayerNext]: "下一首",
	[Key.musicPlayerShuffle]: "随机播放",
	[Key.musicPlayerRepeat]: "列表循环",
	[Key.musicPlayerRepeatOne]: "单曲循环",
	[Key.musicPlayerVolume]: "音量控制",
	[Key.musicPlayerMute]: "静音",
	[Key.musicPlayerUnmute]: "取消静音",
	[Key.musicPlayerProgress]: "播放进度",
	[Key.musicPlayerCover]: "封面",
	[Key.musicPlayerPlaylist]: "播放列表",
	[Key.musicPlayerLoading]: "加载中...",
	[Key.musicPlayerErrorPlaylist]: "播放列表获取失败",
	[Key.musicPlayerErrorSong]: "当前歌曲加载失败，尝试加载下一首",
	[Key.musicPlayerErrorEmpty]: "播放列表中没有可用的歌曲",
	[Key.musicPlayerErrorCoverCORS]:
		"封面嵌入被 CORS 跨域策略阻止，音频下载不受影响",
	[Key.musicPlayerLyricsShow]: "显示歌词",
	[Key.musicPlayerLyricsHide]: "隐藏歌词",
	[Key.musicPlayerNoLyrics]: "暂无歌词",
	[Key.musicPlayerLocateCurrent]: "定位到当前歌曲",
	[Key.musicPlayerDownload]: "下载",
	[Key.musicPlayerSettings]: "播放器设置",
	[Key.musicPlayerSettingsId]: "ID",
	[Key.musicPlayerSettingsServer]: "音乐平台",
	[Key.musicPlayerSettingsType]: "类型",
	[Key.musicPlayerSettingsConfirm]: "确定",
	[Key.musicPlayerSettingsCancel]: "取消",
	[Key.musicPlayerSettingsMode]: "模式",
	[Key.musicPlayerModeLocal]: "本地模式",
	[Key.musicPlayerModeOnline]: "在线模式",
	[Key.musicPlayerServerNetease]: "网易云音乐",
	[Key.musicPlayerServerTencent]: "QQ音乐",
	[Key.musicPlayerServerKugou]: "酷狗音乐",
	[Key.musicPlayerTypePlaylist]: "歌单",
	[Key.musicPlayerTypeSong]: "单曲",
	[Key.musicPlayerTypeAlbum]: "专辑",
	[Key.musicPlayerTypeArtist]: "歌手",
	[Key.unknownSong]: "未知歌曲",
	[Key.unknownArtist]: "未知艺术家",

	// 相册页面
	[Key.albums]: "相册",
	[Key.albumsSubtitle]: "记录生活中的美好瞬间",
	[Key.albumsEmpty]: "暂无内容",
	[Key.albumsEmptyDesc]: "还没有创建任何相册，快去添加一些美好的回忆吧！",
	[Key.albumsBackToList]: "返回相册",
	[Key.albumsPhotoCount]: "张照片",
	[Key.albumsPhotosCount]: "张照片",
	[Key.hiddenAlbum]: "隐藏相册",
	[Key.hideAlbumTip]:
		"此相册已设置为隐藏，不会出现在相册列表中，但仍可通过直接链接访问",

	// 设备页面
	[Key.devices]: "我的设备",
	[Key.devicesSubtitle]: "这里展示了我日常使用的各类设备",
	[Key.devicesViewDetails]: "查看详情",

	// 项目展示页面
	[Key.projects]: "项目展示",
	[Key.projectsSubtitle]: "我的开发项目作品集",
	[Key.projectsAll]: "全部",
	[Key.projectsWeb]: "网页应用",
	[Key.projectsMobile]: "移动应用",
	[Key.projectsDesktop]: "桌面应用",
	[Key.projectsOther]: "其他",
	[Key.projectTechStack]: "技术栈",
	[Key.projectLiveDemo]: "在线演示",
	[Key.projectSourceCode]: "源代码",
	[Key.projectDescription]: "项目描述",
	[Key.projectStatus]: "项目状态",
	[Key.projectStatusCompleted]: "已完成",
	[Key.projectStatusInProgress]: "进行中",
	[Key.projectStatusPlanned]: "计划中",
	[Key.projectsTotal]: "项目总数",
	[Key.projectsCompleted]: "已完成",
	[Key.projectsInProgress]: "进行中",
	[Key.projectsTechStack]: "技术栈统计",
	[Key.projectsFeatured]: "精选项目",
	[Key.projectsFilterEmpty]: "该分类下暂无项目",
	[Key.projectsPlanned]: "计划中",
	[Key.projectsDemo]: "在线演示",
	[Key.projectsSource]: "源代码",
	[Key.projectsVisit]: "前往",
	[Key.projectsGitHub]: "GitHub",

	// 技能展示页面
	[Key.skills]: "技能展示",
	[Key.skillsSubtitle]: "我的技术技能和专业知识",
	[Key.skillsFrontend]: "前端开发",
	[Key.skillsBackend]: "后端开发",
	[Key.skillsDatabase]: "数据库",
	[Key.skillsTools]: "开发工具",
	[Key.skillsOther]: "其他技能",
	[Key.skillLevelBeginner]: "初学者",
	[Key.skillLevelIntermediate]: "中级",
	[Key.skillLevelAdvanced]: "高级",
	[Key.skillLevelExpert]: "专家",
	[Key.skillExperience]: "经验",
	[Key.skillYears]: "年",
	[Key.skillMonths]: "个月",
	[Key.skillsTotal]: "总技能数",
	[Key.skillsAdvancedTitle]: "专业技能",
	[Key.skillsFilterEmpty]: "该分类下暂无技能",

	// 时间线页面
	[Key.timeline]: "时间线",
	[Key.timelineSubtitle]: "我的成长历程和重要里程碑",
	[Key.timelineEducation]: "教育经历",
	[Key.timelineWork]: "工作经历",
	[Key.timelineProject]: "项目经历",
	[Key.timelineAchievement]: "成就荣誉",
	[Key.timelinePresent]: "至今",
	[Key.timelineMonths]: "个月",
	[Key.timelineYears]: "年",
	[Key.timelineTotal]: "总计",
	[Key.timelineCurrent]: "当前状态",
	[Key.timelineAchievements]: "成就荣誉",
	[Key.timelineFilterEmpty]: "该分类下暂无时间线记录",

	// 反馈页面 - 联系站长方式模块
	[Key.contactMe]: "联系站长",
	[Key.contactEmail]: "通过发送电子邮箱方式联系站长",
	[Key.viewEmail]: "查看邮箱",
	[Key.emailIndex]: "邮箱地址 {n}",
	[Key.openEmailLink]: "前往邮箱网站并复制邮箱地址。",
	[Key.contactSocialFriends]: "通过添加社交软件好友方式联系站长",
	[Key.addFriends]: "添加好友",

	// 赞助页面
	[Key.sponsorsNotice1]:
		"如果网站内容认为有帮助，欢迎通过以下方式支持我的创作，助力打造更优质内容，所有赞助将用于网站维护、服务器费用以及内容创作。",
	[Key.sponsorsNotice2]: "感谢支持 BrightMoon 博客项目内容开发！",
	[Key.scanPayQRcode]: "扫码支付",
	[Key.sponsorsPartner]: "已赞助的小伙伴",
	[Key.otherSupportOptions]: "其它支持方式",
	[Key.shareBlog]: "将我的博客分享给更多朋友",
	[Key.leaveComment]: "在文章下方评论区留下您的想法",
	[Key.subscribeToArticles]: "订阅 RSS 与 Atom 获取最新文章",

	// 密码保护
	[Key.passwordProtected]: "密码保护",
	[Key.passwordProtectedTitle]: "此内容受密码保护",
	[Key.passwordProtectedDescription]: "请输入密码以查看受保护的内容",
	[Key.passwordPlaceholder]: "请输入密码",
	[Key.passwordUnlock]: "解锁",
	[Key.passwordUnlocking]: "解锁中...",
	[Key.passwordIncorrect]: "密码错误，请重试",
	[Key.passwordDecryptError]: "解密失败，请检查密码是否正确",
	[Key.passwordRequired]: "请输入密码",
	[Key.passwordVerifying]: "验证中...",
	[Key.passwordDecryptFailed]: "解密失败，请检查密码",
	[Key.passwordDecryptRetry]: "解密失败，请重试",
	[Key.passwordUnlockButton]: "解锁",
	[Key.passwordHintLabel]: "密码提示",
	[Key.copyFailed]: "复制失败:",
	[Key.syntaxHighlightFailed]: "语法高亮失败:",
	[Key.autoSyntaxHighlightFailed]: "自动语法高亮也失败:",
	[Key.decryptionError]: "解密过程中发生错误:",

	//最后编辑时间卡片
	[Key.lastModifiedPrefix]: "距离上次编辑: ",
	[Key.lastModifiedOutdated]: "部分信息可能已经过时",
	[Key.year]: "年",
	[Key.month]: "月",
	[Key.day]: "天",
	[Key.hour]: "小时",
	[Key.minute]: "分",
	[Key.second]: "秒",

	// RSS 页面
	[Key.rss]: "RSS 订阅",
	[Key.rssDescription]: "订阅获取最新更新",
	[Key.rssSubtitle]: "通过 RSS 订阅，第一时间获取最新文章和动态",
	[Key.rssLink]: "RSS 链接",
	[Key.rssCopyToReader]: "复制链接到你的 RSS 阅读器",
	[Key.rssCopyLink]: "复制链接",
	[Key.rssLatestPosts]: "最新文章",
	[Key.rssWhatIsRSS]: "什么是 RSS？",
	[Key.rssWhatIsRSSDescription]:
		"RSS（Really Simple Syndication）是一种用于发布经常更新内容的标准格式。通过 RSS，你可以：",
	[Key.rssBenefit1]: "及时获取网站最新内容，无需手动访问",
	[Key.rssBenefit2]: "在一个地方管理多个网站的订阅",
	[Key.rssBenefit3]: "避免错过重要更新和文章",
	[Key.rssBenefit4]: "享受无广告的纯净阅读体验",
	[Key.rssHowToUse]: "推荐使用 Feedly、Inoreader 或其他 RSS 阅读器来订阅本站。",

	// Atom 页面
	[Key.atom]: "Atom 订阅",
	[Key.atomDescription]: "订阅获取最新更新",
	[Key.atomSubtitle]: "通过 Atom 订阅，第一时间获取最新文章和动态",
	[Key.atomLink]: "Atom 链接",
	[Key.atomCopyToReader]: "复制链接到你的 Atom 阅读器",
	[Key.atomCopyLink]: "复制链接",
	[Key.atomLatestPosts]: "最新文章",
	[Key.atomWhatIsAtom]: "什么是 Atom？",
	[Key.atomWhatIsAtomDescription]:
		"Atom联合格式（Atom Syndication Format）是一个基于XML的标准，用于描述订阅源及其信息项。通过 Atom，你可以：",
	[Key.atomBenefit1]: "及时获取网站最新内容，无需手动访问",
	[Key.atomBenefit2]: "在一个地方管理多个网站的订阅",
	[Key.atomBenefit3]: "避免错过重要更新和文章",
	[Key.atomBenefit4]: "享受无广告的纯净阅读体验",
	[Key.atomHowToUse]:
		"推荐使用 Feedly、Inoreader 或其他 Atom 阅读器来订阅本站。",

	// 壁纸模式
	[Key.wallpaperMode]: "壁纸模式",
	[Key.wallpaperBanner]: "横幅模式",
	[Key.wallpaperFullscreen]: "全屏模式",
	[Key.wallpaperFullscreenBanner]: "全屏横幅",
	[Key.wallpaperNone]: "隐藏壁纸",
	[Key.wallpaperPosition]: "壁纸位置",
	[Key.wallpaperPositionTop]: "顶部",
	[Key.wallpaperPositionCenter]: "居中",
	[Key.wallpaperPositionBottom]: "底部",
	[Key.wallpaperOpacity]: "背景透明度",
	[Key.wallpaperBlur]: "背景模糊",
	[Key.cardOpacity]: "卡片透明度",

	// 导航栏透明模式
	[Key.navbarTransparentMode]: "导航栏样式",
	[Key.navbarTransparentSemi]: "毛玻璃",
	[Key.navbarTransparentFull]: "全透明",
	[Key.navbarTransparentSemifull]: "动态透明",

	// 站点统计
	[Key.siteStats]: "站点统计",
	[Key.siteStatsPostCount]: "文章",
	[Key.siteStatsCategoryCount]: "分类",
	[Key.siteStatsTagCount]: "标签",
	[Key.siteStatsTotalWords]: "总字数",
	[Key.siteStatsRunningDays]: "运行天数",
	[Key.siteStatsLastUpdate]: "最后活动",
	[Key.siteStatsDaysAgo]: "{days} 天前",
	[Key.siteStatsDays]: "{days} 天",
	[Key.siteStatsCurrentDate]: "日期",
	[Key.siteStatsDateFormat]: "{year}年{month}月{day}日",
	[Key.siteStatsCurrentTime]: "时间",
	[Key.siteStatsTimePeriodMorning]: "早晨",
	[Key.siteStatsTimePeriodNoon]: "中午",
	[Key.siteStatsTimePeriodAfternoon]: "下午",
	[Key.siteStatsTimePeriodEvening]: "傍晚",
	[Key.siteStatsTimePeriodNight]: "夜晚",
	[Key.siteStatsAm]: "上午",
	[Key.siteStatsPm]: "下午",
	[Key.siteStatsSeason]: "季节",
	[Key.siteStatsSeasonSpring]: "春季",
	[Key.siteStatsSeasonSummer]: "夏季",
	[Key.siteStatsSeasonAutumn]: "秋季",
	[Key.siteStatsSeasonWinter]: "冬季",

	// 日历组件
	[Key.calendarPrevMonth]: "上一月",
	[Key.calendarNextMonth]: "下一月",
	[Key.calendarBackToToday]: "回到今天",
	[Key.calendarSunday]: "日",
	[Key.calendarMonday]: "一",
	[Key.calendarTuesday]: "二",
	[Key.calendarWednesday]: "三",
	[Key.calendarThursday]: "四",
	[Key.calendarFriday]: "五",
	[Key.calendarSaturday]: "六",
	[Key.calendarJanuary]: "1月",
	[Key.calendarFebruary]: "2月",
	[Key.calendarMarch]: "3月",
	[Key.calendarApril]: "4月",
	[Key.calendarMay]: "5月",
	[Key.calendarJune]: "6月",
	[Key.calendarJuly]: "7月",
	[Key.calendarAugust]: "8月",
	[Key.calendarSeptember]: "9月",
	[Key.calendarOctober]: "10月",
	[Key.calendarNovember]: "11月",
	[Key.calendarDecember]: "12月",

	// 分享功能
	[Key.shareArticle]: "分享",
	[Key.generatingPoster]: "正在生成海报...",
	[Key.copied]: "已复制",
	[Key.copyLink]: "复制链接",
	[Key.savePoster]: "保存海报",
	[Key.scanToRead]: "扫码阅读",
	[Key.shareOnSocial]: "分享",
	[Key.shareOnSocialDescription]: "如果这篇文章对你有帮助，欢迎分享给更多人！",

	// 文章列表布局
	[Key.postListLayout]: "文章列表布局",
	[Key.listMode]: "列表",
	[Key.gridMode]: "网格",

	// 外部链接提示框
	[Key.leaveSite]: "离开本站",
	[Key.goToExternalLink]: "您即将前往外部链接：",
	[Key.warningText]: "请注意您的账号与财产安全。",
	[Key.confirmText]: "继续访问",
	[Key.cancelText]: "取消",

	// 添加社交软件好友
	[Key.copyAccount]: "复制账号",
	[Key.openAppAdd]: "打开App添加",

	// 天气组件
	[Key.weather]: "天气",
	[Key.weatherNoApiKey]:
		"请在 src/config/user/weather.ts 中添加 WeatherAPI 密钥",
	[Key.weatherLocationDisabled]: "因拒绝隐私协议，天气定位服务已关闭",
	[Key.weatherWaitingConsent]: "等待天气定位授权...",
	[Key.weatherDefaultLocationHint]:
		"因拒绝隐私协议，正在使用已设定的默认位置定位天气",
	[Key.weatherDefaultLocationConfirm]: "确定",
	[Key.weatherLoading]: "正在加载天气...",
	[Key.weatherLoadFailed]: "加载失败",
	[Key.weatherRetry]: "重试",
	[Key.weatherSearchPlaceholder]: "搜索城市...",
	[Key.weatherHumidity]: "湿度",
	[Key.weatherWind]: "风速",
	[Key.weatherFeelsLike]: "体感温度",
	[Key.weatherUV]: "紫外线指数",
	[Key.weatherVisibility]: "能见度",
	[Key.weatherForecast]: "天气预报",
	[Key.weatherToday]: "今天",
	[Key.weatherHigh]: "最高",
	[Key.weatherLow]: "最低",
	[Key.weatherCelsius]: "°C",
	[Key.weatherFahrenheit]: "°F",
	[Key.weatherKmh]: "km/h",
	[Key.weatherMph]: "mph",
	[Key.weatherChangeLocation]: "切换地区",
	[Key.weatherDetectLocation]: "自动定位",

	// 天气条件
	[Key.weatherCondSunny]: "晴",
	[Key.weatherCondPartlyCloudy]: "多云",
	[Key.weatherCondCloudy]: "阴",
	[Key.weatherCondFog]: "雾",
	[Key.weatherCondDrizzle]: "毛毛雨",
	[Key.weatherCondRain]: "雨",
	[Key.weatherCondHeavyRain]: "大雨",
	[Key.weatherCondSnow]: "雪",
	[Key.weatherCondHeavySnow]: "大雪",
	[Key.weatherCondSleet]: "雨夹雪",
	[Key.weatherCondThunderstorm]: "雷暴",
	[Key.weatherCondHail]: "冰雹",
	[Key.weatherCondDust]: "沙尘",

	// Cookie 隐私提示
	[Key.cookieConsentTitle]: "我们重视您的隐私",
	[Key.cookieConsentDescription]:
		"BrightMoon 使用 Cookie 来存储和访问设备标识符等数据，以提供、维护和改进我们的服务和广告。您可以选择「接受」以同意这些用途，或单击「全部拒绝」来拒绝非必要的 Cookie。",
	[Key.cookieConsentIpInfo]: "正在获取您的位置信息...",
	[Key.cookieConsentIpTimeout]: "位置信息获取超时，请稍后再试",
	[Key.cookieConsentAccept]: "我接受",
	[Key.cookieConsentReject]: "全部拒绝",
	[Key.cookieConsentLearnMore]: "查看隐私声明",
	[Key.cookieConsentPrivacyTitle]: "BrightMoon 隐私声明",
	[Key.cookieConsentPrivacyIntro]:
		"我们重视您的隐私。本页面详细说明了我们如何使用 Cookie 和类似技术，以及我们收集的数据类型和用途。",
	[Key.cookieConsentPrivacyEssential]:
		"必要 Cookie：这些 Cookie 是网站正常运行所必需的，包括保存您的隐私选择、维持会话状态等。无法关闭。",
	[Key.cookieConsentPrivacyAnalytics]:
		"分析 Cookie：我们使用这些 Cookie 来了解网站的访问情况，例如页面浏览量、访问来源等，以帮助我们改进网站体验。",
	[Key.cookieConsentPrivacyAdvertising]:
		"广告 Cookie：这些 Cookie 用于提供与您更相关的广告内容，并衡量广告活动的效果。",

	[Key.cookieConsentPrivacyThirdParty]:
		"第三方服务：我们集成了一些第三方服务（如天气定位、Twikoo 评论系统等），这些服务可能会收集和使用您的数据。",
	[Key.cookieConsentPrivacyRejectNotice]: "拒绝隐私协议将禁用部分功能。",
	[Key.cookieConsentPrivacyClose]: "关闭",

	// Twikoo 评论系统
	[Key.twikooInitializing]: "正在初始化 Twikoo 评论系统...",
	[Key.twikooNotConfigured]: "Twikoo 评论系统暂未配置",
	[Key.twikooConfigHint]:
		"请在 src/config/user/comment.ts 中配置 Twikoo 评论系统",
	[Key.twikooPrivacyRejected]: "因拒绝隐私协议，Twikoo 评论系统已关闭",

	// 版本更新检测
	[Key.versionCheck]: "检查更新",
	[Key.versionLatest]: "已是最新版本",
	[Key.versionNewVersion]: "发现新版本",
	[Key.versionChecking]: "检查中...",
	[Key.versionCheckError]: "检查失败",
	[Key.versionPreRelease]: "测试版",
	[Key.versionCheckFailedTitle]: "检查更新失败",
	[Key.versionCheckFailedDesc]:
		"无法检查更新，通常是由于远程仓库请求频率限制或者没有填入远程仓库 API 地址导致更新失败，请稍后再试。",
	[Key.versionCheckSuccessTitle]: "检查成功",
	[Key.versionCheckSuccessDesc]: "目前没有发现新版本，您已是最新版本。",
	[Key.versionDownload]: "下载最新版本",
	[Key.versionUpdateWarning]:
		"推荐使用 BrightMoon 博客框架升级工具，升级前请备份好数据。",

	// 面包屑导航
	[Key.suggestion]: "你可能想访问",
	[Key.navBack]: "返回上一页",
	[Key.navForward]: "前往下一页",
	[Key.breadcrumbExpand]: "展开面包屑导航",
	[Key.breadcrumbCollapse]: "收起面包屑导航",

	// 回到顶部按钮
	[Key.backToTop]: "回到顶部",

	// 浏览器内核检测
	[Key.browserUnsupportedTitle]: "浏览器内核过低",
	[Key.browserUnsupportedDesc]:
		"当前浏览器内核版本过低，部分功能与页面样式可能无法正常显示，请更换为最新版本的浏览器后访问。",
	[Key.browserUnsupportedCurrent]: "当前浏览器内核版本：",
	[Key.browserUnsupportedRequired]: "最低浏览器内核版本：",
	[Key.browserUnsupportedHint]: "推荐使用以下主流浏览器：",
	[Key.browserUnsupportedChrome]: "Chrome",
	[Key.browserUnsupportedEdge]: "Edge",
	[Key.browserUnsupportedFirefox]: "Firefox",
	[Key.browserUnsupportedSafari]: "Safari",
};
