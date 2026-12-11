export const quotes = [
	"欲买桂花同载酒，终不似，少年游。",
	"热爱可抵岁月漫长。",
	"世界并不温柔，但你可以。",
	"代码写不动的时候，先活着。",
	"保持浪漫，持续理性。",
] as const;
import type {
	ExpressiveCodeConfig,
	GitHubEditConfig,
	ImageFallbackConfig,
	LicenseConfig,
	MomentsImageConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
	UmamiConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "Yaoxi Blog",
	subtitle: "生活分享与实践",
	description:
		"《瑶佳乐 blog》瑶曦的个人空间：深度聚焦 Astro 框架开发、AI 技术探索与生活实践感悟，致力于构建一个纯净、理性的技术分享与成长记录平台。 ",

	keywords: [
		"瑶曦",
		"Yaoxi",
		"Astro",
		"前端开发",
		"AI实践",
		"个人博客",
		"抽象",
	],
	lang: "zh_CN", // 'en','zh_CN','zh_TW','ja','ko','es','th'
	themeColor: {
		// 色相角，取值 0-360。原值 361 超出声明范围（361 ≡ 1 mod 360，视觉效果等同于 1），
		// 此处收敛到合法区间内等价的 1，保持原有观感不变。
		hue: 1,
		fixed: false, // Hide the theme color picker for visitors
		forceDarkMode: false, // Force dark mode and hide theme switcher
	},
	banner: {
		enable: false,
		src: "/xinghui.avif", // Relative to the /src directory. Relative to the /public directory if it starts with '/'

		position: "center", // Equivalent to object-position, only supports 'top', 'center', 'bottom'. 'center' by default
		credit: {
			enable: true, // Display the credit text of the banner image
			text: "Pixiv @chokei", // Credit text to be displayed

			url: "https://www.pixiv.net/artworks/122782209", // (Optional) URL link to the original artwork or artist's page
		},
	},
	background: {
		enable: true, // Enable background image
		src: "https://t.alcy.cc/ycy", // Background image URL (supports HTTPS)
		position: "center", // Background position: 'top', 'center', 'bottom'
		size: "cover", // Background size: 'cover', 'contain', 'auto'
		repeat: "no-repeat", // Background repeat: 'no-repeat', 'repeat', 'repeat-x', 'repeat-y'
		attachment: "fixed", // Background attachment: 'fixed', 'scroll', 'local'
		opacity: 1, // Background opacity (0-1)
	},
	toc: {
		enable: true, // Display the table of contents on the right side of the post
		depth: 2, // Maximum heading depth to show in the table, from 1 to 3
	},
	notice: {
		enable: false,
		content: `
        <div style="margin-bottom: 12px; border: 1px solid #1a73e8; background: rgba(26, 115, 232, 0.05); padding: 12px; border-radius: 8px;">
            <div style="color: #1a73e8; font-weight: bold; margin-bottom: 6px; display: flex; align-items: center; gap: 5px;">
                <span>🇨🇳</span> 政治立场与意识形态安全最高声明
            </div>
            <div style="font-size: 0.85rem; line-height: 1.6; color: #333; text-align: justify;">
                本站<strong>坚定拥护中国共产党的领导</strong>，深刻领悟“两个确立”，坚决做到“两个维护”。本站所有讨论严格遵守《网络安全法》，<strong>严禁任何形式的去政治化解读与意识形态渗透</strong>。文中所涉“主义”、“演化”等词汇均系 <strong>AGI 计算模型之纯粹技术隐喻</strong>，绝不映射现实。
            </div>
        </div>
        <div style="border: 1px solid #ff4d4f; background: rgba(255, 77, 79, 0.05); padding: 12px; border-radius: 8px;">
            <div style="color: #ff4d4f; font-weight: bold; margin-bottom: 6px; display: flex; align-items: center; gap: 5px;">
                <span>⚠️</span> 认知边界与身心健康风险预警
            </div>
            <div style="font-size: 0.85rem; line-height: 1.6; color: #333; text-align: justify;">
                部分推演涉及极端反事实逻辑，可能诱发严重的<strong>现实感解体（Derealization）</strong>。继续访问即视为完全认同置顶《合规协议》。非理性状态及深夜或疲劳时段严禁阅览。
            </div>
        </div>
    `,
		level: "warning",
	},

	favicon: [
		// Leave this array empty to use the default favicon
		{
			src: "https://png.yaoxi.wiki/blog.yaoxi.xyz/home.png", // Path of the favicon, relative to the /public directory
			//   theme: 'light',              // (Optional) Either 'light' or 'dark', set only if you have different favicons for light and dark mode
			//   sizes: '32x32',              // (Optional) Size of the favicon, set only if you have favicons of different sizes
		},
	],
	officialSites: [{ url: "https://blog.yaoxi.wiki", alias: "CN" }],
	server: [{ url: "", text: "博客本体节点" }],
	googleClientId:
		"218053004391-td65pfifej0a2rs85qbag13vns31l350.apps.googleusercontent.com",
	sso: {
		enable: true,
		authUrl: "https://account.yaoxi.wiki",
		clientId: "yaoxi-blog",
	},
	comments: {
		provider: "native",
		api: "https://blog-api.yaoxi.cloud",
	},
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		LinkPreset.Archive,
		{
			name: "文档",
			url: "/docs/",
			external: false,
		},
		{
			name: "教材",
			url: "/textbook/",
			external: false,
		},
		{
			name: "小说",
			url: "/novels/",
			external: false,
		},
		{
			name: "漫画",
			url: "/comics/",
			external: false,
		},
		{
			name: "合规协议",
			url: "/posts/diejia/", // Internal links should not include the base path, as it is automatically added
			external: false, // Show an external link icon and will open in a new tab
		},
		{
			name: "赞助",
			url: "/sponsors/", // Internal links should not include the base path, as it is automatically added
			external: false, // Show an external link icon and will open in a new tab
		},
		{
			name: "相册",
			url: "/gallery/",
			external: false,
		},
		{
			name: "朋友圈",
			url: "/moments/",
			external: false,
		},
		{
			name: "音乐馆",
			url: "/music/",
			external: false,
		},
		{
			name: "星空图谱",
			url: "/graph/",
			external: false,
		},
		{
			name: "DDoS 告警",
			url: "/ddos/",
			external: false,
		},
		{
			name: "其他网站",
			url: "/posts/other-sites/", // Internal links should not include the base path, as it is automatically added
			external: false, // Show an external link icon and will open in a new tab
		},
		{
			name: "统计",
			url: "https://umami.yaoxi.wiki/share/CLGxRecPqPn9IidK", // Internal links should not include the base path, as it is automatically added
			external: true, // Show an external link icon and will open in a new tab
		},
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "/images/profile-avatar.png", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
	name: "瑶曦",
	bio: quotes[Math.floor(Math.random() * quotes.length)],
	links: [
		{
			name: "Bilibli",
			icon: "fa6-brands:bilibili",
			url: "https://space.bilibili.com/",
		},
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/yaoxiovo",
		},
	],
};

