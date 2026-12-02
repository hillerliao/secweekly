// 证券科技周刊 static site builder: docs/*.md -> dist/
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

const ROOT = process.cwd();
const DOCS = path.join(ROOT, 'docs');
const STATIC = path.join(ROOT, 'static');
const OUT = path.join(ROOT, 'dist');
const SITE_URL = (process.env.SITE_URL || 'https://secweekly.zhihai.me').replace(/\/$/, '');
const SITE_NAME = '证券科技周刊';
const SITE_DESC = '每周记录值得分享的全球证券科技动态：交易所与基础设施、监管科技、代币化、AI 与券商、IT 厂商。';

marked.use({
  renderer: {
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const ext = /^https?:\/\//.test(href || '');
      const t = title ? ` title="${esc(title)}"` : '';
      return `<a href="${esc(href || '')}"${t}${ext ? ' target="_blank" rel="noopener"' : ''}>${text}</a>`;
    },
  },
});

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function pad(n) { return String(n).padStart(2, '0'); }
function parseDate(v) {
  if (v instanceof Date) return v;
  const m = String(v).match(/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):?(\d{2})?\s*([+-]\d{4})?/);
  if (!m) return new Date(v);
  const off = m[7] || '+0800';
  return new Date(`${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6] || '00'}${off.slice(0, 3)}:${off.slice(3)}`);
}
function ymd(d) {
  const s = new Date(d.getTime() + 8 * 3600e3); // display in Asia/Shanghai
  return `${s.getUTCFullYear()}-${pad(s.getUTCMonth() + 1)}-${pad(s.getUTCDate())}`;
}
function seriesOf(title) {
  if (title.startsWith('证券科技周刊')) return 'sectech';
  if (title.startsWith('互联网证券周刊')) return 'internet';
  return 'other';
}
const SERIES = {
  sectech: { name: '证券科技周刊', since: '2026' },
  internet: { name: '互联网证券周刊（旧刊）', since: '2019–2021' },
  other: { name: '更早的记录', since: '2018–2020' },
};
function slugOf(fm, file) {
  const t = String(fm.title || file);
  const v = t.match(/^证券科技周刊\s*Vol\.?\s*(\d+)/);
  if (v) return `vol-${v[1]}`;
  const o = t.match(/^互联网证券周刊\s*Vol\.?\s*(\d+)/);
  if (o) return `old-vol-${o[1]}`;
  return fm.urlname ? String(fm.urlname) : encodeURIComponent(file.replace(/\.md$/, ''));
}
function excerpt(md) {
  const text = md.replace(/^#+ .*$/gm, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/<[^>]+>/g, '').replace(/[*_`>]/g, '');
  const para = text.split(/\n\s*\n/).map(s => s.trim()).find(s => s.length > 20) || '';
  return para.length > 140 ? para.slice(0, 140) + '…' : para;
}
function topic(md) {
  const m = md.match(/^##\s*本周话题[:：]\s*(.+)$/m);
  return m ? m[1].trim() : '';
}

// ---- load
const posts = fs.readdirSync(DOCS).filter(f => f.endsWith('.md')).map(file => {
  const raw = fs.readFileSync(path.join(DOCS, file), 'utf8');
  const { data, content } = matter(raw);
  const title = String(data.title || file.replace(/\.md$/, '')).trim();
  const date = parseDate(data.date || fs.statSync(path.join(DOCS, file)).mtime);
  const series = seriesOf(title);
  return {
    file, title, date, series, slug: slugOf(data, file),
    topic: topic(content),
    desc: excerpt(content),
    html: marked.parse(content),
    draft: data.draft === true,
  };
}).filter(p => !p.draft).sort((a, b) => b.date - a.date);

// ---- layout
const CSS_VER = Date.now().toString(36);
function layout({ title, desc, url, body, type = 'website', extraHead = '' }) {
  const full = title === SITE_NAME ? SITE_NAME : `${title} | ${SITE_NAME}`;
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE_URL}${url}">
<link rel="alternate" type="application/atom+xml" title="${SITE_NAME}" href="${SITE_URL}/feed.xml">
<meta property="og:site_name" content="${SITE_NAME}">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE_URL}${url}">
<meta property="og:locale" content="zh_CN">
<meta name="twitter:card" content="summary">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/style.css?v=${CSS_VER}">
${extraHead}
</head>
<body>
<header class="site"><div class="wrap">
<a class="brand" href="/">${SITE_NAME}</a>
<nav><a href="/archive/">归档</a><a href="/search/">搜索</a><a href="/about/">关于</a><a href="/feed.xml">RSS</a></nav>
</div></header>
<main class="wrap">
${body}
</main>
<footer class="site"><div class="wrap">
<p>${SITE_NAME} · 内容采用 <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a> 许可 · <a href="/feed.xml">RSS 订阅</a> · <a href="https://github.com/hillerliao/secweekly" target="_blank" rel="noopener">GitHub</a></p>
</div></footer>
</body>
</html>`;
}
function write(rel, html) {
  const p = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, html);
}
function card(p) {
  return `<li class="card"><a href="/issues/${p.slug}/"><h3>${esc(p.title)}</h3></a>
<p class="meta"><time datetime="${p.date.toISOString()}">${ymd(p.date)}</time>${p.topic ? ` · 本周话题：${esc(p.topic)}` : ''}</p>
<p>${esc(p.desc)}</p></li>`;
}

// ---- build
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
if (fs.existsSync(STATIC)) fs.cpSync(STATIC, OUT, { recursive: true });

// issue pages
posts.forEach((p, i) => {
  const newer = posts.slice(0, i).reverse().find(x => x.series === p.series);
  const older = posts.slice(i + 1).find(x => x.series === p.series);
  const ld = {
    '@context': 'https://schema.org', '@type': 'Article', headline: p.title,
    datePublished: p.date.toISOString(), inLanguage: 'zh-CN',
    mainEntityOfPage: `${SITE_URL}/issues/${p.slug}/`,
    publisher: { '@type': 'Organization', name: SITE_NAME },
  };
  const body = `<article class="issue" data-pagefind-body>
<p class="series"><a href="/archive/#${p.series}">${SERIES[p.series].name}</a></p>
<h1>${esc(p.title)}</h1>
<p class="meta"><time datetime="${p.date.toISOString()}" data-pagefind-meta="date">${ymd(p.date)}</time></p>
<div class="content">${p.html}</div>
</article>
<nav class="pager">${newer ? `<a href="/issues/${newer.slug}/">← ${esc(newer.title)}</a>` : '<span></span>'}${older ? `<a href="/issues/${older.slug}/">${esc(older.title)} →</a>` : '<span></span>'}</nav>`;
  write(`issues/${p.slug}/index.html`, layout({
    title: p.title, desc: p.desc || SITE_DESC, url: `/issues/${p.slug}/`, body, type: 'article',
    extraHead: `<meta property="article:published_time" content="${p.date.toISOString()}">\n<script type="application/ld+json">${JSON.stringify(ld)}</script>`,
  }));
});

// home: latest issue in full + recent list
const latest = posts.find(p => p.series === 'sectech') || posts[0];
const recent = posts.filter(p => p !== latest).slice(0, 8);
write('index.html', layout({
  title: SITE_NAME, desc: SITE_DESC, url: '/',
  body: `<section class="intro"><p>${SITE_DESC}</p><p class="sub">通过 <a href="/feed.xml">RSS</a> 订阅，或在 <a href="https://github.com/hillerliao/secweekly" target="_blank" rel="noopener">GitHub</a> 上提交线索。</p></section>
<section class="latest"><p class="label">最新一期</p>
<article class="issue"><h1><a href="/issues/${latest.slug}/">${esc(latest.title)}</a></h1>
<p class="meta"><time datetime="${latest.date.toISOString()}">${ymd(latest.date)}</time></p>
<div class="content">${latest.html}</div></article></section>
<section><h2>往期</h2><ul class="cards">${recent.map(card).join('\n')}</ul>
<p class="more"><a href="/archive/">查看全部 ${posts.length} 期 →</a></p></section>`,
}));

// archive
const groups = ['sectech', 'internet', 'other'].map(s => ({ s, items: posts.filter(p => p.series === s) })).filter(g => g.items.length);
write('archive/index.html', layout({
  title: '归档', desc: `${SITE_NAME}全部 ${posts.length} 期归档`, url: '/archive/',
  body: `<h1>归档</h1>${groups.map(g => `<section id="${g.s}"><h2>${SERIES[g.s].name} <small>${g.items.length} 期</small></h2>
<ul class="archive">${g.items.map(p => `<li><time datetime="${p.date.toISOString()}">${ymd(p.date)}</time><a href="/issues/${p.slug}/">${esc(p.title)}</a>${p.topic ? `<span class="t">${esc(p.topic)}</span>` : ''}</li>`).join('\n')}</ul></section>`).join('\n')}`,
}));

// search (pagefind)
write('search/index.html', layout({
  title: '搜索', desc: `搜索${SITE_NAME}全部内容`, url: '/search/',
  extraHead: '<link href="/pagefind/pagefind-ui.css" rel="stylesheet">',
  body: `<h1>搜索</h1><div id="search"></div>
<script src="/pagefind/pagefind-ui.js"></script>
<script>window.addEventListener('DOMContentLoaded',()=>{new PagefindUI({element:'#search',showSubResults:true,translations:{placeholder:'搜索周刊内容',zero_results:'没有找到 [SEARCH_TERM] 相关内容'}});});</script>`,
}));

// about
write('about/index.html', layout({
  title: '关于', desc: `关于${SITE_NAME}`, url: '/about/',
  body: `<article class="issue"><h1>关于</h1><div class="content">
<p>${SITE_NAME}每周整理一次全球证券科技的值得关注的动态。每期开头是一篇本周话题短文，后面是约 40 条短条目，每条一个链接加一两句说明。</p>
<p>关注范围：交易所与市场基础设施、监管科技、代币化与链上证券、AI 在券商和资管中的应用、证券基金行业 IT 厂商动态，以及相关的数字、言论和政策背景。</p>
<p>本刊前身是 2019–2020 年的《互联网证券周刊》，旧刊全部收录在<a href="/archive/#internet">归档</a>中。</p>
<p>订阅：<a href="/feed.xml">RSS / Atom</a>。源文件与历史版本在 <a href="https://github.com/hillerliao/secweekly" target="_blank" rel="noopener">GitHub</a>。</p>
</div></article>`,
}));

// 404
write('404.html', layout({
  title: '页面不存在', desc: SITE_DESC, url: '/404.html',
  body: `<h1>页面不存在</h1><p>可以去<a href="/archive/">归档</a>或<a href="/search/">搜索</a>找找。</p>`,
}));

// atom feed (full content, latest 20)
const feedItems = posts.slice(0, 20);
const updated = (feedItems[0]?.date || new Date()).toISOString();
write('feed.xml', `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="zh-CN">
<title>${SITE_NAME}</title>
<subtitle>${esc(SITE_DESC)}</subtitle>
<link href="${SITE_URL}/feed.xml" rel="self"/>
<link href="${SITE_URL}/"/>
<id>${SITE_URL}/</id>
<updated>${updated}</updated>
${feedItems.map(p => `<entry>
<title>${esc(p.title)}</title>
<link href="${SITE_URL}/issues/${p.slug}/"/>
<id>${SITE_URL}/issues/${p.slug}/</id>
<published>${p.date.toISOString()}</published>
<updated>${p.date.toISOString()}</updated>
<summary>${esc(p.desc)}</summary>
<content type="html">${esc(p.html)}</content>
</entry>`).join('\n')}
</feed>`);

// sitemap + robots
const urls = ['/', '/archive/', '/about/', ...posts.map(p => `/issues/${p.slug}/`)];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => {
  const p = posts.find(x => `/issues/${x.slug}/` === u);
  return `<url><loc>${SITE_URL}${u}</loc>${p ? `<lastmod>${ymd(p.date)}</lastmod>` : ''}</url>`;
}).join('\n')}
</urlset>`);
write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`);

console.log(`built ${posts.length} issues -> dist/ (${SITE_URL})`);
