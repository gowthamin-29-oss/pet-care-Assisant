
const KEY='pca_health';let records=Store.get(KEY,[]);
const form=document.getElementById('healthForm');
const TYPES={weight:'Weight Record',feeding:'Feeding',vaccination:'Vaccination',grooming:'Grooming',exercise:'Exercise',vet:'Veterinary Visit',medication:'Medication'};
function render(){const tbody=document.getElementById('healthBody');if(!tbody)return;const filter=document.getElementById('healthFilter')?.value||'all';
const rows=records.filter(r=>filter==='all'||r.type===filter);
tbody.innerHTML=rows.length?rows.map(r=>`<tr><td><b>${esc(r.pet)}</b></td><td><span class="badge purple">${TYPES[r.type]||r.type}</span></td><td>${esc(r.date)}</td><td>${esc(r.details)}</td><td><button class="btn btn-sm btn-ghost" onclick="editRec('${r.id}')">Edit</button> <button class="btn btn-sm btn-danger" onclick="delRec('${r.id}')">Delete</button></td></tr>`).join(''):'<tr><td colspan="5" style="text-align:center;color:var(--muted)">No records yet.</td></tr>'}
form?.addEventListener('submit',e=>{e.preventDefault();const r={};['pet','type','date','details'].forEach(f=>r[f]=document.getElementById('h_'+f).value.trim());
if(!r.pet||!r.details)return toast('Please complete required fields','error');
const id=document.getElementById('h_id').value;
if(id){records=records.map(x=>x.id===id?{...x,...r}:x);toast('Record updated')}else{records.unshift({id:uid(),...r});toast('Record added')}
Store.set(KEY,records);form.reset();render()});
window.editRec=id=>{const r=records.find(x=>x.id===id);if(!r)return;document.getElementById('h_id').value=r.id;['pet','type','date','details'].forEach(f=>document.getElementById('h_'+f).value=r[f]||'');window.scrollTo({top:0,behavior:'smooth'})};
window.delRec=id=>{if(!confirm('Delete this record?'))return;records=records.filter(x=>x.id!==id);Store.set(KEY,records);render();toast('Record deleted')};
document.getElementById('healthFilter')?.addEventListener('change',render);
// preselect pet from query
const qp=new URLSearchParams(location.search).get('pet');if(qp)document.getElementById('h_pet').value=qp;
render();
