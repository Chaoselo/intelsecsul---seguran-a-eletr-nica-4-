import fs from 'fs';
import path from 'path';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const DOMAIN = 'https://intelsecsul.com.br';

function decodeHtmlEntities(str) {
  if (!str) return '';
  const named = {
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#39;': "'",
    '&#x27;': "'",
    '&apos;': "'",
    '&nbsp;': ' ',
    '&ndash;': '–',
    '&mdash;': '—',
    '&hellip;': '…',
    '&laquo;': '«',
    '&raquo;': '»',
    '&copy;': '©',
    '&reg;': '®',
  };
  return str
    .replace(/&(?:amp|lt|gt|quot|#39|#x27|apos|nbsp|ndash|mdash|hellip|laquo|raquo|copy|reg);/g, (m) => named[m] || m)
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}

function walkIndexHtmlFiles(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkIndexHtmlFiles(fullPath, files);
    } else if (entry.name === 'index.html') {
      files.push(fullPath);
    }
  }
  return files;
}

function fileToRoute(filePath) {
  const rel = path.relative(DIST_DIR, path.dirname(filePath)).replace(/\\/g, '/');
  if (!rel || rel === '.') return '/';
  return `/${rel}/`;
}

function getAttr(tagHtml, attrName) {
  const re = new RegExp(`\\b${attrName}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i');
  const m = tagHtml.match(re);
  return m ? decodeHtmlEntities(m[1] ?? m[2] ?? '') : null;
}

function extractMetaDescription(html) {
  const metaTags = html.match(/<meta\b[^>]*>/gi) || [];
  for (const tag of metaTags) {
    const name = getAttr(tag, 'name');
    if (name && name.toLowerCase() === 'description') {
      return getAttr(tag, 'content');
    }
  }
  return null;
}

function extractCanonical(html) {
  const linkTags = html.match(/<link\b[^>]*>/gi) || [];
  for (const tag of linkTags) {
    const rel = getAttr(tag, 'rel');
    if (rel && rel.toLowerCase().split(/\s+/).includes('canonical')) {
      return getAttr(tag, 'href');
    }
  }
  return null;
}

function extractVisibleText(html) {
  return decodeHtmlEntities(
    html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
      .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

function extractSnippet(text, index, matchLen, radius = 60) {
  const start = Math.max(0, index - radius);
  const end = Math.min(text.length, index + matchLen + radius);
  return text.slice(start, end).trim();
}

function parseNetlifyRedirects() {
  const tomlPath = path.join(ROOT_DIR, 'netlify.toml');
  if (!fs.existsSync(tomlPath)) return new Map();
  const content = fs.readFileSync(tomlPath, 'utf8');
  const redirects = new Map();
  const blocks = content.split(/\[\[redirects\]\]/g).slice(1);
  for (const block of blocks) {
    const fromMatch = block.match(/from\s*=\s*"([^"]+)"/);
    const toMatch = block.match(/to\s*=\s*"([^"]+)"/);
    if (fromMatch && toMatch) {
      const fromNorm = fromMatch[1] === '/' ? '/' : fromMatch[1].replace(/\/+$/, '');
      redirects.set(fromNorm, toMatch[1]);
    }
  }
  return redirects;
}

function normalizeInternalPath(href) {
  const noHash = href.split('#')[0];
  const noQuery = noHash.split('?')[0];
  return noQuery || '/';
}

function hasKeyDeep(obj, targetKey) {
  if (!obj || typeof obj !== 'object') return false;
  if (Array.isArray(obj)) return obj.some((item) => hasKeyDeep(item, targetKey));
  if (Object.prototype.hasOwnProperty.call(obj, targetKey)) return true;
  return Object.values(obj).some((v) => hasKeyDeep(v, targetKey));
}

function runAudit() {
  if (!fs.existsSync(DIST_DIR)) {
    console.error('Erro: pasta dist/ não encontrada. Rode "npm run build" antes da auditoria.');
    process.exit(1);
  }

  const indexFiles = walkIndexHtmlFiles(DIST_DIR).sort();
  if (indexFiles.length === 0) {
    console.error('Erro: nenhum dist/**/index.html encontrado.');
    process.exit(1);
  }

  const redirectsMap = parseNetlifyRedirects();
  const pages = [];

  for (const filePath of indexFiles) {
    const html = fs.readFileSync(filePath, 'utf8');
    const route = fileToRoute(filePath);

    const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
    const title = titleMatch ? decodeHtmlEntities(titleMatch[1].trim()) : null;

    const description = extractMetaDescription(html);
    const canonical = extractCanonical(html);

    const h1Matches = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) || [];
    const h1Count = h1Matches.length;

    const ldScripts = [];
    const ldRegex = /<script\b[^>]*type\s*=\s*(?:"application\/ld\+json"|'application\/ld\+json')[^>]*>([\s\S]*?)<\/script>/gi;
    let m;
    while ((m = ldRegex.exec(html)) !== null) {
      ldScripts.push(m[1]);
    }

    const internalHrefs = [];
    const anchorRegex = /<a\b[^>]*\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')[^>]*>/gi;
    while ((m = anchorRegex.exec(html)) !== null) {
      const href = decodeHtmlEntities(m[1] ?? m[2] ?? '');
      if (href.startsWith('/') && !href.startsWith('//')) {
        internalHrefs.push(href);
      }
    }

    const visibleText = extractVisibleText(html);

    pages.push({
      filePath: path.relative(ROOT_DIR, filePath),
      route,
      title,
      description,
      canonical,
      h1Count,
      ldScripts,
      internalHrefs,
      visibleText,
    });
  }

  const knownRoutes = new Set(pages.map((p) => p.route));

  // 1. Title & Description length / missing
  const titleIssues = [];
  const descIssues = [];
  for (const p of pages) {
    if (!p.title) {
      titleIssues.push({ route: p.route, issue: 'title ausente' });
    } else if (p.title.length > 60) {
      titleIssues.push({ route: p.route, issue: `title com ${p.title.length} chars (> 60): "${p.title}"` });
    }
    if (!p.description) {
      descIssues.push({ route: p.route, issue: 'meta description ausente' });
    } else if (p.description.length > 160) {
      descIssues.push({ route: p.route, issue: `meta description com ${p.description.length} chars (> 160): "${p.description}"` });
    }
  }

  // 2. Duplicate titles & descriptions
  const byTitle = new Map();
  const byDesc = new Map();
  for (const p of pages) {
    if (p.title) {
      const arr = byTitle.get(p.title) || [];
      arr.push(p.route);
      byTitle.set(p.title, arr);
    }
    if (p.description) {
      const arr = byDesc.get(p.description) || [];
      arr.push(p.route);
      byDesc.set(p.description, arr);
    }
  }
  const dupTitles = [...byTitle.entries()].filter(([, routes]) => routes.length > 1);
  const dupDescs = [...byDesc.entries()].filter(([, routes]) => routes.length > 1);

  // 3. H1 count !== 1
  const h1Issues = pages.filter((p) => p.h1Count !== 1).map((p) => ({ route: p.route, h1Count: p.h1Count }));

  // 4. Canonical checks
  const canonicalIssues = [];
  for (const p of pages) {
    const expectedCanonical = `${DOMAIN}${p.route}`;
    if (!p.canonical) {
      canonicalIssues.push({ route: p.route, issue: 'canonical ausente' });
    } else if (!p.canonical.startsWith(DOMAIN)) {
      canonicalIssues.push({ route: p.route, issue: `domínio incorreto: ${p.canonical}` });
    } else if (!p.canonical.endsWith('/')) {
      canonicalIssues.push({ route: p.route, issue: `sem barra final: ${p.canonical}` });
    } else if (p.canonical !== expectedCanonical) {
      canonicalIssues.push({ route: p.route, issue: `incoerente (esperado ${expectedCanonical}, encontrado ${p.canonical})` });
    }
  }

  // 5. JSON-LD checks
  const jsonLdIssues = [];
  for (const p of pages) {
    if (p.ldScripts.length === 0) {
      jsonLdIssues.push({ route: p.route, issue: 'nenhum <script type="application/ld+json"> encontrado' });
      continue;
    }
    let topLocalBizCount = 0;
    for (const raw of p.ldScripts) {
      let parsed;
      try {
        parsed = JSON.parse(raw);
      } catch (err) {
        jsonLdIssues.push({ route: p.route, issue: `JSON inválido: ${err.message}` });
        continue;
      }
      if (hasKeyDeep(parsed, 'aggregateRating')) {
        jsonLdIssues.push({ route: p.route, issue: 'contém "aggregateRating"' });
      }
      const blocks = Array.isArray(parsed) ? parsed : [parsed];
      for (const b of blocks) {
        if (!b || typeof b !== 'object') continue;
        if (b['@type'] === 'HomeAndConstructionBusiness') {
          topLocalBizCount++;
        }
        if (b['@type'] === 'FAQPage') {
          if (!Array.isArray(b.mainEntity) || b.mainEntity.length === 0) {
            jsonLdIssues.push({ route: p.route, issue: 'FAQPage com mainEntity vazio' });
          }
        }
        if (b['@type'] === 'BreadcrumbList') {
          const items = b.itemListElement;
          if (!Array.isArray(items) || items.length === 0) {
            jsonLdIssues.push({ route: p.route, issue: 'BreadcrumbList sem itemListElement' });
          } else {
            const sequential = items.every((it, idx) => it.position === idx + 1);
            if (!sequential) {
              jsonLdIssues.push({ route: p.route, issue: 'BreadcrumbList com position não sequencial' });
            }
          }
        }
      }
    }
    if (topLocalBizCount > 1) {
      jsonLdIssues.push({ route: p.route, issue: `${topLocalBizCount} blocos raiz "HomeAndConstructionBusiness"` });
    }
  }

  // 6. Forbidden phrases in visible text
  const forbiddenPatterns = [
    { label: 'orçamento gratuito', regex: /or[çc]amento gratuito/gi },
    { label: 'sem compromisso', regex: /sem compromisso/gi },
    { label: 'alarme monitorado', regex: /alarmes? monitorados?/gi },
    { label: 'central de monitoramento', regex: /central de monitoramento/gi },
    { label: 'monitoramento 24', regex: /monitoramento 24/gi },
  ];
  const forbiddenIssues = [];
  const forbiddenAcceptableExceptions = [];

  for (const p of pages) {
    for (const pat of forbiddenPatterns) {
      pat.regex.lastIndex = 0;
      let match;
      while ((match = pat.regex.exec(p.visibleText)) !== null) {
        const snippet = extractSnippet(p.visibleText, match.index, match[0].length, 70);
        const isException =
          (p.route === '/glossario/' ||
            p.route === '/perguntas-frequentes/' ||
            p.route === '/blog/alarme-nao-arma-causas-zona-aberta-bateria-falha-comunicacao/') &&
          /n[ãa]o oferece|n[ãa]o realiza|n[ãa]o trabalhamos|diferen[çc]a|pr[óo]prio|sem central/i.test(snippet);

        if (isException) {
          forbiddenAcceptableExceptions.push({ route: p.route, phrase: pat.label, snippet });
        } else {
          forbiddenIssues.push({ route: p.route, phrase: pat.label, snippet });
        }
      }
    }
  }

  // 7. Pages with "R$"
  const priceHits = [];
  for (const p of pages) {
    const re = /R\$\s*[\d.,]+|R\$/g;
    let match;
    const snippets = [];
    while ((match = re.exec(p.visibleText)) !== null) {
      snippets.push(extractSnippet(p.visibleText, match.index, match[0].length, 50));
    }
    if (snippets.length > 0) {
      priceHits.push({ route: p.route, count: snippets.length, snippets });
    }
  }

  // 8. Pages with "12 horas"
  const twelveHoursHits = [];
  for (const p of pages) {
    const re = /12\s*horas/gi;
    let match;
    const snippets = [];
    while ((match = re.exec(p.visibleText)) !== null) {
      snippets.push(extractSnippet(p.visibleText, match.index, match[0].length, 50));
    }
    if (snippets.length > 0) {
      twelveHoursHits.push({ route: p.route, count: snippets.length, snippets });
    }
  }

  // 9 & 11. Internal links & orphan pages
  const brokenLinks = [];
  const redirectOriginLinks = [];
  const incomingLinks = new Map();
  for (const r of knownRoutes) {
    incomingLinks.set(r, new Set());
  }

  for (const p of pages) {
    for (const rawHref of p.internalHrefs) {
      const clean = normalizeInternalPath(rawHref);
      const noTrail = clean === '/' ? '/' : clean.replace(/\/+$/, '');
      if (redirectsMap.has(noTrail)) {
        redirectOriginLinks.push({
          fromPage: p.route,
          href: rawHref,
          redirectTo: redirectsMap.get(noTrail),
        });
        continue;
      }

      const asRoute = clean === '/' ? '/' : `${noTrail}/`;
      const targetIndex = path.join(DIST_DIR, noTrail.replace(/^\//, ''), 'index.html');
      const targetFile = path.join(DIST_DIR, clean.replace(/^\//, ''));
      const exists = knownRoutes.has(asRoute) || fs.existsSync(targetIndex) || (fs.existsSync(targetFile) && fs.statSync(targetFile).isFile());

      if (!exists) {
        brokenLinks.push({ fromPage: p.route, href: rawHref });
      } else if (knownRoutes.has(asRoute) && asRoute !== p.route) {
        incomingLinks.get(asRoute).add(p.route);
      }
    }
  }

  const orphanPages = [...incomingLinks.entries()]
    .filter(([, callers]) => callers.size === 0)
    .map(([route]) => route);

  // 10. Sitemap checks
  const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
  const sitemapIssues = [];
  let sitemapEntries = [];
  if (!fs.existsSync(sitemapPath)) {
    sitemapIssues.push('dist/sitemap.xml ausente');
  } else {
    const xml = fs.readFileSync(sitemapPath, 'utf8');
    sitemapEntries = [...xml.matchAll(/<url>\s*<loc>(.*?)<\/loc>\s*<lastmod>(.*?)<\/lastmod>\s*<\/url>/g)].map((match) => ({
      loc: match[1],
      lastmod: match[2],
    }));

    const sitemapRoutes = new Set();
    for (const entry of sitemapEntries) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.lastmod)) {
        sitemapIssues.push(`lastmod inválido em ${entry.loc}: ${entry.lastmod}`);
      }
      if (!entry.loc.startsWith(DOMAIN)) {
        sitemapIssues.push(`URL fora do domínio no sitemap: ${entry.loc}`);
        continue;
      }
      const routePath = entry.loc.slice(DOMAIN.length) || '/';
      sitemapRoutes.add(routePath);
      if (!knownRoutes.has(routePath)) {
        sitemapIssues.push(`URL no sitemap sem página em dist/: ${entry.loc}`);
      }
    }

    for (const route of knownRoutes) {
      const noTrail = route === '/' ? '/' : route.replace(/\/+$/, '');
      if (redirectsMap.has(noTrail)) continue;
      if (!sitemapRoutes.has(route)) {
        sitemapIssues.push(`Página pré-renderizada ausente no sitemap: ${route}`);
      }
    }
  }

  // Output summary
  console.log('=== AUDITORIA FINAL DE SEO (dist/**/index.html) ===');
  console.log(`Total de páginas pré-renderizadas auditadas: ${pages.length}`);
  console.log(`Total de URLs em dist/sitemap.xml: ${sitemapEntries.length}`);
  console.log('');
  console.log('--- RESUMO POR VERIFICAÇÃO ---');
  console.log(`1a. Title ausente ou > 60 chars: ${titleIssues.length}`);
  console.log(`1b. Description ausente ou > 160 chars: ${descIssues.length}`);
  console.log(`2a. Títulos duplicados (grupos): ${dupTitles.length}`);
  console.log(`2b. Descrições duplicadas (grupos): ${dupDescs.length}`);
  console.log(`3. H1 diferente de 1 por página: ${h1Issues.length}`);
  console.log(`4. Problemas de canonical: ${canonicalIssues.length}`);
  console.log(`5. Problemas de JSON-LD: ${jsonLdIssues.length}`);
  console.log(`6. Frases proibidas (violações): ${forbiddenIssues.length} (exceções aceitáveis: ${forbiddenAcceptableExceptions.length})`);
  console.log(`7. Páginas com "R$": ${priceHits.length}`);
  console.log(`8. Páginas com "12 horas": ${twelveHoursHits.length}`);
  console.log(`9a. Links internos quebrados: ${brokenLinks.length}`);
  console.log(`9b. Links internos apontando para origem de redirect: ${redirectOriginLinks.length}`);
  console.log(`10. Problemas de sitemap: ${sitemapIssues.length}`);
  console.log(`11. Páginas órfãs (0 links internos de entrada): ${orphanPages.length}`);

  const printSection = (header, items) => {
    if (items.length === 0) return;
    console.log(`\n--- ${header} (${items.length}) ---`);
    for (const item of items) {
      console.log(typeof item === 'string' ? `- ${item}` : `- ${JSON.stringify(item)}`);
    }
  };

  printSection('1a. TITLE PROBLEMAS', titleIssues);
  printSection('1b. DESCRIPTION PROBLEMAS', descIssues);
  printSection('2a. TÍTULOS DUPLICADOS', dupTitles.map(([title, routes]) => ({ title, routes })));
  printSection('2b. DESCRIÇÕES DUPLICADAS', dupDescs.map(([description, routes]) => ({ description, routes })));
  printSection('3. H1 != 1', h1Issues);
  printSection('4. CANONICAL PROBLEMAS', canonicalIssues);
  printSection('5. JSON-LD PROBLEMAS', jsonLdIssues);
  printSection('6. FRASES PROIBIDAS (VIOLAÇÕES)', forbiddenIssues);
  printSection('6b. FRASES PROIBIDAS (EXCEÇÕES ACEITÁVEIS)', forbiddenAcceptableExceptions);
  printSection('7. PÁGINAS COM "R$"', priceHits);
  printSection('8. PÁGINAS COM "12 HORAS"', twelveHoursHits);
  printSection('9a. LINKS INTERNOS QUEBRADOS', brokenLinks);
  printSection('9b. LINKS PARA ORIGEM DE REDIRECT', redirectOriginLinks);
  printSection('10. SITEMAP PROBLEMAS', sitemapIssues);
  printSection('11. PÁGINAS ÓRFÃS', orphanPages);
}

runAudit();
