const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const data = vm.runInNewContext(fs.readFileSync(path.join(root, 'data.js'), 'utf8') + '\n;({projects, github, repos, photos, slugs, stories})');
const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const tools = [
  'Power BI Desktop (PBIP), Power Query, DAX, dimensional modeling, native SVG visuals',
  'Power BI Desktop, Power Query, DAX, star and snowflake schemas, time-series forecasting',
  'Power BI Desktop, Power Query, DAX, bookmarks, TopoJSON and smart narratives',
  'Microsoft Excel, reporting automation',
  'SQL Server, SSIS, SSAS, Power BI, SSRS, dimensional modeling',
  'Power BI, Qlik Sense, DAX, Power Query, Qlik scripting, Excel, VBA',
  'T-SQL, SQL Server, SSIS, SSAS, data validation, dimensional modeling',
  'SQL Server, T-SQL, relational querying',
  'Python, pandas, statistics, machine learning, Azure, Snowflake, Databricks, Apache Spark (academic use)'
];
const source = [
  'The project uses a modeled dataset calibrated to BMW Group’s annual reports and delivery releases for FY 2024–2025. Power Query loads four CSV tables into a star schema, with DAX measures for delivery, electrification and profitability. The monthly, model and regional granular data are modeled estimates.',
  'Adventure Works Cycles sample retail dataset (Maven Analytics), January 2016–June 2017. Power Query integrates sales, returns and lookup data into an eight-table schema.',
  'Kaggle’s 120 Years of Olympic History dataset comprises athlete events and NOC regions. The model connects athlete results with sport, city, season and country dimensions.',
  'Company data and internal workbooks are confidential.',
  'Client data, internal reports and technical documentation are confidential.',
  'Internal project reports, datasets, workbooks and screenshots are confidential.',
  'Customer records, segmentation rules and internal pipeline code are confidential.',
  'Course exercises use sample datasets, including Eurovision, music and power outages. The repository provides SQL examples and notes on filtering, joins, aggregation, temporary tables and null handling.',
  'Coursework files and datasets are not included.'
];
const captions = [['Executive overview','Model lineup','Regions and plants','Finance and EV'],['Report cover','Executive overview','Customer detail'],['Olympic history dashboard']];
for (let i=0; i<data.projects.length; i++) {
  const [title, , description] = data.projects[i];
  const [question, method, result] = data.stories[i];
  const images = data.photos[i];
  const slug = data.slugs[i];
  const repo = data.repos[i];
  const url = `https://aghashayan509.github.io/projects/${slug}/`;
  let gallery = '';
  if(images.length) {
    gallery = `<div class="case-gallery" data-gallery tabindex="0" aria-label="Dashboard image gallery"><figure><a data-full href="../../${images[0]}" target="_blank" rel="noopener"><img data-image src="../../${images[0]}" alt="${captions[i][0]}"></a><figcaption><span data-caption>${captions[i][0]}</span> · <a data-full href="../../${images[0]}" target="_blank" rel="noopener">Open full size ↗</a></figcaption></figure>${images.length>1 ? `<div class="gallery-controls"><button data-step="-1" aria-label="Previous screenshot">←</button><span data-counter role="status">1 / ${images.length}</span><button data-step="1" aria-label="Next screenshot">→</button></div><div class="gallery-thumbs">${images.map((im,j)=>`<button type="button" class="screenshot-thumb" data-index="${j}" aria-label="View ${captions[i][j]}"><img src="../../${im}" loading="lazy" alt="${captions[i][j]}"></button>`).join('')}</div>` : ''}</div>`;
  }
  const links = (repo?`<a class="action" href="${data.github}${repo}" target="_blank" rel="noopener">View on GitHub ↗</a>`:'')+(i===2?'<a class="action" href="https://www.linkedin.com/feed/update/urn:li:activity:6982404992158560256/" target="_blank" rel="noopener">Watch the LinkedIn demo ↗</a>':'');
  const page = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)} | Agha Shayan</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${url}"><meta property="og:type" content="article"><meta property="og:title" content="${esc(title)} | Agha Shayan"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="https://aghashayan509.github.io/${images[0]||'coffee.webp'}"><link rel="stylesheet" href="../../style.css"><link rel="stylesheet" href="../project.css"><link rel="icon" href="../../circle.webp"></head>
<body><main class="case"><a id="back" href="../../index.html#projects">← All projects</a><h1>${esc(title)}</h1><p>${esc(description)}</p>${gallery}<h2>${esc(question)}</h2><p>${esc(method)}</p><h2>Data and methodology</h2><p>${esc(source[i])}</p><h2>Technologies</h2><p>${esc(tools[i])}</p><h2>Results &amp; context</h2><p>${esc(result)}</p><div class="case-links">${links}</div><a href="../../index.html#projects">← Back to portfolio</a></main><script src="../project.js"></script></body></html>`;
  const dir=path.join(root,'projects',slug);
  fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,'index.html'),page);
}


