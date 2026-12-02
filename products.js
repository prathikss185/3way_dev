const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
/* Categories and photos are found automatically from the folders inside images/products/ (see update-products.bat).
   Optional below: nicer display names, intro text and order. A folder not listed here still appears, named from its folder name. */
const NAMES={construction:'Construction Materials',spices:'Spices',seafood:'Seafood',vegetablesfruitsflowers:'Vegetables & Fruits',vegetablesfruits:'Vegetables & Fruits',flowers:'Flowers',general:'General Exports',eco:'Eco-Friendly Products'};
const INTRO={construction:'Materials for construction and infrastructure projects.',spices:'Whole and ground spices from India.',general:'We can source and supply many other categories on request.',eco:'Sustainable, recyclable and bamboo-based goods.'};
const ORDER=['construction','spices','seafood','vegetablesfruitsflowers','vegetablesfruits','flowers','general','eco'];
const D=window.PRODUCTS||{};
const keys=Object.keys(D).sort((a,b)=>{const x=ORDER.indexOf(a),y=ORDER.indexOf(b);return (x<0?99:x)-(y<0?99:y)||a.localeCompare(b)});
const title=k=>NAMES[k]||k.replace(/[-_]+/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
const m=document.querySelector('#menu .wrap'),c=document.getElementById('cats'),lb=document.getElementById('lb'),li=lb.querySelector('img');
if(!keys.length)c.innerHTML='<section><div class="note" style="display:block">No product data found. Run update-products.bat in the website folder, then refresh this page.</div></section>';
keys.forEach(k=>{
const T=title(k),t=esc(T),f=[].concat(D[k]||[]);
m.insertAdjacentHTML('beforeend','<a href="#'+esc(k.toLowerCase())+'">'+t+'</a>');
c.insertAdjacentHTML('beforeend','<section id="'+esc(k.toLowerCase())+'"><h2>'+t+'</h2>'+(INTRO[k]?'<p class="intro">'+INTRO[k]+'</p>':'')+
(f.length?'<div class="grid">'+f.map((n,i)=>{const s=encodeURI('images/products/'+k+'/'+n);return '<button type="button" class="ph" data-s="'+s+'"><img src="'+s+'" alt="'+t+' photo '+(i+1)+'" loading="lazy"></button>'}).join('')+'</div>':'<div class="note" style="display:block">Photos coming soon.</div>')+
'<p class="cta"><a class="btn" href="index.html?product='+encodeURIComponent(T)+'#contact">Enquire about '+t+' \u2192</a></p></section>')});
c.addEventListener('click',e=>{const b=e.target.closest('.ph');if(b){li.src=b.dataset.s;lb.hidden=false}});
lb.onclick=()=>lb.hidden=true;addEventListener('keydown',e=>{if(e.key==='Escape')lb.hidden=true});
const L=[...m.children],S=[...c.children];
addEventListener('scroll',()=>{let i=0;S.forEach((s,j)=>{if(s.getBoundingClientRect().top<180)i=j});L.forEach((a,j)=>a.classList.toggle('on',i===j))},{passive:true});
