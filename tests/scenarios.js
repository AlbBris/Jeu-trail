setTimeout(()=>{
console.log('images',imgs.map(m=>m.naturalWidth));
for(const f of [home,courses,shop,details,progression,help,challenges,atelier])f();
const assert=require('node:assert/strict');
selected=0;
begin();jump();let high=0;
for(let i=0;i<102;i++){update(.01);high=Math.max(high,run.jumpY)}
assert(run.grounded && high>65.9 && high<=66);
pause();const oldX=run.x;update(.02);assert.equal(run.x,oldX);pause();
run.water=45;run.energy=23;supply(false);supply(true);
assert.equal(run.flasks,2);assert.equal(run.gels,1);assert.equal(run.water,69);assert.equal(run.energy,63);
finish(false);let total=profile.coins;finish(false);assert.equal(profile.coins,total);
let snap=JSON.stringify(profile);
profile.coins=10000;group=0;itemIndex=1;shop(true);$('#acquire').onclick();assert.equal(profile.coins,9550);
assert.equal(currentGear(0).name,'Gravel Flow');assert.equal(JSON.parse(saved['trail-chaos-runner-v2']).kit[0],'shoe_02');
itemIndex=0;shop();$('#acquire').onclick();assert.equal(currentGear(0).name,'Trail Origin');
itemIndex=1;shop();$('#acquire').onclick();assert.equal(profile.coins,9550);
for(group=0;group<7;group++)for(itemIndex=0;itemIndex<12;itemIndex++){shop(true)}
profile=JSON.parse(snap);group=0;itemIndex=0;
for(let i=0;i<COURSES.length;i++){selected=i;details();begin();for(let x of [0,.28,.46,.59,.78,.96,.999]){run.x=x*run.course.length;camX=run.x-W*.27;camHeight=elevation(run.x,run.course);render();updateHUD()}}
selected=9;begin('training');assert.equal(run.course.loops,5);
selected=0;begin();for(let k=0;k<2000&&!run.finished;k++)update(1/60);
assert(run.finished&&run.hearts===0);
console.log('PASS inputs, purchases, saves, 84 previews, checkpoints, loss');
for(const runner of ['homme','femme']){
 profile.runner=runner;
 for(let k=0;k<=COURSES.length;k++){
  selected=k%COURSES.length;begin(k===COURSES.length?'training':undefined);
  let r=run,prev,ti=0;
  let obstacles=r.objects.filter(o=>OBSTACLE_DEFS[o.type]);
  let idx=0;
  while(!r.finished&&ti++<80000){
    if(r.waiting)$('#byQuick').onclick();
    const o=obstacles[idx];
    if(o&&o.x-r.x<=(o.type==='branch'?102:Math.max(r.speed,132)*.51)){
      if(o.type==='branch')duck();else jump();
      idx++;
    }
    update(1/90);update(1/180);
    if(ti===250||ti%4000===0){
     render();
    }
  }
  assert.equal(r.x,r.course.length,r.course.id); assert.equal(r.misses,0,r.course.id); assert.equal(r.cleared,obstacles.length);
  console.log(r.course.id,Math.round(r.x),r.cleared+'/'+obstacles.length,r.misses,obstacles.filter(o=>o.hit).map(o=>o.type).slice(0,6).join(','));
 }
}
process.exit(0);
},400);
