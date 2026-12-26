<script lang="ts">
import Icon from "@iconify/svelte";
import { onMount, untrack } from "svelte";
import I18nKey from "../i18n/i18nKey";
import { i18n } from "../i18n/translation";

let {
	tags = [] as string[],
	categories = [] as string[],
	sortedPosts = [] as Post[],
} = $props();

const params = new URLSearchParams(window.location.search);
const activeTags = params.has("tag")
	? params.getAll("tag")
	: untrack(() => tags);
const activeCategories = params.has("category")
	? params.getAll("category")
	: untrack(() => categories);
const uncategorized = params.get("uncategorized");

interface Post {
	id: string;
	url?: string; // 预计算的文章 URL
	data: {
		title: string;
		tags: string[];
		category?: string;
		published: Date;
		alias?: string;
		permalink?: string; // 自定义固定链接
		encrypted?: boolean;
		password?: string;
	};
}

// 归档面板分组
interface Group {
	year: number;
	posts: Post[];
}

let groups = $state<Group[]>([]);

// 格式化日期
function formatDate(date: Date) {
	const month = (date.getMonth() + 1).toString().padStart(2, "0");
	const day = date.getDate().toString().padStart(2, "0");
	return `${month}-${day}`;
}

// 格式化标签
function formatTag(tagList: string[]) {
	return tagList.map((t) => `#${t}`).join(" ");
}

// 组件挂载时初始化归档面板
onMount(async () => {
	let filteredPosts: Post[] = sortedPosts;

	if (activeTags.length > 0) {
		filteredPosts = filteredPosts.filter(
			(post) =>
				Array.isArray(post.data.tags) &&
				post.data.tags.some((tag) => activeTags.includes(tag)),
		);
	}

	if (activeCategories.length > 0) {
		filteredPosts = filteredPosts.filter(
			(post) =>
				post.data.category && activeCategories.includes(post.data.category),
		);
	}

	if (uncategorized) {
		filteredPosts = filteredPosts.filter((post) => !post.data.category);
	}

	// 按发布时间倒序排序，确保不受置顶影响
	filteredPosts = filteredPosts
		.slice()
		.sort((a, b) => b.data.published.getTime() - a.data.published.getTime());

	const grouped = filteredPosts.reduce(
		(acc, post) => {
			const year = post.data.published.getFullYear();
			if (!acc[year]) {
				acc[year] = [];
			}
			acc[year].push(post);
			return acc;
		},
		{} as Record<number, Post[]>,
	);

	// 转换为数组并按年份排序
	const groupedPostsArray = Object.keys(grouped).map((yearStr) => ({
		year: Number.parseInt(yearStr, 10),
		posts: grouped[Number.parseInt(yearStr, 10)],
	}));

	groupedPostsArray.sort((a, b) => b.year - a.year);

	groups = groupedPostsArray;
});
</script>

<!-- 归档面板 -->
<div class="card-base px-8 py-6">
    {#each groups as group}
        <div>
            <div class="flex flex-row w-full items-center h-15">
                <div class="w-[15%] md:w-[10%] transition text-2xl font-bold text-right text-75">
                    {group.year}
                </div>
                <div class="w-[15%] md:w-[10%]">
                    <div
                            class="h-3 w-3 bg-none rounded-full outline-3 outline-(--primary) mx-auto
                  -outline-offset-2 z-50"
                    ></div>
                </div>
                <div class="w-[70%] md:w-[80%] transition text-left text-60">
                    {group.posts.length} {i18n(group.posts.length === 1 ? I18nKey.postCount : I18nKey.postsCount)}
                </div>
            </div>

            {#each group.posts as post}
                <a
                        href={post.url || `/posts/${post.id}/`}
                        aria-label={post.data.title}
                        class="group btn-plain block! py-2 w-full rounded-lg hover:text-[initial]"
                >
                    <div class="flex flex-row justify-start items-start">
                        <!-- date -->
                        <div class="w-[15%] md:w-[10%] transition text-sm text-right text-60 pt-0.5">
                            {formatDate(post.data.published)}
                        </div>

                        <!-- dot and line -->
                        <div class="w-[15%] md:w-[10%] relative dash-line flex items-center min-h-6">
                            <div
                                    class="transition-all mx-auto w-1 h-1 rounded group-hover:h-5
                       bg-(--content-meta) group-hover:bg-(--primary)
                       outline-4 z-50
                       outline-(--card-bg)
                       group-hover:outline-(--btn-plain-bg-hover)
                       group-active:outline-(--btn-plain-bg-active)"
                            ></div>
                        </div>

                        <!-- 文章标题和标签列表 -->
                        <div class="w-[70%] md:w-[80%] text-left pr-8 relative">
                            <!-- 文章标题 -->
                            <div
                                    class="font-bold group-hover:translate-x-1 transition-all
                         group-hover:text-(--primary) text-90
                         whitespace-nowrap text-ellipsis overflow-hidden"
                                    title={post.data.title}
                            >
                                {#if post.data.encrypted && post.data.password}
                                    <Icon icon="material-symbols:lock-outline" class="inline-block w-4 h-4 align-middle text-(--primary) -mt-1" />
                                {/if}
                                {post.data.title}
                            </div>

                            <!-- 标签列表 -->
                            <div
                                    class="text-xs transition text-60 group-hover:translate-x-1
                         whitespace-nowrap text-ellipsis overflow-hidden"
                            >
                                {formatTag(post.data.tags)}
                            </div>
                        </div>
                    </div>
                </a>
            {/each}
        </div>
    {/each}
</div>