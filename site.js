const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const Y=[{y:'2016',t:'First export',d:'[Add what happened in 2016]'},{y:'2017–2022',f:'2017-2022',t:'Steady growth',d:'Export operations continued through these years. [Add highlights]'},{y:'2023',t:'[Milestone title]',d:'[Add what happened in 2023]'},{y:'2024',t:'[Milestone title]',d:'[Add what happened in 2024]'},{y:'2025',t:'[Milestone title]',d:'[Add what happened in 2025]'},{y:'2026',l:'2026 – Today',t:'Still growing',d:'Exports are ongoing. [Add highlights]'}];
const yr=document.getElementById('yrs'),yp=document.getElementById('yp'),lb=document.getElementById('lb'),li=lb.querySelector('img'),pm=document.getElementById('pm'),pg=pm.querySelector('.pgrid'),pt=pm.querySelector('h3'),cache={};
const probeJ=o=>cache[o.y]||(cache[o.y]=Promise.all(Array.from({length:30},(_,n)=>new Promise(r=>{const s='images/journey/'+(o.f||o.y)+'/'+(n+1)+'.webp',i=new Image();i.onload=()=>r(s);i.onerror=()=>r(null);i.src=s}))).then(a=>a.filter(Boolean)));
const openP=o=>probeJ(o).then(a=>{if(!a.length)return;pt.textContent=(o.l||o.y)+' \u2014 '+o.t;pg.innerHTML=a.map((s,k)=>'<button type="button" data-s="'+s+'"><img src="'+s+'" alt="3Way Exports '+(o.l||o.y)+' photo '+(k+1)+'" loading="lazy"></button>').join('');pm.hidden=false});
Y.forEach((o,i)=>{const b=document.createElement('button');b.textContent=o.l||o.y;b.setAttribute('role','tab');b.onclick=()=>{sel(i);openP(o)};yr.append(b);
const p=document.createElement('div');p.className='yp';p.innerHTML='<h3>'+o.t+'</h3><p>'+o.d+'</p>';yp.append(p);
});
function sel(i){[...yr.children].forEach((b,j)=>b.setAttribute('aria-selected',i===j));[...yp.children].forEach((p,j)=>p.classList.toggle('on',i===j))}sel(0);
pg.addEventListener('click',e=>{const b=e.target.closest('button');if(b){li.src=b.dataset.s;lb.hidden=false}});
pm.addEventListener('click',e=>{if(e.target===pm||e.target.closest('.pcl'))pm.hidden=true});
lb.onclick=()=>lb.hidden=true;addEventListener('keydown',e=>{if(e.key==='Escape'){if(!lb.hidden)lb.hidden=true;else pm.hidden=true}});
(async()=>{const ok=[];for(let n=1;n<=12;n++){const s='images/certificates/'+n+'.webp';if(await new Promise(r=>{const i=new Image();i.onload=()=>r(1);i.onerror=()=>r(0);i.src=s}))ok.push(s)}
const g=document.getElementById('certs-g');if(!ok.length){document.getElementById('certs').style.display='none';return}
const h=ok.map(s=>'<button type="button" class="cert" data-s="'+s+'"><img src="'+s+'" alt="3Way Exports certificate"></button>').join(''),k=Math.ceil(1400/(ok.length*216)),half=h.repeat(k);
g.innerHTML='<div class="trk" style="--d:'+Math.round(ok.length*k*216/40)+'s">'+half+half+'</div>'})();
document.getElementById('certs-g').addEventListener('click',e=>{const b=e.target.closest('.cert');if(!b||!b.querySelector('img'))return;li.src=b.dataset.s;lb.hidden=false});
const q=new URLSearchParams(location.search).get('product');if(q){const s=document.getElementById('pr');if(![...s.options].some(o=>o.value===q))s.add(new Option(q,q));s.value=q}
const NM={construction:'Construction Materials',spices:'Spices',seafood:'Seafood',vegetablesfruitsflowers:'Vegetables & Fruits',vegetablesfruits:'Vegetables & Fruits',flowers:'Flowers',general:'General Exports',eco:'Eco-Friendly Products'},OR=['construction','spices','seafood','vegetablesfruitsflowers','vegetablesfruits','flowers','general','eco'],PD=window.PRODUCTS||{};
const pk=Object.keys(PD).sort((a,b)=>{const x=OR.indexOf(a),y=OR.indexOf(b);return (x<0?99:x)-(y<0?99:y)||a.localeCompare(b)});
if(pk.length){const sl=document.getElementById('pr');sl.innerHTML=pk.map(k=>'<option>'+esc(NM[k]||k.replace(/[-_]+/g,' ').replace(/\b\w/g,c=>c.toUpperCase()))+'</option>').join('')+'<option>Other</option>';if(q){if(![...sl.options].some(o=>o.value===q))sl.add(new Option(q,q));sl.value=q}}
if(pk.length)document.getElementById('fp').innerHTML=pk.map(k=>'<a href="products.html#'+encodeURIComponent(k.toLowerCase())+'">'+esc(NM[k]||k.replace(/[-_]+/g,' ').replace(/\b\w/g,c=>c.toUpperCase()))+'</a>').join('');
const hd=document.getElementById('hd'),nav=document.getElementById('nav'),bg=document.getElementById('bg');
const sc=()=>hd.classList.toggle('scrolled',scrollY>40);sc();addEventListener('scroll',sc,{passive:true});
bg.onclick=()=>{const o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
nav.addEventListener('click',()=>nav.classList.remove('open'));
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
const cn=document.querySelector('[data-to]');
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){let v=0;const t=+cn.dataset.to,i=setInterval(()=>{cn.textContent=++v;if(v>=t)clearInterval(i)},90);o.disconnect()}}).observe(cn);
document.getElementById('f').addEventListener('submit',e=>{
e.preventDefault();let ok=true;const g=i=>document.getElementById(i);
[['n','Please enter your name'],['e','Enter a valid email'],['co','Please enter your country'],['m','Please enter a message']].forEach(([i,msg])=>{
const el=g(i),bad=!el.value.trim()||(i==='e'&&!/^\S+@\S+\.\S+$/.test(el.value));
el.parentNode.querySelector('.err').textContent=bad?msg:'';if(bad)ok=false});
if(!ok)return;
const b=['Name: '+g('n').value,'Company: '+g('c').value,'Email: '+g('e').value,'Phone: '+g('p').value,'Country: '+g('co').value,'Product: '+g('pr').value,'Type: '+g('t').value,'','Message: '+g('m').value].join('\n');
g('ok').style.display='block';
location.href='mailto:3wayexports@gmail.com?subject='+encodeURIComponent('Enquiry: '+g('t').value+' – '+g('pr').value)+'&body='+encodeURIComponent(b)});
