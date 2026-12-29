(()=>{const box=document.getElementById('cookie');
const save=v=>{document.cookie=`dt_consent=${v}; max-age=15552000; path=/; SameSite=Lax`+(location.protocol==='https:'?'; Secure':'');box.hidden=true};
if(!/(^|; )dt_consent=/.test(document.cookie))box.hidden=false;
document.getElementById('yes').onclick=()=>save('all');
document.getElementById('no').onclick=()=>save('essential');
document.getElementById('cookieSettings').onclick=e=>{e.preventDefault();box.hidden=false};})();
