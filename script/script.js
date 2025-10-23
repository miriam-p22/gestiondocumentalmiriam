// Expandir menu
const sidebar = document.getElementById('sidebar');
const menuToggler = document.getElementById('menu-toggler');
menuToggler?.addEventListener('click', () => {
  sidebar?.classList.toggle('collapsed');
});

// Centro de Notificaciones
const notifIcon = document.getElementById('notification-icon');
const notifMenu = document.querySelector('.notification-menu');
notifIcon?.addEventListener('click', (e) => {
  e.stopPropagation();
  notifMenu?.classList.toggle('visible');
});
document.addEventListener('click', () => notifMenu?.classList.remove('visible'));

// Navegacion del menu
const views = document.querySelectorAll('.view');
const navLinks = document.querySelectorAll('.sidebar .nav-link[data-target]');
function show(id){
  views.forEach(v => v.classList.remove('active'));
  document.getElementById(id)?.classList.add('active');
  document.querySelectorAll('.sidebar .nav-item').forEach(li => li.classList.remove('active'));
  document.querySelector(`.sidebar .nav-link[data-target="${id}"]`)?.closest('.nav-item')?.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'instant' });
}
navLinks.forEach(a => a.addEventListener('click', (e)=>{
  e.preventDefault();
  const id = a.getAttribute('data-target');
  if(id) show(id);
}));

// Modals
const openers = document.querySelectorAll('[data-modal-open]');
const closers = document.querySelectorAll('[data-modal-close]');
openers.forEach(op => op.addEventListener('click', ()=>{
  const modal = document.getElementById(op.getAttribute('data-modal-open'));
  modal?.classList.add('show');
  modal?.setAttribute('aria-hidden','false');
}));
closers.forEach(cl => cl.addEventListener('click', ()=>{
  const modal = cl.closest('.modal');
  modal?.classList.remove('show');
  modal?.setAttribute('aria-hidden','true');
}));
document.addEventListener('click', (e)=>{
  if((e.target instanceof Element) && e.target.classList.contains('modal')){
    e.target.classList.remove('show');
    e.target.setAttribute('aria-hidden','true');
  }
});

// JS para buscar los documentos 
const searchInput = document.getElementById('docSearch');
const tabla = document.getElementById('tablaDocumentos');
if(searchInput && tabla){
  searchInput.addEventListener('input', ()=>{
    const q = searchInput.value.toLowerCase();
    tabla.querySelectorAll('tbody tr').forEach(tr => {
      const text = tr.textContent.toLowerCase();
      tr.style.display = text.includes(q) ? '' : 'none';
    });
  });
}

// Form Clasificación 
document.getElementById('formClasificacion')?.addEventListener('submit',(e)=>{
  e.preventDefault();
  alert('Clasificación aplicada correctamente.');
  e.target.reset();
});


