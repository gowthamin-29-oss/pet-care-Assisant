
function setupAuth(formId,type){const form=document.getElementById(formId);if(!form)return;
const pw=document.getElementById(type==='login'?'loginPassword':'password');
const toggle=document.getElementById('togglePw');
if(toggle)toggle.addEventListener('click',()=>{pw.type=pw.type==='password'?'text':'password';toggle.textContent=pw.type==='password'?'Show':'Hide'});
form.addEventListener('submit',e=>{e.preventDefault();const msg=document.getElementById('authMsg');msg.className='alert';msg.style.display='none';
const email=document.getElementById(type==='login'?'loginEmail':'email').value.trim();
const pass=pw.value;
if(!/^\S+@\S+\.\S+$/.test(email))return Object.assign(msg,{textContent:'Please enter a valid email address.',className:'alert error'});
if(pass.length<6)return Object.assign(msg,{textContent:'Password must be at least 6 characters.',className:'alert error'});
if(type==='signup'){const name=document.getElementById('fullName').value.trim();const confirm=document.getElementById('confirmPassword').value;const terms=document.getElementById('terms').checked;
if(name.length<2)return Object.assign(msg,{textContent:'Please enter your full name.',className:'alert error'});
if(pass!==confirm)return Object.assign(msg,{textContent:'Passwords do not match.',className:'alert error'});
if(!terms)return Object.assign(msg,{textContent:'Please accept the Terms and Conditions.',className:'alert error'});
Store.set('pca_user',{name,email});toast('Account created (demo)');setTimeout(()=>location.href='dashboard.html',900)}
else{Store.set('pca_user',{email});toast('Login successful (demo)');setTimeout(()=>location.href='dashboard.html',900)}})}
setupAuth('loginForm','login');setupAuth('signupForm','signup');
