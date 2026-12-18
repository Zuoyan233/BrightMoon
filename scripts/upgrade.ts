/**
 * BrightMoon 博客框架升级工具
 */

import {
	type ChildProcess,
	execSync,
	type SpawnOptions,
	spawn,
} from "node:child_process";
import fs, { createWriteStream } from "node:fs";
import http from "node:http";
import https from "node:https";
import path from "node:path";
import * as readline from "node:readline";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";

/* 路径与版本常量 */
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const { version: LOCAL_VERSION } = JSON.parse(
	fs.readFileSync(path.join(ROOT, "package.json"), "utf-8"),
) as { version: string };

/* 常量 */

/* 本地升级标识 */
const SOURCE_LOCAL = "local";

/* 交互菜单返回值 */
const BACK = "__back__";

/* HTTP 最大重定向次数 */
const MAX_REDIRECTS = 5;

/* 日志颜色映射 */
type LogLevel = "ok" | "error" | "info" | "warn" | "add" | "replace";
const LOG_COLORS: Record<LogLevel, string> = {
	ok: "\x1b[32m",
	error: "\x1b[31m",
	info: "\x1b[36m",
	warn: "\x1b[33m",
	add: "\x1b[32m",
	replace: "\x1b[36m",
};

/* 全局可变状态 */
let lang = "zh";
let currentLangIndex = 0;
let stdinRawEnabled = false;
let isInterrupted = false;
let isInstallingDeps = false;

/* 待清理的临时解压目录 */
let tmpDirToClean: string | null = null;
/* 待清理的 update 目录 */
let updateDirToClean: string | null = null;
/* 待清理的失败备份文件（仅单个 zip，不包含整个 backup 目录） */
let backupFileToClean: string | null = null;
/* 备份过程中的临时文件（_backup_list.txt、_backup.ps1），中断时需清理 */
let backupTempFiles: string[] = [];

/* 正在运行的子进程，中断时立即杀掉 */
const runningProcesses = new Set<ChildProcess>();

