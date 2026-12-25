const fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const els={}, saved={},imgs=[];
function element(sel){
 const el=createCanvas(sel==='#game'?390:510,sel==='#game'?844:48);
 return Object.assign(el,{style:{},children:[],textContent:'',classList:{add(){},remove(){},toggle(){}},addEventListener(){},getBoundingClientRect(){return {width:390,height:844}}});
}
const document={querySelector(q){return els[q]??=element(q)},querySelectorAll(){return []},addEventListener(){},createElement(){return element('x')}};
const navigator={},window={addEventListener(){}},localStorage={getItem:k=>saved[k],setItem:(k,v)=>saved[k]=v},requestAnimationFrame=()=>{};
process.chdir(require('node:path').resolve(__dirname, '..'));
const code=fs.readFileSync('game.js','utf8').replace(/\?v=\d+/g,'').replace('if(++r.steps%4===0)','if(++r.steps%100===0)').replaceAll("new Image()","getImage()").replace('if(++r.steps%100===0)','if(++r.steps%500===0)');
function getImage(){let im=new Image();imgs.push(im);return im}
let test=fs.readFileSync('tests/scenarios.js','utf8')
eval(code.replace(/\}\)\(\);\s*$/,'\n'+test+'\n})();'));

