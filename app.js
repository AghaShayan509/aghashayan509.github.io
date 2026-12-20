const $ = selector => document.querySelector(selector);
const escape = text => String(text ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

const navigation = [
  ['Home', 'top'], ['Projects', 'projects'], ['About', 'about'],
  ['Experience', 'experience'], ['Certificates', 'certificates'],
  ['Recommendations', 'recommendations'], ['Contact', 'contact']
];
document.querySelectorAll('nav').forEach(nav => {
  nav.innerHTML = navigation.map(([name, id], i) =>
    '<a href="#'+id+'"'+(i ? '' : ' class="active"')+'>'+name+'</a>'
  ).join('');
});
$('footer nav').insertAdjacentHTML('beforeend', '<a href="#skills">Skills</a><a href="#education">Education</a>');

const profiles = [
  ['GitHub', 'https://github.com/AghaShayan509', 'M9 22v-4c-4 1-4-2-6-2m12 6v-4q0-2-1-2c5-1 7-3 7-7q0-2-2-4V2l-4 1q-3-1-6 0L5 2v3Q3 7 3 9c0 4 2 6 7 7q-1 1-1 2'],
  ['LinkedIn', 'https://www.linkedin.com/in/aghashayan/', 'M4 9v11M4 4v1M10 20V9m0 5c0-6 9-7 9 0v6'],
  ['XING', 'https://www.xing.com/profile/Agha_Shayan', 'M4 7h5l4 6-5 8H3l5-8zM15 3h5l-7 12 4 6h-5l-4-6z'],
  ['Email', 'mailto:aghashayan50@gmail.com', 'M2 5h20v14H2zM2 6l10 8L22 6'],
  ['Download CV', 'Agha-Shayan-CV.pdf', 'M12 2v13m-5-5 5 5 5-5M3 16v5h18v-5']
];
profiles.forEach(([label, url, path]) => {
  for (const selector of ['.icons', '.social']) {
    const link = document.createElement('a');
    link.href = url;
    link.title = label;
    link.setAttribute('aria-label', label);
    if (url.startsWith('http')) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    if (label === 'Download CV') link.download = 'Agha-Shayan-CV.pdf';
    link.innerHTML = selector === '.icons'
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>'
      : label;
    $(selector).append(link);
  }
});
$('.intro').insertAdjacentHTML('beforeend', '<a class="action hero-contact" href="#contact">Contact me ↗</a>');

function chips(element, labels, selected, callback) {
  element.replaceChildren();
  labels.forEach((label, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.classList.toggle('active', index === selected);
    button.setAttribute('aria-pressed', String(index === selected));
    button.onclick = () => callback(index);
    element.append(button);
  });
}

function carousel(element, list, draw) {
  let index = 0;
  element.className = 'controls';
  element.innerHTML = '<span class="counter" aria-live="polite"></span><button type="button" aria-label="Previous" class="round">←</button><button type="button" aria-label="Next" class="round next">→</button>';
  const [counter, previous, next] = element.children;
  function move(to) {
    if (!list.length) return;
    index = (to + list.length) % list.length;
    counter.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(list.length).padStart(2, '0');
    previous.disabled = next.disabled = list.length < 2;
    draw(list[index], index);
  }
  function step(direction) { move(index + direction); }
  previous.onclick = () => step(-1);
  next.onclick = () => step(1);
  element.onkeydown = event => {
    if (['ArrowLeft', 'ArrowRight'].includes(event.key)) {
      event.preventDefault();
      step(event.key === 'ArrowRight' ? 1 : -1);
    }
  };
  move(0);
  return { move, step };
}

function swipe(element, step) {
  let x = 0, y = 0;
  element.addEventListener('touchstart', event => {
    x = event.touches[0].clientX;
    y = event.touches[0].clientY;
  }, { passive: true });
  element.addEventListener('touchend', event => {
    const dx = event.changedTouches[0].clientX - x;
    const dy = event.changedTouches[0].clientY - y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
  }, { passive: true });
}

const viewer = $('#viewer');
let viewerCarousel;
let lastFocus;
const viewerImage = viewer.querySelector('img');
function openViewer(title, images, description, references = '', certificate = false) {
  lastFocus = document.activeElement;
  viewer.classList.toggle('certificate-viewer', certificate);
  viewer.querySelector('h3').textContent = title;
  viewer.querySelector('p').textContent = description;
  viewer.querySelector('.refs').innerHTML = references;
  viewerImage.classList.remove('zoomed');
  viewerImage.hidden = false;
  viewerCarousel = carousel($('#pages'), images, (source, index) => {
    viewerImage.src = source;
    viewerImage.alt = title + ' – image ' + (index + 1);
    viewerImage.classList.remove('zoomed');
  });
  $('#pages').hidden = images.length < 2;
  viewer.showModal();
  viewer.querySelector('.close-viewer').focus();
}
viewer.querySelector('.close-viewer').onclick = () => viewer.close();
viewer.addEventListener('close', () => {
  viewerImage.hidden = true;
  viewerImage.removeAttribute('src');
  lastFocus?.focus();
});
viewer.addEventListener('keydown', event => {
  if (!event.target.closest('#pages') && ['ArrowLeft', 'ArrowRight'].includes(event.key)) {
    event.preventDefault();
    viewerCarousel?.step(event.key === 'ArrowRight' ? 1 : -1);
  }
});
swipe(viewer, direction => viewerCarousel?.step(direction));

const categories = ['all', 'bi', 'sql', 'python'];
const categoryLabels = ['All ('+projects.length+')', 'Power BI', 'SQL & ETL', 'Python & Academic'];
function caseLink(i) {
  return '<a class="action" href="projects/'+slugs[i]+'/?category='+categories[activeCategory]+'">Case study ↗</a>';
}
function references(i) {
  return repos[i] ? '<a href="'+github+repos[i]+'" target="_blank" rel="noopener noreferrer">GitHub ↗</a>' : '';
}
function projectCover(project, i) {
  if (photos[i]?.length) {
    return '<button type="button" class="cover" data-gallery="'+i+'" aria-label="Enlarge '+escape(project[0])+'"><img loading="lazy" src="'+photos[i][0]+'" alt="'+escape(project[0])+'"></button>';
  }
  return '<a href="projects/'+slugs[i]+'/" class="cover archive"><div><small>CASE STUDY</small><h3>'+escape(project[0])+'</h3><div>'+escape(project[2])+'</div></div></a>';
}

let activeCategory = Math.max(0, categories.indexOf(new URLSearchParams(location.search).get('category')));
function filterProjects(index) {
  activeCategory = index;
  chips($('#filters'), categoryLabels, index, next => {
    const url = new URL(location.href);
    url.searchParams.set('category', categories[next]);
    history.replaceState(null, '', url);
    filterProjects(next);
  });
  $('#work').replaceChildren();
  $('#more').replaceChildren();
  projects.forEach((project, i) => {
    if (index && project[1] !== index) return;
    if (i < 4 || photos[i]?.length) {
      $('#work').insertAdjacentHTML('beforeend', '<article>'+projectCover(project, i)+'<h3>'+escape(project[0])+'</h3><p>'+escape(project[2])+'</p>'+caseLink(i)+references(i)+'</article>');
    } else {
      $('#more').insertAdjacentHTML('beforeend', '<details><summary>'+escape(project[0])+'</summary><p>'+escape(project[2])+'</p>'+caseLink(i)+references(i)+'</details>');
    }
  });
  document.querySelectorAll('[data-gallery]').forEach(button => button.onclick = () => {
    const i = Number(button.dataset.gallery);
    openViewer(projects[i][0], photos[i], projects[i][2], references(i));
  });
}
filterProjects(activeCategory);

const jobs = [
  ['Jul 2024 to Jul 2025', 'Merck KGaA · Working Student, Business Data Analytics', 'Developed automated Excel financial reporting for the US and China teams as an alternative to custom Qlik Sense development, avoiding about €1 million in annual costs. Automated Power BI and Qlik Sense budget, forecast and KPI dashboards, reducing recurring management reporting time by 15%. Built reusable DAX measures, an Excel/VBA R&D portfolio model and Accolade stage-gate dashboards.'],
  ['Jan 2023 to Sep 2023', 'Blutech Consulting · Data Engineer II', 'For Bank Alfalah, tuned SQL Server, SSIS and SSAS data warehouse pipelines, increasing loading efficiency by 15%. Standardised Power BI and SSRS executive reports, cutting recurring processing time by 30%. Delivered two sales and expense analytics projects and documented source mappings and dimensional models.'],
  ['May 2022 to Dec 2022', 'Blutech Consulting · Associate Data Engineer, Business Intelligence', 'Built more than 10 Power BI and SSRS management reports. Tuned SSIS packages and SSAS OLAP cubes, improving BI processing efficiency by 15%. Developed a T-SQL customer segmentation pipeline and validated financial and operational datasets.'],
  ['Feb 2021 to May 2022', 'Four Fox · Data Analyst', 'Built SQL, Excel and SSRS KPI dashboards for ecommerce, marketing and operations clients. Cleaned and validated customer and operational data and improved ETL workflows, database migrations and relational data models.'],
  ['Jan 2021 to May 2021', 'IQRA University · Tutor, Teaching Assistant', 'Prepared database and programming lab exercises and exams, graded assignments and gave technical feedback to undergraduate students.']
];
$('#jobs').innerHTML = jobs.map(([date, title, description]) =>
  '<details><summary><small>'+date+'</small><span>'+title+'</span></summary><p>'+description+'</p></details>'
).join('');

const skills = [
  ['SQL & ETL Pipelines', 'SQL Server, T-SQL, SSIS, SSAS, ETL, data warehousing and data validation.'],
  ['Dimensional Data Modeling', 'Star and snowflake schemas, OLAP cubes, dimensional modelling and reconciliation.'],
  ['Business Intelligence & Reporting', 'Power BI Desktop and Service, DAX, Power Query, Qlik Sense, Qlik Scripting, SSRS, Tableau and Excel VBA.']
];
$('#stack').innerHTML = skills.map(([title, description], i) =>
  '<div class="tile"><b>0'+(i+1)+'</b><h3>'+title+'</h3><p>'+description+'</p></div>'
).join('');
$('#matrix').innerHTML = [
  'Databases & SQL · SQL Server, T-SQL',
  'Data engineering · SSIS, SSAS, data warehousing, ETL, data validation',
  'Business intelligence · Power BI, Qlik Sense, Tableau, SSRS, DAX, Power Query and Qlik Scripting',
  'Analytics & automation · Budget and forecast analysis, trend analysis, root cause analysis, Excel VBA',
  'Programming & tools · Python (foundational), pandas, Git',
  'Academic data platforms · Microsoft Azure, Snowflake, Databricks and Apache Spark'
].map(text => '<div class="row">'+text+'</div>').join('');

const sortedCertificates = [...certificates].sort((a, b) => b.date.localeCompare(a.date));
const certCategories = ['All certificates ('+certificates.length+')', ...new Set(sortedCertificates.map(cert => cert.category))];
let certificateCarousel;
let certCategory = 0;
let matching = sortedCertificates;
function certificateDetails(cert) {
  const credential = cert.verificationUrl ? '<a class="action" href="'+escape(cert.verificationUrl)+'" target="_blank" rel="noopener noreferrer">Verify credential ↗</a>' : '';
  return '<small>'+escape(cert.issuer)+' · '+escape(cert.date)+'</small><h3>'+escape(cert.title)+'</h3><p>'+escape(cert.skills.join(' · '))+'</p>'+(cert.credentialId ? '<small>Credential ID '+escape(cert.credentialId)+'</small>' : '')+(cert.expirationDate ? '<small>Expires '+escape(cert.expirationDate)+'</small>' : '')+credential;
}
function showCertificate(cert) {
  $('#paper').innerHTML = '<button type="button" class="certificate-preview" aria-label="Enlarge '+escape(cert.title)+'"><img loading="lazy" src="'+escape(cert.image)+'" alt="'+escape(cert.title)+' certificate"></button>'+certificateDetails(cert);
  $('.certificate-preview').onclick = () => {
    const links = cert.verificationUrl ? '<a href="'+escape(cert.verificationUrl)+'" target="_blank" rel="noopener noreferrer">Verify credential ↗</a>' : '';
    openViewer(cert.title, [cert.image], cert.issuer+' · '+cert.date, links, true);
  };
}
function filterCertificates() {
  const query = $('#search').value.trim().toLowerCase();
  matching = sortedCertificates.filter(cert => (!certCategory || cert.category === certCategories[certCategory])
    && [cert.title, cert.issuer, ...cert.skills].join(' ').toLowerCase().includes(query));
  $('#certlist').innerHTML = matching.length ? matching.map((cert, i) =>
    '<button type="button" class="cert-row" data-cert="'+i+'" aria-pressed="false"><img src="'+escape(cert.image)+'" alt="" width="68" height="46" loading="lazy"><span>'+escape(cert.title)+'<small>'+escape(cert.issuer)+' · '+escape(cert.date)+'</small></span><span aria-hidden="true">→</span></button>'
  ).join('') : '<p>No matching credentials.</p>';
  if (matching.length) {
    $('#certnav').hidden = false;
    certificateCarousel = carousel($('#certnav'), matching, (cert, index) => {
      showCertificate(cert);
      document.querySelectorAll('[data-cert]').forEach((row, i) => row.setAttribute('aria-pressed', String(i === index)));
    });
  } else {
    $('#certnav').hidden = true;
    $('#paper').innerHTML = '<p>Choose another category or search term.</p>';
  }
  document.querySelectorAll('[data-cert]').forEach(button => button.onclick = () =>
    certificateCarousel.move(Number(button.dataset.cert)));
}
$('#certfilters').innerHTML = certCategories.map((label, index) =>
  '<option value="'+index+'">'+escape(label)+'</option>'
).join('');
$('#certfilters').addEventListener('change', event => {
  certCategory = Number(event.target.value);
  filterCertificates();
});
$('#search').addEventListener('input', filterCertificates);
$('#cert-count').textContent = certificates.length;
filterCertificates();
swipe($('#paper'), direction => certificateCarousel?.step(direction));

const recLink = 'https://www.linkedin.com/in/aghashayan/details/recommendations/';
$('#rec-count').textContent = recommendations.length;
const recommendationDialog = $('#recommendation-dialog');
let recommendationFocus;
function openRecommendation(rec, button) {
  recommendationFocus = button;
  $('#recommendation-title').textContent = rec.name;
  recommendationDialog.querySelector('.recommendation-designation').textContent = rec.designation;
  recommendationDialog.querySelector('.recommendation-relationship').textContent = rec.dateRelationship;
  recommendationDialog.querySelector('.recommendation-full').textContent = rec.text;
  recommendationDialog.querySelector('.recommendation-profile').href = rec.url;
  recommendationDialog.showModal();
  recommendationDialog.scrollTop = 0;
  recommendationDialog.querySelector('.close-recommendation').focus();
}
recommendationDialog.querySelector('.close-recommendation').onclick = () => recommendationDialog.close();
recommendationDialog.addEventListener('close', () => recommendationFocus?.focus());
if (recommendations.length) {
  $('#choose').hidden = false;
  $('#choose').innerHTML = recommendations.map((rec, i) => '<option value="'+i+'">'+escape(rec.name)+'</option>').join('');
  const recommend = carousel($('#recnav'), recommendations, (rec, index) => {
    $('#choose').value = index;
    $('#author').innerHTML = '<div class="recommender">'+(rec.localImage ? '<img src="'+escape(rec.localImage)+'" alt="" width="66" height="66" loading="lazy">' : '')+'<div><h3>'+escape(rec.name)+'</h3><small>'+escape(rec.designation)+'</small></div></div><small class="relationship">'+escape(rec.dateRelationship)+'</small><blockquote class="recommendation-preview">'+escape(rec.text)+'</blockquote><div class="recommendation-actions"><button type="button" class="action read-recommendation" aria-haspopup="dialog">Read more</button><a class="action" href="'+escape(rec.url)+'" target="_blank" rel="noopener noreferrer">LinkedIn profile ↗</a></div>';
    const readMore = $('#author .read-recommendation');
    readMore.onclick = () => openRecommendation(rec, readMore);
  });
  $('#choose').onchange = event => recommend.move(Number(event.target.value));
  swipe($('#author'), direction => recommend.step(direction));
} else {
  $('#author').innerHTML = '<a class="action" href="'+recLink+'">Read my recommendations on LinkedIn ↗</a>';
}

for (const selector of ['#about', '#recommendations']) {
  $(selector).insertAdjacentHTML('afterbegin', '<svg aria-hidden="true" class="swirl" viewBox="0 0 1200 480" preserveAspectRatio="none"><path fill="none" stroke="#022c40" stroke-width="23" stroke-linecap="round" d="M-40 370 C110 406 318 461 405 366 C480 284 414 72 508 27 C627 -30 887 110 1240 48"/></svg>');
}
const nav = [...document.querySelectorAll('.dock a')];
function highlight() {
  const index = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 4
    ? nav.length - 1
    : nav.reduce((active, link, i) => $(link.hash).getBoundingClientRect().top <= innerHeight * .38 ? i : active, 0);
  nav.forEach((link, i) => {
    link.classList.toggle('active', i === index);
    if (i === index) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
addEventListener('scroll', highlight, { passive: true });
highlight();



