// Initialize AOS
AOS.init({
  duration: 700,
  once: true,
  offset: 40
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Toast helper
function showToast(msg){
  const toastEl = document.getElementById('liveToast');
  document.getElementById('toastBody').textContent = msg;
  const toast = new bootstrap.Toast(toastEl);
  toast.show();
}

// Copy code helper with better UX
function copyCode(id){
  const el = document.getElementById(id);
  if(!el) return showToast('No code found');
  const text = el.textContent;
  navigator.clipboard.writeText(text).then(()=> showToast('Code copied to clipboard!'), ()=> showToast('Unable to copy'));
}

// Open modal and set code
function openModal(modalId, code){
  const modal = new bootstrap.Modal(document.getElementById(modalId));
  const preview = document.getElementById('codePreview');
  preview.textContent = code;
  Prism.highlightElement(preview);
  modal.show();
}

// Expand/collapse helpers for accordion
function expandAll(){
  document.querySelectorAll('.dynamic-accordion .accordion-collapse').forEach(c=> c.classList.add('show'));
}
function collapseAll(){
  document.querySelectorAll('.dynamic-accordion .accordion-collapse').forEach(c=> c.classList.remove('show'));
}

// // Live search on topics
// document.getElementById('searchInput').addEventListener('input', function(e){
//   const q = e.target.value.toLowerCase();
//   const items = document.querySelectorAll('#guidesAccordion .accordion-item');
//   items.forEach(it=>{
//     const text = it.textContent.toLowerCase();
//     it.style.display = text.includes(q) ? '' : 'none';
//   });
// });

// Theme handling with persistence
const themeKey = 'cg_theme';
const themeBtn = document.getElementById('toggleThemeBtn');
const themeIcon = document.getElementById('themeIcon');
function applyTheme(t){
  document.documentElement.setAttribute('data-theme', t);
  // Prism theme switch
  const prismLink = document.getElementById('prismTheme');
  prismLink.setAttribute('href',
    t === 'dark'
      ? 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism-okaidia.min.css'
      : 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism.min.css'
  );
  // Icon
  themeIcon.textContent = t === 'dark' ? 'light_mode' : 'dark_mode';
}
const saved = localStorage.getItem(themeKey) || 'light';
applyTheme(saved);

themeBtn.addEventListener('click', ()=>{
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const next = current === 'light' ? 'dark' : 'light';
  applyTheme(next);
  localStorage.setItem(themeKey, next);
});

// // Hook download button to packaged zip in same directory
// document.getElementById('downloadZip').addEventListener('click', function(e){
//   e.preventDefault();
//   window.location.href = 'coding_guides_final_package.zip';
// });

// Smooth scroll for anchor links (works on most browsers)
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    const href = this.getAttribute('href');
    if(href.length>1){
      e.preventDefault();
      const target = document.querySelector(href);
      if(target) target.scrollIntoView({behavior: 'smooth', block:'start'});
    }
  });
});