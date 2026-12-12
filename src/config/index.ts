/**
 * BrightMoon 配置入口（合并默认值与用户覆盖）
 *
 * 本文件由框架维护，请勿在此处修改个人配置：
 *   - 默认值请见 src/config/defaults/（升级时会被覆盖）
 *   - 用户配置请见 src/config/user/（升级时受保护）
 */

import type {
	AddpaymentConfig,
	AlbumsDataConfig,
	AnimeDataConfig,
	AnnouncementConfig,
	CommentConfig,
	ContactEmailConfig,
	ContactMethods,
	DailyQuoteConfig,
	DevicesDataConfig,
	DiaryDataConfig,
	DistCompressConfig,
	ExpressiveCodeConfig,
	ExternalLinkConfirmConfig,
	FooterConfig,
	FriendsDataConfig,
	ImageOptimizeConfig,
	LicenseConfig,
	MusicPlayerConfig,
	NavBarConfig,
	PermalinkConfig,
	PioConfig,
	ProfileConfig,
	ProjectsDataConfig,
	SakuraConfig,
	ShareConfig,
	SidebarLayoutConfig,
	SiteConfig,
	SkillsDataConfig,
	TimelineDataConfig,
	UpgradeConfig,
	VersionCheckConfig,
	WeatherConfig,
} from "../types/config";
import {
	defaultAddpaymentConfig,
	defaultAlbumsDataConfig,
	defaultAnimeDataConfig,
	defaultAnnouncementConfig,
	defaultCommentConfig,
	defaultContactEmailConfig,
	defaultContactMethods,
	defaultDailyQuoteConfig,
	defaultDevicesDataConfig,
	defaultDiaryDataConfig,
	defaultDistCompressConfig,
	defaultExpressiveCodeConfig,
	defaultExternalLinkConfirmConfig,
	defaultFooterConfig,
	defaultFriendsDataConfig,
	defaultImageOptimizeConfig,
	defaultLicenseConfig,
	defaultMusicPlayerConfig,
	defaultNavBarConfig,
	defaultPermalinkConfig,
	defaultPioConfig,
	defaultProfileConfig,
	defaultProjectsDataConfig,
	defaultSakuraConfig,
	defaultShareConfig,
	defaultSidebarLayoutConfig,
	defaultSiteConfig,
	defaultSkillsDataConfig,
	defaultTimelineDataConfig,
	defaultUpgradeConfig,
	defaultVersionCheckConfig,
	defaultWeatherConfig,
} from "./defaults";
import {
	userAddpaymentConfig,
	userAlbumsDataConfig,
	userAnimeDataConfig,
	userAnnouncementConfig,
	userCommentConfig,
	userContactEmailConfig,
	userContactMethods,
	userDailyQuoteConfig,
	userDevicesDataConfig,
	userDiaryDataConfig,
	userDistCompressConfig,
	userExpressiveCodeConfig,
	userExternalLinkConfirmConfig,
	userFooterConfig,
	userFriendsDataConfig,
	userImageOptimizeConfig,
	userLicenseConfig,
	userMusicPlayerConfig,
	userNavBarConfig,
	userPermalinkConfig,
	userPioConfig,
	userProfileConfig,
	userProjectsDataConfig,
	userSakuraConfig,
	userShareConfig,
	userSidebarLayoutConfig,
	userSiteConfig,
	userSkillsDataConfig,
	userTimelineDataConfig,
	userUpgradeConfig,
	userVersionCheckConfig,
	userWeatherConfig,
} from "./user";

