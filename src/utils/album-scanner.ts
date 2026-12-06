/**
 * 相册扫描工具 - 读取 public/images/albums 目录生成相册数据
 */

import * as fs from "node:fs";
import * as path from "node:path";
import { albumsDataConfig } from "../config";
import type { AlbumGroup, Photo } from "../types/album";
import type { AlbumMetaConfig } from "../types/config";

export async function scanAlbums(): Promise<AlbumGroup[]> {
	const albumsDir = path.join(process.cwd(), "public/images/albums");
	const albums: AlbumGroup[] = [];

	// 配置中的相册元数据（相册 ID -> 配置）
	const metaMap = new Map<string, AlbumMetaConfig>(
		Object.entries(albumsDataConfig.albums),
	);

	// 扫描本地相册文件夹
	if (fs.existsSync(albumsDir)) {
		const albumFolders = fs
			.readdirSync(albumsDir, { withFileTypes: true })
			.filter((dirent) => dirent.isDirectory())
			.map((dirent) => dirent.name);

		for (const folder of albumFolders) {
			const albumPath = path.join(albumsDir, folder);
			const album = processAlbumFolder(albumPath, folder, metaMap.get(folder));
			if (album) {
				albums.push(album);
			}
		}
	} else {
		console.warn("Album directory does not exist:", albumsDir);
	}

	// 处理仅存在于配置中的相册（外链模式）
	for (const [id, meta] of metaMap.entries()) {
		if (albums.some((album) => album.id === id)) {
			continue;
		}
		const album = buildExternalAlbum(id, meta);
		if (album) {
			albums.push(album);
		}
	}

	return albums;
}

// 扫描并返回所有非隐藏的相册，确保返回的相册列表只包含可以公开显示的相册
export async function scanVisibleAlbums(): Promise<AlbumGroup[]> {
	const allAlbums = await scanAlbums();
	return allAlbums.filter((album) => !album.hidden);
}

function processAlbumFolder(
	folderPath: string,
	folderName: string,
	meta: AlbumMetaConfig | undefined,
): AlbumGroup | null {
	// 外链模式的相册无需本地文件夹，交给 buildExternalAlbum 处理
	if (meta?.mode === "external") {
		return null;
	}

	// 本地模式：检查本地文件
	const coverPath = path.join(folderPath, "cover.jpg");
	if (!fs.existsSync(coverPath)) {
		console.warn(`Album ${folderName} is missing cover.jpg file.\n`);
		return null;
	}

	const cover = meta?.cover || `/images/albums/${folderName}/cover.jpg`;

	return {
		id: folderName,
		title: meta?.title || folderName,
		description: meta?.description || "",
		cover,
		date: meta?.date || new Date().toISOString().split("T")[0],
		location: meta?.location || "",
		tags: meta?.tags || [],
		layout: meta?.layout || "grid",
		columns: meta?.columns || 3,
		photos: scanPhotos(folderPath, folderName),
		hidden: meta?.hidden ?? false,
	};
}

function buildExternalAlbum(
	id: string,
	meta: AlbumMetaConfig,
): AlbumGroup | null {
	if (meta.mode !== "external") {
		console.warn(
			`Album ${id} is configured but has no matching folder in public/images/albums/`,
		);
		return null;
	}

	if (!meta.cover) {
		console.warn(`Album ${id} external mode is missing cover field`);
		return null;
	}

	return {
		id,
		title: meta.title || id,
		description: meta.description || "",
		cover: meta.cover,
		date: meta.date || new Date().toISOString().split("T")[0],
		location: meta.location || "",
		tags: meta.tags || [],
		layout: meta.layout || "grid",
		columns: meta.columns || 3,
		photos: processExternalPhotos(meta.photos || [], id),
		hidden: meta.hidden ?? false,
	};
}

function scanPhotos(folderPath: string, albumId: string): Photo[] {
	const photos: Photo[] = [];
	const files = fs.readdirSync(folderPath);

	// 过滤出图片文件
	const imageFiles = files.filter((file) => {
		const ext = path.extname(file).toLowerCase();
		return (
			[
				".jpg",
				".jpeg",
				".png",
				".gif",
				".webp",
				".svg",
				".avif",
				".bmp",
				".tiff",
				".tif",
			].includes(ext) && file !== "cover.jpg"
		);
	});

	// 处理每张照片
	imageFiles.forEach((file, index) => {
		const filePath = path.join(folderPath, file);
		const stats = fs.statSync(filePath);

		// 解析文件名中的标签
		const { baseName, tags } = parseFileName(file);

		photos.push({
			id: `${albumId}-photo-${index}`,
			src: `/images/albums/${albumId}/${file}`,
			alt: baseName,
			title: baseName,
			tags: tags,
			date: stats.mtime.toISOString().split("T")[0],
		});
	});

	return photos;
}

function processExternalPhotos(
	externalPhotos: NonNullable<AlbumMetaConfig["photos"]>,
	albumId: string,
): Photo[] {
	const photos: Photo[] = [];

	externalPhotos.forEach((photo, index) => {
		if (!photo.src) {
			console.warn(`Photo ${albumId} #${index + 1} is missing src field.`);
			return;
		}

		photos.push({
			id: photo.id || `${albumId}-external-photo-${index}`,
			src: photo.src,
			thumbnail: photo.thumbnail,
			alt: photo.alt || photo.title || `Photo ${index + 1}`,
			title: photo.title,
			description: photo.description,
			tags: photo.tags || [],
			date: photo.date || new Date().toISOString().split("T")[0],
			location: photo.location,
			width: photo.width,
			height: photo.height,
		});
	});

	return photos;
}

function parseFileName(fileName: string): { baseName: string; tags: string[] } {
	// 匹配文件名中的标签，格式为：文件名_标签1_标签2.扩展名
	const parts = path.basename(fileName, path.extname(fileName)).split("_");

	if (parts.length > 1) {
		// 第一部分作为基本名称，其余部分作为标签
		const baseName = parts.slice(0, -2).join("_");
		const tags = parts.slice(-2);
		return { baseName, tags };
	}

	// 如果没有标签，返回不带扩展名的文件名
	const baseName = path.basename(fileName, path.extname(fileName));
	return { baseName, tags: [] };
}
