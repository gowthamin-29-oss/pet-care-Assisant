
const KEY='pca_pets';
let pets=Store.get(KEY,[]);
const modal=document.getElementById('petModal'),form=document.getElementById('petForm');
function openModal(pet){modal.classList.add('open');document.getElementById('modalTitle').textContent=pet?'Edit Pet':'Add New Pet';document.getElementById('petId').value=pet?.id||'';for(const f of ['name','type','breed','age','gender','weight','dob','medical','food','allergies','activity','photo'])document.getElementById('pet_'+f).value=pet?.[f]||''}
function closeModal(){modal.classList.remove('open');form.reset()}
document.getElementById('addPetBtn')?.addEventListener('click',()=>openModal(null));
document.getElementById('closePetModal')?.addEventListener('click',closeModal);
modal?.addEventListener('click',e=>{if(e.target===modal)closeModal()});
form?.addEventListener('submit',e=>{e.preventDefault();const data={};['name','type','breed','age','gender','weight','dob','medical','food','allergies','activity','photo'].forEach(f=>data[f]=document.getElementById('pet_'+f).value.trim());
if(!data.name)return toast('Pet name is required','error');
const id=document.getElementById('petId').value;
if(id){pets=pets.map(p=>p.id===id?{...p,...data}:p);toast('Pet updated')}else{pets.unshift({id:uid(),...data});toast('Pet added')}
Store.set(KEY,pets);render();closeModal()});
function render(){const grid=document.getElementById('petsGrid');if(!grid)return;
grid.innerHTML=pets.length?pets.map(p=>`<article class="card pet-card reveal visible"><div class="card-img"><img src="${esc(p.photo||'https://images.unsplash.com/photo-1543466835-00a74605b362?w=800&q=80')}" alt="${esc(p.name)}" onerror="this.src='https://picsum.photos/seed/${esc(p.name||'pet')}/800/500'"></div><span class="tag">${esc(p.type||'Pet')}</span><h3>${esc(p.name)}</h3><p>${esc(p.breed||'Breed not set')} • ${esc(p.age||'Age not set')} • ${esc(p.gender||'—')}</p><p style="margin:8px 0"><b>Weight:</b> ${esc(p.weight||'—')} kg</p><div class="pet-actions"><button class="btn btn-sm btn-primary" onclick="viewPet('${p.id}')">View</button><button class="btn btn-sm btn-ghost" onclick="editPet('${p.id}')">Edit</button><button class="btn btn-sm btn-danger" onclick="deletePet('${p.id}')">Delete</button><a class="btn btn-sm btn-ghost" href="health.html?pet=${encodeURIComponent(p.name)}">Health</a></div></article>`).join(''):'<p style="color:var(--muted)">No pets yet. Click <b>Add New Pet</b> to create your first profile.</p>'}
window.viewPet=id=>{const p=pets.find(x=>x.id===id);if(!p)return;modal.classList.add('open');document.getElementById('modalTitle').textContent='Pet Profile';document.getElementById('petId').value=p.id;['name','type','breed','age','gender','weight','dob','medical','food','allergies','activity','photo'].forEach(f=>document.getElementById('pet_'+f).value=p[f]||'')};
window.editPet=id=>openModal(pets.find(x=>x.id===id));
window.deletePet=id=>{if(!confirm('Delete this pet profile?'))return;pets=pets.filter(p=>p.id!==id);Store.set(KEY,pets);render();toast('Pet deleted')};
render();
