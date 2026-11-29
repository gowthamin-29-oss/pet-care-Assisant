
const KEY='pca_reminders';let items=Store.get(KEY,[]);
const form=document.getElementById('reminderForm');
function render(){const list=document.getElementById('reminderList');if(!list)return;const filter=document.getElementById('remFilter').value;
const rows=items.filter(r=>filter==='all'||r.category===filter).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
list.innerHTML=rows.length?rows.map(r=>`<div class="card reminder ${r.done?'done':''}"><div><span class="badge ${r.done?'green':'amber'}">${r.done?'Completed':r.category}</span><h3 style="margin:8px 0 4px">${esc(r.title)}</h3><p>${esc(r.pet||'All pets')} • ${esc(r.date)} ${esc(r.time)}</p>${r.notes?`<p style="margin-top:6px">${esc(r.notes)}</p>`:''}</div><div class="rem-actions"><button class="btn btn-sm ${r.done?'btn-ghost':'btn-primary'}" onclick="toggleRem('${r.id}')">${r.done?'Undo':'Complete'}</button><button class="btn btn-sm btn-danger" onclick="delRem('${r.id}')">Delete</button></div></div>`).join(''):'<p style="color:var(--muted)">No reminders yet. Add your first reminder above.</p>'}
form?.addEventListener('submit',e=>{e.preventDefault();const r={};['title','category','pet','date','time','notes'].forEach(f=>r[f]=document.getElementById('r_'+f).value.trim());
if(!r.title||!r.date)return toast('Title and date are required','error');
items.unshift({id:uid(),done:false,...r});Store.set(KEY,items);form.reset();render();toast('Reminder added')});
window.toggleRem=id=>{items=items.map(r=>r.id===id?{...r,done:!r.done}:r);Store.set(KEY,items);render();toast('Reminder updated')};
window.delRem=id=>{if(!confirm('Delete this reminder?'))return;items=items.filter(r=>r.id!==id);Store.set(KEY,items);render();toast('Reminder deleted')};
document.getElementById('remFilter')?.addEventListener('change',render);
render();
