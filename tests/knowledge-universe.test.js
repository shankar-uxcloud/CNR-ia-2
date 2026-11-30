import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=(p)=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Knowledge Universe is routed and linked from the dashboard and primary navigation',()=>{
 const app=read('src/App.jsx'),shell=read('src/components/Shell.jsx'),dashboard=read('src/pages/Dashboard.jsx');
 assert.match(app,/lazy\(\(\) => import\('\.\/pages\/KnowledgeUniverse'\)\)/);
 assert.match(app,/path === '\/knowledge-universe'/);
 assert.match(shell,/to: '\/knowledge-universe'.*Knowledge Universe/);
 assert.match(dashboard,/#\/knowledge-universe/);
});
test('Knowledge Universe covers the five official BCV755B module domains and syllabus source',()=>{
 const page=read('src/pages/KnowledgeUniverse.jsx'),catalogue=read('src/data/cnrAcademic.js');
 for(const term of ['Land','Water','Air','Biodiversity','Global warming','Soil profile','Groundwater','Air Quality Index','Ecosystem','Environmental Impact Assessment']) assert.ok(page.includes(term), 'missing '+term);
 assert.match(page,/CNR_MODULES/); assert.match(page,/SYLLABUS_SOURCE/); assert.match(catalogue,/EIA regulations in India/);
});
test('interactive learning includes concept search, experiments, flashcards, quiz and cross-module map',()=>{
 const page=read('src/pages/KnowledgeUniverse.jsx');
 for(const term of ['setQuery','soilCover','setRain','setHabitat','flashcards','Check answers','EarthSystemsDiagram','aria-label']) assert.ok(page.includes(term),'missing '+term);
 assert.match(page,/not calibrated field predictions/); assert.match(page,/Supplementary explainer/);\n assert.match(page,/COMPARISONS/); assert.match(page,/view==='scenarios'/); assert.match(page,/CROSS_INSIGHTS/);
});
test('Knowledge Universe styles respect theme tokens, mobile layouts and reduced motion',()=>{
 const css=read('src/pages/KnowledgeUniverse.css');
 assert.match(css,/var\(--surface-primary\)/);assert.match(css,/@media\(max-width:520px\)/);assert.match(css,/prefers-reduced-motion/);
});