/* 国际化字典 */
interface I18nDict {
	[key: string]: string;
}
const I18N_DICT: Record<string, I18nDict> = {
	zh: {
		welcome: "欢迎使用 BrightMoon 博客框架升级工具",
		buildDate: "当前版本",
		copyright: "Copyright © {0} Zuoyan233. All rights reserved.",
		langTitle: "请选择你的语言：",
		langZH: "简体中文",
		langZHTW: "繁體中文",
		langEN: "English",
		langJA: "日本語",
		methodTitle: "升级方式",
		backupRestoreTitle: "备份与恢复",
		backupWarning: "升级前请备份好数据，以免数据发生意外导致丢失。",
		methodOnline: "在线下载并自动升级",
		methodLocal: "本地升级",
		tipOnline:
			"将从远程仓库自动下载最新 Release 压缩包到项目根目录，解压后自动完成升级。",
		versionStable: "稳定版",
		versionPre: "预发布版",
		versionManualBackup: "创建备份",
		versionRestoreBackup: "恢复备份",
		versionTitle: "选择版本类型：",
		manualBackupDone: "创建备份完成！",
		backupExists: "检测到已有备份，是否覆盖备份？",
		backupOverwriteYes: "是，覆盖备份",
		backupOverwriteNo: "否，跳过备份",
		noBackupFound:
			"backup 目录中未找到符合规范的备份文件（BrightMoon_backup_vx.x.x.zip 或 BrightMoon_backup_vx.x.x-beta.x.zip）。",
		selectBackup: "选择要恢复的备份：",
		restoringBackup: "正在从备份恢复...",
		restoreComplete: "备份恢复完成！",
		pressAnyKey: "按任意键继续...",
		tabSelectTip: "↑↓ 选择 | ←→ 切换页面 | Enter 确认 | ESC 返回 | Ctrl+C 取消",
		tipLocal:
			"请将下载的压缩包（BrightMoon_vx.x.x.zip 或 BrightMoon_vx.x.x-beta.x.zip）放入项目根目录的「update」文件夹中，本工具将自动解压并完成升级。",
		checkingLocal: "正在检查本地 update 目录...",
		localCreated:
			"已自动创建 update 目录：{0}\n请将压缩包放入该目录后重新执行本地升级。",
		localFound: "已找到本地 update 目录。",
		noArchiveFound: "update 目录中未找到压缩包，请将压缩包放入该目录。",
		archiveFound: "已找到压缩包：{0}",
		archiveNameInvalid:
			"压缩包名称不符合规范，预期格式：BrightMoon_vx.x.x.zip 或 BrightMoon_vx.x.x-beta.x.zip，实际：{0}",
		extractingLocal: "正在解压本地压缩包...",
		cleaningUpdate: "正在清理 update 目录...",
		downloading: "正在从远程仓库下载最新 Release...",
		extracting: "正在解压...",
		analyzing: "正在分析文件级变更...",
		cleaning: "正在清理临时文件...",
		cleaningBackup: "正在清理备份残留...",
		done: "升级完成！",
		doneCheckTip:
			"请检查是否存在未同步的文件，如有问题请提交 Issue 反馈。如果您觉得工具有帮助，请考虑给 BrightMoon 项目一个星标支持我们！",
		abort: "操作已取消。",
		upgradeFailed: "升级失败:",
		interrupted: "因中断操作导致升级失败，BrightMoon 博客框架升级工具已退出。",
		cleaned: "已清理",
		skipped: "已跳过",
		cleaningTemp: "正在清理临时文件...",
		cleaningModules: "正在清理 node_modules...",
		installingDeps: "正在安装依赖...",
		manualInstall: "请手动运行 pnpm install 安装依赖。",
		depsInstalled: "依赖安装完成!",
		reportTitle: "升级报告",
		protected: "受保护（跳过）",
		fileDelete: "同步删除文件",
		fileAdd: "新增文件",
		replaced: "直接替换",
		configUpgradeTip:
			"src/config/user/ 已备份至 backup/，请把你修改过的字段迁移到 src/config/user/。",
		configRestoreTip: "已恢复为备份版本，请检查配置是否正确。",
		configUpgradeNoBackupTip:
			"框架升级成功，但是创建备份失败，如出现未知错误请手动从之前保存的备份恢复。",
		rollbackBlocked:
			"检测到回滚操作（目标版本 {0} ≤ 当前版本 {1}），不允许降级升级，已终止。",
		backingUp: "正在创建备份...",
		backupDone: "已备份至 backup/{0}\n",
		backupSkippedExisting: "backup 目录中已存在规范备份文件，跳过本次备份。",
		backupFailed: "创建备份失败，升级将继续但不提供回滚保障。",
		noRelease: "未找到 Release，升级终止。",
		noArchiveInRelease: "该 Release 中没有 BrightMoon 升级包，升级终止。",
		noNewVersion: "目前没有发现新版本，您已是最新版本。",
		noNetwork: "网络连接失败，请检查网络后重试。",
		networkTimeout: "网络请求超时，请检查网络连接后重试。",
		noApiUrl:
			"未配置远程仓库 API 地址（versionCheckConfig.apiUrl 为空），升级终止。",
		confirmTitle: "确认执行升级？",
		confirmYes: "是，开始升级",
		confirmNo: "否，取消",
		confirmHint: "按 Y 确认 | N 取消 | ESC 返回",
		selectTip: "使用 ↑↓ 方向键选择：Enter 确认 | ESC 返回 | Ctrl+C 取消",
		step: "步骤",
		version: "目标版本",
		newVersionFound: "发现新版本",
		zipNotFound:
			"未找到 zip 命令，无法创建备份。请先安装：\n  macOS: xcode-select --install\n  Linux: sudo apt install zip。",
		unzipNotFound:
			"未找到 unzip 命令，无法解压升级包。请先安装：\n  macOS: xcode-select --install\n  Linux: sudo apt install unzip。",
		sizeMismatch: "下载文件大小校验失败：预期 {0} 字节，实际 {1} 字节。",
		invalidPackageNoManifest:
			"升级包校验失败：压缩包内缺少有效的 package.json，该压缩包可能不是 BrightMoon 升级包。",
		invalidPackageName:
			"升级包校验失败：package.json 的 name 字段为「{0}」，与框架包名 brightmoon 不一致。",
		invalidPackageNoVersion:
			"升级包校验失败：package.json 缺少有效的 version 字段。",
		invalidPackageStructure:
			"升级包校验失败：压缩包内缺少 src 目录，包结构不符合 BrightMoon 框架规范。",
		invalidPackageVersionMismatch:
			"升级包校验失败：版本号不一致，文件名/Release 标注为 {0}，而包内 package.json 为 {1}。",
	},
	en: {
		welcome: "Welcome to BrightMoon Blog Framework Upgrade Tool",
		buildDate: "Current Version",
		copyright: "Copyright © {0} Zuoyan233. All rights reserved.",
		langTitle: "Please select your language:",
		langEN: "English",
		langZH: "简体中文",
		langZHTW: "繁體中文",
		langJA: "日本語",
		methodTitle: "Upgrade",
		backupRestoreTitle: "Backup & Restore",
		backupWarning:
			"Please back up your data before upgrading to avoid unexpected data loss.",
		methodOnline: "Online download & auto upgrade",
		methodLocal: "Local upgrade",
		tipOnline:
			"The latest Release will be downloaded from the remote repository to the project root, extracted, and upgraded automatically.",
		versionStable: "Stable",
		versionPre: "Pre-release",
		versionManualBackup: "Create Backup",
		versionRestoreBackup: "Restore Backup",
		versionTitle: "Select version type:",
		manualBackupDone: "Backup created!",
		backupExists: "Existing backup found, overwrite the backup?",
		backupOverwriteYes: "Yes, overwrite backup",
		backupOverwriteNo: "No, skip backup",
		noBackupFound:
			"No valid backup files found in backup directory (BrightMoon_backup_vx.x.x.zip or BrightMoon_backup_vx.x.x-beta.x.zip).",
		selectBackup: "Select a backup to restore:",
		restoringBackup: "Restoring from backup...",
		restoreComplete: "Backup restored!",
		pressAnyKey: "Press any key to continue...",
		tabSelectTip:
			"↑↓ Select | ←→ Switch page | Enter Confirm | ESC Back | Ctrl+C Cancel",
		tipLocal:
			"Please place the downloaded archive (BrightMoon_vx.x.x.zip or BrightMoon_vx.x.x-beta.x.zip) into the 'update' folder in the project root. This tool will extract it automatically and complete the upgrade.",
		checkingLocal: "Checking local update directory...",
		localCreated:
			"Update directory created automatically: {0}\nPlease place the archive into it and rerun the local upgrade.",
		localFound: "Local update directory found.",
		noArchiveFound:
			"No archive found in update directory. Please place the archive in that directory.",
		archiveFound: "Archive found: {0}",
		archiveNameInvalid:
			"Archive name is invalid. Expected format: BrightMoon_vx.x.x.zip or BrightMoon_vx.x.x-beta.x.zip, got: {0}",
		extractingLocal: "Extracting local archive...",
		cleaningUpdate: "Cleaning update directory...",
		downloading: "Downloading latest Release from remote repository...",
		extracting: "Extracting...",
		analyzing: "Analyzing file-level changes...",
		cleaning: "Cleaning up temporary files...",
		cleaningBackup: "Cleaning up backup remnants...",
		done: "Upgrade complete!",
		doneCheckTip:
			"Please check for unsynced files. If you find issues, please submit an Issue. If you find this tool helpful, please consider giving the BrightMoon project a star to support us!",
		abort: "Operation cancelled.",
		upgradeFailed: "Upgrade failed:",
		interrupted:
			"Upgrade failed due to interruption. BrightMoon Blog Framework Upgrade Tool has exited.",
		cleaned: "Cleaned",
		skipped: "Skipped",
		cleaningTemp: "Cleaning up temporary files...",
		cleaningModules: "Cleaning node_modules...",
		installingDeps: "Installing dependencies...",
		manualInstall: "Please manually run pnpm install to install dependencies.",
		depsInstalled: "Dependencies installed!",
		reportTitle: "Upgrade Report",
		protected: "Protected (skipped)",
		fileDelete: "Deleted Files",
		fileAdd: "New Files",
		replaced: "Replaced",
		configUpgradeTip:
			"src/config/user/ has been backed up to backup/. Please migrate your customized fields to src/config/user/ after upgrade.",
		configRestoreTip:
			"Restored to backup version, please verify your configuration.",
		configUpgradeNoBackupTip:
			"Framework upgraded successfully, but backup creation failed. If you encounter any unexpected errors, please manually restore from the previously saved backup.",
		rollbackBlocked:
			"Rollback detected (target version {0} ≤ current version {1}), downgrade is not allowed, aborted.",
		backingUp: "Creating backup...",
		backupDone: "Backed up to backup/{0}\n",
		backupSkippedExisting:
			"A valid backup archive already exists in the backup directory. Skipping this backup.",
		backupFailed:
			"Backup creation failed. Upgrade will continue without rollback safety.",
		noRelease: "No Release found. Upgrade aborted.",
		noArchiveInRelease:
			"No BrightMoon upgrade package found in this Release. Upgrade aborted.",
		noNewVersion:
			"No new version found. You are already on the latest version.",
		noNetwork: "Network connection failed. Please check and retry.",
		networkTimeout:
			"Network request timed out. Please check your connection and retry.",
		noApiUrl:
			"Remote repository API URL not configured (versionCheckConfig.apiUrl is empty). Upgrade aborted.",
		confirmTitle: "Confirm upgrade?",
		confirmYes: "Yes, start upgrade",
		confirmNo: "No, cancel",
		confirmHint: "Press Y to confirm | N to cancel | ESC to go back",
		selectTip:
			"Use ↑↓ arrow keys to select: Enter to confirm | ESC to go back | Ctrl+C to cancel",
		step: "Step",
		version: "Target Version",
		newVersionFound: "New version found",
		zipNotFound:
			"zip command not found, cannot create backup. Please install:\n  macOS: xcode-select --install\n  Linux: sudo apt install zip.",
		unzipNotFound:
			"unzip command not found, cannot extract upgrade archive. Please install:\n  macOS: xcode-select --install\n  Linux: sudo apt install unzip.",
		sizeMismatch: "Download size mismatch: expected {0} bytes, got {1} bytes.",
		invalidPackageNoManifest:
			"Package validation failed: no valid package.json found in the archive. It may not be a BrightMoon upgrade package.",
		invalidPackageName:
			'Package validation failed: package.json "name" is "{0}", which does not match "brightmoon".',
		invalidPackageNoVersion:
			"Package validation failed: package.json has no valid version field.",
		invalidPackageStructure:
			"Package validation failed: the src directory is missing, the archive structure does not follow the BrightMoon framework.",
		invalidPackageVersionMismatch:
			"Package validation failed: version mismatch, filename/Release says {0} but package.json says {1}.",
	},
	"zh-TW": {
		welcome: "歡迎使用 BrightMoon 博客框架升級工具",
		buildDate: "目前版本",
		copyright: "Copyright © {0} Zuoyan233. All rights reserved.",
		langTitle: "請選擇您的語言：",
		langZH: "简体中文",
		langZHTW: "繁體中文",
		langEN: "English",
		langJA: "日本語",
		methodTitle: "升級方式",
		backupRestoreTitle: "備份與復原",
		backupWarning: "升級前請備份好資料，以免資料發生意外導致遺失。",
		methodOnline: "線上下載並自動升級",
		methodLocal: "本機升級",
		tipOnline:
			"將從遠端倉庫自動下載最新 Release 壓縮包到專案根目錄，解壓後自動完成升級。",
		versionStable: "穩定版",
		versionPre: "預發佈版",
		versionManualBackup: "建立備份",
		versionRestoreBackup: "復原備份",
		versionTitle: "選擇版本類型：",
		manualBackupDone: "建立備份完成！",
		backupExists: "偵測到已有備份，是否覆蓋備份？",
		backupOverwriteYes: "是，覆蓋備份",
		backupOverwriteNo: "否，跳過備份",
		noBackupFound:
			"backup 目錄中未找到符合規範的備份檔案（BrightMoon_backup_vx.x.x.zip 或 BrightMoon_backup_vx.x.x-beta.x.zip）。",
		selectBackup: "選擇要復原的備份：",
		restoringBackup: "正在從備份復原...",
		restoreComplete: "備份復原完成！",
		pressAnyKey: "按任意鍵繼續...",
		tabSelectTip: "↑↓ 選擇 | ←→ 切換頁面 | Enter 確認 | ESC 返回 | Ctrl+C 取消",
		tipLocal:
			"請將下載的壓縮包（BrightMoon_vx.x.x.zip 或 BrightMoon_vx.x.x-beta.x.zip）放入專案根目錄的「update」資料夾中，本工具將自動解壓並完成升級。",
		checkingLocal: "正在檢查本機 update 目錄...",
		localCreated:
			"已自動建立 update 目錄：{0}\n請將壓縮包放入該目錄後重新執行本機升級。",
		localFound: "已找到本機 update 目錄。",
		noArchiveFound: "update 目錄中未找到壓縮包，請將壓縮包放入該目錄。",
		archiveFound: "已找到壓縮包：{0}",
		archiveNameInvalid:
			"壓縮包名稱不符合規範，預期格式：BrightMoon_vx.x.x.zip 或 BrightMoon_vx.x.x-beta.x.zip，實際：{0}",
		extractingLocal: "正在解壓本機壓縮包...",
		cleaningUpdate: "正在清理 update 目錄...",
		downloading: "正在從遠端倉庫下載最新 Release...",
		extracting: "正在解壓...",
		analyzing: "正在分析檔案級變更...",
		cleaning: "正在清理暫存檔案...",
		cleaningBackup: "正在清理備份殘留...",
		done: "升級完成！",
		doneCheckTip:
			"請檢查是否存在未同步的檔案，如有問題請提交 Issue 回饋。如果您覺得工具有幫助，請考慮給 BrightMoon 專案一個星標支持我們！",
		abort: "操作已取消。",
		upgradeFailed: "升級失敗：",
		interrupted: "因中斷操作導致升級失敗，BrightMoon 博客框架升級工具已退出。",
		cleaned: "已清理",
		skipped: "已跳過",
		cleaningTemp: "正在清理暫存檔案...",
		cleaningModules: "正在清理 node_modules...",
		installingDeps: "正在安裝依賴...",
		manualInstall: "請手動執行 pnpm install 安裝依賴。",
		depsInstalled: "依賴安裝完成 !",
		reportTitle: "升級報告",
		protected: "受保護（跳過）",
		fileDelete: "同步刪除檔案",
		fileAdd: "新增檔案",
		replaced: "直接替換",
		configUpgradeTip:
			"src/config/user/ 已備份至 backup/，請把你修改過的欄位遷移到 src/config/user/。",
		configRestoreTip: "已復原為備份版本，請檢查配置是否正確。",
		configUpgradeNoBackupTip:
			"框架升級成功，但是建立備份失敗，如出現未知錯誤請手動從之前儲存的備份復原。",
		rollbackBlocked:
			"偵測到回滾操作（目標版本 {0} ≤ 目前版本 {1}），不允許降級升級，已終止。",
		backingUp: "正在建立備份...",
		backupDone: "已備份至 backup/{0}\n",
		backupSkippedExisting: "backup 目錄中已存在規範備份檔案，跳過本次備份。",
		backupFailed: "建立備份失敗，升級將繼續但不提供回滾保障。",
		noRelease: "未找到 Release，升級終止。",
		noArchiveInRelease: "該 Release 中沒有 BrightMoon 升級包，升級終止。",
		noNewVersion: "目前沒有發現新版本，您已是最新版本。",
		noNetwork: "網路連線失敗，請檢查網路後重試。",
		networkTimeout: "網路請求逾時，請檢查網路連線後重試。",
		noApiUrl:
			"未配置遠端倉庫 API 位址（versionCheckConfig.apiUrl 為空），升級終止。",
		confirmTitle: "確認執行升級？",
		confirmYes: "是，開始升級",
		confirmNo: "否，取消",
		confirmHint: "按 Y 確認 | N 取消 | ESC 返回",
		selectTip: "使用 ↑↓ 方向鍵選擇：Enter 確認 | ESC 返回 | Ctrl+C 取消",
		step: "步驟",
		version: "目標版本",
		newVersionFound: "發現新版本",
		zipNotFound:
			"未找到 zip 命令，無法建立備份。請先安裝：\n  macOS: xcode-select --install\n  Linux: sudo apt install zip。",
		unzipNotFound:
			"未找到 unzip 命令，無法解壓升級包。請先安裝：\n  macOS: xcode-select --install\n  Linux: sudo apt install unzip。",
		sizeMismatch: "下載檔案大小校驗失敗：預期 {0} 位元組，實際 {1} 位元組。",
		invalidPackageNoManifest:
			"升級包校驗失敗：壓縮包內缺少有效的 package.json，該壓縮包可能不是 BrightMoon 升級包。",
		invalidPackageName:
			"升級包校驗失敗：package.json 的 name 欄位為「{0}」，與框架包名 brightmoon 不一致。",
		invalidPackageNoVersion:
			"升級包校驗失敗：package.json 缺少有效的 version 欄位。",
		invalidPackageStructure:
			"升級包校驗失敗：壓縮包內缺少 src 目錄，包結構不符合 BrightMoon 框架規範。",
		invalidPackageVersionMismatch:
			"升級包校驗失敗：版本號不一致，檔名/Release 標註為 {0}，而包內 package.json 為 {1}。",
	},
	ja: {
		welcome: "BrightMoon ブログフレームワークアップグレードツールへようこそ",
		buildDate: "現在のバージョン",
		copyright: "Copyright © {0} Zuoyan233. All rights reserved.",
		langTitle: "言語を選択してください：",
		langZH: "简体中文",
		langZHTW: "繁體中文",
		langEN: "English",
		langJA: "日本語",
		methodTitle: "アップグレード",
		backupRestoreTitle: "バックアップと復元",
		backupWarning:
			"アップグレード前にデータをバックアップし、予期しないデータ損失を防いでください。",
		methodOnline: "オンラインダウンロード＆自動アップグレード",
		methodLocal: "ローカルアップグレード",
		tipOnline:
			"リモートリポジトリから最新のReleaseをプロジェクトルートに自動ダウンロードし、展開後アップグレードを完了します。",
		versionStable: "安定版",
		versionPre: "プレリリース版",
		versionManualBackup: "バックアップ作成",
		versionRestoreBackup: "バックアップ復元",
		versionTitle: "バージョンタイプを選択：",
		manualBackupDone: "バックアップ作成完了！",
		backupExists:
			"既存のバックアップが見つかりました。バックアップを上書きしますか？",
		backupOverwriteYes: "はい、バックアップを上書き",
		backupOverwriteNo: "いいえ、バックアップをスキップ",
		noBackupFound:
			"backup ディレクトリに有効なバックアップファイルが見つかりません（BrightMoon_backup_vx.x.x.zip または BrightMoon_backup_vx.x.x-beta.x.zip）。",
		selectBackup: "復元するバックアップを選択：",
		restoringBackup: "バックアップから復元中...",
		restoreComplete: "バックアップ復元完了！",
		pressAnyKey: "何かキーを押して続行...",
		tabSelectTip:
			"↑↓ 選択 | ←→ ページ切替 | Enter 確定 | ESC 戻る | Ctrl+C キャンセル",
		tipLocal:
			"ダウンロードしたアーカイブ（BrightMoon_vx.x.x.zip または BrightMoon_vx.x.x-beta.x.zip）をプロジェクトルートの「update」フォルダに配置してください。本ツールが自動的に展開しアップグレードを完了します。",
		checkingLocal: "ローカル update ディレクトリを確認中...",
		localCreated:
			"update ディレクトリを自動的に作成しました：{0}\nアーカイブを配置してローカルアップグレードを再実行してください。",
		localFound: "ローカル update ディレクトリが見つかりました。",
		noArchiveFound:
			"update ディレクトリにアーカイブが見つかりません。アーカイブを配置してください。",
		archiveFound: "アーカイブが見つかりました：{0}",
		archiveNameInvalid:
			"アーカイブ名が無効です。想定形式：BrightMoon_vx.x.x.zip または BrightMoon_vx.x.x-beta.x.zip、実際：{0}",
		extractingLocal: "ローカルアーカイブを展開中...",
		cleaningUpdate: "update ディレクトリをクリーンアップ中...",
		downloading: "リモートリポジトリから最新のReleaseをダウンロード中...",
		extracting: "展開中...",
		analyzing: "ファイルレベルの変更を分析中...",
		cleaning: "一時ファイルをクリーンアップ中...",
		cleaningBackup: "バックアップの残骸をクリーンアップ中...",
		done: "アップグレード完了！",
		doneCheckTip:
			"未同期のファイルがないか確認してください。問題がある場合は Issue を提出してください。このツールが役に立った場合は、BrightMoon プロジェクトにスターを付けてサポートをお願いします！",
		abort: "操作がキャンセルされました。",
		upgradeFailed: "アップグレード失敗：",
		interrupted:
			"中断操作によりアップグレードに失敗しました。BrightMoon ブログフレームワークアップグレードツールは終了しました。",
		cleaned: "クリーンアップ完了",
		skipped: "スキップ",
		cleaningTemp: "一時ファイルをクリーンアップ中...",
		cleaningModules: "node_modules をクリーンアップ中...",
		installingDeps: "依存関係をインストール中...",
		manualInstall:
			"手動で pnpm install を実行して依存関係をインストールしてください。",
		depsInstalled: "依存関係のインストール完了!",
		reportTitle: "アップグレードレポート",
		protected: "保護済み（スキップ）",
		fileDelete: "ファイル削除の同期",
		fileAdd: "新規ファイル",
		replaced: "直接置換",
		configUpgradeTip:
			"src/config/user/ は backup/ にバックアップされています。変更したフィールドを src/config/user/ に移行してください。",
		configRestoreTip:
			"バックアップ版に復元されました。設定が正しいか確認してください。",
		configUpgradeNoBackupTip:
			"フレームワークのアップグレードに成功しましたが、バックアップの作成に失敗しました。予期しないエラーが発生した場合は、以前に保存したバックアップから手動で復元してください。",
		rollbackBlocked:
			"ロールバックが検出されました（ターゲットバージョン {0} ≤ 現在のバージョン {1}）、ダウングレードは許可されていません、中止しました。",
		backingUp: "バックアップを作成中...",
		backupDone: "backup/{0} にバックアップ済み\n",
		backupSkippedExisting:
			"backup ディレクトリに正規のバックアップファイルが既に存在するため、今回のバックアップをスキップしました。",
		backupFailed:
			"バックアップの作成に失敗しました。アップグレードは続行しますが、ロールバックは保証されません。",
		noRelease: "Release が見つかりません。アップグレードを中止しました。",
		noArchiveInRelease:
			"この Release に BrightMoon のアップグレードパッケージがありません。アップグレードを中止しました。",
		noNewVersion:
			"新しいバージョンは見つかりませんでした。最新バージョンをお使いです。",
		noNetwork:
			"ネットワーク接続に失敗しました。接続を確認して再試行してください。",
		networkTimeout:
			"ネットワークリクエストがタイムアウトしました。接続を確認して再試行してください。",
		noApiUrl:
			"リモートリポジトリ API URL が設定されていません（versionCheckConfig.apiUrl が空です）。アップグレードを中止しました。",
		confirmTitle: "アップグレードを実行しますか？",
		confirmYes: "はい、アップグレードを開始",
		confirmNo: "いいえ、キャンセル",
		confirmHint: "Y で確認 | N でキャンセル | ESC で戻る",
		selectTip: "↑↓ キーで選択：Enter で確定 | ESC で戻る | Ctrl+C でキャンセル",
		step: "ステップ",
		version: "ターゲットバージョン",
		newVersionFound: "新バージョンが見つかりました",
		zipNotFound:
			"zip コマンドが見つかりません。バックアップを作成できません。先にインストールしてください：\n  macOS: xcode-select --install\n  Linux: sudo apt install zip。",
		unzipNotFound:
			"unzip コマンドが見つかりません。アップグレードアーカイブを展開できません。先にインストールしてください：\n  macOS: xcode-select --install\n  Linux: sudo apt install unzip。",
		sizeMismatch:
			"ダウンロードファイルサイズ検証失敗：予想 {0} バイト、実際 {1} バイト。",
		invalidPackageNoManifest:
			"パッケージ検証失敗：アーカイブ内に有効な package.json が見つかりません。BrightMoon のアップグレードパッケージではない可能性があります。",
		invalidPackageName:
			"パッケージ検証失敗：package.json の name フィールドが「{0}」で、フレームワークのパッケージ名 brightmoon と一致しません。",
		invalidPackageNoVersion:
			"パッケージ検証失敗：package.json に有効な version フィールドがありません。",
		invalidPackageStructure:
			"パッケージ検証失敗：アーカイブ内に src ディレクトリがなく、BrightMoon フレームワークの構成に準拠していません。",
		invalidPackageVersionMismatch:
			"パッケージ検証失敗：バージョンが一致しません。ファイル名/Release は {0}、package.json は {1} です。",
	},
};