interface UserConfig {
	siteConfig?: Partial<SiteConfig>;
	navBarConfig?: Partial<NavBarConfig>;
	profileConfig?: Partial<ProfileConfig>;
	licenseConfig?: Partial<LicenseConfig>;
	permalinkConfig?: Partial<PermalinkConfig>;
	expressiveCodeConfig?: Partial<ExpressiveCodeConfig>;
	commentConfig?: Partial<CommentConfig>;
	shareConfig?: Partial<ShareConfig>;
	externalLinkConfirmConfig?: Partial<ExternalLinkConfirmConfig>;
	contactEmailConfig?: Partial<ContactEmailConfig>;
	contactMethods?: Partial<ContactMethods>;
	addpaymentConfig?: Partial<AddpaymentConfig>;
	announcementConfig?: Partial<AnnouncementConfig>;
	dailyQuoteConfig?: Partial<DailyQuoteConfig>;
	musicPlayerConfig?: Partial<MusicPlayerConfig>;
	footerConfig?: Partial<FooterConfig>;
	versionCheckConfig?: Partial<VersionCheckConfig>;
	upgradeConfig?: Partial<UpgradeConfig>;
	weatherConfig?: Partial<WeatherConfig>;
	sidebarLayoutConfig?: Partial<SidebarLayoutConfig>;
	sakuraConfig?: Partial<SakuraConfig>;
	pioConfig?: Partial<PioConfig>;
	imageOptimizeConfig?: Partial<ImageOptimizeConfig>;
	distCompressConfig?: Partial<DistCompressConfig>;
	animeDataConfig?: Partial<AnimeDataConfig>;
	albumsDataConfig?: Partial<AlbumsDataConfig>;
	devicesDataConfig?: Partial<DevicesDataConfig>;
	diaryDataConfig?: Partial<DiaryDataConfig>;
	friendsDataConfig?: Partial<FriendsDataConfig>;
	projectsDataConfig?: Partial<ProjectsDataConfig>;
	skillsDataConfig?: Partial<SkillsDataConfig>;
	timelineDataConfig?: Partial<TimelineDataConfig>;
}

const userConfig: UserConfig = {
	siteConfig: userSiteConfig,
	navBarConfig: userNavBarConfig,
	profileConfig: userProfileConfig,
	licenseConfig: userLicenseConfig,
	permalinkConfig: userPermalinkConfig,
	expressiveCodeConfig: userExpressiveCodeConfig,
	commentConfig: userCommentConfig,
	shareConfig: userShareConfig,
	externalLinkConfirmConfig: userExternalLinkConfirmConfig,
	contactEmailConfig: userContactEmailConfig,
	contactMethods: userContactMethods,
	addpaymentConfig: userAddpaymentConfig,
	announcementConfig: userAnnouncementConfig,
	dailyQuoteConfig: userDailyQuoteConfig,
	musicPlayerConfig: userMusicPlayerConfig,
	footerConfig: userFooterConfig,
	imageOptimizeConfig: userImageOptimizeConfig,
	distCompressConfig: userDistCompressConfig,
	versionCheckConfig: userVersionCheckConfig,
	upgradeConfig: userUpgradeConfig,
	weatherConfig: userWeatherConfig,
	sidebarLayoutConfig: userSidebarLayoutConfig,
	sakuraConfig: userSakuraConfig,
	pioConfig: userPioConfig,
	animeDataConfig: userAnimeDataConfig,
	albumsDataConfig: userAlbumsDataConfig,
	devicesDataConfig: userDevicesDataConfig,
	diaryDataConfig: userDiaryDataConfig,
	friendsDataConfig: userFriendsDataConfig,
	projectsDataConfig: userProjectsDataConfig,
	skillsDataConfig: userSkillsDataConfig,
	timelineDataConfig: userTimelineDataConfig,
};

/**
 * 深合并工具：递归合并 override 中的值到 base 中
 * @param base - 默认值（来自 config/defaults/）
 * @param override - 用户覆盖值（来自 config/user/）
 * @returns 合并后的配置对象
 */
