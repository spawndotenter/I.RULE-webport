// ===== IRULE browser runtime: core (instances, events, rooms, loop) =====
var $G={}, $F={}, $B={}, $X={other:null}, $INIT=[];
var $f=new Proxy({},{get(t,k){ if(typeof k!=='string') return undefined;
  if(!(k in t)){ t[k]=function(){ if(!t['$w'+k]){t['$w'+k]=1;console.warn('missing builtin',k);} return 0; }; } return t[k]; }, set(t,k,v){t[k]=v;return true;}});
var $div=(a,b)=>Math.trunc(a/b);
var $bind=function(self,fn){ if(fn.$orig) fn=fn.$orig; const b=function(){return fn.apply(self,arguments)}; b.$orig=fn; b.$self=self; return b; };
const RAD=Math.PI/180;
var EV=[], evCache=new Map();
function $EV(name,evt,sub,fn){ const oi=ASSET[name]; if(oi===undefined) return; let key=evt+'_'+sub;
  if(evt==='Collision'){ const t=ASSET[sub]; key='Collision_'+t; (COLL[oi]||(COLL[oi]=[])).push(t); }
  (EV[oi]||(EV[oi]={}))[key]=fn; }
function $t(v){ return typeof v==='boolean'?v:typeof v==='number'?v>=0.5:(v!==undefined&&v!==null&&v!==''&&v!==false); }
var COLL=[];
var evCache2=[];
function findEv(oi,key){ let m=evCache2[oi]; if(m===undefined) m=evCache2[oi]=Object.create(null); let r=m[key]; if(r!==undefined) return r; r=null; let o=oi;
  while(o>=0){ const e=EV[o]&&EV[o][key]; if(e){r=e;break;} o=OBJ[o].parent; } m[key]=r; return r; }
function $inh(self,objName,evkey){ let o=OBJ[ASSET[objName]].parent;
  while(o>=0){ const e=EV[o]&&EV[o][evkey]; if(e) return e.call(self); o=OBJ[o].parent; } }
var ANC=null;
function buildAnc(){ const n=OBJ.length; ANC=new Uint8Array(n*n); for(let a=0;a<n;a++){ let o=a; while(o>=0&&o<n){ ANC[a*n+o]=1; o=OBJ[o].parent; } } }
function isAnc(a,b){ if(a<0||b<0) return false; if(ANC===null) buildAnc(); const n=OBJ.length; return a<n&&b<n&&ANC[a*n+b]===1; }

// ---- instances
var instances=[], inactive=[], nextId=100000, pendingRoom=-1, curRoom=-1, gameStarted=false, frameNo=0;
function Inst(oi){ const o=OBJ[oi]; this.object_index=oi; this.id=this; this._dead=false;
  this.x=0;this.y=0;this.xprevious=0;this.yprevious=0;this.xstart=0;this.ystart=0;
  this._hs=0;this._vs=0;this._sp=0;this._dir=0;this.gravity=0;this.gravity_direction=270;this.friction=0;
  this.image_index=0;this.image_speed=1;this.image_xscale=1;this.image_yscale=1;this.image_angle=0;this.image_alpha=1;this.image_blend=16777215;
  this.sprite_index=o.sprite;this.mask_index=o.mask;this.depth=o.depth;this.visible=!!o.visible;this.solid=!!o.solid;this.persistent=!!o.persistent;
  this.alarm=[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]; this.$id=nextId++; }
