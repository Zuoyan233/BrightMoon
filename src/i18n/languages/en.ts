import Key from "../i18nKey";
import type { Translation } from "../translation";

export const en: Translation = {
	[Key.home]: "Home",
	[Key.about]: "About",
	[Key.archive]: "Archive",
	[Key.search]: "Search",
	[Key.feedback]: "Feedback",
	[Key.other]: "Other",

	// Translation panel title
	[Key.translateHeader]: "Select Language",

	// Navigation bar titles
	[Key.navLinks]: "Links",
	[Key.navMy]: "My",
	[Key.navAbout]: "About",
	[Key.sponsors]: "Sponsors",
	[Key.navOthers]: "Others",

	[Key.tags]: "Tags",
	[Key.categories]: "Categories",
	[Key.recentPosts]: "Recent Posts",

	// TOC
	[Key.tocTitle]: "Table of Contents",

	// Announcement
	[Key.announcement]: "Announcement",
	[Key.announcementClose]: "Close",

	// Daily Quote
	[Key.dailyQuote]: "Daily Quote",

	[Key.comments]: "Comments",
	[Key.friends]: "Friends",
	[Key.friendsSubtitle]: "Discover more great websites",
	[Key.friendsSearchPlaceholder]: "Search friend's name or description...",
	[Key.friendsFilterAll]: "All",
	[Key.friendsNoResults]: "No matching friends found",
	[Key.friendsVisit]: "Visit",
	[Key.friendsCopyLink]: "Copy Link",
	[Key.friendsTags]: "Tags",
	[Key.friendsNoticeTitle]: "Notes",
	[Key.friendsNoticeReciprocal]:
		"Please add this site to your friends page first, and we will add yours after confirmation.",
	[Key.friendsNoticeMaintenance]:
		"Friend links that are inaccessible for a long time or contain illegal content will be removed.",
	[Key.friendsNoticeContent]:
		"Content must be positive and free of any illegal content such as pornography, reactionary, or violence.",
	[Key.friendsNoticeHttps]:
		"HTTPS support, original content, accessible and regularly updated.",
	[Key.friendsApplyTemplate]: "Friend Link Application Template",
	[Key.friendsApplyHint]:
		"Please leave a comment below to apply for a friend link, using the following format:",
	[Key.untitled]: "Untitled",
	[Key.uncategorized]: "Uncategorized",
	[Key.noTags]: "No Tags",
	[Key.showAllTags]: "Show all tags",
	[Key.hideAllTags]: "Hide all tags",

	[Key.wordCount]: "word",
	[Key.wordsCount]: "words",
	[Key.minuteCount]: "minute",
	[Key.minutesCount]: "minutes",
	[Key.postCount]: "post",
	[Key.postsCount]: "posts",

	[Key.appearance]: "Appearance",
	[Key.themeSwitch]: "Theme Switch",
	[Key.themeColor]: "Theme Color",
	[Key.sakuraEffect]: "Sakura Effect",
	[Key.wavesEffect]: "Waves Effect",
	[Key.wavesPerformanceMode]: "Performance Mode",
	[Key.homeText]: "Banner Display",

	[Key.lightMode]: "Light",
	[Key.darkMode]: "Dark",
	[Key.systemMode]: "System",

	[Key.more]: "More",
	[Key.collapse]: "Collapse",

	[Key.author]: "Author",
	[Key.publishedAt]: "Published at",
	[Key.license]: "License",
	[Key.anime]: "Anime",
	[Key.diary]: "Diary",

	// Anime Page
	[Key.animeSubtitle]: "Record my anime journey",
	[Key.animeStatusWatching]: "Watching",
	[Key.animeStatusCompleted]: "Watched",
	[Key.animeStatusPlanned]: "Plan to Watch",
	[Key.animeStatusOnHold]: "On Hold",
	[Key.animeStatusDropped]: "Dropped",
	[Key.animeFilterAll]: "All",
	[Key.animeYear]: "Year",
	[Key.animeStudio]: "Studio",
	[Key.animeEmpty]: "No anime data available",
	[Key.animeEmptyBangumi]:
		"Please check Bangumi configuration or network connection",
	[Key.animeEmptyBilibili]:
		"Bilibili data is empty. Please run `pnpm run update-bilibili` to get data",
	[Key.animeSetBangumiUserId]:
		"Please set your Bangumi userID in the src/config/user/site.ts file",
	[Key.animeSetBilibiliVmId]:
		"Please set your Bilibili vmID in the src/config/user/site.ts file",
	[Key.animeEmptyLocal]:
		"Please add anime information in src/config/user/anime-data.ts file",
	[Key.animeFilterEmpty]: "No anime found in this category",

	// Diary Page
	[Key.diarySubtitle]: "Share life, anytime, anywhere",
	[Key.diaryCount]: "diary entries",
	[Key.diaryReply]: "Reply",
	[Key.diaryMinutesAgo]: "minutes ago",
	[Key.diaryHoursAgo]: "hours ago",
	[Key.diaryDaysAgo]: "days ago",

	// 404 Page
	[Key.notFound]: "404",
	[Key.notFoundTitle]: "Page Not Found",
	[Key.notFoundDescription]:
		"Sorry, the page you visited does not exist or has been moved.",
	[Key.backToHome]: "Back to Home",

	// Music Player
	[Key.musicPlayer]: "Music Player",
	[Key.musicPlayerPause]: "Pause",
	[Key.musicPlayerPlay]: "Play",
	[Key.musicPlayerPrevious]: "Previous",
	[Key.musicPlayerNext]: "Next",
	[Key.musicPlayerShuffle]: "Shuffle",
	[Key.musicPlayerRepeat]: "Repeat All",
	[Key.musicPlayerRepeatOne]: "Repeat One",
	[Key.musicPlayerVolume]: "Volume Control",
	[Key.musicPlayerMute]: "Mute",
	[Key.musicPlayerUnmute]: "Unmute",
	[Key.musicPlayerProgress]: "Playback Progress",
	[Key.musicPlayerCover]: "Cover",
	[Key.musicPlayerPlaylist]: "Playlist",
	[Key.musicPlayerLoading]: "Loading...",
	[Key.musicPlayerErrorPlaylist]: "Failed to fetch playlist",
	[Key.musicPlayerErrorSong]: "Failed to load current song, trying next",
	[Key.musicPlayerErrorEmpty]: "No available songs in playlist",
	[Key.musicPlayerErrorCoverCORS]:
		"Cover embedding blocked by CORS policy. Audio download is not affected.",
	[Key.musicPlayerLyricsShow]: "Show Lyrics",
	[Key.musicPlayerLyricsHide]: "Hide Lyrics",
	[Key.musicPlayerNoLyrics]: "No lyrics available",
	[Key.musicPlayerLocateCurrent]: "Locate current song",
	[Key.musicPlayerDownload]: "Download",
	[Key.musicPlayerSettings]: "Player Settings",
	[Key.musicPlayerSettingsId]: "ID",
	[Key.musicPlayerSettingsServer]: "Music Server",
	[Key.musicPlayerSettingsType]: "Type",
	[Key.musicPlayerSettingsConfirm]: "Confirm",
	[Key.musicPlayerSettingsCancel]: "Cancel",
	[Key.musicPlayerSettingsMode]: "Mode",
	[Key.musicPlayerModeLocal]: "Local Mode",
	[Key.musicPlayerModeOnline]: "Online Mode",
	[Key.musicPlayerServerNetease]: "NetEase Cloud",
	[Key.musicPlayerServerTencent]: "QQ Music",
	[Key.musicPlayerServerKugou]: "Kugou Music",
	[Key.musicPlayerTypePlaylist]: "Playlist",
	[Key.musicPlayerTypeSong]: "Song",
	[Key.musicPlayerTypeAlbum]: "Album",
	[Key.musicPlayerTypeArtist]: "Artist",
	[Key.unknownSong]: "Unknown Song",
	[Key.unknownArtist]: "Unknown Artist",

	// Albums Page
	[Key.albums]: "Albums",
	[Key.albumsSubtitle]: "Record beautiful moments in life",
	[Key.albumsEmpty]: "No content",
	[Key.albumsEmptyDesc]:
		"No albums have been created yet. Go add some beautiful memories!",
	[Key.albumsBackToList]: "Back to Albums",
	[Key.albumsPhotoCount]: "Photos",
	[Key.albumsPhotosCount]: "Photos",
	[Key.hiddenAlbum]: "Hidden Album",
	[Key.hideAlbumTip]:
		"This album is set to hidden and will not appear in the album list, but can still be accessed via a direct link",

	// Devices Page
	[Key.devices]: "My Devices",
	[Key.devicesSubtitle]: "Here are the devices I use in my daily life",
	[Key.devicesViewDetails]: "View Details",

	// Projects Page
	[Key.projects]: "Projects",
	[Key.projectsSubtitle]: "My development project portfolio",
	[Key.projectsAll]: "All",
	[Key.projectsWeb]: "Web Applications",
	[Key.projectsMobile]: "Mobile Applications",
	[Key.projectsDesktop]: "Desktop Applications",
	[Key.projectsOther]: "Other",
	[Key.projectTechStack]: "Tech Stack",
	[Key.projectLiveDemo]: "Live Demo",
	[Key.projectSourceCode]: "Source Code",
	[Key.projectDescription]: "Project Description",
	[Key.projectStatus]: "Status",
	[Key.projectStatusCompleted]: "Completed",
	[Key.projectStatusInProgress]: "In Progress",
	[Key.projectStatusPlanned]: "Planned",
	[Key.projectsTotal]: "Total Projects",
	[Key.projectsCompleted]: "Completed",
	[Key.projectsInProgress]: "In Progress",
	[Key.projectsTechStack]: "Tech Stack Statistics",
	[Key.projectsFeatured]: "Featured Projects",
	[Key.projectsFilterEmpty]: "No projects in this category",
	[Key.projectsPlanned]: "Planned",
	[Key.projectsDemo]: "Live Demo",
	[Key.projectsSource]: "Source Code",
	[Key.projectsVisit]: "Visit Project",
	[Key.projectsGitHub]: "GitHub",

	// RSS Page
	[Key.rss]: "RSS Feed",
	[Key.rssDescription]: "Subscribe to get latest updates",
	[Key.rssSubtitle]:
		"Subscribe via RSS to get the latest articles and updates immediately",
	[Key.rssLink]: "RSS Link",
	[Key.rssCopyToReader]: "Copy link to your RSS reader",
	[Key.rssCopyLink]: "Copy Link",
	[Key.rssLatestPosts]: "Latest Posts",
	[Key.rssWhatIsRSS]: "What is RSS?",
	[Key.rssWhatIsRSSDescription]:
		"RSS (Really Simple Syndication) is a standard format for publishing frequently updated content. With RSS, you can:",
	[Key.rssBenefit1]:
		"Get latest website content in time without manually visiting",
	[Key.rssBenefit2]: "Manage subscriptions to multiple websites in one place",
	[Key.rssBenefit3]: "Avoid missing important updates and articles",
	[Key.rssBenefit4]: "Enjoy an ad-free, clean reading experience",
	[Key.rssHowToUse]:
		"It is recommended to use Feedly, Inoreader or other RSS readers to subscribe to this site.",

	// Atom Page
	[Key.atom]: "Atom Feed",
	[Key.atomDescription]: "Subscribe to get latest updates",
	[Key.atomSubtitle]:
		"Subscribe via Atom to get the latest articles and updates immediately",
	[Key.atomLink]: "Atom Link",
	[Key.atomCopyToReader]: "Copy link to your Atom reader",
	[Key.atomCopyLink]: "Copy Link",
	[Key.atomLatestPosts]: "Latest Posts",
	[Key.atomWhatIsAtom]: "What is Atom?",
	[Key.atomWhatIsAtomDescription]:
		"Atom (Atom Syndication Format) is an XML-based standard for describing feeds and their items. With Atom, you can:",
	[Key.atomBenefit1]:
		"Get latest website content in time without manually visiting",
	[Key.atomBenefit2]: "Manage subscriptions to multiple websites in one place",
	[Key.atomBenefit3]: "Avoid missing important updates and articles",
	[Key.atomBenefit4]: "Enjoy an ad-free, clean reading experience",
	[Key.atomHowToUse]:
		"It is recommended to use Feedly, Inoreader or other Atom readers to subscribe to this site.",

	// Wallpaper mode
	[Key.wallpaperMode]: "Wallpaper Mode",
	[Key.wallpaperBanner]: "Banner Mode",
	[Key.wallpaperFullscreen]: "Fullscreen Mode",
	[Key.wallpaperFullscreenBanner]: "Fullscreen Banner",
	[Key.wallpaperNone]: "Hide Wallpaper",
	[Key.wallpaperPosition]: "Wallpaper Position",
	[Key.wallpaperPositionTop]: "Top",
	[Key.wallpaperPositionCenter]: "Center",
	[Key.wallpaperPositionBottom]: "Bottom",
	[Key.wallpaperOpacity]: "Background Opacity",
	[Key.wallpaperBlur]: "Background Blur",
	[Key.cardOpacity]: "Card Opacity",

	// Navbar transparent mode
	[Key.navbarTransparentMode]: "Navbar Style",
	[Key.navbarTransparentSemi]: "Frosted",
	[Key.navbarTransparentFull]: "Transparent",
	[Key.navbarTransparentSemifull]: "Dynamic",

	// Skills Page
	[Key.skills]: "Skills",
	[Key.skillsSubtitle]: "My technical skills and expertise",
	[Key.skillsFrontend]: "Frontend Development",
	[Key.skillsBackend]: "Backend Development",
	[Key.skillsDatabase]: "Database",
	[Key.skillsTools]: "Development Tools",
	[Key.skillsOther]: "Other Skills",
	[Key.skillLevelBeginner]: "Beginner",
	[Key.skillLevelIntermediate]: "Intermediate",
	[Key.skillLevelAdvanced]: "Advanced",
	[Key.skillLevelExpert]: "Expert",
	[Key.skillExperience]: "Experience",
	[Key.skillYears]: "years",
	[Key.skillMonths]: "months",
	[Key.skillsTotal]: "Total Skills",
	[Key.skillsAdvancedTitle]: "Professional Skills",
	[Key.skillsFilterEmpty]: "No skills in this category",

	// Timeline Page
	[Key.timeline]: "Timeline",
	[Key.timelineSubtitle]: "My growth journey and important milestones",
	[Key.timelineEducation]: "Education",
	[Key.timelineWork]: "Work Experience",
	[Key.timelineProject]: "Project Experience",
	[Key.timelineAchievement]: "Achievements",
	[Key.timelinePresent]: "Present",
	[Key.timelineMonths]: "months",
	[Key.timelineYears]: "years",
	[Key.timelineTotal]: "Total",
	[Key.timelineCurrent]: "Current Status",
	[Key.timelineAchievements]: "Achievements",
	[Key.timelineFilterEmpty]: "No timeline records in this category",

	// Feedback Page - Contact the webmaster Module
	[Key.contactMe]: "Contact the webmaster",
	[Key.contactEmail]: "Contact the webmaster via email",
	[Key.viewEmail]: "View email",
	[Key.emailIndex]: "Email {n}",
	[Key.openEmailLink]: "Open the mail website and copy the email address.",
	[Key.contactSocialFriends]:
		"Contact the webmaster by adding them as a social media friend",
	[Key.addFriends]: "Add Friend",

	// Sponsorship Page
	[Key.sponsorsNotice1]:
		"If you find the website content helpful, please support my work through the following methods to help create better content. All sponsorships will be used for website maintenance, server costs, and content creation.",
	[Key.sponsorsNotice2]:
		"Thank you for supporting the BrightMoon blog project content development!",
	[Key.scanPayQRcode]: "Scan to Pay",
	[Key.sponsorsPartner]: "Sponsors Partner",
	[Key.otherSupportOptions]: "Other support methods",
	[Key.shareBlog]: "Share my blog with more friends",
	[Key.leaveComment]:
		"Leave your thoughts in the comments section below the article",
	[Key.subscribeToArticles]:
		"Subscribe to RSS and Atom to get the latest articles",

	// Password Protection
	[Key.passwordProtected]: "Password Protected",
	[Key.passwordProtectedTitle]: "This content is password protected",
	[Key.passwordProtectedDescription]:
		"Please enter the password to view the protected content",
	[Key.passwordPlaceholder]: "Enter password",
	[Key.passwordUnlock]: "Unlock",
	[Key.passwordUnlocking]: "Unlocking...",
	[Key.passwordIncorrect]: "Incorrect password, please try again",
	[Key.passwordDecryptError]:
		"Decryption failed, please check if the password is correct",
	[Key.passwordRequired]: "Please enter the password",
	[Key.passwordVerifying]: "Verifying...",
	[Key.passwordDecryptFailed]: "Decryption failed, please check the password",
	[Key.passwordDecryptRetry]: "Decryption failed, please try again",
	[Key.passwordUnlockButton]: "Unlock",
	[Key.passwordHintLabel]: "Password Hint",
	[Key.copyFailed]: "Copy failed:",
	[Key.syntaxHighlightFailed]: "Syntax highlighting failed:",
	[Key.autoSyntaxHighlightFailed]: "Automatic syntax highlighting also failed:",
	[Key.decryptionError]: "An error occurred during decryption:",

	// Last Modified Time Card
	[Key.lastModifiedPrefix]: "Time since last edit: ",
	[Key.lastModifiedOutdated]: "Some information may be outdated",
	[Key.year]: "y",
	[Key.month]: "m",
	[Key.day]: "d",
	[Key.hour]: "h",
	[Key.minute]: "min",
	[Key.second]: "s",

	// Site Stats
	[Key.siteStats]: "Site Statistics",
	[Key.siteStatsPostCount]: "Posts",
	[Key.siteStatsCategoryCount]: "Categories",
	[Key.siteStatsTagCount]: "Tags",
	[Key.siteStatsTotalWords]: "Total Words",
	[Key.siteStatsRunningDays]: "Running Days",
	[Key.siteStatsLastUpdate]: "Last Activity",
	[Key.siteStatsDaysAgo]: "{days} days ago",
	[Key.siteStatsDays]: "{days} days",
	[Key.siteStatsCurrentDate]: "Date",
	[Key.siteStatsDateFormat]: "{month}/{day}/{year}",
	[Key.siteStatsCurrentTime]: "Time",
	[Key.siteStatsTimePeriodMorning]: "Moring",
	[Key.siteStatsTimePeriodNoon]: "Noon",
	[Key.siteStatsTimePeriodAfternoon]: "Afternoon",
	[Key.siteStatsTimePeriodEvening]: "Evening",
	[Key.siteStatsTimePeriodNight]: "Night",
	[Key.siteStatsAm]: "AM",
	[Key.siteStatsPm]: "PM",
	[Key.siteStatsSeason]: "Season",
	[Key.siteStatsSeasonSpring]: "Spring",
	[Key.siteStatsSeasonSummer]: "Summer",
	[Key.siteStatsSeasonAutumn]: "Autumn",
	[Key.siteStatsSeasonWinter]: "Winter",

	// Calendar Component
	[Key.calendarPrevMonth]: "Previous month",
	[Key.calendarNextMonth]: "Next month",
	[Key.calendarBackToToday]: "Back to today",
	[Key.calendarSunday]: "Sun",
	[Key.calendarMonday]: "Mon",
	[Key.calendarTuesday]: "Tue",
	[Key.calendarWednesday]: "Wed",
	[Key.calendarThursday]: "Thu",
	[Key.calendarFriday]: "Fri",
	[Key.calendarSaturday]: "Sat",
	[Key.calendarJanuary]: "Jan",
	[Key.calendarFebruary]: "Feb",
	[Key.calendarMarch]: "Mar",
	[Key.calendarApril]: "Apr",
	[Key.calendarMay]: "May",
	[Key.calendarJune]: "Jun",
	[Key.calendarJuly]: "Jul",
	[Key.calendarAugust]: "Aug",
	[Key.calendarSeptember]: "Sep",
	[Key.calendarOctober]: "Oct",
	[Key.calendarNovember]: "Nov",
	[Key.calendarDecember]: "Dec",

	// Share Functionality
	[Key.shareArticle]: "Share",
	[Key.generatingPoster]: "Generating poster...",
	[Key.copied]: "Copied",
	[Key.copyLink]: "Copy Link",
	[Key.savePoster]: "Save Poster",
	[Key.scanToRead]: "Scan to Read",
	[Key.shareOnSocial]: "Share",
	[Key.shareOnSocialDescription]:
		"If this article helped you, please share it with others!",

	// Post List Layout
	[Key.postListLayout]: "Post Layout",
	[Key.listMode]: "List",
	[Key.gridMode]: "Grid",

	// External Link Warning
	[Key.leaveSite]: "Leave this site",
	[Key.goToExternalLink]: "You are about to visit an external link:",
	[Key.warningText]: "Please be aware of your account and asset security.",
	[Key.confirmText]: "Continue to visit",
	[Key.cancelText]: "Cancel",

	// Add friends on social media
	[Key.copyAccount]: "Copy Account",
	[Key.openAppAdd]: "Open App to Add",

	// Weather Component
	[Key.weather]: "Weather",
	[Key.weatherNoApiKey]:
		"Please add WeatherAPI key in src/config/user/weather.ts",
	[Key.weatherLocationDisabled]:
		"Weather location service has been disabled due to rejection of the privacy agreement",
	[Key.weatherWaitingConsent]: "Waiting for weather location authorization...",
	[Key.weatherDefaultLocationHint]:
		"Privacy consent rejected, using default location for weather",
	[Key.weatherDefaultLocationConfirm]: "OK",
	[Key.weatherLoading]: "Loading weather...",
	[Key.weatherLoadFailed]: "Failed to load weather",
	[Key.weatherRetry]: "Retry",
	[Key.weatherSearchPlaceholder]: "Search city...",
	[Key.weatherHumidity]: "Humidity",
	[Key.weatherWind]: "Wind",
	[Key.weatherFeelsLike]: "Feels Like",
	[Key.weatherUV]: "UV Index",
	[Key.weatherVisibility]: "Visibility",
	[Key.weatherForecast]: "Weather Forecast",
	[Key.weatherToday]: "Today",
	[Key.weatherHigh]: "High",
	[Key.weatherLow]: "Low",
	[Key.weatherCelsius]: "°C",
	[Key.weatherFahrenheit]: "°F",
	[Key.weatherKmh]: "km/h",
	[Key.weatherMph]: "mph",
	[Key.weatherChangeLocation]: "Change Location",
	[Key.weatherDetectLocation]: "Detect Location",

	// Weather Conditions
	[Key.weatherCondSunny]: "Sunny",
	[Key.weatherCondPartlyCloudy]: "Partly Cloudy",
	[Key.weatherCondCloudy]: "Cloudy",
	[Key.weatherCondFog]: "Fog",
	[Key.weatherCondDrizzle]: "Drizzle",
	[Key.weatherCondRain]: "Rain",
	[Key.weatherCondHeavyRain]: "Heavy Rain",
	[Key.weatherCondSnow]: "Snow",
	[Key.weatherCondHeavySnow]: "Heavy Snow",
	[Key.weatherCondSleet]: "Sleet",
	[Key.weatherCondThunderstorm]: "Thunderstorm",
	[Key.weatherCondHail]: "Ice Pellets",
	[Key.weatherCondDust]: "Dust",

	// Cookie Consent
	[Key.cookieConsentTitle]: "We Value Your Privacy",
	[Key.cookieConsentDescription]:
		'BrightMoon uses cookies to store and access device identifiers and other data to provide, maintain, and improve our services and advertising. You can choose "Accept" to consent to these uses, or click "Reject All" to decline non-essential cookies.',
	[Key.cookieConsentIpInfo]: "Detecting your location...",
	[Key.cookieConsentIpTimeout]:
		"Location detection timed out, please try again later",
	[Key.cookieConsentAccept]: "Accept",
	[Key.cookieConsentReject]: "Reject All",
	[Key.cookieConsentLearnMore]: "View Privacy Statement",
	[Key.cookieConsentPrivacyTitle]: "BrightMoon Privacy Statement",
	[Key.cookieConsentPrivacyIntro]:
		"We value your privacy. This page details how we use cookies and similar technologies, and the types of data we collect and their purposes.",
	[Key.cookieConsentPrivacyEssential]:
		"Essential Cookies: These cookies are necessary for the website to function properly, including saving your privacy choices and maintaining session states. Cannot be disabled.",
	[Key.cookieConsentPrivacyAnalytics]:
		"Analytics Cookies: We use these cookies to understand website traffic, such as page views and traffic sources, to help us improve the site experience.",
	[Key.cookieConsentPrivacyAdvertising]:
		"Advertising Cookies: These cookies are used to deliver more relevant advertising content to you and measure the effectiveness of advertising campaigns.",

	[Key.cookieConsentPrivacyThirdParty]:
		"Third-Party Services: We integrate some third-party services (such as weather location, Twikoo comment system, etc.), which may collect and use your data.",
	[Key.cookieConsentPrivacyRejectNotice]:
		"Rejecting the privacy agreement disables some features.",
	[Key.cookieConsentPrivacyClose]: "Close",

	// Twikoo Comment System
	[Key.twikooInitializing]: "Initializing Twikoo comment system...",
	[Key.twikooNotConfigured]: "Twikoo comment system is not yet configured",
	[Key.twikooConfigHint]:
		"Please configure the Twikoo comment system in src/config/user/comment.ts",
	[Key.twikooPrivacyRejected]:
		"Twikoo comment system has been disabled due to rejection of the privacy agreement",

	// Version Check
	[Key.versionCheck]: "Check for Updates",
	[Key.versionLatest]: "Up to date",
	[Key.versionNewVersion]: "New version available",
	[Key.versionChecking]: "Checking...",
	[Key.versionCheckError]: "Check failed",
	[Key.versionPreRelease]: "Beta",
	[Key.versionCheckFailedTitle]: "Update Check Failed",
	[Key.versionCheckFailedDesc]:
		"Unable to check for updates. This is usually caused by remote repository API rate limiting or no remote repository API address configured. Please try again later.",
	[Key.versionCheckSuccessTitle]: "Check Successful",
	[Key.versionCheckSuccessDesc]: "No new version found. You are up to date.",
	[Key.versionDownload]: "Download Latest Version",
	[Key.versionUpdateWarning]:
		"It is recommended to use the BrightMoon blog framework upgrade tool. Please back up your data before upgrading.",

	// Breadcrumb Navigation
	[Key.suggestion]: "You might want to visit",
	[Key.navBack]: "Go back",
	[Key.navForward]: "Go forward",
	[Key.breadcrumbExpand]: "Expand breadcrumb navigation",
	[Key.breadcrumbCollapse]: "Collapse breadcrumb navigation",

	// Back to Top Button
	[Key.backToTop]: "Back to Top",

	// Browser engine check
	[Key.browserUnsupportedTitle]: "Browser Engine Too Old",
	[Key.browserUnsupportedDesc]:
		"Your browser engine version is too old. Some features and page styles may not display correctly. Please switch to a newer browser and visit again.",
	[Key.browserUnsupportedCurrent]: "Current browser engine version: ",
	[Key.browserUnsupportedRequired]: "Minimum browser engine version: ",
	[Key.browserUnsupportedHint]: "Recommended browsers:",
	[Key.browserUnsupportedChrome]: "Chrome",
	[Key.browserUnsupportedEdge]: "Edge",
	[Key.browserUnsupportedFirefox]: "Firefox",
	[Key.browserUnsupportedSafari]: "Safari",
};
