const fs=require('fs'),vm=require('vm'),assert=require('assert');
class E{
 constructor(){this.attrs={};this.handlers={};this.children=[];this.style={setProperty:()=>{}};this.classList={toggle:(k,v)=>{this[k]=v}};this.scrollWidth=1000;this.clientWidth=300;this.scrollLeft=0;this.value=0}
 addEventListener(k,f){(this.handlers[k]??=[]).push(f)}
 emit(k,e={}){for(const f of this.handlers[k]??[])f(e)}
 setAttribute(k,v){this.attrs[k]=v}
 getAttribute(k){return this.attrs[k]}
 append(e){this.children.push(e)}
 scrollBy({left}){this.scrollLeft+=left}
 getBoundingClientRect(){return{x:0,y:0,width:300,height:200}}
}
const ids={};const q={};const document={getElementById:id=>ids[id]??=new E,querySelector:s=>q[s]??=new E,createElement:()=>new E};
vm.runInNewContext(fs.readFileSync('editorial.js','utf8'),{document,matchMedia:()=>({matches:false})});
for(const k of ['hero-book','strip-toggle','slit-toggle']){ids[k].emit('click');assert.equal(ids[k].getAttribute('aria-expanded'),'true');ids[k].emit('click');assert.equal(ids[k].getAttribute('aria-expanded'),'false')}
assert.equal(ids['reader-index'].children.length,20);
assert.equal(ids['reader-back'].disabled,true);
const files=new Set;
for(let i=0;i<20;i++){ids['reader-range'].value=i;ids['reader-range'].emit('input');assert.equal(ids['reader-number'].textContent,String(i+1).padStart(2,'0')+' / 20');for(const key of ['page-left','page-right']){const el=ids[key];if(!el.hidden){assert(fs.existsSync(el.src),el.src);files.add(el.src)}}}
assert.equal(files.size,38);
assert.equal(ids['reader-next'].disabled,true);
ids['reader-back'].emit('click');assert.equal(ids['reader-range'].value,18);
ids['reader-next'].emit('click');assert.equal(ids['reader-range'].value,19);
ids['poster-progress'].value=50;ids['poster-progress'].emit('input');assert.equal(q['.slogan__scroller'].scrollLeft,350);
ids['poster-next'].emit('click');assert(q['.slogan__scroller'].scrollLeft>350);
console.log('PASS: 3 toggles, 20 stops, 38 unique artwork files, back/next, poster range and next');
