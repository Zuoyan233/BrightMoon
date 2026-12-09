/**
 * 单图 Banner 随机选取脚本
 */

(() => {
	// 单图 Banner 容器
	const container = document.getElementById("banner-single-container");
	if (!container) return;

	// 从数据属性中获取图片列表
	const desktopImages = JSON.parse(container.dataset.desktopImages || "[]");
	const mobileImages = JSON.parse(container.dataset.mobileImages || "[]");
	const position = container.dataset.position || "center";

	// 随机选取图片
	const getRandomImage = (
		images: string[],
		storageKey: string,
	): string | null => {
		if (Array.isArray(images)) {
			if (images.length === 0) return null;
			if (images.length === 1) return images[0];

			const lastIndex = sessionStorage.getItem(storageKey);
			let newIndex: number;

			do {
				newIndex = Math.floor(Math.random() * images.length);
			} while (newIndex === Number.parseInt(lastIndex || "-1", 10));

			sessionStorage.setItem(storageKey, newIndex.toString());
			return images[newIndex];
		}
		return images || null;
	};

	// 生成随机图片
	const desktopSrc = getRandomImage(desktopImages, "banner_desktop_index");
	const mobileSrc = getRandomImage(mobileImages, "banner_mobile_index");

	// 插入图片到容器
	if (mobileSrc) {
		const mobileImg = document.createElement("img");
		mobileImg.alt = "Mobile banner image of the blog";
		mobileImg.className =
			"block md:hidden object-cover h-full w-full transition duration-300 opacity-100";
		mobileImg.src = mobileSrc;
		mobileImg.loading = "eager";
		mobileImg.fetchPriority = "high";
		mobileImg.dataset.position = position;
		container.appendChild(mobileImg);
	}

	// 插入桌面图片到容器
	if (desktopSrc) {
		const desktopImg = document.createElement("img");
		desktopImg.id = "banner";
		desktopImg.alt = "Desktop banner image of the blog";
		desktopImg.className =
			"hidden md:block object-cover h-full w-full transition duration-300 opacity-100";
		desktopImg.src = desktopSrc;
		desktopImg.loading = "eager";
		desktopImg.fetchPriority = "high";
		desktopImg.dataset.position = position;
		container.appendChild(desktopImg);
	}
})();