Object.defineProperties(Inst.prototype,{
 speed:{get(){return this._sp},set(v){this._sp=v;this._hs=Math.cos(this._dir*RAD)*v;this._vs=-Math.sin(this._dir*RAD)*v;}},
 direction:{get(){return this._dir},set(v){this._dir=v;this._hs=Math.cos(v*RAD)*this._sp;this._vs=-Math.sin(v*RAD)*this._sp;}},
 hspeed:{get(){return this._hs},set(v){this._hs=v;this._sp=Math.hypot(v,this._vs);if(this._sp>0)this._dir=(Math.atan2(-this._vs,v)/RAD+360)%360;}},
 vspeed:{get(){return this._vs},set(v){this._vs=v;this._sp=Math.hypot(this._hs,v);if(this._sp>0)this._dir=(Math.atan2(-v,this._hs)/RAD+360)%360;}},
 image_number:{get(){const s=SPR[this.sprite_index];return s?s.frames.length:0}},
 sprite_width:{get(){const s=SPR[this.sprite_index];return s?s.w*this.image_xscale:0}},
 sprite_height:{get(){const s=SPR[this.sprite_index];return s?s.h*this.image_yscale:0}},
 sprite_xoffset:{get(){const s=SPR[this.sprite_index];return s?s.ox:0}},
 sprite_yoffset:{get(){const s=SPR[this.sprite_index];return s?s.oy:0}},
 bbox_left:{get(){return bboxOf(this).l}}, bbox_right:{get(){return bboxOf(this).r}},
 bbox_top:{get(){return bboxOf(this).t}}, bbox_bottom:{get(){return bboxOf(this).b}},
});
function bboxOf(i,x,y){ x=x===undefined?i.x:x; y=y===undefined?i.y:y;
  const si=i.mask_index>=0?i.mask_index:i.sprite_index, s=SPR[si];
  if(!s) return {l:x,r:x,t:y,b:y};
  const xs=i.image_xscale, ys=i.image_yscale;
  let l=x+(s.bl-s.ox)*xs, r=x+(s.br+1-s.ox)*xs, t=y+(s.bt-s.oy)*ys, b=y+(s.bb+1-s.oy)*ys;
  if(l>r){const q=l;l=r;r=q;} if(t>b){const q=t;t=b;b=q;}
  return {l:l,r:r-1e-6,t:t,b:b-1e-6}; }
function fire(i,key){ const e=findEv(i.object_index,key); if(e) e.call(i); }
function createInst(oi,x,y,depth){ const i=new Inst(oi); i.x=x;i.y=y;i.xprevious=x;i.yprevious=y;i.xstart=x;i.ystart=y;
  if(depth!==undefined&&depth!==null) i.depth=depth; instances.push(i); fire(i,'Create_0'); return i; }
var deadVer=0;
function destroyInst(i){ if(i._dead) return; i._dead=true; deadVer++; fire(i,'Destroy_0'); fire(i,'CleanUp_0'); }
function matchObj(i,t){ if(i._dead) return false; if(t===-3) return true; if(typeof t==='number'){ return i.object_index===t||isAnc(i.object_index,t); } return i===t; }
function allInst(){ return instances; }
function sweep(){ let dirty=false; for(const i of instances) if(i._dead){dirty=true;break;}
  if(dirty) instances=instances.filter(i=>!i._dead); }
var mlCache=new Map();
function matchList(t){ const c=mlCache.get(t);
  if(c!==undefined&&c.arr===instances&&c.len===instances.length&&c.dv===deadVer) return c.list;
  const r=[]; for(let k=0;k<instances.length;k++){ const i=instances[k]; if(matchObj(i,t)) r.push(i); }
  mlCache.set(t,{arr:instances,len:instances.length,dv:deadVer,list:r}); return r; }
function $with(self,t){ if(t===-1||t===undefined) return [self]; if(t===-2) return [$X.other].filter(Boolean);
  if(t===-4) return []; if(typeof t==='number') return matchList(t).slice();
  return t&&!t._dead?[t]:[]; }
var oiCache=new Map();
function $oi(n){ const c=oiCache.get(n);
  if(c!==undefined&&c.arr===instances){ if(c.inst!==null){ if(!c.inst._dead) return c.inst; } else if(c.len===instances.length) return {}; }
  let f=null; for(const i of instances) if(!i._dead&&matchObj(i,n)){ f=i; break; }
  oiCache.set(n,{arr:instances,inst:f,len:instances.length}); return f===null?{}:f; }