/**
 * 国际化翻译函数
 * @param {string} key - 字典键
 * @param {...string} args - 占位符参数（{0}, {1}, ...）
 * @returns {string} 翻译后的字符串
 */
function I18n(key: string, ...args: (string | number)[]): string {
	let str = I18N_DICT[lang]?.[key] || I18N_DICT.zh[key] || key;
	for (let i = 0; i < args.length; i++) {
		str = str.replace(`{${i}}`, String(args[i]));
	}
	return str;
}

/* 交互式菜单 */

/* 交互菜单相关类型 */
interface MenuHeader {
	header: true;
	text: string;
}
type MenuOption = string | MenuHeader;
interface MenuTab {
	title: string;
	options: string[];
}
type StringOrFn = string | (() => string);

/* 启用 stdin 原始模式（在整个交互流程中只启用/禁用一次） */
function enableStdinRaw(): void {
	if (stdinRawEnabled) return;
	readline.emitKeypressEvents(process.stdin);
	process.stdin.setRawMode(true);
	stdinRawEnabled = true;
}

/* 恢复 stdin 原始模式 */
function disableStdinRaw(): void {
	if (!stdinRawEnabled) return;
	process.stdin.setRawMode(false);
	stdinRawEnabled = false;
}

/**
 * 交互式单选菜单（支持方向键）
 * title/options/tip 可以是字符串或返回字符串的函数（用于动态语言切换）
 * defaultIndex 可选，指定默认选中的选项索引
 * @returns {Promise<number|string>} 选中索引或 BACK
 */
function selectMenu(
	titleOrFn: StringOrFn,
	optionsOrFn: MenuOption[] | (() => MenuOption[]),
	tipOrFn: StringOrFn,
	onChange?: (index: number) => void,
	defaultIndex = 0,
): Promise<number | typeof BACK> {
	return new Promise((resolve) => {
		enableStdinRaw();

		let selected = defaultIndex;
		let firstRender = true;
		let cachedOptions: MenuOption[] | null = null;

		const resolveTitle = (): string =>
			typeof titleOrFn === "function" ? titleOrFn() : titleOrFn;
		const resolveOptions = (): MenuOption[] => {
			if (cachedOptions) return cachedOptions;
			cachedOptions =
				typeof optionsOrFn === "function" ? optionsOrFn() : optionsOrFn;
			return cachedOptions;
		};
		const resolveTip = (): string =>
			typeof tipOrFn === "function" ? tipOrFn() : tipOrFn;

		const isHeader = (opt: MenuOption): opt is MenuHeader =>
			typeof opt === "object" && opt !== null && opt.header === true;
		const countHeaders = (opts: MenuOption[]): number =>
			opts.filter(isHeader).length;

		selected = (function skipToSelectable(
			idx: number,
			opts: MenuOption[],
			dir: number,
		): number {
			if (opts.length && !isHeader(opts[idx])) return idx;
			let next = idx;
			for (let i = 0; i < opts.length; i++) {
				next = (next + dir + opts.length) % opts.length;
				if (!isHeader(opts[next])) return next;
			}
			return idx;
		})(selected, resolveOptions(), 1);

		function render(): void {
			const title = resolveTitle();
			const options = resolveOptions();
			const tip = resolveTip();
			const menuLines = 4 + options.length + countHeaders(options);

			if (!firstRender) {
				process.stdout.write(`\x1B[${menuLines}A\x1B[J`);
			}
			firstRender = false;
			console.log(title);
			console.log("");
			for (let i = 0; i < options.length; i++) {
				const opt = options[i];
				if (isHeader(opt)) {
					console.log("");
					console.log(`\x1B[90m${opt.text}\x1B[0m`);
				} else if (i === selected) {
					console.log(`\x1B[7m ▶ ${opt} \x1B[0m`);
				} else {
					console.log(`${opt}`);
				}
			}
			console.log("");
			console.log(`\x1B[90m${tip}\x1B[0m`);
		}

		render();

		function onKeypress(_str: string | undefined, key: readline.Key): void {
			const options = resolveOptions();
			if (key.name === "up") {
				do {
					selected = (selected - 1 + options.length) % options.length;
				} while (isHeader(options[selected]));
				if (onChange) onChange(selected);
				render();
			} else if (key.name === "down") {
				do {
					selected = (selected + 1) % options.length;
				} while (isHeader(options[selected]));
				if (onChange) onChange(selected);
				render();
			} else if (key.name === "return") {
				cleanup();
				const opt = options[selected];
				console.log(`\n→ ${typeof opt === "string" ? opt : opt.text}\n`);
				resolve(selected);
			} else if (key.name === "escape") {
				cleanup();
				resolve(BACK);
			} else if (key.ctrl && key.name === "c") {
				cleanup();
				handleInterrupt();
			}
		}

		function cleanup(): void {
			process.stdin.removeListener("keypress", onKeypress);
		}

		process.stdin.on("keypress", onKeypress);
	});
}

/**
 * 带标签页的交互式单选菜单（支持方向键 + 左右翻页）
 * @param tabs - 标签页列表
 * @param tipOrFn - 提示文字
 * @param defaultTab - 默认标签页索引
 */
function tabbedMenu(
	tabs: MenuTab[],
	tipOrFn: StringOrFn,
	defaultTab = 0,
): Promise<{ tab: number; index: number } | typeof BACK> {
	return new Promise((resolve) => {
		enableStdinRaw();

		let currentTab = defaultTab;
		let selected = 0;
		let firstRender = true;
		let prevLines = 0;

		const resolveTip = (): string =>
			typeof tipOrFn === "function" ? tipOrFn() : tipOrFn;

		function render(): void {
			const tip = resolveTip();
			const options = tabs[currentTab].options;
			const menuLines = 4 + options.length;

			if (!firstRender) {
				process.stdout.write(`\x1B[${prevLines}A\x1B[J`);
			}
			firstRender = false;
			prevLines = menuLines;

			const tabParts = tabs.map((tab, i) => {
				if (i === currentTab) {
					return `\x1B[7m ${tab.title} \x1B[0m`;
				}
				return ` ${tab.title} `;
			});
			console.log(tabParts.join(" | "));
			console.log("");

			for (let i = 0; i < options.length; i++) {
				if (i === selected) {
					console.log(`\x1B[7m ▶ ${options[i]} \x1B[0m`);
				} else {
					console.log(`${options[i]}`);
				}
			}
			console.log("");
			console.log(`\x1B[90m${tip}\x1B[0m`);
		}

		render();

		function onKeypress(_str: string | undefined, key: readline.Key): void {
			const options = tabs[currentTab].options;
			if (key.name === "up") {
				selected = (selected - 1 + options.length) % options.length;
				render();
			} else if (key.name === "down") {
				selected = (selected + 1) % options.length;
				render();
			} else if (key.name === "left") {
				currentTab = (currentTab - 1 + tabs.length) % tabs.length;
				selected = 0;
				render();
			} else if (key.name === "right") {
				currentTab = (currentTab + 1) % tabs.length;
				selected = 0;
				render();
			} else if (key.name === "return") {
				cleanup();
				console.log(`\n→ ${options[selected]}\n`);
				resolve({ tab: currentTab, index: selected });
			} else if (key.name === "escape") {
				cleanup();
				resolve(BACK);
			} else if (key.ctrl && key.name === "c") {
				cleanup();
				handleInterrupt();
			}
		}

		function cleanup(): void {
			process.stdin.removeListener("keypress", onKeypress);
		}

		process.stdin.on("keypress", onKeypress);
	});
}

/**
 * 简单确认（支持 ESC 返回）
 * @returns {Promise<boolean|string>} true / false / BACK
 */
function confirm(
	title: string,
	yesText: string,
	noText: string,
): Promise<boolean | typeof BACK> {
	return new Promise((resolve) => {
		enableStdinRaw();

		console.log(`${title}`);
		console.log(`[Y] ${yesText}`);
		console.log(`[N] ${noText}`);
		process.stdout.write("> ");
		console.log(`\n\x1b[90m${I18n("confirmHint")}\x1b[0m`);
		process.stdout.write("\x1B[2A"); // 回到 "> " 行
		process.stdout.write("\x1B[2C"); // 右移 2 格到 "> " 后面

		function cleanup(): void {
			process.stdin.removeListener("keypress", onKeypress);
		}

		function onKeypress(_str: string | undefined, key: readline.Key): void {
			const a = key.name?.toLowerCase();
			if (a === "y") {
				cleanup();
				process.stdout.write("y");
				process.stdout.write("\n");
				process.stdout.write("\x1B[2K");
				console.log(`\x1b[90m${I18n("confirmHint")}\x1b[0m`);
				resolve(true);
			} else if (a === "n") {
				cleanup();
				process.stdout.write("n");
				process.stdout.write("\n");
				process.stdout.write("\x1B[2K");
				console.log(`\x1b[90m${I18n("confirmHint")}\x1b[0m`);
				resolve(false);
			} else if (key.name === "escape") {
				cleanup();
				resolve(BACK);
			} else if (key.ctrl && key.name === "c") {
				cleanup();
				handleInterrupt();
			}
		}

		process.stdin.on("keypress", onKeypress);
	});
}

/**
 * 等待用户按任意键继续
 * @returns {Promise<void>}
 */
function waitForKeypress(): Promise<void> {
	return new Promise((resolve) => {
		console.log(`\x1b[90m${I18n("pressAnyKey")}\x1b[0m`);
		function onKeypress(): void {
			process.stdin.removeListener("keypress", onKeypress);
			resolve();
		}
		process.stdin.on("keypress", onKeypress);
	});
}

/* 子进程管理 */

/* 子进程错误对象（附加退出码与 stderr 输出） */
interface ProcessError extends Error {
	code?: number | null;
	stderr?: string;
}

