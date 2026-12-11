import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

import {
	formatDocDate,
	getAdjacentDocs,
	groupDocsByCategory,
	sortDocs,
	stripDocSlug,
} from "../src/utils/docs-core.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const CONTENT_DOCS_DIR = path.join(ROOT_DIR, "src/content/docs");
const REPO_DOCS_DIR = path.join(ROOT_DIR, "docs");

function parseFrontmatter(content) {
	const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
	if (!match) return null;
	return match[1];
}

describe("文档中心核心工具与内容校验 (Docs Test Suite)", () => {
	describe("1. docs-core 工具函数", () => {
		it("stripDocSlug 应正确去除扩展名与 index 后缀", () => {
			assert.strictEqual(stripDocSlug("getting-started.md"), "getting-started");
			assert.strictEqual(stripDocSlug("guide/index.md"), "guide");
			assert.strictEqual(stripDocSlug("guide/index"), "guide");
			assert.strictEqual(stripDocSlug("/nested/page.md/"), "nested/page");
		});

		it("sortDocs 应按 order 升序、published 降序、title 升序排列", () => {
			const input = [
				{
					id: "c.md",
					data: {
						order: 2,
						published: "2026-12-01",
						title: "第三",
					},
				},
				{
					id: "b.md",
					data: {
						order: 1,
						published: "2026-12-02",
						title: "第二",
					},
				},
				{
					id: "a.md",
					data: {
						order: 1,
						published: "2026-12-05",
						title: "第一",
					},
				},
			];
			const sorted = sortDocs(input);
			assert.deepStrictEqual(
				sorted.map((item) => item.id),
				["a.md", "b.md", "c.md"],
			);
		});

		it("groupDocsByCategory 应按分类聚合并保持顺序", () => {
			const input = [
				{ id: "a.md", data: { category: "站点指南", title: "A" } },
				{ id: "b.md", data: { category: "功能说明", title: "B" } },
				{ id: "c.md", data: { category: "站点指南", title: "C" } },
			];
			const groups = groupDocsByCategory(input);
			assert.strictEqual(groups.length, 2);
			assert.strictEqual(groups[0].category, "站点指南");
			assert.deepStrictEqual(
				groups[0].items.map((x) => x.id),
				["a.md", "c.md"],
			);
			assert.strictEqual(groups[1].category, "功能说明");
		});

		it("getAdjacentDocs 应返回正确的上下篇引用", () => {
			const list = [{ id: "a.md" }, { id: "b.md" }, { id: "c.md" }];
			assert.deepStrictEqual(getAdjacentDocs(list, "a.md"), {
				prev: null,
				next: { id: "b.md" },
			});
			assert.deepStrictEqual(getAdjacentDocs(list, "b.md"), {
				prev: { id: "a.md" },
				next: { id: "c.md" },
			});
			assert.deepStrictEqual(getAdjacentDocs(list, "c.md"), {
				prev: { id: "b.md" },
				next: null,
			});
			assert.deepStrictEqual(getAdjacentDocs(list, "missing.md"), {
				prev: null,
				next: null,
			});
		});

		it("formatDocDate 应正确格式化日期", () => {
			assert.strictEqual(
				formatDocDate(new Date("2026-12-12T00:00:00Z")),
				"2026-12-12",
			);
			assert.strictEqual(formatDocDate("2026-01-05"), "2026-01-05");
			assert.strictEqual(formatDocDate("invalid-date"), "");
			assert.strictEqual(formatDocDate(null), "");
		});
	});

	describe("2. 公开文档集合与规范校验", () => {
		it("src/content/docs 应存在文档且 frontmatter 合法、无敏感/禁用词", () => {
			assert.ok(fs.existsSync(CONTENT_DOCS_DIR), "src/content/docs 目录应存在");
			const files = fs
				.readdirSync(CONTENT_DOCS_DIR)
				.filter((f) => f.endsWith(".md"));
			assert.ok(files.length >= 4, "至少应包含 4 篇公开文档");

			const forbiddenTerms = ["腾讯天御", "TMS", "43.128.137.8", "127.0.0.1"];
			for (const file of files) {
				const raw = fs.readFileSync(path.join(CONTENT_DOCS_DIR, file), "utf-8");
				const fm = parseFrontmatter(raw);
				assert.ok(fm, `${file} 缺少 frontmatter`);
				assert.match(fm, /^title:\s*.+/m, `${file} 缺少 title`);
				assert.match(fm, /^published:\s*.+/m, `${file} 缺少 published`);
				assert.match(fm, /^category:\s*.+/m, `${file} 缺少 category`);

				for (const term of forbiddenTerms) {
					assert.ok(
						!raw.includes(term),
						`${file} 不应包含禁用或敏感词: ${term}`,
					);
				}
			}
		});
	});

	describe("3. 仓库工程文档索引与导航校验", () => {
		it("docs/README.md 引用的本地 Markdown 文件应全部存在", () => {
			const readmePath = path.join(REPO_DOCS_DIR, "README.md");
			assert.ok(fs.existsSync(readmePath), "docs/README.md 应存在");
			const readme = fs.readFileSync(readmePath, "utf-8");
			const links = Array.from(readme.matchAll(/\]\(\.\/([^)#]+\.md)\)/g)).map(
				(m) => m[1],
			);
			assert.ok(links.length >= 8, "docs/README.md 应索引至少 8 篇文档");
			for (const target of links) {
				assert.ok(
					fs.existsSync(path.join(REPO_DOCS_DIR, target)),
					`docs/README.md 引用的文件不存在: ${target}`,
				);
			}
		});

		it("src/config.ts 导航栏应包含 /docs/ 入口", () => {
			const configContent = fs.readFileSync(
				path.join(ROOT_DIR, "src/config.ts"),
				"utf-8",
			);
			assert.match(configContent, /url:\s*["']\/docs\/["']/);
		});
	});
});