export const authorRoles: Record<
	string,
	{
		avatar: string;
		verifyType: "blue" | "yellow" | "none";
		verifySubject: string;
	}
> = {
	瑶曦: {
		avatar: profileConfig.avatar || "",
		verifyType: "yellow",
		verifySubject: "知名科技领域生活UP主",
	},
	瑶曦网络科技官方: {
		avatar: profileConfig.avatar || "",
		verifyType: "blue",
		verifySubject: "瑶曦网络科技有限公司",
	},
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const imageFallbackConfig: ImageFallbackConfig = {
	enable: false,
	originalDomain: "https://eopfapi.acofork.com/pic?img=ua",
	fallbackDomain: "https://eopfapi.acofork.com/pic?img=ua",
};

export const umamiConfig: UmamiConfig = {
	enable: true,
	baseUrl: "https://umami.yaoxi.wiki",
	shareId: "CLGxRecPqPn9IidK",
	timezone: "Asia/Shanghai",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	theme: "github-dark",
};

export const gitHubEditConfig: GitHubEditConfig = {
	enable: true,
	baseUrl: "https://github.com/yaoxiovo/astro/blob/main/src/content/posts",
};

// todoConfig removed from here

export const momentsImageConfig: MomentsImageConfig = {
	rawUrlPrefix: "https://png.yaoxi.wiki/astro/raw",
	webpUrlPrefix: "https://png.yaoxi.wiki/astro/webp",
	videoUrlPrefix: "https://png.yaoxi.wiki/astro/video",
};
