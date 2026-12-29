// 全站共用的品牌文字。站名、标签页、页头、页脚和分享信息都从这里取。

export const SITE_TITLE = '潜水中';
export const SITE_SUBTITLE = '个人工程作品集';
export const SITE_TAGLINE = ['潜下去弄清楚，', '浮上来讲明白。'] as const;
export const SITE_DESCRIPTION = `${SITE_SUBTITLE}。${SITE_TAGLINE.join('')}`;
