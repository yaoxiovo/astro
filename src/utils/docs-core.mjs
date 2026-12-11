/**
 * 公开文档中心（/docs/）核心工具函数
 * 纯 ESM 实现，供 Astro 页面与 node --test 直接复用。
 */

/**
 * 去除文档 ID 尾部的 .md 或 /index 后缀，得到稳定 URL slug。
 */
export function stripDocSlug(id = "") {
	return String(id)
		.replace(/\\/g, "/")
		.replace(/^\/+|\/+$/g, "")
		.replace(/\/index\.md$/i, "")
		.replace(/\/index$/i, "")
		.replace(/\.md$/i, "")
		.replace(/^\/+|\/+$/g, "");
}

/**
 * 文档排序：order 升序 -> published 降序 -> title 升序。
 */
export function sortDocs(entries = []) {
	return [...entries].sort((a, b) => {
		const orderDiff = (a?.data?.order ?? 0) - (b?.data?.order ?? 0);
		if (orderDiff !== 0) return orderDiff;

		const timeA = a?.data?.published ? new Date(a.data.published).getTime() : 0;
		const timeB = b?.data?.published ? new Date(b.data.published).getTime() : 0;
		if (timeB !== timeA) return timeB - timeA;

		return String(a?.data?.title ?? "").localeCompare(
			String(b?.data?.title ?? ""),
			"zh-CN",
		);
	});
}

/**
 * 按分类聚合文档，保持输入顺序。
 */
export function groupDocsByCategory(entries = []) {
	const map = new Map();
	for (const entry of entries) {
		const category = String(entry?.data?.category || "站点指南").trim();
		if (!map.has(category)) {
			map.set(category, []);
		}
		map.get(category).push(entry);
	}
	return Array.from(map.entries()).map(([category, items]) => ({
		category,
		items,
	}));
}

/**
 * 获取当前文档在已排序列表中的上一篇与下一篇。
 */
export function getAdjacentDocs(sortedEntries = [], currentId = "") {
	const index = sortedEntries.findIndex((entry) => entry?.id === currentId);
	if (index === -1) {
		return { prev: null, next: null };
	}
	return {
		prev: sortedEntries[index - 1] ?? null,
		next: sortedEntries[index + 1] ?? null,
	};
}

/**
 * 将日期格式化为 YYYY-MM-DD。
 */
export function formatDocDate(date) {
	if (!date) return "";
	const d = date instanceof Date ? date : new Date(date);
	if (Number.isNaN(d.getTime())) return "";
	const year = d.getFullYear();
	const month = String(d.getMonth() + 1).padStart(2, "0");
	const day = String(d.getDate()).padStart(2, "0");
	return `${year}-${month}-${day}`;
}