function deepMerge<T>(base: T, override: Partial<T> | undefined): T {
	if (override === undefined || override === null) return base;

	// 数组或非纯对象直接替换
	if (Array.isArray(override) || typeof override !== "object") {
		return override as T;
	}

	// base 不是对象则直接返回 override
	if (typeof base !== "object" || base === null || Array.isArray(base)) {
		return override as T;
	}

	// 递归合并对象
	const result: Record<string, unknown> = {
		...(base as Record<string, unknown>),
	};
	for (const key of Object.keys(override as Record<string, unknown>)) {
		const baseVal = (base as Record<string, unknown>)[key];
		const overrideVal = (override as Record<string, unknown>)[key];
		if (
			typeof baseVal === "object" &&
			baseVal !== null &&
			!Array.isArray(baseVal) &&
			typeof overrideVal === "object" &&
			overrideVal !== null &&
			!Array.isArray(overrideVal)
		) {
			result[key] = deepMerge(baseVal, overrideVal as Partial<typeof baseVal>);
		} else if (overrideVal !== undefined) {
			result[key] = overrideVal;
		}
	}
	return result as T;
}

/**
 * 数据类配置优先合并：优先使用用户配置的值，未配置回退到默认值
 * 仅用于相册、友链、项目展示等数据类配置。
 */
function deepMergeOverride<T>(base: T, override: Partial<T> | undefined): T {
	// 用户未配置的键，直接用默认值
	if (override === undefined || override === null) return base;
	// 如果 base 或 override 不是普通对象，直接用 override
	if (
		typeof base !== "object" ||
		base === null ||
		Array.isArray(base) ||
		typeof override !== "object" ||
		Array.isArray(override)
	) {
		return deepMerge(base, override);
	}

	const baseRecord = base as Record<string, unknown>;
	const overrideRecord = override as Record<string, unknown>;

	// 判断两个值是否完全相同（排序后逐层比较）
	const normalize = (value: unknown): unknown => {
		if (Array.isArray(value)) return value.map(normalize);
		if (typeof value !== "object" || value === null) return value;
		return Object.fromEntries(
			Object.keys(value)
				.sort()
				.map((key) => [
					key,
					normalize((value as Record<string, unknown>)[key]),
				]),
		);
	};
	const isSame = (a: unknown, b: unknown): boolean => {
		if (Array.isArray(a)) {
			if (!Array.isArray(b) || a.length !== b.length) return false;
			return a.every((item, index) => isSame(item, b[index]));
		}
		if (typeof a === "object" && a !== null) {
			if (typeof b !== "object" || b === null) return false;
			return Object.keys(a).every(
				(key) =>
					key in (b as Record<string, unknown>) &&
					isSame(
						(a as Record<string, unknown>)[key],
						(b as Record<string, unknown>)[key],
					),
			);
		}
		return a === b;
	};

	const result: Record<string, unknown> = { ...baseRecord };
	for (const [key, overrideVal] of Object.entries(overrideRecord)) {
		if (overrideVal === undefined) continue;
		const defaultValue = baseRecord[key];
		// 如果用户配置的值与默认值相同，直接用默认值
		if (isSame(normalize(defaultValue), normalize(overrideVal))) {
			result[key] = defaultValue;
			continue;
		}
		// 发现用户配置，直接用用户配置的值
		result[key] = overrideVal;
	}
	// 未配置的键，保留默认值
	for (const key of Object.keys(baseRecord)) {
		if (!(key in result)) result[key] = baseRecord[key];
	}
	return result as T;
}

// 导出合并后的配置对象
export const siteConfig: SiteConfig = deepMerge(
	defaultSiteConfig,
	userConfig.siteConfig,
);

export const navBarConfig: NavBarConfig = deepMerge(
	defaultNavBarConfig,
	userConfig.navBarConfig,
);

export const profileConfig: ProfileConfig = deepMerge(
	defaultProfileConfig,
	userConfig.profileConfig,
);

export const licenseConfig: LicenseConfig = deepMerge(
	defaultLicenseConfig,
	userConfig.licenseConfig,
);

export const permalinkConfig: PermalinkConfig = deepMerge(
	defaultPermalinkConfig,
	userConfig.permalinkConfig,
);

export const expressiveCodeConfig: ExpressiveCodeConfig = deepMerge(
	defaultExpressiveCodeConfig,
	userConfig.expressiveCodeConfig,
);

