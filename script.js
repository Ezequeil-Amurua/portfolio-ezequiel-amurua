const projects = [
  { slug: 'analisis-comercial-ventas-mensual', name: 'Análisis comercial y de ventas mensual', description: 'Análisis mensual del desempeño comercial por rubro, quincena y mascotas.', tools: 'Excel · Tablas dinámicas', status: 'Completado', completionDate: '05/12/2026', category: 'Comercial' },
  { slug: 'analisis-comercial-ventas', name: 'Análisis comercial y de ventas semanal', description: 'Análisis semanal de ventas por canal, estacionalidad y rotación de productos.', tools: 'Excel · Tablas dinámicas', status: 'Completado', completionDate: '12/12/2026', category: 'Comercial' },
  { slug: 'comparacion-marcas-productos', name: 'Comparación de marcas y productos', description: 'Análisis comparativo de desempeño comercial entre marcas y familias de productos.', tools: 'Excel · Google Sheets', status: 'Próximamente', category: 'Comparación' },
  { slug: 'productos-farmacologicos', name: 'Productos farmacéuticos y antiparasitarios', description: 'Análisis planificado de ventas y estacionalidad de productos de esta categoría.', tools: 'Excel · Visualización', status: 'Próximamente', category: 'Ventas' },
  { slug: 'business-intelligence', name: 'Business Intelligence y dashboards', description: 'Espacio preparado para desarrollar dashboards y presentar indicadores empresariales.', tools: 'Tableau · Power BI', status: 'Próximamente', category: 'BI' },
  { slug: 'analisis-sql', name: 'Análisis de bases de datos mediante SQL', description: 'Proyecto preparado para consultar bases relacionales y analizar datos mediante SQL.', tools: 'SQL · Bases relacionales', status: 'Próximamente', category: 'Datos' }
];

const grid = document.querySelector('#project-grid');
if (grid) {
  grid.innerHTML = projects.map((project, index) => `
    <a class="project-card" href="projects/project.html?project=${encodeURIComponent(project.slug)}">
      <div class="project-card-top">
        <span class="project-number">0${index + 1}</span>
        <span class="status ${project.status === 'Completado' ? 'completed' : ''}">${project.completionDate ? `${project.completionDate} ✓` : project.status}</span>
      </div>
      <h3>${project.name}</h3>
      <p>${project.description}</p>
      <p class="project-tools">${project.tools}</p>
    </a>
  `).join('');
}

const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('#nav-menu');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  menu.addEventListener('click', event => {
    if (event.target.matches('a')) {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

const projectGrid = document.querySelector('#project-grid');
const projectPrev = document.querySelector('#project-prev');
const projectNext = document.querySelector('#project-next');
function moveProjects(direction) {
  if (!projectGrid) return;
  const card = projectGrid.querySelector('.project-card');
  if (!card) return;
  const gap = 16;
  projectGrid.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: 'smooth' });
}
projectPrev?.addEventListener('click', () => moveProjects(-1));
projectNext?.addEventListener('click', () => moveProjects(1));

document.querySelector('#year').textContent = new Date().getFullYear();
