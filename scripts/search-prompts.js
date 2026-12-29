/**
 * scripts/search-prompts.js
 *
 * Motor de busca instantânea na biblioteca de prompts do MotionStudio AI:
 * - Claude Opus 5.5 (703 prompts / vídeos)
 * - Gemini 4 Argon (304 prompts / vídeos)
 *
 * Uso:
 *   node scripts/search-prompts.js "palavra-chave" [--opus | --argon] [--category explainer|3d|motion|games]
 */

const fs = require('fs');
const path = require('path');

const opusDataPath = path.join(__dirname, '..', 'knowledge', 'prompts-library', 'opus-5-5', 'videos.json');
const geminiDataPath = path.join(__dirname, '..', 'knowledge', 'prompts-library', 'gemini-4-argon', 'videos.json');

const args = process.argv.slice(2);
const query = args.find(a => !a.startsWith('--')) || '';
const filterOpus = args.includes('--opus');
const filterArgon = args.includes('--argon');
const catArgIdx = args.indexOf('--category');
const categoryFilter = catArgIdx !== -1 && args[catArgIdx + 1] ? args[catArgIdx + 1].toLowerCase() : null;

let results = [];

// Carregar Opus
if (!filterArgon && fs.existsSync(opusDataPath)) {
  const opusVideos = JSON.parse(fs.readFileSync(opusDataPath, 'utf8'));
  opusVideos.forEach(v => {
    const textToSearch = `${v.prompt || ''} ${v.author || ''} ${v.category || ''} ${(v.tech_tags || []).join(' ')}`.toLowerCase();
    const cat = (v.category || '').toLowerCase();
    if (categoryFilter && !cat.includes(categoryFilter)) return;
    if (!query || textToSearch.includes(query.toLowerCase())) {
      results.push({
        source: 'Claude Opus 5.5',
        id: v.slug,
        title: v.slug,
        author: v.author,
        category: v.category,
        tech: (v.tech_tags || []).join(', '),
        prompt: v.prompt || '(Sem prompt explícito)',
        url: v.skillry_url || v.post_url,
        promptFile: `knowledge/prompts-library/opus-5-5/prompts/${v.slug}.md`
      });
    }
  });
}

// Carregar Gemini
if (!filterOpus && fs.existsSync(geminiDataPath)) {
  const geminiVideos = JSON.parse(fs.readFileSync(geminiDataPath, 'utf8'));
  geminiVideos.forEach(v => {
    const authorHandle = v.author ? v.author.handle || v.author.name : '';
    const textToSearch = `${v.title || ''} ${v.prompt || ''} ${v.originalPost || ''} ${authorHandle} ${v.category || ''}`.toLowerCase();
    const cat = (v.category || '').toLowerCase();
    if (categoryFilter && !cat.includes(categoryFilter)) return;
    if (!query || textToSearch.includes(query.toLowerCase())) {
      results.push({
        source: 'Gemini 4 Argon',
        id: v.id,
        title: v.title || v.id,
        author: authorHandle,
        category: v.category,
        tech: 'Canvas / SVG / Three.js',
        prompt: v.prompt || v.originalPost || '(Sem prompt explícito)',
        url: v.sourceUrl,
        promptFile: `knowledge/prompts-library/gemini-4-argon/prompts/${v.id}.md`
      });
    }
  });
}

console.log(`\n======================================================`);
console.log(`🔍 MotionStudio AI — Busca na Biblioteca de Prompts`);
console.log(`Termo: "${query}" | Filtro Categoria: ${categoryFilter || 'Todas'} | Total encontrado: ${results.length}`);
console.log(`======================================================\n`);

results.slice(0, 10).forEach((r, idx) => {
  console.log(`[${idx + 1}] [${r.source}] ${r.title} (@${r.author}) — Categoria: ${r.category}`);
  console.log(`    Ferramentas: ${r.tech}`);
  console.log(`    Arquivo: ${r.promptFile}`);
  console.log(`    Prompt: "${r.prompt.length > 180 ? r.prompt.substring(0, 180) + '...' : r.prompt}"`);
  console.log(`    Link: ${r.url}\n`);
});

if (results.length > 10) {
  console.log(`... e mais ${results.length - 10} resultados correspondentes.`);
}