/**
 * 以异步 spawn 执行命令，加入 runningProcesses 跟踪
 * 按 Ctrl+C 时可立即 kill 子进程，无需等它执行完
 * @returns {Promise<string>} stdout 输出
 */
function runAsync(
	cmd: string,
	args: string[],
	options: SpawnOptions = {},
): Promise<string> {
	return new Promise((resolve, reject) => {
		const child = spawn(cmd, args, { windowsHide: true, ...options });
		runningProcesses.add(child);
		let stdout = "";
		let stderr = "";
		child.stdout?.on("data", (d) => {
			stdout += d;
		});
		child.stderr?.on("data", (d) => {
			stderr += d;
		});
		child.on("close", (code, signal) => {
			runningProcesses.delete(child);
			if (code === 0) resolve(stdout);
			else if (signal === "SIGINT" || signal === "SIGTERM") {
				reject(new Error(`killed by ${signal}`));
			} else {
				const err: ProcessError = new Error(`Process exited with code ${code}`);
				err.code = code;
				err.stderr = stderr;
				reject(err);
			}
		});
		child.on("error", (err) => {
			runningProcesses.delete(child);
			reject(err);
		});
	});
}

/* 清理与退出 */

/* DEBUG 模式下输出错误信息 */
function debugLog(context: string, e: unknown): void {
	if (process.env.DEBUG)
		console.error(`[${context}]`, e instanceof Error ? e.message : e);
}

/* 清理临时解压目录 */
function cleanupTempDir(): void {
	if (!tmpDirToClean) return;
	const dir = tmpDirToClean;
	tmpDirToClean = null;
	if (fs.existsSync(dir)) {
		try {
			console.log(I18n("cleaningTemp"));
			fs.rmSync(dir, { recursive: true, force: true });
			console.log(`\x1b[32m${I18n("cleaned")}\x1b[0m`);
		} catch (e) {
			debugLog("cleanupTempDir", e);
		}
	}
}

/* 清理 update 目录（清空全部内容，保留目录本身） */
function cleanupUpdateDir(): void {
	if (!updateDirToClean) return;
	const dir = updateDirToClean;
	updateDirToClean = null;
	if (!fs.existsSync(dir)) return;
	try {
		console.log(`\n${I18n("cleaningUpdate")}`);
		const entries = fs.readdirSync(dir);
		for (const name of entries) {
			const fullPath = path.join(dir, name);
			fs.rmSync(fullPath, { recursive: true, force: true });
		}
		log(I18n("cleaned"), "ok");
	} catch (e) {
		debugLog("cleanupUpdateDir", e);
	}
}

/**
 * 清理失败的备份文件（仅删除单个 zip 文件，不删除整个 backup 目录）
 */
function cleanupBackupFile(): void {
	if (backupFileToClean) {
		const file = backupFileToClean;
		backupFileToClean = null;
		if (fs.existsSync(file)) {
			try {
				console.log(I18n("cleaningBackup"));
				fs.rmSync(file, { force: true });
				console.log(`\x1b[32m${I18n("cleaned")}\x1b[0m`);
			} catch (e) {
				debugLog("cleanupBackupFile", e);
			}
		}
	}
	if (backupTempFiles.length > 0) {
		const files = backupTempFiles.splice(0);
		for (const f of files) {
			if (fs.existsSync(f)) {
				try {
					fs.rmSync(f, { force: true });
				} catch (e) {
					debugLog("cleanupBackupTemp", e);
				}
			}
		}
	}
	const backupDir = path.join(ROOT, "backup");
	if (fs.existsSync(backupDir)) {
		try {
			const remaining = fs.readdirSync(backupDir);
			if (remaining.length === 0) {
				fs.rmSync(backupDir, { force: true, recursive: true });
			}
		} catch (e) {
			debugLog("cleanupBackupDir", e);
		}
	}
}

/**
 * 执行全部资源清理（临时目录、update 目录、失败备份）
 */
function performCleanup(): void {
	cleanupTempDir();
	cleanupUpdateDir();
	cleanupBackupFile();
}

/**
 * 统一退出清理：清理资源、恢复 stdin、退出进程
 * @param code - 退出码
 */
function exitNow(code = 0): never {
	performCleanup();
	disableStdinRaw();
	process.exit(code);
}

/* 中断处理：杀子进程、清理资源、退出 */
function handleInterrupt(): void {
	if (isInterrupted) return;
	isInterrupted = true;

	// 立即杀掉所有正在运行的子进程及其整棵进程树
	for (const child of runningProcesses) {
		try {
			if (process.platform === "win32" && child.pid) {
				execSync(`taskkill /pid ${child.pid} /T /F`, {
					stdio: "ignore",
				});
			} else {
				child.kill();
			}
		} catch (e) {
			debugLog("handleInterrupt:kill", e);
		}
	}

	console.log(`\n\x1b[31m${I18n("interrupted")}\x1b[0m`);
	if (isInstallingDeps) {
		console.log(`\n\x1b[33m${I18n("manualInstall")}\x1b[0m`);
		const modulesPath = path.join(ROOT, "node_modules");
		if (fs.existsSync(modulesPath)) {
			console.log(`\n${I18n("cleaningModules")}`);
			try {
				fs.rmSync(modulesPath, { recursive: true, force: true });
				console.log(`\x1b[32m${I18n("cleaned")}\x1b[0m`);
			} catch (e) {
				debugLog("handleInterrupt:node_modules", e);
			}
		}
	}

	performCleanup();

	disableStdinRaw();
	process.exit(1);
}

process.on("SIGINT", handleInterrupt);
process.on("SIGTERM", handleInterrupt);

// 进程退出时确保恢复 stdin 的正常模式
process.on("exit", () => {
	try {
		disableStdinRaw();
	} catch (e) {
		debugLog("exit", e);
	}
});

/* 通用工具函数 */

/* 带颜色输出日志 */
function log(msg: string, type: LogLevel): void {
	const c = LOG_COLORS[type] || "";
	console.log(`${c}${msg}\x1b[0m`);
}

/* 输出带空行的标题 */
function banner(title: string): void {
	console.log(`\n${title}\n`);
}

