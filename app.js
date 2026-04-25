/* Navigate Example — demonstrates domo.navigate(url, newTab).
   ryuu.js exposes a global `domo` once loaded from CDN. */

const DASHBOARDS = [
  { title: 'Example Cards',           path: '/page/75946429'   },
  { title: 'AI RAG Example',          path: '/page/1143985827' },
  { title: 'YouTube Player Brick',    path: '/page/926988568'  },
  { title: 'Brick with iFrame',       path: '/page/948967807'  },
  { title: 'Tableau Migration',       path: '/page/845495661'  },
  { title: 'App Analytics',           path: '/page/2032585677' },
  { title: 'Example Sales',           path: '/page/74990727'   },
  { title: 'Parent Dashboard',        path: '/page/1919875434' },
  { title: 'Individual Dashboard',    path: '/page/1544328687' },
  { title: 'Table',                   path: '/page/1840864125' },
  { title: 'Variables Example',       path: '/page/896906871'  },
  { title: 'Inline Editing',          path: '/page/935647179'  },
];

const APP_STUDIO = [
  { title: 'Tableau Migration Tool',  path: '/app-studio/118899376'  },
  { title: 'User Analytics Dashboard',path: '/app-studio/349527820'  },
  { title: 'Subscriber Command Center',path:'/app-studio/733267873'  },
  { title: 'Order Analytics',         path: '/app-studio/758135636'  },
  { title: 'Salesforce Opportunities',path: '/app-studio/852341923'  },
  { title: 'Every Chart Type',        path: '/app-studio/1178733599' },
  { title: 'Developer Portal',        path: '/app-studio/1318640640' },
  { title: 'Patient Engagement Hub',  path: '/app-studio/1490905187' },
  { title: 'Example Sales | Domo AI', path: '/app-studio/1517059886' },
  { title: 'Retail Store Performance',path: '/app-studio/1899118236' },
  { title: 'Customer 360',            path: '/app-studio/1979066457' },
  { title: 'SLC Climate Dashboard',   path: '/app-studio/2002882495' },
  { title: "Elliott's Sandbox",       path: '/app-studio/2090153939' },
];

const $ = (id) => document.getElementById(id);

function renderList(rootId, items) {
  const root = $(rootId);
  items.forEach(({ title, path }) => {
    const btn = document.createElement('button');
    btn.className = 'btn example-btn';
    btn.innerHTML = '<span class="title"></span><span class="path"></span>';
    btn.querySelector('.title').textContent = title;
    btn.querySelector('.path').textContent = path;
    btn.addEventListener('click', () => navigate(path, $('newtab').checked));
    root.appendChild(btn);
  });
}

function navigate(path, newTab) {
  /* The whole point of this app: */
  domo.navigate(path, newTab);
}

function updatePreview() {
  const path = $('path').value || '';
  const newTab = $('newtab').checked;
  $('preview').textContent = `domo.navigate(${JSON.stringify(path)}, ${newTab});`;
}

function wireCollapsibles() {
  document.querySelectorAll('.card[data-section]').forEach((card) => {
    card.querySelector('.section-head').addEventListener('click', () => {
      card.classList.toggle('open');
    });
  });
}

function init() {
  renderList('dashboards', DASHBOARDS);
  renderList('appstudio', APP_STUDIO);
  $('dashboards-count').textContent = `${DASHBOARDS.length} pages`;
  $('appstudio-count').textContent = `${APP_STUDIO.length} apps`;

  wireCollapsibles();

  $('go').addEventListener('click', () => navigate($('path').value, $('newtab').checked));
  $('path').addEventListener('input', updatePreview);
  $('newtab').addEventListener('change', updatePreview);
  $('path').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') navigate($('path').value, $('newtab').checked);
  });

  if (typeof domo !== 'undefined' && domo.env) {
    $('env').textContent = `customer: ${domo.env.customer || '?'} · platform: ${domo.env.platform || '?'}`;
  }
}

document.addEventListener('DOMContentLoaded', init);
