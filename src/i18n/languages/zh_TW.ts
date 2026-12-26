import Key from "../i18nKey";
import type { Translation } from "../translation";

export const zh_TW: Translation = {
	[Key.home]: "主頁",
	[Key.about]: "關於我們",
	[Key.archive]: "歸檔",
	[Key.search]: "搜尋",
	[Key.feedback]: "回饋",
	[Key.other]: "其他",

	// 翻譯面板標題
	[Key.translateHeader]: "選擇語言",

	// 導航欄標題
	[Key.navLinks]: "連結",
	[Key.navMy]: "我的",
	[Key.navAbout]: "關於",
	[Key.sponsors]: "贊助",
	[Key.navOthers]: "其他",

	[Key.tags]: "標籤",
	[Key.categories]: "分類",
	[Key.recentPosts]: "最新文章",

	// 目錄
	[Key.tocTitle]: "目錄",

	// 公告欄
	[Key.announcement]: "公告",
	[Key.announcementClose]: "關閉",

	[Key.dailyQuote]: "每日一言",

	[Key.comments]: "留言",
	[Key.friends]: "友鏈",
	[Key.friendsSubtitle]: "發現更多優質網站",
	[Key.friendsSearchPlaceholder]: "搜尋友鏈名稱或描述...",
	[Key.friendsFilterAll]: "全部",
	[Key.friendsNoResults]: "未找到符合條件的友鏈",
	[Key.friendsVisit]: "拜訪",
	[Key.friendsCopyLink]: "複製連結",
	[Key.friendsTags]: "標籤",
	[Key.friendsNoticeTitle]: "注意事項",
	[Key.friendsNoticeReciprocal]:
		"請先將本站添加到您的友鏈頁面，確認後會添加您的友鏈。",
	[Key.friendsNoticeMaintenance]:
		"友鏈網站長期無法訪問或內容違規，將會被移除。",
	[Key.friendsNoticeContent]:
		"內容積極向上，不含有任何含色情/反動/暴力等違法違規內容。",
	[Key.friendsNoticeHttps]:
		"支援 HTTPS，以原創內容為主，能夠正常訪問且有持續更新。",
	[Key.friendsApplyTemplate]: "友鏈申請模板",
	[Key.friendsApplyHint]: "請在下方留言區留言申請友鏈，使用以下格式：",
	[Key.untitled]: "無標題",
	[Key.uncategorized]: "未分類",
	[Key.noTags]: "無標籤",
	[Key.showAllTags]: "顯示全部標籤",
	[Key.hideAllTags]: "收合全部標籤",

	[Key.wordCount]: "字",
	[Key.wordsCount]: "字",
	[Key.minuteCount]: "分鐘",
	[Key.minutesCount]: "分鐘",
	[Key.postCount]: "篇文章",
	[Key.postsCount]: "篇文章",

	[Key.appearance]: "個性化",
	[Key.themeSwitch]: "主題切換",
	[Key.themeColor]: "主題色",
	[Key.sakuraEffect]: "櫻花特效",
	[Key.wavesEffect]: "水波紋特效",
	[Key.wavesPerformanceMode]: "效能模式",
	[Key.homeText]: "橫幅顯示",

	[Key.lightMode]: "亮色",
	[Key.darkMode]: "暗色",
	[Key.systemMode]: "跟隨系統",

	[Key.more]: "更多",
	[Key.collapse]: "收起",

	[Key.author]: "作者",
	[Key.publishedAt]: "發佈於",
	[Key.license]: "許可協議",
	[Key.anime]: "追番",
	[Key.diary]: "日記",

	// 番劇頁面
	[Key.animeSubtitle]: "記錄我的二次元之旅",
	[Key.animeStatusWatching]: "在看",
	[Key.animeStatusCompleted]: "已看完",
	[Key.animeStatusPlanned]: "計畫觀看",
	[Key.animeStatusOnHold]: "擱置",
	[Key.animeStatusDropped]: "拋棄",
	[Key.animeFilterAll]: "全部",
	[Key.animeYear]: "年份",
	[Key.animeStudio]: "製作",
	[Key.animeEmpty]: "暫無追番數據",
	[Key.animeEmptyBangumi]: "請檢查 Bangumi 配置或網路連線",
	[Key.animeEmptyBilibili]:
		"Bilibili 數據為空，請執行 pnpm run update-bilibili 獲取數據",
	[Key.animeSetBangumiUserId]:
		"請在 src/config/user/site.ts 檔案中設定你的 Bangumi userID",
	[Key.animeSetBilibiliVmId]:
		"請在 src/config/user/site.ts 檔案中設定你的 Bilibili vmID",
	[Key.animeEmptyLocal]:
		"請在 src/config/user/anime-data.ts 檔案中新增番劇資訊",
	[Key.animeFilterEmpty]: "該分類下暫無番劇",

	// 短文頁面
	[Key.diarySubtitle]: "隨時隨地，分享生活",
	[Key.diaryCount]: "條短文",
	[Key.diaryReply]: "回覆",
	[Key.diaryMinutesAgo]: "分鐘前",
	[Key.diaryHoursAgo]: "小時前",
	[Key.diaryDaysAgo]: "天前",

	// 404頁面
	[Key.notFound]: "404",
	[Key.notFoundTitle]: "頁面未找到",
	[Key.notFoundDescription]: "抱歉，您訪問的頁面不存在或已被移動。",
	[Key.backToHome]: "返回首頁",

	// 音樂播放器
	[Key.musicPlayer]: "音樂播放器",
	[Key.musicPlayerPause]: "暫停",
	[Key.musicPlayerPlay]: "播放",
	[Key.musicPlayerPrevious]: "上一首",
	[Key.musicPlayerNext]: "下一首",
	[Key.musicPlayerShuffle]: "隨機播放",
	[Key.musicPlayerRepeat]: "列表循環",
	[Key.musicPlayerRepeatOne]: "單曲循環",
	[Key.musicPlayerVolume]: "音量控制",
	[Key.musicPlayerMute]: "靜音",
	[Key.musicPlayerUnmute]: "取消靜音",
	[Key.musicPlayerProgress]: "播放進度",
	[Key.musicPlayerCover]: "封面",
	[Key.musicPlayerPlaylist]: "播放清單",
	[Key.musicPlayerLoading]: "載入中...",
	[Key.musicPlayerErrorPlaylist]: "播放清單獲取失敗",
	[Key.musicPlayerErrorSong]: "目前歌曲載入失敗，嘗試載入下一首",
	[Key.musicPlayerErrorEmpty]: "播放清單中沒有可用的歌曲",
	[Key.musicPlayerErrorCoverCORS]:
		"封面嵌入被 CORS 跨域策略阻止，音訊下載不受影響",
	[Key.musicPlayerLyricsShow]: "顯示歌詞",
	[Key.musicPlayerLyricsHide]: "隱藏歌詞",
	[Key.musicPlayerNoLyrics]: "暫無歌詞",
	[Key.musicPlayerLocateCurrent]: "定位到當前歌曲",
	[Key.musicPlayerDownload]: "下載",
	[Key.musicPlayerSettings]: "播放器設定",
	[Key.musicPlayerSettingsId]: "ID",
	[Key.musicPlayerSettingsServer]: "音樂平台",
	[Key.musicPlayerSettingsType]: "類型",
	[Key.musicPlayerSettingsConfirm]: "確定",
	[Key.musicPlayerSettingsCancel]: "取消",
	[Key.musicPlayerSettingsMode]: "模式",
	[Key.musicPlayerModeLocal]: "本機模式",
	[Key.musicPlayerModeOnline]: "線上模式",
	[Key.musicPlayerServerNetease]: "網易雲音樂",
	[Key.musicPlayerServerTencent]: "QQ音樂",
	[Key.musicPlayerServerKugou]: "酷狗音樂",
	[Key.musicPlayerTypePlaylist]: "歌單",
	[Key.musicPlayerTypeSong]: "單曲",
	[Key.musicPlayerTypeAlbum]: "專輯",
	[Key.musicPlayerTypeArtist]: "歌手",
	[Key.unknownSong]: "未知歌曲",
	[Key.unknownArtist]: "未知藝術家",

	// 相簿頁面
	[Key.albums]: "相簿",
	[Key.albumsSubtitle]: "記錄生活中的美好瞬間",
	[Key.albumsEmpty]: "暫無內容",
	[Key.albumsEmptyDesc]: "還沒有建立任何相簿，快去添加一些美好的回憶吧！",
	[Key.albumsBackToList]: "返回相簿",
	[Key.albumsPhotoCount]: "張照片",
	[Key.albumsPhotosCount]: "張照片",
	[Key.hiddenAlbum]: "隱藏相簿",
	[Key.hideAlbumTip]:
		"此相簿已設定為隱藏，不會出現在相簿清單中，但仍可透過直接連結訪問",

	// 設備頁面
	[Key.devices]: "我的設備",
	[Key.devicesSubtitle]: "這裡展示了我日常使用的各類設備",
	[Key.devicesViewDetails]: "查看詳情",

	// 專案展示頁面
	[Key.projects]: "專案展示",
	[Key.projectsSubtitle]: "我的開發專案作品集",
	[Key.projectsAll]: "全部",
	[Key.projectsWeb]: "網頁應用",
	[Key.projectsMobile]: "行動應用",
	[Key.projectsDesktop]: "桌面應用",
	[Key.projectsOther]: "其他",
	[Key.projectTechStack]: "技術棧",
	[Key.projectLiveDemo]: "線上演示",
	[Key.projectSourceCode]: "原始碼",
	[Key.projectDescription]: "專案描述",
	[Key.projectStatus]: "專案狀態",
	[Key.projectStatusCompleted]: "已完成",
	[Key.projectStatusInProgress]: "進行中",
	[Key.projectStatusPlanned]: "計劃中",
	[Key.projectsTotal]: "專案總數",
	[Key.projectsCompleted]: "已完成",
	[Key.projectsInProgress]: "進行中",
	[Key.projectsTechStack]: "技術棧統計",
	[Key.projectsFeatured]: "精選專案",
	[Key.projectsFilterEmpty]: "該分類下暫無專案",
	[Key.projectsPlanned]: "計劃中",
	[Key.projectsDemo]: "線上演示",
	[Key.projectsSource]: "原始碼",
	[Key.projectsVisit]: "前往",
	[Key.projectsGitHub]: "GitHub",

	// 技能展示頁面
	[Key.skills]: "技能展示",
	[Key.skillsSubtitle]: "我的技術技能和專業知識",
	[Key.skillsFrontend]: "前端開發",
	[Key.skillsBackend]: "後端開發",
	[Key.skillsDatabase]: "資料庫",
	[Key.skillsTools]: "開發工具",
	[Key.skillsOther]: "其他技能",
	[Key.skillLevelBeginner]: "初學者",
	[Key.skillLevelIntermediate]: "中級",
	[Key.skillLevelAdvanced]: "高級",
	[Key.skillLevelExpert]: "專家",
	[Key.skillExperience]: "經驗",
	[Key.skillYears]: "年",
	[Key.skillMonths]: "個月",
	[Key.skillsTotal]: "總技能數",
	[Key.skillsAdvancedTitle]: "專業技能",
	[Key.skillsFilterEmpty]: "該分類下暫無技能",

	// 時間線頁面
	[Key.timeline]: "時間線",
	[Key.timelineSubtitle]: "我的成長歷程和重要里程碑",
	[Key.timelineEducation]: "教育經歷",
	[Key.timelineWork]: "工作經歷",
	[Key.timelineProject]: "專案經歷",
	[Key.timelineAchievement]: "成就榮譽",
	[Key.timelinePresent]: "至今",
	[Key.timelineMonths]: "個月",
	[Key.timelineYears]: "年",
	[Key.timelineTotal]: "總計",
	[Key.timelineCurrent]: "目前狀態",
	[Key.timelineAchievements]: "成就榮譽",
	[Key.timelineFilterEmpty]: "該分類下暫無時間線記錄",

	// 回饋頁面 - 聯繫站長方式模組
	[Key.contactMe]: "聯繫站長",
	[Key.contactEmail]: "透過發送電子郵件方式聯繫站長",
	[Key.viewEmail]: "查看信箱",
	[Key.emailIndex]: "電子郵件地址 {n}",
	[Key.openEmailLink]: "前往郵件網站並複製電子郵件地址。",
	[Key.contactSocialFriends]: "透過添加社交軟體好友方式聯繫站長",
	[Key.addFriends]: "添加好友",

	// 贊助頁面
	[Key.sponsorsNotice1]:
		"如果網站內容認為有幫助，歡迎透過以下方式支持我的創作，助力打造更優質內容，所有贊助將用於網站維護、伺服器費用以及內容創作。",
	[Key.sponsorsNotice2]: "感謝支持 BrightMoon 部落格專案內容開發！",
	[Key.scanPayQRcode]: "掃碼支付",
	[Key.sponsorsPartner]: "已贊助的小夥伴",
	[Key.otherSupportOptions]: "其它支持方式",
	[Key.shareBlog]: "將我的部落格分享給更多朋友",
	[Key.leaveComment]: "在文章下方留言區留下您的想法",
	[Key.subscribeToArticles]: "訂閱 RSS 與 Atom 獲取最新文章",

	// 密碼保護
	[Key.passwordProtected]: "密碼保護",
	[Key.passwordProtectedTitle]: "此內容受密碼保護",
	[Key.passwordProtectedDescription]: "請輸入密碼以查看受保護的內容",
	[Key.passwordPlaceholder]: "請輸入密碼",
	[Key.passwordUnlock]: "解鎖",
	[Key.passwordUnlocking]: "解鎖中...",
	[Key.passwordIncorrect]: "密碼錯誤，請重試",
	[Key.passwordDecryptError]: "解密失敗，請檢查密碼是否正確",
	[Key.passwordRequired]: "請輸入密碼",
	[Key.passwordVerifying]: "驗證中...",
	[Key.passwordDecryptFailed]: "解密失敗，請檢查密碼",
	[Key.passwordDecryptRetry]: "解密失敗，請重試",
	[Key.passwordUnlockButton]: "解鎖",
	[Key.passwordHintLabel]: "密碼提示",
	[Key.copyFailed]: "複製失敗:",
	[Key.syntaxHighlightFailed]: "語法高亮失敗:",
	[Key.autoSyntaxHighlightFailed]: "自動語法高亮也失敗:",
	[Key.decryptionError]: "解密過程中發生錯誤:",

	//最後編輯時間卡片
	[Key.lastModifiedPrefix]: "距離上次編輯: ",
	[Key.lastModifiedOutdated]: "部分資訊可能已經過時",
	[Key.year]: "年",
	[Key.month]: "月",
	[Key.day]: "天",
	[Key.hour]: "小時",
	[Key.minute]: "分",
	[Key.second]: "秒",

	// RSS 頁面
	[Key.rss]: "RSS 訂閱",
	[Key.rssDescription]: "訂閱獲取最新更新",
	[Key.rssSubtitle]: "透過 RSS 訂閱，第一時間獲取最新文章和動態",
	[Key.rssLink]: "RSS 連結",
	[Key.rssCopyToReader]: "複製連結到你的 RSS 閱讀器",
	[Key.rssCopyLink]: "複製連結",
	[Key.rssLatestPosts]: "最新文章",
	[Key.rssWhatIsRSS]: "什麼是 RSS？",
	[Key.rssWhatIsRSSDescription]:
		"RSS（Really Simple Syndication）是一種用於發佈經常更新內容的標準格式。透過 RSS，你可以：",
	[Key.rssBenefit1]: "及時獲取網站最新內容，無需手動訪問",
	[Key.rssBenefit2]: "在一個地方管理多個網站的訂閱",
	[Key.rssBenefit3]: "避免錯過重要更新和文章",
	[Key.rssBenefit4]: "享受無廣告的純淨閱讀體驗",
	[Key.rssHowToUse]: "推薦使用 Feedly、Inoreader 或其他 RSS 閱讀器來訂閱本站。",

	// Atom 頁面
	[Key.atom]: "Atom 訂閱",
	[Key.atomDescription]: "訂閱獲取最新更新",
	[Key.atomSubtitle]: "透過 Atom 訂閱，第一時間獲取最新文章和動態",
	[Key.atomLink]: "Atom 連結",
	[Key.atomCopyToReader]: "複製連結到你的 Atom 閱讀器",
	[Key.atomCopyLink]: "複製連結",
	[Key.atomLatestPosts]: "最新文章",
	[Key.atomWhatIsAtom]: "什麼是 Atom？",
	[Key.atomWhatIsAtomDescription]:
		"Atom聯合格式（Atom Syndication Format）是一個基於XML的標準，用於描述訂閱源及其資訊項。透過 Atom，你可以：",
	[Key.atomBenefit1]: "及時獲取網站最新內容，無需手動訪問",
	[Key.atomBenefit2]: "在一個地方管理多個網站的訂閱",
	[Key.atomBenefit3]: "避免錯過重要更新和文章",
	[Key.atomBenefit4]: "享受無廣告的純淨閱讀體驗",
	[Key.atomHowToUse]:
		"推薦使用 Feedly、Inoreader 或其他 Atom 閱讀器來訂閱本站。",

	// 桌布模式
	[Key.wallpaperMode]: "桌布模式",
	[Key.wallpaperBanner]: "橫幅模式",
	[Key.wallpaperFullscreen]: "全螢幕模式",
	[Key.wallpaperFullscreenBanner]: "全螢幕橫幅",
	[Key.wallpaperNone]: "隱藏桌布",
	[Key.wallpaperPosition]: "桌布位置",
	[Key.wallpaperPositionTop]: "頂部",
	[Key.wallpaperPositionCenter]: "居中",
	[Key.wallpaperPositionBottom]: "底部",
	[Key.wallpaperOpacity]: "背景透明度",
	[Key.wallpaperBlur]: "背景模糊",
	[Key.cardOpacity]: "卡片透明度",

	// 導航欄透明模式
	[Key.navbarTransparentMode]: "導航欄樣式",
	[Key.navbarTransparentSemi]: "毛玻璃",
	[Key.navbarTransparentFull]: "全透明",
	[Key.navbarTransparentSemifull]: "動態透明",

	// 站點統計
	[Key.siteStats]: "站點統計",
	[Key.siteStatsPostCount]: "文章",
	[Key.siteStatsCategoryCount]: "分類",
	[Key.siteStatsTagCount]: "標籤",
	[Key.siteStatsTotalWords]: "總字數",
	[Key.siteStatsRunningDays]: "運行天數",
	[Key.siteStatsLastUpdate]: "最後活動",
	[Key.siteStatsDaysAgo]: "{days} 天前",
	[Key.siteStatsDays]: "{days} 天",
	[Key.siteStatsCurrentDate]: "日期",
	[Key.siteStatsDateFormat]: "{year}年{month}月{day}日",
	[Key.siteStatsCurrentTime]: "時間",
	[Key.siteStatsTimePeriodMorning]: "早晨",
	[Key.siteStatsTimePeriodNoon]: "中午",
	[Key.siteStatsTimePeriodAfternoon]: "下午",
	[Key.siteStatsTimePeriodEvening]: "傍晚",
	[Key.siteStatsTimePeriodNight]: "夜晚",
	[Key.siteStatsAm]: "上午",
	[Key.siteStatsPm]: "下午",
	[Key.siteStatsSeason]: "季節",
	[Key.siteStatsSeasonSpring]: "春季",
	[Key.siteStatsSeasonSummer]: "夏季",
	[Key.siteStatsSeasonAutumn]: "秋季",
	[Key.siteStatsSeasonWinter]: "冬季",

	// 日曆元件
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
	[Key.generatingPoster]: "正在生成海報...",
	[Key.copied]: "已複製",
	[Key.copyLink]: "複製連結",
	[Key.savePoster]: "儲存海報",
	[Key.scanToRead]: "掃碼閱讀",
	[Key.shareOnSocial]: "分享",
	[Key.shareOnSocialDescription]: "如果這篇文章對你有幫助，歡迎分享給更多人！",

	// 文章列表佈局
	[Key.postListLayout]: "文章列表佈局",
	[Key.listMode]: "列表",
	[Key.gridMode]: "網格",

	// 外部連結提示框
	[Key.leaveSite]: "離開本站",
	[Key.goToExternalLink]: "您即將前往外部連結：",
	[Key.warningText]: "請注意您的帳號與財產安全。",
	[Key.confirmText]: "繼續訪問",
	[Key.cancelText]: "取消",

	// 新增社群軟體好友
	[Key.copyAccount]: "複製帳號",
	[Key.openAppAdd]: "打開App添加",

	// 天氣組件
	[Key.weather]: "天氣",
	[Key.weatherNoApiKey]:
		"請在 src/config/user/weather.ts 中添加 WeatherAPI 金鑰",
	[Key.weatherLocationDisabled]: "因拒絕隱私協議，天氣定位服務已關閉",
	[Key.weatherWaitingConsent]: "等待天氣定位授權...",
	[Key.weatherDefaultLocationHint]:
		"因拒絕隱私協議，正在使用已設定的預設位置定位天氣",
	[Key.weatherDefaultLocationConfirm]: "確定",
	[Key.weatherLoading]: "正在載入天氣...",
	[Key.weatherLoadFailed]: "載入失敗",
	[Key.weatherRetry]: "重試",
	[Key.weatherSearchPlaceholder]: "搜尋城市...",
	[Key.weatherHumidity]: "濕度",
	[Key.weatherWind]: "風速",
	[Key.weatherFeelsLike]: "體感溫度",
	[Key.weatherUV]: "紫外線指數",
	[Key.weatherVisibility]: "能見度",
	[Key.weatherForecast]: "天氣預報",
	[Key.weatherToday]: "今天",
	[Key.weatherHigh]: "最高",
	[Key.weatherLow]: "最低",
	[Key.weatherCelsius]: "°C",
	[Key.weatherFahrenheit]: "°F",
	[Key.weatherKmh]: "km/h",
	[Key.weatherMph]: "mph",
	[Key.weatherChangeLocation]: "切換地區",
	[Key.weatherDetectLocation]: "自動定位",

	// 天氣條件
	[Key.weatherCondSunny]: "晴",
	[Key.weatherCondPartlyCloudy]: "多雲",
	[Key.weatherCondCloudy]: "陰",
	[Key.weatherCondFog]: "霧",
	[Key.weatherCondDrizzle]: "毛毛雨",
	[Key.weatherCondRain]: "雨",
	[Key.weatherCondHeavyRain]: "大雨",
	[Key.weatherCondSnow]: "雪",
	[Key.weatherCondHeavySnow]: "大雪",
	[Key.weatherCondSleet]: "雨夾雪",
	[Key.weatherCondThunderstorm]: "雷暴",
	[Key.weatherCondHail]: "冰雹",
	[Key.weatherCondDust]: "沙塵",

	// Cookie 隱私提示
	[Key.cookieConsentTitle]: "我們重視您的隱私",
	[Key.cookieConsentDescription]:
		"BrightMoon 使用 Cookie 來存儲和訪問裝置識別碼等數據，以提供、維護和改進我們的服務和廣告。您可以選擇「接受」以同意這些用途，或點擊「全部拒絕」來拒絕非必要的 Cookie。",
	[Key.cookieConsentIpInfo]: "正在獲取您的位置資訊...",
	[Key.cookieConsentIpTimeout]: "位置資訊獲取逾時，請稍後再試",
	[Key.cookieConsentAccept]: "我接受",
	[Key.cookieConsentReject]: "全部拒絕",
	[Key.cookieConsentLearnMore]: "查看隱私聲明",
	[Key.cookieConsentPrivacyTitle]: "BrightMoon 隱私聲明",
	[Key.cookieConsentPrivacyIntro]:
		"我們重視您的隱私。本頁面詳細說明了我們如何使用 Cookie 和類似技術，以及我們收集的數據類型和用途。",
	[Key.cookieConsentPrivacyEssential]:
		"必要 Cookie：這些 Cookie 是網站正常運行所必需的，包括保存您的隱私選擇、維持會話狀態等。無法關閉。",
	[Key.cookieConsentPrivacyAnalytics]:
		"分析 Cookie：我們使用這些 Cookie 來了解網站的訪問情況，例如頁面瀏覽量、訪問來源等，以幫助我們改進網站體驗。",
	[Key.cookieConsentPrivacyAdvertising]:
		"廣告 Cookie：這些 Cookie 用於提供與您更相關的廣告內容，並衡量廣告活動的效果。",

	[Key.cookieConsentPrivacyThirdParty]:
		"第三方服務：我們集成了一些第三方服務（如天氣定位、Twikoo 評論系統等），這些服務可能會收集和使用您的數據。",
	[Key.cookieConsentPrivacyRejectNotice]: "拒絕隱私協議將禁用部分功能。",
	[Key.cookieConsentPrivacyClose]: "關閉",

	// Twikoo 留言系統
	[Key.twikooInitializing]: "正在初始化 Twikoo 留言系統...",
	[Key.twikooNotConfigured]: "Twikoo 留言系統暫未配置",
	[Key.twikooConfigHint]:
		"請在 src/config/user/comment.ts 中配置 Twikoo 留言系統",
	[Key.twikooPrivacyRejected]: "因拒絕隱私协议，Twikoo 留言系統已關閉",

	// 版本更新檢測
	[Key.versionCheck]: "檢查更新",
	[Key.versionLatest]: "已是最新版本",
	[Key.versionNewVersion]: "發現新版本",
	[Key.versionChecking]: "檢查中...",
	[Key.versionCheckError]: "檢查失敗",
	[Key.versionPreRelease]: "測試版",
	[Key.versionCheckFailedTitle]: "檢查更新失敗",
	[Key.versionCheckFailedDesc]:
		"無法檢查更新，通常是由於遠端倉庫請求頻率限制或者沒有填入遠端倉庫 API 位址導致更新失敗，請稍後再試。",
	[Key.versionCheckSuccessTitle]: "檢查成功",
	[Key.versionCheckSuccessDesc]: "目前沒有發現新版本，您已是最新版本。",
	[Key.versionDownload]: "下載最新版本",
	[Key.versionUpdateWarning]:
		"推薦使用 BrightMoon 部落格框架升級工具，升級前請備份好資料。",

	// 麵包屑導航
	[Key.suggestion]: "你可能想訪問",
	[Key.navBack]: "返回上一頁",
	[Key.navForward]: "前往下一頁",
	[Key.breadcrumbExpand]: "展開麵包屑導航",
	[Key.breadcrumbCollapse]: "收起麵包屑導航",

	// 回到頂部按鈕
	[Key.backToTop]: "回到頂部",

	// 瀏覽器核心檢測
	[Key.browserUnsupportedTitle]: "瀏覽器核心版本過低",
	[Key.browserUnsupportedDesc]:
		"目前瀏覽器核心版本過低，部分功能與頁面樣式可能無法正常顯示，請改用最新版本的瀏覽器後再訪問。",
	[Key.browserUnsupportedCurrent]: "目前瀏覽器核心版本：",
	[Key.browserUnsupportedRequired]: "最低瀏覽器核心版本：",
	[Key.browserUnsupportedHint]: "推薦使用以下主流瀏覽器：",
	[Key.browserUnsupportedChrome]: "Chrome",
	[Key.browserUnsupportedEdge]: "Edge",
	[Key.browserUnsupportedFirefox]: "Firefox",
	[Key.browserUnsupportedSafari]: "Safari",
};