/* 确保目录存在 */
function ensureDir(dir: string): void {
	if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

/* 检查系统命令是否可用（防命令注入） */
function hasCommand(cmd: string): boolean {
	if (!/^[a-zA-Z0-9_.-]+$/.test(cmd)) return false;
	try {
		execSync(process.platform === "win32" ? `where ${cmd}` : `which ${cmd}`, {
			stdio: "pipe",
		});
		return true;
	} catch {
		return false;
	}
}

/* 配置解析（状态机，正确处理注释/字符串转义/嵌套括号） */

/**
 * 从源码中提取指定键对应的字符串数组
 * 使用状态机逐字符解析，正确跳过注释、处理字符串转义和嵌套括号
 * 比正则更健壮：能处理多行数组、行内注释、块注释、含逗号字符串等
 * @param {string} src - 源码
 * @param {string} key - 配置键名
 * @returns {string[]|null} 字符串数组，未找到键返回 null
 */
function extractStringArray(src: string, key: string): string[] | null {
	const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	const startMatch = src.match(new RegExp(`\\b${escapedKey}\\s*:\\s*\\[`));
	if (!startMatch) return null;
	const bracketIdx = (startMatch.index ?? 0) + startMatch[0].length - 1;

	let depth = 0;
	let inString = false;
	let stringChar = "";
	let inLineComment = false;
	let inBlockComment = false;
	let stringStart = -1;
	const result: string[] = [];

	for (let i = bracketIdx; i < src.length; i++) {
		const ch = src[i];
		const next = src[i + 1];

		// 跳过行注释
		if (inLineComment) {
			if (ch === "\n") inLineComment = false;
			continue;
		}
		// 跳过块注释
		if (inBlockComment) {
			if (ch === "*" && next === "/") {
				inBlockComment = false;
				i++;
			}
			continue;
		}
		// 字符串内：处理转义，寻找闭合引号
		if (inString) {
			if (ch === "\\") {
				i++; // 跳过转义字符
				continue;
			}
			if (ch === stringChar) {
				inString = false;
				result.push(src.substring(stringStart + 1, i));
			}
			continue;
		}

		// 检测注释开始
		if (ch === "/" && next === "/") {
			inLineComment = true;
			i++;
			continue;
		}
		if (ch === "/" && next === "*") {
			inBlockComment = true;
			i++;
			continue;
		}
		// 检测字符串开始
		if (ch === '"' || ch === "'" || ch === "`") {
			inString = true;
			stringChar = ch;
			stringStart = i;
			continue;
		}
		// 括号配对
		if (ch === "[") depth++;
		else if (ch === "]") {
			depth--;
			if (depth === 0) break;
		}
	}

	return result;
}

/**
 * 从源码中提取指定键对应的字符串值（单引号/双引号/模板字符串）
 * 使用状态机解析，正确跳过注释和处理转义
 * @param {string} src - 源码
 * @param {string} key - 配置键名
 * @returns {string|null} 字符串值，未找到返回 null
 */
function extractStringValue(src: string, key: string): string | null {
	const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	const startMatch = src.match(new RegExp(`\\b${escapedKey}\\s*:\\s*`));
	if (!startMatch) return null;
	let i = (startMatch.index ?? 0) + startMatch[0].length;

	// 跳过注释和空白
	while (i < src.length) {
		if (/\s/.test(src[i])) {
			i++;
			continue;
		}
		if (src[i] === "/" && src[i + 1] === "/") {
			while (i < src.length && src[i] !== "\n") i++;
			continue;
		}
		if (src[i] === "/" && src[i + 1] === "*") {
			i += 2;
			while (i < src.length - 1 && !(src[i] === "*" && src[i + 1] === "/")) i++;
			i += 2;
			continue;
		}
		break;
	}

	if (i >= src.length) return null;
	const quote = src[i];
	if (quote !== '"' && quote !== "'" && quote !== "`") return null;

	i++; // 跳过开引号
	let value = "";
	while (i < src.length) {
		if (src[i] === "\\") {
			i++;
			if (i < src.length) value += src[i];
			i++;
			continue;
		}
		if (src[i] === quote) break;
		value += src[i];
		i++;
	}
	return value;
}

interface UpgradeConfig {
	protected: string[];
	ignore: string[];
	httpTimeout: number;
}
let _cachedUpgradeConfig: UpgradeConfig | null = null;
let _upgradeConfigResolved = false;

/**
 * 读取新架构下的配置源码（config/user/ 优先 + config/defaults/ 兜底）
 * @returns {{defaultsSrc: string, userSrc: string}}
 */

function readConfigSources(): { defaultsSrc: string; userSrc: string } {
	const defaultsDir = path.join(ROOT, "src/config/defaults");
	const userDir = path.join(ROOT, "src/config/user");

	let defaultsSrc = "";
	let userSrc = "";

	if (fs.existsSync(defaultsDir) && fs.statSync(defaultsDir).isDirectory()) {
		try {
			const files = fs
				.readdirSync(defaultsDir)
				.filter((f) => f.endsWith(".ts") && f !== "index.ts");
			defaultsSrc = files
				.map((f) => fs.readFileSync(path.join(defaultsDir, f), "utf-8"))
				.join("\n");
		} catch (e) {
			debugLog("readConfigSources:defaults", e);
		}
	}
	if (fs.existsSync(userDir) && fs.statSync(userDir).isDirectory()) {
		try {
			const files = fs
				.readdirSync(userDir)
				.filter((f) => f.endsWith(".ts") && f !== "index.ts");
			userSrc = files
				.map((f) => fs.readFileSync(path.join(userDir, f), "utf-8"))
				.join("\n");
		} catch (e) {
			debugLog("readConfigSources:user", e);
		}
	}

	return { defaultsSrc, userSrc };
}

/**
 * 从源码列表中提取首个非空字符串值（按优先级顺序）
 * @param {string[]} srcs - 源码列表（前者优先）
 * @param {string} key - 配置键名
 * @returns {string|null}
 */
function extractStringValueFromSources(
	srcs: string[],
	key: string,
): string | null {
	for (const src of srcs) {
		if (!src) continue;
		const val = extractStringValue(src, key);
		if (val) return val;
	}
	return null;
}

/**
 * 从源码列表中合并字符串数组（去重，前者优先）
 * @param {string[]} srcs - 源码列表
 * @param {string} key - 配置键名
 * @returns {string[]}
 */
function extractStringArrayFromSources(srcs: string[], key: string): string[] {
	const result = [];
	const seen = new Set();
	for (const src of srcs) {
		if (!src) continue;
		const list = extractStringArray(src, key);
		if (!list) continue;
		for (const item of list) {
			if (!seen.has(item)) {
				seen.add(item);
				result.push(item);
			}
		}
	}
	return result;
}

/**
 * 解析升级配置（protected、ignore、httpTimeout）
 * @returns {{protected: string[], ignore: string[], httpTimeout: number}|null}
 */
function getUpgradeConfig(): UpgradeConfig | null {
	if (_upgradeConfigResolved) return _cachedUpgradeConfig;
	const { defaultsSrc, userSrc } = readConfigSources();
	const srcsByPriority = [userSrc, defaultsSrc];

	const protectedList = extractStringArrayFromSources(
		srcsByPriority,
		"protected",
	);
	const ignoreList = extractStringArrayFromSources(srcsByPriority, "ignore");
	const timeoutStr = extractStringValueFromSources(
		srcsByPriority,
		"httpTimeout",
	);
	const httpTimeout = timeoutStr ? Number.parseInt(timeoutStr, 10) : null;

	if (!protectedList.length && !ignoreList.length && !httpTimeout) {
		_cachedUpgradeConfig = null;
	} else {
		_cachedUpgradeConfig = {
			protected: protectedList.length ? protectedList : [],
			ignore: ignoreList.length ? ignoreList : [],
			httpTimeout: httpTimeout || 30_000,
		};
	}
	_upgradeConfigResolved = true;
	return _cachedUpgradeConfig;
}

/**
 * 解析 API URL（用户覆盖优先）
 * @returns {string}
 */
function getApiUrlFromConfig(): string | null {
	const { defaultsSrc, userSrc } = readConfigSources();
	return extractStringValueFromSources([userSrc, defaultsSrc], "apiUrl");
}

let _cachedPrefixPattern: string | null = null;
let _prefixPatternResolved = false;

/**
 * 解析版本号前缀正则模式（用户覆盖优先）
 * @returns {string|null}
 */
function getVersionPrefixPattern(): string | null {
	if (_prefixPatternResolved) return _cachedPrefixPattern;
	const { defaultsSrc, userSrc } = readConfigSources();
	_cachedPrefixPattern = extractStringValueFromSources(
		[userSrc, defaultsSrc],
		"versionPrefixPattern",
	);
	_prefixPatternResolved = true;
	return _cachedPrefixPattern;
}

/* 获取 HTTP 超时时间 */
function getHttpTimeout(): number {
	const cfg = getUpgradeConfig();
	return cfg ? cfg.httpTimeout : 30_000;
}

/* Glob 模式编译与匹配 */

/**
 * 将 glob 模式编译为正则表达式
 * 支持 * (单层通配)、** (多层通配)
 * @param {string} pattern - glob 模式
 * @returns {RegExp} 编译后的正则
 */
function compileGlob(pattern: string): RegExp {
	const suffixIsGlobstar = pattern.endsWith("/**");
	const base = suffixIsGlobstar ? pattern.slice(0, -3) : pattern;
	const regex =
		"^" +
		base
			.replace(/[.+^${}()|[\]\\]/g, "\\$&")
			.replace(/\*\*/g, "<<<GLOBSTAR>>>")
			.replace(/\*/g, "[^/]*")
			.replace(/<<<GLOBSTAR>>>/g, ".*") +
		(suffixIsGlobstar ? "(?:/.*)?$" : "$");
	return new RegExp(regex);
}

/* 检查文件路径是否匹配受保护列表 */
function isProtected(fp: string): boolean {
	const cfg = getUpgradeConfig();
	const list = cfg ? cfg.protected : [];
	return list.map(compileGlob).some((r) => r.test(fp));
}

/* 检查文件路径是否匹配忽略列表 */
function isIgnored(fp: string): boolean {
	const cfg = getUpgradeConfig();
	const list = cfg ? cfg.ignore : [];
	return list.map(compileGlob).some((r) => r.test(fp));
}

/* 文件扫描 */

interface ScannedFile {
	relativePath: string;
	absolutePath: string;
}

/**
 * 递归扫描目录，返回所有文件（排除 isIgnored 的路径）
 * @param {string} dir - 扫描目录
 * @param {string} baseDir - 基准目录（用于计算相对路径）
 * @param {Array} results - 累积结果
 * @returns {Array<{relativePath: string, absolutePath: string}>}
 */
function scanFiles(
	dir: string,
	baseDir: string = dir,
	results: ScannedFile[] = [],
): ScannedFile[] {
	if (!fs.existsSync(dir)) return results;
	const entries = fs.readdirSync(dir, { withFileTypes: true });
	for (const entry of entries) {
		const fullPath = path.join(dir, entry.name);
		const relativePath = path.relative(baseDir, fullPath).replace(/\\/g, "/");
		if (isIgnored(relativePath)) continue;
		if (entry.isDirectory()) {
			scanFiles(fullPath, baseDir, results);
		} else {
			results.push({ relativePath, absolutePath: fullPath });
		}
	}
	return results;
}

function scanAllFiles(
	dir: string,
	baseDir: string = dir,
	results: ScannedFile[] = [],
): ScannedFile[] {
	if (!fs.existsSync(dir)) return results;
	const entries = fs.readdirSync(dir, { withFileTypes: true });
	for (const entry of entries) {
		const fullPath = path.join(dir, entry.name);
		const relativePath = path.relative(baseDir, fullPath).replace(/\\/g, "/");
		if (entry.isDirectory()) {
			scanAllFiles(fullPath, baseDir, results);
		} else {
			results.push({ relativePath, absolutePath: fullPath });
		}
	}
	return results;
}

/* 递归删除空目录（直到 stopAt 或非空目录为止） */
function removeEmptyDirs(dir: string, stopAt: string): void {
	if (dir === stopAt || !fs.existsSync(dir)) return;
	const entries = fs.readdirSync(dir);
	if (entries.length === 0) {
		fs.rmdirSync(dir);
		removeEmptyDirs(path.dirname(dir), stopAt);
	}
}

/* HTTP 请求 */

/* 根据 URL 协议选择 http 或 https 模块 */
function httpGet(
	url: string,
	options: http.RequestOptions,
	callback: (res: http.IncomingMessage) => void,
): http.ClientRequest {
	const mod = url.startsWith("https://") ? https : http;
	return mod.get(url, options, callback);
}

/**
 * 获取 JSON 数据（支持重定向）
 * @param {string} url - 请求 URL
 * @param {number} redirects - 剩余重定向次数
 * @returns {Promise<any>} 解析后的 JSON
 */
function fetchJSON(
	url: string,
	redirects: number = MAX_REDIRECTS,
): Promise<unknown> {
	return new Promise((resolve, reject) => {
		const req = httpGet(
			url,
			{
				headers: {
					"User-Agent": "BrightMoon-Upgrade/1.0",
					Accept: "application/vnd.github+json",
				},
				timeout: getHttpTimeout(),
			},
			(res) => {
				const status = res.statusCode ?? 0;
				if (status >= 300 && status < 400 && res.headers.location) {
					if (redirects <= 0) {
						res.resume();
						return reject(new Error(`Too many redirects: ${url}`));
					}
					return fetchJSON(res.headers.location as string, redirects - 1)
						.then(resolve)
						.catch(reject);
				}
				if (status < 200 || status >= 300) {
					res.resume();
					return reject(new Error(`HTTP ${res.statusCode}: ${url}`));
				}
				let data = "";
				res.on("data", (c) => (data += c));
				res.on("end", () => {
					try {
						resolve(JSON.parse(data));
					} catch (e) {
						reject(e);
					}
				});
			},
		)
			.on("error", reject)
			.on("timeout", () => {
				req.destroy(new Error(`Request timeout: ${url}`));
			});
	});
}

/**
 * 下载文件到指定路径（支持重定向）
 * @param {string} url - 下载 URL
 * @param {string} dest - 目标文件路径
 * @param {number} redirects - 剩余重定向次数
 * @returns {Promise<void>}
 */
function downloadFile(
	url: string,
	dest: string,
	redirects: number = MAX_REDIRECTS,
): Promise<void> {
	return new Promise((resolve, reject) => {
		const file = createWriteStream(dest);
		const req = httpGet(
			url,
			{
				headers: { "User-Agent": "BrightMoon-Upgrade/1.0" },
				timeout: getHttpTimeout(),
			},
			(res) => {
				const status = res.statusCode ?? 0;
				if (status >= 300 && status < 400 && res.headers.location) {
					file.close();
					try {
						fs.unlinkSync(dest);
					} catch (e) {
						debugLog("downloadFile:unlink", e);
					}
					if (redirects <= 0) {
						return reject(new Error(`Too many redirects: ${url}`));
					}
					return downloadFile(
						res.headers.location as string,
						dest,
						redirects - 1,
					)
						.then(resolve)
						.catch(reject);
				}
				pipeline(res, file)
					.then(resolve)
					.catch((e) => {
						file.close();
						reject(e);
					});
			},
		)
			.on("error", (e) => {
				file.close();
				reject(e);
			})
			.on("timeout", () => {
				req.destroy(new Error(`Download timeout: ${url}`));
			});
	});
}

interface DownloadInfo {
	url: string | null;
	size: number | null;
}
type VerifyResult = { ok: true } | { ok: false; reason: string };

/* 校验升级压缩包名称是否符合 BrightMoon_vx.x.x.zip 或 BrightMoon_vx.x.x-beta.x.zip 格式 */
function isValidArchiveName(name: string): boolean {
	return /^BrightMoon_v\d+\.\d+\.\d+/.test(name) && name.endsWith(".zip");
}

/**
 * 校验下载文件的完整性（文件大小）
 * @param {string} filePath - 已下载文件路径
 * @param {{size: number|null}} info - 下载信息
 * @returns {{ok: boolean, reason?: string}} 校验结果
 */
function verifyDownload(filePath: string, info: DownloadInfo): VerifyResult {
	if (info.size != null) {
		try {
			const actualSize = fs.statSync(filePath).size;
			if (actualSize !== info.size) {
				return {
					ok: false,
					reason: I18n("sizeMismatch", info.size, actualSize),
				};
			}
		} catch (e) {
			debugLog("verifyDownload:size", e);
		}
	}
	return { ok: true };
}

/* 已知的框架包名（package.json 的 name 字段） */
const FRAMEWORK_PACKAGE_NAME = "brightmoon";

/**
 * 校验解压后的目录是否为合法的 BrightMoon 升级包
 * @param {string} extractDir - 解压后的目录
 * @param {string|null} expectedVersion - 期望的版本号（来自文件名或 Release tag），为 null 时跳过版本一致性校验
 * @returns {boolean} true=合法, false=非法（已输出错误日志）
 */
function validateExtracted(
	extractDir: string,
	expectedVersion: string | null,
): boolean {
	const pkgPath = path.join(extractDir, "package.json");
	if (!fs.existsSync(pkgPath)) {
		log(I18n("invalidPackageNoManifest"), "error");
		return false;
	}

	let pkg: { name?: string; version?: string };
	try {
		pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
	} catch (e) {
		debugLog("validateExtracted:parse", e);
		log(I18n("invalidPackageNoManifest"), "error");
		return false;
	}

	if (
		typeof pkg.name !== "string" ||
		pkg.name.toLowerCase() !== FRAMEWORK_PACKAGE_NAME
	) {
		log(I18n("invalidPackageName", `${pkg.name ?? ""}`), "error");
		return false;
	}

	if (typeof pkg.version !== "string" || !pkg.version.trim()) {
		log(I18n("invalidPackageNoVersion"), "error");
		return false;
	}

	if (!fs.existsSync(path.join(extractDir, "src"))) {
		log(I18n("invalidPackageStructure"), "error");
		return false;
	}

	if (expectedVersion) {
		const expected = parseVersion(expectedVersion);
		const actual = parseVersion(pkg.version);
		if (!expected || !actual) {
			log(
				I18n("invalidPackageVersionMismatch", expectedVersion, pkg.version),
				"error",
			);
			return false;
		}
		const cmp = compareVersion(actual, expected);
		if (cmp !== 0) {
			log(
				I18n("invalidPackageVersionMismatch", expectedVersion, pkg.version),
				"error",
			);
			return false;
		}
	}

	return true;
}

/* 版本号处理 */

/* 从 package.json 读取本地版本号 */
function getLocalVersion(): string | null {
	try {
		const pkg = JSON.parse(
			fs.readFileSync(path.join(ROOT, "package.json"), "utf-8"),
		);
		return pkg.version || null;
	} catch (e) {
		debugLog("getLocalVersion", e);
		return null;
	}
}

/* 移除版本号前缀（如 v、V） */
function stripVersionPrefix(tag: string): string {
	const pattern = getVersionPrefixPattern();
	return pattern ? tag.replace(new RegExp(pattern, "i"), "") : tag;
}

interface ParsedVersion {
	parts: number[];
	pre: (number | string)[] | null;
}

/**
 * 解析语义化版本号
 * @param {string} v - 版本号字符串
 * @returns {{parts: number[], pre: (number|string)[]}|null}
 */
function parseVersion(v: string): ParsedVersion | null {
	const cleaned = stripVersionPrefix(v);
	const dashIdx = cleaned.indexOf("-");
	let preParts: (number | string)[] | null = null;
	let numericPart = cleaned;
	if (dashIdx > 0) {
		const preStr = cleaned.substring(dashIdx + 1);
		numericPart = cleaned.substring(0, dashIdx);
		preParts = preStr.split(".").map((p) => {
			const n = Number(p);
			return Number.isNaN(n) ? p : n;
		});
	}
	const parts = numericPart.split(".").map(Number);
	if (parts.length < 3) return null;
	for (let i = 0; i < parts.length; i++) {
		if (Number.isNaN(parts[i])) return null;
	}
	return { parts, pre: preParts };
}

/**
 * 语义化版本比较
 * @returns {number|null} 1 (a>b), -1 (a<b), 0 (相等), null (无法比较)
 */
function compareVersion(
	a: ParsedVersion | null,
	b: ParsedVersion | null,
): number | null {
	if (!a || !b) return null;
	for (let i = 0; i < Math.max(a.parts.length, b.parts.length); i++) {
		const av = a.parts[i] || 0;
		const bv = b.parts[i] || 0;
		if (av > bv) return 1;
		if (av < bv) return -1;
	}
	if (!a.pre && !b.pre) return 0;
	if (!a.pre) return 1;
	if (!b.pre) return -1;
	for (let i = 0; i < Math.max(a.pre.length, b.pre.length); i++) {
		const ap = a.pre[i];
		const bp = b.pre[i];
		if (ap === undefined && bp === undefined) continue;
		if (ap === undefined) return -1;
		if (bp === undefined) return 1;
		const aIsNum = typeof ap === "number";
		const bIsNum = typeof bp === "number";
		if (aIsNum && bIsNum) {
			if (ap > bp) return 1;
			if (ap < bp) return -1;
		} else if (aIsNum) {
			return -1;
		} else if (bIsNum) {
			return 1;
		} else {
			if (ap > bp) return 1;
			if (ap < bp) return -1;
		}
	}
	return 0;
}

/* 解压 */

/**
 * 解压 zip 压缩包到目标目录
 * Windows 使用 .NET ZipFile 解压，Unix 使用 unzip 命令
 * @param {string} archivePath - 压缩包路径
 * @param {string} destDir - 目标目录
 */
async function extractArchive(
	archivePath: string,
	destDir: string,
): Promise<void> {
	ensureDir(destDir);

	if (process.platform === "win32") {
		const tmpDir = path.join(destDir, "_tmp_extract");
		ensureDir(tmpDir);
		const escPath = archivePath.replace(/'/g, "''");
		const escTmp = tmpDir.replace(/'/g, "''");
		await runAsync(
			"powershell",
			[
				"-NoProfile",
				"-NonInteractive",
				"-Command",
				`Add-Type -AssemblyName System.IO.Compression.FileSystem; if (Test-Path -LiteralPath '${escTmp}') { Remove-Item -LiteralPath '${escTmp}' -Recurse -Force }; [IO.Compression.ZipFile]::ExtractToDirectory('${escPath}', '${escTmp}')`,
			],
			{ windowsHide: true },
		);
		const entries = fs.readdirSync(tmpDir);
		for (const e of entries) {
			fs.renameSync(path.join(tmpDir, e), path.join(destDir, e));
		}
		fs.rmSync(tmpDir, { recursive: true, force: true });
	} else {
		if (!hasCommand("unzip")) {
			throw new Error(I18n("unzipNotFound"));
		}
		await runAsync("unzip", ["-o", archivePath, "-d", destDir]);
	}
}

/* 校验备份压缩包名称是否符合 BrightMoon_backup_vx.x.x.zip 或 BrightMoon_backup_vx.x.x-beta.x.zip 格式 */
function isValidBackupName(name: string): boolean {
	return (
		/^BrightMoon_backup_v\d+\.\d+\.\d+/.test(name) && name.endsWith(".zip")
	);
}

/* 在目录中查找 zip 压缩包 */
function findArchiveInDir(dir: string): string | null {
	const entries = fs.readdirSync(dir);
	for (const name of entries) {
		if (name.toLowerCase().endsWith(".zip")) {
			return path.join(dir, name);
		}
	}
	return null;
}

/* Release 信息获取 */

interface GitHubAsset {
	name: string;
	browser_download_url: string;
	size?: number;
}
interface GitHubRelease {
	tag_name: string;
	assets?: GitHubAsset[];
	prerelease?: boolean;
	draft?: boolean;
}

/**
 * 从 Release 对象中获取下载信息
 * @param {object} release - GitHub Release 对象
 * @returns {{url: string|null, size: number|null}}
 *   下载 URL、文件大小（字节）
 */
function getDownloadInfo(release: GitHubRelease): DownloadInfo {
	if (release.assets && release.assets.length > 0) {
		for (const asset of release.assets) {
			if (isValidArchiveName(asset.name)) {
				return {
					url: asset.browser_download_url,
					size: asset.size ?? null,
				};
			}
		}
	}
	return { url: null, size: null };
}

interface ReleaseInfo {
	tag_name: string;
	extractDir: string;
	tmpDir: string;
}

/**
 * 在线下载并解压最新 Release
 * @param {object} releaseObj - GitHub Release 对象
 * @returns {Promise<{tag_name: string, extractDir: string, tmpDir: string}|null>}
 */
async function getUpdateOnline(
	releaseObj: GitHubRelease,
): Promise<ReleaseInfo | null> {
	const downloadInfo = getDownloadInfo(releaseObj);

	const tmpDir = path.join(ROOT, ".upgrade-tmp");
	tmpDirToClean = tmpDir;
	ensureDir(tmpDir);
	const zipPath = path.join(tmpDir, "release.zip");
	try {
		// 合规附件存在性已在在线版本预检中确认
		await downloadFile(downloadInfo.url as string, zipPath);
	} catch (e) {
		const msg = e instanceof Error ? e.message : String(e);
		if (msg.includes("timeout")) {
			log(I18n("networkTimeout"), "error");
		} else {
			log(I18n("noNetwork"), "error");
		}
		return null;
	}

	// 下载完整性校验：文件大小
	const verifyResult = verifyDownload(zipPath, downloadInfo);
	if (!verifyResult.ok) {
		log(verifyResult.reason, "error");
		return null;
	}

	console.log(`\x1b[36m${I18n("extracting")}\x1b[0m`);
	const extractDir = path.join(tmpDir, "extracted");
	await extractArchive(zipPath, extractDir);
	fs.unlinkSync(zipPath);
	const cleanTag = stripVersionPrefix(releaseObj.tag_name);
	if (!validateExtracted(extractDir, cleanTag)) {
		return null;
	}
	return { tag_name: cleanTag, extractDir, tmpDir };
}

/**
 * 本地升级：从 update 目录解压压缩包
 * @returns {Promise<{tag_name: string, extractDir: string, tmpDir: string}|null>}
 */
async function getUpdateLocal(): Promise<ReleaseInfo | null> {
	tmpDirToClean = null;
	updateDirToClean = null;
	const updateDir = path.join(ROOT, "update");
	if (!fs.existsSync(updateDir)) {
		ensureDir(updateDir);
	}

	const archive = findArchiveInDir(updateDir);
	if (!archive) {
		log(I18n("noArchiveFound"), "error");
		return null;
	}

	log(I18n("extractingLocal"), "info");
	const tmpDir = path.join(ROOT, ".upgrade-tmp");
	tmpDirToClean = tmpDir;
	updateDirToClean = updateDir;
	ensureDir(tmpDir);
	const extractDir = path.join(tmpDir, "extracted");
	await extractArchive(archive, extractDir);

	const expectedVersion = extractVersionFromFilename(path.basename(archive));
	if (!validateExtracted(extractDir, expectedVersion)) {
		return null;
	}

	let localTag = expectedVersion || SOURCE_LOCAL;
	try {
		const pkgPath = path.join(extractDir, "package.json");
		const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
		if (pkg.version) localTag = `${pkg.version}`;
	} catch (e) {
		debugLog("getUpdateLocal:readVersion", e);
	}

	return {
		tag_name: localTag,
		extractDir,
		tmpDir,
	};
}

/**
 * 列出 backup 目录中的备份文件
 * @returns {string[]} 备份文件名列表
 */
function listBackupFiles(): string[] {
	const backupDir = path.join(ROOT, "backup");
	if (!fs.existsSync(backupDir)) return [];
	return fs
		.readdirSync(backupDir)
		.filter((f) => isValidBackupName(f))
		.sort()
		.reverse();
}

/**
 * 选择备份文件（交互式菜单）
 * @returns {Promise<string|null>} 选中的备份文件名，取消返回 null
 */
async function selectBackupFile(): Promise<string | typeof BACK> {
	const backups = listBackupFiles();
	if (backups.length === 0) {
		log(I18n("noBackupFound"), "error");
		return "noBackup";
	}

	const result = await selectMenu(
		I18n("selectBackup"),
		backups,
		I18n("selectTip"),
	);
	if (result === BACK) return BACK;
	return backups[result];
}

/**
 * 从备份恢复：解压 backup 目录中的备份压缩包
 * @returns {Promise<{tag_name: string, extractDir: string, tmpDir: string}|null>}
 */
async function getUpdateFromBackup(
	backupFileName: string,
): Promise<ReleaseInfo> {
	disableStdinRaw();

	const backupPath = path.join(ROOT, "backup", backupFileName);
	const tmpDir = path.join(ROOT, ".upgrade-tmp");
	tmpDirToClean = tmpDir;
	ensureDir(tmpDir);
	const extractDir = path.join(tmpDir, "extracted");
	await extractArchive(backupPath, extractDir);

	let localTag = backupFileName.replace(/\.zip$/i, "");
	try {
		const pkgPath = path.join(extractDir, "package.json");
		if (fs.existsSync(pkgPath)) {
			const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
			if (pkg.version) localTag = pkg.version;
		}
	} catch (e) {
		debugLog("getUpdateFromBackup:readVersion", e);
	}

	return {
		tag_name: localTag,
		extractDir,
		tmpDir,
	};
}

/**
 * 生成精确的备份文件列表（两平台共用）
 * 使用 scanFiles + isIgnored 过滤，确保 Windows/Unix 排除语义一致
 * @param {Array} cachedLocalFiles - 缓存的本地文件列表
 * @returns {Array<{relativePath: string, absolutePath: string}>} 过滤后的文件列表
 */
function buildBackupFileList(cachedLocalFiles: ScannedFile[]): ScannedFile[] {
	const allFiles = cachedLocalFiles || scanFiles(ROOT);
	return allFiles.filter((f) => !isIgnored(f.relativePath));
}

/**
 * Windows 平台备份：使用 .NET ZipFile API + 精确文件列表
 * @param {string} zipPath - 目标 zip 路径
 * @param {Array} entries - 文件列表（含 relativePath 和 absolutePath）
 * @returns {Promise<void>}
 */
async function backupOnWindows(
	zipPath: string,
	entries: ScannedFile[],
): Promise<void> {
	const backupDir = path.dirname(zipPath);
	const tmpList = path.join(backupDir, "_backup_list.txt");
	fs.writeFileSync(
		tmpList,
		`\uFEFF${entries.map((f) => f.relativePath).join("\n")}`,
		"utf-8",
	);
	backupTempFiles.push(tmpList);

	const safeRoot = ROOT.replace(/'/g, "''");
	const safeZipPath = zipPath.replace(/'/g, "''");
	const safeTmpList = tmpList.replace(/'/g, "''");

	const ps1Path = path.join(backupDir, "_backup.ps1");
	const ps1Script = [
		"Add-Type -AssemblyName System.IO.Compression",
		"Add-Type -AssemblyName System.IO.Compression.FileSystem",
		`$root = '${safeRoot}'`,
		`$zipPath = '${safeZipPath}'`,
		`$listPath = '${safeTmpList}'`,
		"$zip = [System.IO.Compression.ZipFile]::Open($zipPath, [System.IO.Compression.ZipArchiveMode]::Create)",
		"try {",
		"    Get-Content -LiteralPath $listPath -Encoding UTF8 | Where-Object { $_ } | ForEach-Object {",
		"        $relPath = $_",
		"        $fullPath = [System.IO.Path]::Combine($root, ($relPath -replace '/', '\\'))",
		"        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $fullPath, $relPath, [System.IO.Compression.CompressionLevel]::Optimal)",
		"    }",
		"} finally {",
		"    $zip.Dispose()",
		"}",
	].join("\r\n");
	fs.writeFileSync(ps1Path, ps1Script, "utf-8");
	backupTempFiles.push(ps1Path);

	try {
		await runAsync(
			"powershell",
			["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", ps1Path],
			{ windowsHide: true },
		);
	} finally {
		backupTempFiles = backupTempFiles.filter(
			(f) => f !== ps1Path && f !== tmpList,
		);
		try {
			fs.unlinkSync(ps1Path);
		} catch (e) {
			debugLog("backupOnWindows:ps1", e);
		}
		try {
			fs.unlinkSync(tmpList);
		} catch (e) {
			debugLog("backupOnWindows:tmpList", e);
		}
	}
}

/**
 * Unix 平台备份：使用 zip 命令 + 精确文件列表
 * @param {string} zipPath - 目标 zip 路径
 * @param {Array} entries - 文件列表（含 absolutePath）
 * @returns {Promise<void>}
 */
async function backupOnUnix(
	zipPath: string,
	entries: ScannedFile[],
): Promise<void> {
	const backupDir = path.dirname(zipPath);
	const tmpList = path.join(backupDir, "_backup_list.txt");
	fs.writeFileSync(
		tmpList,
		`\uFEFF${entries.map((f) => f.absolutePath).join("\n")}`,
		"utf-8",
	);
	backupTempFiles.push(tmpList);
	try {
		await runAsync("bash", ["-c", `zip -r "${zipPath}" -@ < "${tmpList}"`]);
	} finally {
		backupTempFiles = backupTempFiles.filter((f) => f !== tmpList);
		try {
			fs.unlinkSync(tmpList);
		} catch (e) {
			debugLog("backupOnUnix:tmpList", e);
		}
	}
}

/**
 * 备份整个项目到 backup/ 目录
 * @param {string} version - 当前版本号
 * @param {Array} cachedLocalFiles - 缓存的本地文件列表
 * @returns {Promise<string|null>} 备份文件名，失败返回 null
 */
async function backupProject(
	version: string | null,
	cachedLocalFiles: ScannedFile[],
): Promise<string | null> {
	const ver = (version || "0.0.0").replace(/[^\w.-]/g, "_");
	const backupDir = path.join(ROOT, "backup");
	ensureDir(backupDir);

	const zipName = `BrightMoon_backup_v${ver}.zip`;
	const zipPath = path.join(backupDir, zipName);
	if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);

	const entries = buildBackupFileList(cachedLocalFiles);
	if (entries.length === 0) return null;

	try {
		// 仅在失败时清理单个 zip 文件，不删除整个 backup 目录
		backupFileToClean = zipPath;

		if (process.platform === "win32") {
			await backupOnWindows(zipPath, entries);
		} else {
			if (!hasCommand("zip")) {
				log(I18n("zipNotFound"), "error");
				backupFileToClean = null;
				return null;
			}
			await backupOnUnix(zipPath, entries);
		}

		backupFileToClean = null;
	} catch (e) {
		const err = e instanceof Error ? e : new Error(String(e));
		console.error(`\x1b[33m${I18n("backupFailed")}\x1b[0m\n`);
		console.error(`\x1b[31m${err.message}\x1b[0m`);
		const stderr = (e as { stderr?: { toString(): string } }).stderr;
		if (stderr) {
			const stderrStr = stderr.toString().trim();
			if (stderrStr) console.error(`  \x1b[90m${stderrStr}\x1b[0m`);
		}
		debugLog("backupProject", e);
	}

	return fs.existsSync(zipPath) ? zipName : null;
}

/**
 * 检查 backup 目录中是否已存在备份文件
 * @returns {boolean}
 */
function hasExistingBackup(): boolean {
	const backupDir = path.join(ROOT, "backup");
	if (!fs.existsSync(backupDir)) return false;
	const files = fs.readdirSync(backupDir);
	return files.some((f) => isValidBackupName(f));
}

/* 回滚检测 */

/**
 * 从文件名提取版本号（如 BrightMoon_v1.2.3.zip → 1.2.3，支持预发布后缀 BrightMoon_v1.2.3-beta.1.zip → 1.2.3-beta.1）
 * @param {string} filename - 压缩包文件名
 * @returns {string|null} 版本号
 */
function extractVersionFromFilename(filename: string): string | null {
	const base = filename.replace(/\.(zip|tar\.gz|tgz)$/i, "");
	const match = base.match(/BrightMoon_v(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)/);
	return match ? match[1] : null;
}

/**
 * 检查是否为回滚操作（目标版本 ≤ 当前版本则终止）
 * @param {string} updateVer - 目标版本号
 * @param {string} localVer - 当前本地版本号
 * @returns {boolean} true=允许升级, false=回滚被拦截
 */
function checkRollbackCore(
	updateVer: string,
	localVer: string | null,
): boolean {
	if (!updateVer) return true;
	const localParsed = parseVersion(localVer || "");
	const updateParsed = parseVersion(updateVer);
	const cmp = compareVersion(updateParsed, localParsed);
	if (localParsed && updateParsed && cmp !== null) {
		if (cmp === 0) {
			console.log(`\x1b[32m${I18n("noNewVersion")}\x1b[0m`);
			console.log(`${I18n("version")}: ${updateVer}\n`);
			return false;
		}
		if (cmp < 0) {
			const msg = I18n(
				"rollbackBlocked",
				`\x1b[33m${updateVer}\x1b[31m`,
				`\x1b[32m${localVer}\x1b[31m`,
			);
			console.log(`\x1b[31m${msg}\x1b[0m\n`);
			return false;
		}
	}
	console.log(
		`${I18n("version")}: ${updateVer} (${I18n("buildDate")}: ${localVer})\n`,
	);
	return true;
}

/**
 * 不解压直接读取压缩包内 package.json 的版本号
 * Windows 使用 PowerShell 读取 zip 条目，Unix 使用 unzip -p
 * @param {string} archivePath - 压缩包路径
 * @returns {Promise<string|null>} 内部版本号，读取失败返回 null
 */
async function readVersionFromArchive(
	archivePath: string,
): Promise<string | null> {
	try {
		let output = "";
		if (process.platform === "win32") {
			const psPath = archivePath.replace(/'/g, "''");
			const script =
				"Add-Type -AssemblyName System.IO.Compression.FileSystem; " +
				`$a=[IO.Compression.ZipFile]::OpenRead('${psPath}'); try { ` +
				"$e=$a.Entries | Where-Object { $_.FullName -eq 'package.json' -or $_.FullName -like '*/package.json' } | Select-Object -First 1; " +
				"if($e){ $r=New-Object IO.StreamReader($e.Open()); $r.ReadToEnd(); $r.Close() } } finally { $a.Dispose() }";
			output = await runAsync("powershell", [
				"-NoProfile",
				"-NonInteractive",
				"-Command",
				script,
			]);
		} else {
			if (!hasCommand("unzip")) return null;
			const list = await runAsync("unzip", ["-Z1", archivePath]);
			const entry = list
				.split(/\r?\n/)
				.find(
					(n) => n === "package.json" || n.endsWith("/package.json"),
				);
			if (!entry) return null;
			output = await runAsync("unzip", ["-p", archivePath, entry]);
		}
		const pkg = JSON.parse(output.replace(/^\uFEFF/, ""));
		return typeof pkg.version === "string" && pkg.version.trim()
			? pkg.version.trim()
			: null;
	} catch (e) {
		debugLog("readVersionFromArchive", e);
		return null;
	}
}

/* 组件更新 */

interface UpdateStats {
	protected?: string[];
	replaced: string[];
	fileDeleted: string[];
	fileAdded: string[];
}

/**
 * 同步删除、新增、替换，跳过受保护文件
 * @param {object} release - Release 对象（含 extractDir）
 * @param {Array} cachedLocalFiles - 缓存的本地文件列表
 * @returns {{protected: string[], replaced: string[], fileDeleted: string[], fileAdded: string[]}}
 */
function applyUpdate(
	release: { extractDir: string },
	cachedLocalFiles: ScannedFile[],
): UpdateStats {
	const stats: UpdateStats & { protected: string[] } = {
		protected: [],
		replaced: [],
		fileDeleted: [],
		fileAdded: [],
	};

	const upDir = release.extractDir;
	const upFiles = scanFiles(upDir);
	const upRelPaths = new Set(upFiles.map((f) => f.relativePath));
	const localFiles = cachedLocalFiles || scanFiles(ROOT);
	const localRelPaths = new Set(localFiles.map((f) => f.relativePath));

	const localOnly = [...localRelPaths].filter((f) => !upRelPaths.has(f));
	const updateOnly = [...upRelPaths].filter((f) => !localRelPaths.has(f));
	const both = [...upRelPaths].filter((f) => localRelPaths.has(f));

	banner(`${I18n("step")} 2/6: ${I18n("analyzing")}`);

	for (const f of localOnly) {
		if (isProtected(f)) {
			stats.protected.push(f);
		} else {
			const localPath = path.join(ROOT, f);
			try {
				fs.unlinkSync(localPath);
				removeEmptyDirs(path.dirname(localPath), ROOT);
			} catch (e) {
				debugLog(`applyUpdate:delete:${f}`, e);
			}
			stats.fileDeleted.push(f);
			log(`${f}`, "warn");
		}
	}

	for (const f of updateOnly) {
		if (isProtected(f)) {
			stats.protected.push(f);
			continue;
		}
		const upPath = path.join(upDir, f);
		const localPath = path.join(ROOT, f);
		ensureDir(path.dirname(localPath));
		fs.copyFileSync(upPath, localPath);
		stats.fileAdded.push(f);
		log(`${f}`, "add");
	}

	banner(`${I18n("step")} 3/6: ${I18n("replaced")}`);
	for (const relPath of both) {
		const localPath = path.join(ROOT, relPath);
		const upPath = path.join(upDir, relPath);
		if (isProtected(relPath)) {
			stats.protected.push(relPath);
			continue;
		}
		fs.copyFileSync(upPath, localPath);
		stats.replaced.push(relPath);
		log(`${relPath}`, "replace");
	}

	return stats;
}

/**
 * 备份恢复：全量恢复到备份状态，不遵守保护文件和屏蔽规则
 * @param {object} release - Release 对象（含 extractDir）
 * @param {Array} cachedLocalFiles - 缓存的本地文件列表
 * @returns {{replaced: string[], fileDeleted: string[], fileAdded: string[]}}
 */
function applyRestore(
	release: { extractDir: string },
	cachedLocalFiles: ScannedFile[],
): UpdateStats {
	const stats: UpdateStats = {
		replaced: [],
		fileDeleted: [],
		fileAdded: [],
	};

	const upDir = release.extractDir;
	const upFiles = scanAllFiles(upDir);
	const upRelPaths = new Set(upFiles.map((f) => f.relativePath));
	const localFiles = cachedLocalFiles || scanAllFiles(ROOT);
	const localRelPaths = new Set(localFiles.map((f) => f.relativePath));

	const localOnly = [...localRelPaths].filter((f) => !upRelPaths.has(f));
	const updateOnly = [...upRelPaths].filter((f) => !localRelPaths.has(f));
	const both = [...upRelPaths].filter((f) => localRelPaths.has(f));

	banner(`${I18n("step")} 2/6: ${I18n("analyzing")}`);

	for (const f of localOnly) {
		const localPath = path.join(ROOT, f);
		try {
			fs.unlinkSync(localPath);
			removeEmptyDirs(path.dirname(localPath), ROOT);
		} catch (e) {
			debugLog(`applyRestore:delete:${f}`, e);
		}
		stats.fileDeleted.push(f);
		log(`${f}`, "warn");
	}

	for (const f of updateOnly) {
		const upPath = path.join(upDir, f);
		const localPath = path.join(ROOT, f);
		ensureDir(path.dirname(localPath));
		fs.copyFileSync(upPath, localPath);
		stats.fileAdded.push(f);
		log(`${f}`, "add");
	}

	banner(`${I18n("step")} 3/6: ${I18n("replaced")}`);
	for (const relPath of both) {
		const localPath = path.join(ROOT, relPath);
		const upPath = path.join(upDir, relPath);
		fs.copyFileSync(upPath, localPath);
		stats.replaced.push(relPath);
		log(`${relPath}`, "replace");
	}

	return stats;
}

/* 升级报告 */

/**
 * 输出升级报告（受保护、删除、新增、替换的文件列表）
 * @param {object} stats - applyUpdate 返回的统计对象
 * @param {string} tagName - 目标版本号
 */
function printReport(stats: UpdateStats, tagName: string): void {
	console.log(`${I18n("reportTitle")} — ${tagName}`);

	if (stats.protected && stats.protected.length > 0) {
		console.log(`\n[${I18n("protected")}]: ${stats.protected.length}`);
		for (const f of stats.protected) console.log(`${f}`);
	}
	if (stats.fileDeleted && stats.fileDeleted.length > 0) {
		console.log(`\n[${I18n("fileDelete")}]: ${stats.fileDeleted.length}`);
		for (const f of stats.fileDeleted) console.log(`${f}`);
	}
	if (stats.fileAdded && stats.fileAdded.length > 0) {
		console.log(`\n[${I18n("fileAdd")}]: ${stats.fileAdded.length}`);
		for (const f of stats.fileAdded) console.log(`${f}`);
	}
	if (stats.replaced && stats.replaced.length > 0) {
		console.log(`\n[${I18n("replaced")}]: ${stats.replaced.length}`);
		for (const f of stats.replaced) console.log(`${f}`);
	}
}

/* 主流程 - 子步骤 */

/* 步骤：选择语言 */
async function selectLanguage(): Promise<void> {
	const LANG_MAP = ["zh", "zh-TW", "en", "ja"];
	const langChoice = await selectMenu(
		() => I18n("langTitle"),
		[I18n("langZH"), I18n("langZHTW"), I18n("langEN"), I18n("langJA")],
		() => I18n("selectTip"),
		(idx) => {
			lang = LANG_MAP[idx];
		},
		currentLangIndex,
	);
	if (langChoice === BACK) {
		console.log(`\n\x1b[31m${I18n("interrupted")}\x1b[0m`);
		exitNow(0);
	}
	currentLangIndex = langChoice;
	lang = LANG_MAP[langChoice];
}

/* 步骤：选择升级方式（在线/本地） */
async function selectMethod(): Promise<
	boolean | typeof BACK | "manualBackup" | "restoreBackup"
> {
	console.log(`\n${I18n("welcome")}`);
	console.log(`${I18n("buildDate")}: ${LOCAL_VERSION}\n`);
	console.log(
		`\x1b[90m${I18n("copyright", new Date().getFullYear())}\x1b[0m\n`,
	);
	console.log(`\x1b[33m${I18n("backupWarning")}\x1b[0m\n`);

	const result = await tabbedMenu(
		[
			{
				title: I18n("methodTitle"),
				options: [I18n("methodOnline"), I18n("methodLocal")],
			},
			{
				title: I18n("backupRestoreTitle"),
				options: [I18n("versionManualBackup"), I18n("versionRestoreBackup")],
			},
		],
		I18n("tabSelectTip"),
	);
	if (result === BACK) return BACK;
	if (result.tab === 1 && result.index === 0) return "manualBackup";
	if (result.tab === 1 && result.index === 1) return "restoreBackup";
	const isOnline = result.tab === 0 && result.index === 0;

	if (isOnline) {
		log(I18n("tipOnline"), "info");
		console.log("");
	} else {
		log(I18n("tipLocal"), "info");
		console.log("");
		const updateDir = path.join(ROOT, "update");
		if (!fs.existsSync(updateDir)) {
			ensureDir(updateDir);
			log(I18n("localCreated", updateDir), "ok");
			await waitForKeypress();
			console.clear();
			return BACK;
		}
		log(I18n("localFound"), "ok");
		console.log("");
		const archive = findArchiveInDir(updateDir);
		if (!archive) {
			log(I18n("noArchiveFound"), "error");
			await waitForKeypress();
			console.clear();
			return BACK;
		}
		const archiveName = path.basename(archive);
		if (!isValidArchiveName(archiveName)) {
			log(I18n("archiveNameInvalid", archiveName), "error");
			await waitForKeypress();
			console.clear();
			return BACK;
		}
		const localVer = getLocalVersion();
		// 统一预检：优先读取压缩包内部版本号（不解压），回退到文件名版本号
		const filenameVer = extractVersionFromFilename(archiveName);
		const internalVer = await readVersionFromArchive(archive);
		const updateVer = internalVer || filenameVer;
		if (updateVer && !checkRollbackCore(updateVer, localVer)) {
			await waitForKeypress();
			console.clear();
			return BACK;
		}
		log(I18n("archiveFound", archiveName), "ok");
		console.log("");
	}

	return isOnline;
}

/* 步骤：检查在线版本（选择稳定版/预发布版，获取最新 Release） */
async function checkOnlineVersion(): Promise<GitHubRelease | typeof BACK> {
	const verChoice = await selectMenu(
		I18n("versionTitle"),
		[I18n("versionStable"), I18n("versionPre")],
		I18n("selectTip"),
	);
	if (verChoice === BACK) return BACK;
	const prerelease = verChoice === 1;

	const localVer = getLocalVersion();
	const apiUrl = getApiUrlFromConfig();
	if (!apiUrl) {
		log(I18n("noApiUrl"), "error");
		exitNow(1);
	}
	let allReleases: GitHubRelease[];
	try {
		allReleases = (await fetchJSON(apiUrl)) as GitHubRelease[];
	} catch (e) {
		const msg = e instanceof Error ? e.message : String(e);
		if (msg.includes("timeout")) {
			log(I18n("networkTimeout"), "error");
		} else {
			log(I18n("noNetwork"), "error");
		}
		console.error(`\x1b[90m${msg}\x1b[0m`);
		exitNow(1);
	}
	const releases = allReleases.filter(
		(r) => r.prerelease === prerelease && !r.draft,
	);
	if (!releases.length) {
		log(I18n("noRelease"), "error");
		exitNow(1);
	}

	const selectedRelease = releases[0];

	// 去掉版本号前缀（如 v、V），避免重复
	selectedRelease.tag_name = stripVersionPrefix(selectedRelease.tag_name);
	const localParsed = parseVersion(localVer || "");
	const latestParsed = parseVersion(selectedRelease.tag_name);
	const cmp = compareVersion(latestParsed, localParsed);
	if (localParsed && latestParsed && cmp !== null) {
		if (cmp === 0) {
			console.log(`\x1b[32m${I18n("noNewVersion")}\x1b[0m`);
			console.log(`${I18n("version")}: ${selectedRelease.tag_name}\n`);
			exitNow(0);
		}
		if (cmp < 0) {
			const msg = I18n(
				"rollbackBlocked",
				`\x1b[33m${selectedRelease.tag_name}\x1b[31m`,
				`\x1b[32m${localVer}\x1b[31m`,
			);
			console.log(`\x1b[31m${msg}\x1b[0m\n`);
			exitNow(0);
		}
	}
	console.log(
		`\x1b[32m${I18n("newVersionFound")}: ${selectedRelease.tag_name}\x1b[0m (${I18n("buildDate")}: ${localVer})`,
	);

	// 与 tag 检测一起检查 Release 中是否存在合规的升级包附件
	const downloadInfo = getDownloadInfo(selectedRelease);
	if (!downloadInfo.url) {
		console.log();
		log(I18n("noArchiveInRelease"), "error");
		exitNow(1);
	}
	console.log();

	return selectedRelease;
}

/* 步骤：确认升级 */
async function confirmUpgrade(): Promise<boolean | typeof BACK> {
	const ok = await confirm(
		I18n("confirmTitle"),
		I18n("confirmYes"),
		I18n("confirmNo"),
	);
	if (ok === BACK) return BACK;
	if (!ok) {
		console.log(`\n\x1b[31m${I18n("abort")}\x1b[0m`);
		exitNow(0);
	}
	return true;
}

/* 主流程 */

async function main(): Promise<void> {
	await selectLanguage();
	console.clear();
	enableStdinRaw();

	// 页面导航状态
	let step: "method" | "versionType" | "confirm" = "method";
	let isOnline = false;
	let isRestoreBackup = false;
	let selectedRelease: GitHubRelease | null = null;
	let selectedBackupFile: string | null = null;

	while (true) {
		if (step === "method") {
			const result = await selectMethod();
			if (result === BACK) {
				console.clear();
				continue;
			}
			if (result === "manualBackup") {
				disableStdinRaw();
				const localVer = getLocalVersion();
				const localFiles = scanFiles(ROOT);
				let shouldBackup: boolean | typeof BACK = true;
				let hadConfirm = false;
				if (hasExistingBackup()) {
					shouldBackup = await confirm(
						I18n("backupExists"),
						I18n("backupOverwriteYes"),
						I18n("backupOverwriteNo"),
					);
					if (shouldBackup === BACK) shouldBackup = false;
					hadConfirm = true;
				}
				if (shouldBackup) {
					if (hadConfirm) console.log();
					log(I18n("backingUp"), "info");
					const backupName = await backupProject(localVer, localFiles);
					if (backupName) {
						log(I18n("backupDone", backupName), "ok");
						console.log(`\x1b[32m${I18n("manualBackupDone")}\x1b[0m\n`);
					} else {
						console.log(`\x1b[33m${I18n("backupFailed")}\x1b[0m\n`);
					}
				} else {
					console.log(`\n\x1b[33m${I18n("skipped")}\x1b[0m\n`);
				}
				enableStdinRaw();
				await waitForKeypress();
				console.clear();
				continue;
			}
			if (result === "restoreBackup") {
				isRestoreBackup = true;
				const backupResult = await selectBackupFile();
				if (backupResult === BACK) {
					isRestoreBackup = false;
					console.clear();
					continue;
				}
				if (backupResult === "noBackup") {
					isRestoreBackup = false;
					await waitForKeypress();
					console.clear();
					continue;
				}
				selectedBackupFile = backupResult;
				break;
			}
			isOnline = result;
			step = isOnline ? "versionType" : "confirm";
		}

		if (step === "versionType") {
			const result = await checkOnlineVersion();
			if (result === BACK) {
				step = "method";
				console.clear();
				continue;
			}
			selectedRelease = result;
			step = "confirm";
		}

		if (step === "confirm") {
			const result = await confirmUpgrade();
			if (result === BACK) {
				step = isOnline ? "versionType" : "method";
				console.clear();
				continue;
			}
			break;
		}
	}

	disableStdinRaw();
	const localVer = getLocalVersion();
	const localFiles = scanFiles(ROOT);

	banner(
		`${I18n("step")} 1/6: ${isRestoreBackup ? I18n("restoringBackup") : isOnline ? I18n("downloading") : I18n("checkingLocal")}`,
	);

	let release: ReleaseInfo | null = null;
	if (isRestoreBackup) {
		release = selectedBackupFile
			? await getUpdateFromBackup(selectedBackupFile)
			: null;
	} else if (isOnline) {
		release = selectedRelease ? await getUpdateOnline(selectedRelease) : null;
	} else {
		release = await getUpdateLocal();
	}
	if (!release) {
		console.log("");
		exitNow(1);
	}

	await new Promise((resolve) => setImmediate(resolve));
	if (isInterrupted) {
		exitNow(1);
	}

	let backupName: string | null = null;
	if (!isRestoreBackup) {
		log(I18n("backingUp"), "info");
		if (hasExistingBackup()) {
			log(I18n("backupSkippedExisting"), "ok");
		} else {
			backupName = await backupProject(localVer, localFiles);
			await new Promise((resolve) => setImmediate(resolve));
			if (isInterrupted) {
				exitNow(1);
			}
			if (backupName) log(I18n("backupDone", backupName), "ok");
		}
	}

	const stats = isRestoreBackup
		? applyRestore(release, localFiles)
		: applyUpdate(release, localFiles);

	banner(`${I18n("step")} 4/6: ${I18n("reportTitle")}`);
	printReport(stats, release.tag_name);
	banner(`${I18n("step")} 5/6: ${I18n("cleaning")}`);
	cleanupTempDir();
	cleanupUpdateDir();
	console.log(`\n${I18n("cleaningModules")}`);
	const modulesPath = path.join(ROOT, "node_modules");
	if (fs.existsSync(modulesPath)) {
		fs.rmSync(modulesPath, { recursive: true, force: true });
		console.log(`\x1b[32m${I18n("cleaned")}\x1b[0m`);
	} else {
		console.log(`\x1b[32m${I18n("skipped")}\x1b[0m`);
	}

	banner(`${I18n("step")} 6/6: ${I18n("installingDeps")}`);
	isInstallingDeps = true;
	try {
		const spawnOptions: SpawnOptions = {
			cwd: ROOT,
			stdio: "inherit",
			...(process.platform === "win32" ? { shell: true } : {}),
		};
		await runAsync("pnpm", ["install"], spawnOptions);
		console.log(`\x1b[32m${I18n("depsInstalled")}\x1b[0m\n`);
	} catch (_err) {
		console.log(`\n\x1b[33m${I18n("manualInstall")}\x1b[0m`);
		const modulesPath2 = path.join(ROOT, "node_modules");
		if (fs.existsSync(modulesPath2)) {
			console.log(`\n${I18n("cleaningModules")}`);
			try {
				fs.rmSync(modulesPath2, { recursive: true, force: true });
				console.log(`\x1b[32m${I18n("cleaned")}\x1b[0m`);
			} catch (e) {
				debugLog("main:node_modules", e);
			}
		}
	}
	isInstallingDeps = false;

	const configIndexPath = path.join(ROOT, "src/config/index.ts");

	const hasNewArch = fs.existsSync(configIndexPath);

	if (isRestoreBackup) {
		log(I18n("configRestoreTip"), "info");
	} else if (hasNewArch) {
		log(
			I18n(
				backupName || hasExistingBackup()
					? "configUpgradeTip"
					: "configUpgradeNoBackupTip",
			),
			"info",
		);
	}

	if (isRestoreBackup) {
		console.log(`\n\x1b[32m${I18n("restoreComplete")}\x1b[0m\n`);
	} else {
		console.log(`\n\x1b[32m${I18n("done")}\x1b[0m\n`);
	}
	console.log(`\x1b[33m${I18n("doneCheckTip")}\x1b[0m`);

	exitNow(0);
}

main().catch((err) => {
	console.error(`\n\x1b[31m${I18n("upgradeFailed")}\x1b[0m`, err.message, "\n");
	const stderr = (err as { stderr?: unknown }).stderr;
	if (stderr) {
		const stderrStr = String(stderr).trim();
		if (stderrStr) console.error(`\x1b[90m${stderrStr}\x1b[0m\n`);
	}
	if (process.env.DEBUG) console.error(err.stack);
	exitNow(1);
});
