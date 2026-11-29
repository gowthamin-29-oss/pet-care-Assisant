
// ===== Shared helpers =====
const Store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(msg,type='success'){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');t.style.background=type==='error'?'#b91c1c':'#0b1020';clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),2800)}
function copyText(txt){navigator.clipboard?.writeText(txt).then(()=>toast('Copied to clipboard')).catch(()=>toast('Copy failed','error'))}
function downloadTxt(filename,text){const b=new Blob([text],{type:'text/plain'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=filename;a.click();URL.revokeObjectURL(a.href);toast('Downloaded '+filename)}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
// ===== Mobile nav =====
const toggle=document.querySelector('.nav-toggle'),links=document.querySelector('.nav-links');
if(toggle&&links){toggle.addEventListener('click',()=>{links.classList.toggle('open');toggle.setAttribute('aria-expanded',links.classList.contains('open'))});
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')))}
// ===== Active nav =====
const page=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.nav-links a').forEach(a=>{if(a.getAttribute('href')===page)a.classList.add('active')});
// ===== Scroll reveal =====
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal,.reveal-left').forEach(el=>io.observe(el));
// ===== FAQ accordion =====
document.querySelectorAll('.faq-q').forEach(q=>q.addEventListener('click',()=>{const item=q.parentElement;const open=item.classList.contains('open');document.querySelectorAll('.faq-item').forEach(i=>{i.classList.remove('open');i.querySelector('.faq-a').style.maxHeight=null});if(!open){item.classList.add('open');const a=item.querySelector('.faq-a');a.style.maxHeight=a.scrollHeight+'px'}}));
// ===== Animated counters =====
const counters=document.querySelectorAll('[data-count]');
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const el=e.target,target=+el.dataset.count;let cur=0;const step=Math.max(1,Math.ceil(target/60));const t=setInterval(()=>{cur+=step;if(cur>=target){cur=target;clearInterval(t)}el.textContent=cur.toLocaleString()+(el.dataset.suffix||'')},20);cio.unobserve(el)}}),{threshold:.4});
counters.forEach(c=>cio.observe(c));
// ===== Footer year =====
document.querySelectorAll('.year').forEach(el=>el.textContent=new Date().getFullYear());