export const commentConfig: CommentConfig = deepMerge(
	defaultCommentConfig,
	userConfig.commentConfig,
);

export const shareConfig: ShareConfig = deepMerge(
	defaultShareConfig,
	userConfig.shareConfig,
);

export const externalLinkConfirmConfig: ExternalLinkConfirmConfig = deepMerge(
	defaultExternalLinkConfirmConfig,
	userConfig.externalLinkConfirmConfig,
);

export const contactEmailConfig: ContactEmailConfig = deepMerge(
	defaultContactEmailConfig,
	userConfig.contactEmailConfig,
);

export const contactMethods: ContactMethods = deepMerge(
	defaultContactMethods,
	userConfig.contactMethods,
);

export const addpaymentConfig: AddpaymentConfig = deepMerge(
	defaultAddpaymentConfig,
	userConfig.addpaymentConfig,
);

export const announcementConfig: AnnouncementConfig = deepMerge(
	defaultAnnouncementConfig,
	userConfig.announcementConfig,
);

export const dailyQuoteConfig: DailyQuoteConfig = deepMerge(
	defaultDailyQuoteConfig,
	userConfig.dailyQuoteConfig,
);

export const musicPlayerConfig: MusicPlayerConfig = deepMerge(
	defaultMusicPlayerConfig,
	userConfig.musicPlayerConfig,
);

export const footerConfig: FooterConfig = deepMerge(
	defaultFooterConfig,
	userConfig.footerConfig,
);

export const imageOptimizeConfig: ImageOptimizeConfig = deepMerge(
	defaultImageOptimizeConfig,
	userConfig.imageOptimizeConfig,
);

export const distCompressConfig: DistCompressConfig = deepMerge(
	defaultDistCompressConfig,
	userConfig.distCompressConfig,
);

export const versionCheckConfig: VersionCheckConfig = deepMerge(
	defaultVersionCheckConfig,
	userConfig.versionCheckConfig,
);

export const upgradeConfig: UpgradeConfig = deepMerge(
	defaultUpgradeConfig,
	userConfig.upgradeConfig,
);

export const weatherConfig: WeatherConfig = deepMerge(
	defaultWeatherConfig,
	userConfig.weatherConfig,
);

export const sidebarLayoutConfig: SidebarLayoutConfig = deepMerge(
	defaultSidebarLayoutConfig,
	userConfig.sidebarLayoutConfig,
);

export const sakuraConfig: SakuraConfig = deepMerge(
	defaultSakuraConfig,
	userConfig.sakuraConfig,
);

export const pioConfig: PioConfig = deepMerge(
	defaultPioConfig,
	userConfig.pioConfig,
);

export const animeDataConfig: AnimeDataConfig = deepMergeOverride(
	defaultAnimeDataConfig,
	userConfig.animeDataConfig,
);

export const albumsDataConfig: AlbumsDataConfig = deepMergeOverride(
	defaultAlbumsDataConfig,
	userConfig.albumsDataConfig,
);

export const devicesDataConfig: DevicesDataConfig = deepMergeOverride(
	defaultDevicesDataConfig,
	userConfig.devicesDataConfig,
);

export const diaryDataConfig: DiaryDataConfig = deepMergeOverride(
	defaultDiaryDataConfig,
	userConfig.diaryDataConfig,
);

export const friendsDataConfig: FriendsDataConfig = deepMergeOverride(
	defaultFriendsDataConfig,
	userConfig.friendsDataConfig,
);

export const projectsDataConfig: ProjectsDataConfig = deepMergeOverride(
	defaultProjectsDataConfig,
	userConfig.projectsDataConfig,
);

export const skillsDataConfig: SkillsDataConfig = deepMergeOverride(
	defaultSkillsDataConfig,
	userConfig.skillsDataConfig,
);

export const timelineDataConfig: TimelineDataConfig = deepMergeOverride(
	defaultTimelineDataConfig,
	userConfig.timelineDataConfig,
);
