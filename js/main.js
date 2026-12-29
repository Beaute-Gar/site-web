(()=>{const links=document.getElementById('navLinks');
document.getElementById('burger').onclick=()=>links.classList.toggle('open');
links.onclick=()=>links.classList.remove('open');
if(window.AOS)AOS.init({once:true,duration:700});
if(window.VanillaTilt)VanillaTilt.init(document.querySelectorAll('.tilt'),{max:8,glare:true,'max-glare':.15});})();