// ---- rooms
function startRoom(ri){
  if(gameStarted){ for(const i of instances.slice()) fire(i,'Other_5'); }
  const keep=[]; for(const i of instances){ if(i.persistent) keep.push(i); else { i._dead=true; deadVer++; fire(i,'CleanUp_0'); } }
  instances=keep; inactive=inactive.filter(i=>i.persistent);
  curRoom=ri; $B.room=ri; const R=ROOMS[ri]; $B.room_width=R.w; $B.room_height=R.h;
  const made=[]; for(const d of R.inst){ made.push(createInst(d.obj,d.x,d.y)); }
  if(!gameStarted){ gameStarted=true; for(const i of instances.slice()) fire(i,'Other_2'); }
  for(const i of instances.slice()) fire(i,'Other_4');
}
$f.room_goto=function(r){ pendingRoom=r; };
$f.room_restart=function(){ pendingRoom=curRoom; };
$f.room_exists=function(r){ return r>=0&&r<ROOMS.length; };
$f.room_set_width=function(r,w){ if(ROOMS[r]) ROOMS[r].w=w; };
$f.room_set_height=function(r,h){ if(ROOMS[r]) ROOMS[r].h=h; };

// ---- step
function activeList(){ return instances; }
var collListCache=[];
function collList(oi){ let l=collListCache[oi]; if(l!==undefined) return l; l=[]; let o=oi; while(o>=0){ if(COLL[o]) for(const t of COLL[o]) l.push(t); o=OBJ[o].parent; } return collListCache[oi]=l; }
function stepAll(){
  // one snapshot per frame phase is what the original did via slice(); keep semantics but only copy when needed
  const L=()=>instances.slice();
  let snap=L();
  // animation advance happens at frame start so image_index values assigned in Step are the ones drawn (GM semantics)
  for(const i of snap) if(!i._dead){ const s=SPR[i.sprite_index]; if(s){ const n=s.frames.length;
    const sp=(s.stype===0?s.speed/60:s.speed)*i.image_speed; i.image_index+=sp;
    if(n>0&&i.image_index>=n){ const was=i.image_index; i.image_index-=n*Math.floor(i.image_index/n); if(i.image_index!==was) fire(i,'Other_7'); } } }
  snap=L();
  for(const i of snap) if(!i._dead){ i.xprevious=i.x; i.yprevious=i.y; fire(i,'Step_1'); }
  snap=L();
  for(const i of snap) if(!i._dead){ const a=i.alarm; for(let k=0;k<12;k++){ if(a[k]>0){ a[k]--; if(a[k]===0){ a[k]=-1; fire(i,'Alarm_'+k); if(i._dead)break; } } } }
  inputEvents();
  snap=L();
  for(const i of snap) if(!i._dead) fire(i,'Step_0');
  snap=L();
  for(const i of snap) if(!i._dead){
    if(i.gravity){ i._hs+=Math.cos(i.gravity_direction*RAD)*i.gravity; i._vs-=Math.sin(i.gravity_direction*RAD)*i.gravity; i._sp=Math.hypot(i._hs,i._vs); if(i._sp>0)i._dir=(Math.atan2(-i._vs,i._hs)/RAD+360)%360; }
    if(i.friction&&i._sp){ const ns=Math.max(0,i._sp-i.friction); i.speed=ns; }
    i.x+=i._hs; i.y+=i._vs; }
  snap=L();
  for(const i of snap){ if(i._dead) continue; const list=collList(i.object_index);
    if(list.length===0) continue; let bi=null;
    for(const t of list){ for(const j of instances){ if(j._dead||j===i||!matchObj(j,t)) continue; if(bi===null) bi=bboxOf(i); const bj=bboxOf(j);
      if(bi.l<=bj.r&&bi.r>=bj.l&&bi.t<=bj.b&&bi.b>=bj.t){ const po=$X.other; $X.other=j; fire(i,'Collision_'+t); $X.other=po; if(i._dead)break; } } } }
  snap=L();
  for(const i of snap) if(!i._dead) fire(i,'Step_2');
  sweep();
}
// ---- main loop
var running=false;
function boot(){ for(const f of $INIT) f(); startRoom(0); running=true; let last=performance.now(), acc=0;
  function tick(now){ acc+=Math.min(100,now-last); last=now; let n=0;
    while(acc>=1000/60&&n<3){ acc-=1000/60; n++; $B.current_time=now; frameStep(); }
    if(n===3) acc=0; requestAnimationFrame(tick); }
  requestAnimationFrame(tick); }
var frameErrors=0;
function frameStep(){ try{ stepAll(); if(pendingRoom>=0){ const r=pendingRoom; pendingRoom=-1; startRoom(r); } drawFrame(); }
  catch(e){ if(frameErrors++<20) console.error('frame error',e&&e.stack||e); }
  endInput(); frameNo++; }
