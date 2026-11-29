
const pets=Store.get('pca_pets',[]);
const reminders=Store.get('pca_reminders',[]);
const health=Store.get('pca_health',[]);
const saved=Store.get('pca_saved_advice',[]);
const upcoming=reminders.filter(r=>!r.done).slice(0,5);
const feed=reminders.filter(r=>r.category==='Feeding'&&!r.done).slice(0,4);
const groom=reminders.filter(r=>r.category==='Grooming'&&!r.done).slice(0,4);
const meds=reminders.filter(r=>r.category==='Medication'&&!r.done).slice(0,4);
const li=a=>a.length?a.map(r=>`<div class="list-item"><span class="dot"></span><div><b>${esc(r.title)}</b><small>${esc(r.pet||'All pets')} • ${esc(r.date)} ${esc(r.time||'')}</small></div></div>`).join(''):'<p style="color:var(--muted);font-size:.88rem">Nothing scheduled.</p>';
const set=(id,val)=>{const el=document.getElementById(id);if(el)el.innerHTML=val};
set('kpiPets',pets.length||3);set('kpiVacc',reminders.filter(r=>r.category==='Vaccination'&&!r.done).length||2);set('kpiFeed',feed.length||3);set('kpiGroom',groom.length||2);
set('upcomingList',li(upcoming));set('feedList',li(feed));set('groomList',li(groom));set('medList',li(meds));
set('adviceList',saved.length?saved.slice(0,4).map(s=>`<div class="list-item"><span class="dot" style="background:#38bdf8"></span><div><b>${esc(s.date)}</b><small>${esc(s.text.slice(0,70))}…</small></div></div>`).join(''):'<p style="color:var(--muted);font-size:.88rem">No saved advice yet. Generate advice in the AI Assistant.</p>');
set('apptList',health.filter(h=>h.type==='vet').slice(0,4).map(h=>`<div class="list-item"><span class="dot" style="background:#22c55e"></span><div><b>${esc(h.pet)}</b><small>${esc(h.date)} • ${esc(h.details)}</small></div></div>`).join('')||'<p style="color:var(--muted);font-size:.88rem">No appointments recorded.</p>');
const bars=[68,45,82,56,74,38,90];const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const bc=document.getElementById('activityChart');if(bc)bc.innerHTML=bars.map((v,i)=>`<div class="bar" style="height:${v}%"><span>${days[i]}</span></div>`).join('');
const pr=document.getElementById('careProgress');if(pr){let p=0;const t=setInterval(()=>{p+=4;if(p>=78){p=78;clearInterval(t)}pr.style.width=p+'%';document.getElementById('carePct').textContent=p+'%'},25)}
const ring=document.getElementById('healthRing');if(ring)ring.style.background=`conic-gradient(#7c5cff 0 72%,rgba(15,23,42,.08) 72% 100%)`;
const greet=document.getElementById('greeting');if(greet){const h=new Date().getHours();greet.textContent=h<12?'Good morning':h<18?'Good afternoon':'Good evening'}
