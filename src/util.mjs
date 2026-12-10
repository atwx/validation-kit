// Small helpers shared by loaders and report builders.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

/** URL- and file-safe slug; keeps dots and underscores. */
export function slug(v) {
  return String(v).normalize('NFKD').replace(/[^\w.-]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '').toLowerCase();
}

/** Slug without dots and underscores, for ids that must be plain kebab case. */
export function kebab(v) {
  return slug(v).replace(/[._]+/g, '-');
}

export function esc(v) {
  return String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function makeDateFormatter(locale, timeZone) {
  return (iso) => {
    if (!iso) return '–';
    return new Date(iso).toLocaleString(locale, { dateStyle: 'medium', timeStyle: 'short', timeZone });
  };
}

export function readJson(file, fallback) {
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : fallback;
}

export function sha256(file) {
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}

/** All files below a directory, sorted. */
export function listFiles(dir) {
  const out = [];
  (function walk(d) {
    for (const f of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, f.name);
      if (f.isDirectory()) walk(p);
      else out.push(p);
    }
  })(dir);
  return out.sort();
}

/** Natural sort of ids such as "2" < "10" or "1.2" < "1.10". */
export function naturalCompare(a, b) {
  return String(a).localeCompare(String(b), 'en', { numeric: true });
}

/** Minimal Markdown for short texts: paragraphs, bullet lists, `code`. */
export function miniMarkdown(text, { link } = {}) {
  // Inline: code, bold, links; `link` turns other text (e.g. requirement ids) into HTML
  const inline = (t) => {
    let out = esc(t).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2">$1</a>');
    return link ? link(out) : out;
  };
  return String(text ?? '').trim().split(/\n{2,}/).map((raw) => {
    const block = raw.trim();
    const lines = block.split('\n');
    const h = block.match(/^(#{1,4}) (.+)$/);
    if (h && lines.length === 1) return `<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`;
    if (lines.every((l) => /^- /.test(l))) return `<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`;
    if (lines.every((l) => /^\d+\. /.test(l))) return `<ol>${lines.map((l) => `<li>${inline(l.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`;
    if (lines.length > 1 && lines.every((l) => /^\|.*\|$/.test(l)) && /^\|[\s:|-]+\|$/.test(lines[1])) {
      // Table: cells split at unescaped "|"
      const cells = (l) => l.slice(1, -1).split(/(?<!\\)\|/).map((c) => inline(c.trim().replace(/\\\|/g, '|')));
      const [head, , ...rows] = lines;
      return `<table><thead><tr>${cells(head).map((c) => `<th>${c}</th>`).join('')}</tr></thead>`
        + `<tbody>${rows.map((r) => `<tr>${cells(r).map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    }
    if (lines.every((l) => /^> ?/.test(l))) return `<div class="note">${inline(lines.map((l) => l.replace(/^> ?/, '')).join(' '))}</div>`;
    return `<p>${inline(block.replace(/\n/g, ' '))}</p>`;
  }).join('');
}
