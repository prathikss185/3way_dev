// Scans images/products/<category>/ and writes products-data.js (run by GitHub Action, or locally: node scripts/generate-products-data.js)
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..','images','products'),out=path.join(__dirname,'..','products-data.js');
const ok=/\.(webp|jpe?g|png|avif)$/i,data={};
if(fs.existsSync(root))fs.readdirSync(root,{withFileTypes:true}).filter(d=>d.isDirectory()&&!d.name.startsWith('.')).map(d=>d.name).sort((a,b)=>a.localeCompare(b)).forEach(n=>{data[n]=fs.readdirSync(path.join(root,n)).filter(f=>ok.test(f)).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}))});
fs.writeFileSync(out,'window.PRODUCTS='+JSON.stringify(data)+';\n');
console.log('Categories:',Object.keys(data).join(', ')||'(none)');
