// ===== builtin function library =====
function gmStr(v){ if(typeof v==='number'){ if(Number.isInteger(v)) return String(v); return v.toFixed(2).replace(/\.?0+$/,''); }
  if(typeof v==='boolean') return v?'1':'0'; if(v===undefined) return 'undefined'; if(v===null) return 'null'; if(typeof v==='string') return v;
  if(Array.isArray(v)) return '['+v.map(gmStr).join(',')+']'; if(v instanceof Inst) return 'ref instance '+v.$id; try{return JSON.stringify(v);}catch(e){return '[object]';} }
var rngState=(Date.now()^0x5bd1e995)>>>0;
function rnd(){ rngState=(rngState+0x6D2B79F5)>>>0; let t=rngState; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296; }
// GameMaker instance ids are numbers, so max()/min() work on them (e.g. max(instance_place(..),instance_place(..))). Here instances are objects, so compare by creation id.
function gmPick(a,dir){ let hasObj=false; for(let k=0;k<a.length;k++){ const v=a[k]; if(v!==null&&typeof v==='object'){ hasObj=true; break; } }
  if(!hasObj) return dir>0?Math.max.apply(null,a):Math.min.apply(null,a);
  let best=a[0],bv=NaN; for(let k=0;k<a.length;k++){ const v=a[k], n=(v!==null&&typeof v==='object')?v.$id:v; if(bv!==bv||(dir>0?n>bv:n<bv)){ best=v; bv=n; } } return best; }
Object.assign($f,{abs:Math.abs,ceil:Math.ceil,floor:Math.floor,sin:Math.sin,cos:Math.cos,sqrt:Math.sqrt,sign:Math.sign,power:Math.pow,min:function(){ return gmPick(arguments,-1); },max:function(){ return gmPick(arguments,1); },
 round:function(x){ const r=Math.round(x); return Math.abs(x%1)===0.5?2*Math.round(x/2):r; },
 lerp:(a,b,t)=>a+(b-a)*t, clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),
 random:n=>rnd()*n, random_range:(a,b)=>a+rnd()*(b-a), irandom:n=>Math.floor(rnd()*(n+1)), irandom_range:(a,b)=>a+Math.floor(rnd()*(b-a+1)),
 randomize:()=>{ rngState=(Date.now()^(Math.random()*4294967296))>>>0; }, random_set_seed:s=>{ rngState=(s>>>0); },
 choose:function(){ return arguments[Math.floor(rnd()*arguments.length)]; },
 lengthdir_x:(l,d)=>l*Math.cos(d*RAD), lengthdir_y:(l,d)=>-l*Math.sin(d*RAD),
 point_direction:(x1,y1,x2,y2)=>(Math.atan2(y1-y2,x2-x1)/RAD+360)%360, point_distance:(x1,y1,x2,y2)=>Math.hypot(x2-x1,y2-y1),
 point_in_circle:(px,py,cx,cy,r)=>Math.hypot(px-cx,py-cy)<=r, point_in_rectangle:(px,py,x1,y1,x2,y2)=>px>=x1&&px<=x2&&py>=y1&&py<=y2,
 make_colour_rgb:(r,g,b)=>(r&255)|((g&255)<<8)|((b&255)<<16),
 merge_color:(a,b,t)=>{ const f=s=>((a>>s)&255)+(((b>>s)&255)-((a>>s)&255))*t; return (Math.round(f(0))&255)|((Math.round(f(8))&255)<<8)|((Math.round(f(16))&255)<<16); },
 real:v=>typeof v==='number'?v:(parseFloat(v)||0), is_real:v=>typeof v==='number'||typeof v==='boolean', is_numeric:v=>typeof v==='number'||typeof v==='boolean',
 is_string:v=>typeof v==='string', is_bool:v=>typeof v==='boolean', is_array:v=>Array.isArray(v), is_method:v=>typeof v==='function',
 is_struct:v=>typeof v==='object'&&v!==null&&!Array.isArray(v)&&!(v instanceof Inst)&&!(v instanceof DSList)&&!(v instanceof DSMap),
 method:(o,f)=>$bind(o,f.$orig||f), get_timer:()=>performance.now()*1000,
});
$f.make_color_rgb=$f.make_colour_rgb;
Object.assign($f,{string:gmStr,string_length:s=>String(s).length,string_char_at:(s,i)=>String(s).charAt(i-1),
 string_count:(sub,s)=>sub===''?0:String(s).split(sub).length-1, string_delete:(s,p,n)=>String(s).slice(0,p-1)+String(s).slice(p-1+n),
 string_digits:s=>String(s).replace(/\D/g,''), string_lower:s=>String(s).toLowerCase(), string_upper:s=>String(s).toUpperCase(),
 string_ord_at:(s,i)=>String(s).charCodeAt(i-1), string_replace:(s,a,b)=>String(s).replace(a,()=>b), string_replace_all:(s,a,b)=>String(s).split(a).join(b),
 string_starts_with:(s,p)=>String(s).startsWith(p), string_copy:(s,p,n)=>String(s).substr(p-1,n), string_pos:(a,s)=>String(s).indexOf(a)+1,
 string_hash_to_newline:s=>String(s).replace(/\\#/g,'\u0001').replace(/#/g,'\n').replace(/\u0001/g,'#'), chr:c=>String.fromCodePoint(c), ord:s=>String(s).codePointAt(0)||0 });
Object.assign($f,{array_create:(n,v)=>new Array(n).fill(v===undefined?0:v), array_length:a=>a.length, array_length_1d:a=>a.length,
 array_push:function(a){ for(let i=1;i<arguments.length;i++) a.push(arguments[i]); }, array_delete:(a,i,n)=>{ a.splice(i,n===undefined?1:n); },
 array_insert:(a,i,v)=>{ a.splice(i,0,v); }, array_contains:(a,v)=>a.includes(v),
 array_sort:(a,c)=>{ if(typeof c==='function') a.sort(c); else { const asc=c!==false; a.sort((x,y)=>(x<y?-1:x>y?1:0)*(asc?1:-1)); } } });
function DSList(){ this.a=[]; } function DSMap(){ this.m=new Map(); } function DSGrid(w,h){ this.w=w;this.h=h;this.d=new Array(w*h).fill(0); } function DSStack(){ this.a=[]; }
Object.assign($f,{ds_list_create:()=>new DSList(), ds_list_add:function(l){ for(let i=1;i<arguments.length;i++) l.a.push(arguments[i]); }, ds_list_find_value:(l,i)=>l.a[i],
 ds_list_find_index:(l,v)=>l.a.indexOf(v), ds_list_size:l=>l.a.length, ds_list_clear:l=>{ l.a.length=0; }, ds_list_delete:(l,i)=>{ l.a.splice(i,1); },
 ds_list_destroy:()=>{}, ds_list_empty:l=>l.a.length===0, ds_list_insert:(l,i,v)=>{ l.a.splice(i,0,v); },
 ds_list_shuffle:l=>{ for(let i=l.a.length-1;i>0;i--){ const j=Math.floor(rnd()*(i+1)); [l.a[i],l.a[j]]=[l.a[j],l.a[i]]; } },
 ds_list_write:l=>JSON.stringify(l.a), ds_list_read:(l,s)=>{ try{ l.a=JSON.parse(s); }catch(e){} },
 ds_map_create:()=>new DSMap(), ds_map_set:(m,k,v)=>{ m.m.set(k,v); }, ds_map_find_value:(m,k)=>m.m.get(k),
 ds_map_find_first:m=>m.m.keys().next().value, ds_map_find_next:(m,k)=>{ const ks=[...m.m.keys()]; return ks[ks.indexOf(k)+1]; },
 ds_grid_create:(w,h)=>new DSGrid(w,h), ds_grid_get:(g,x,y)=>g.d[y*g.w+x], ds_grid_set:(g,x,y,v)=>{ g.d[y*g.w+x]=v; },
 ds_grid_width:g=>g.w, ds_grid_height:g=>g.h, ds_grid_clear:(g,v)=>g.d.fill(v),
 ds_stack_create:()=>new DSStack(), ds_stack_destroy:()=>{}, ds_stack_push:(s,v)=>{ s.a.push(v); }, ds_stack_pop:s=>s.a.pop(), ds_stack_empty:s=>s.a.length===0 });
function toDS(v){ if(Array.isArray(v)){ const l=new DSList(); l.a=v.map(toDS); return l; } if(v&&typeof v==='object'){ const m=new DSMap(); for(const k of Object.keys(v)) m.m.set(k,toDS(v[k])); return m; } return v; }
function fromDS(v){ if(v instanceof DSList) return v.a.map(fromDS); if(v instanceof DSMap){ const o={}; for(const [k,x] of v.m) o[k]=fromDS(x); return o; } return v; }
Object.assign($f,{json_parse:s=>JSON.parse(s), json_stringify:(o,p)=>JSON.stringify(o,null,p?2:0), json_decode:s=>{ try{ return toDS(JSON.parse(s)); }catch(e){ return -1; } }, json_encode:m=>JSON.stringify(fromDS(m)),
 variable_struct_get:(s,k)=>s[k], variable_struct_set:(s,k,v)=>{ s[k]=v; }, variable_struct_get_names:s=>Object.keys(s),
 variable_instance_get:(i,k)=>i[k], variable_instance_set:(i,k,v)=>{ i[k]=v; }, variable_instance_exists:(i,k)=>k in i,
 variable_instance_get_names:i=>Object.keys(i).filter(k=>k[0]!=='_'&&k[0]!=='$'), variable_global_get:k=>$G[k], variable_global_set:(k,v)=>{ $G[k]=v; } });
function hasMask(j){ const si=j.mask_index>=0?j.mask_index:j.sprite_index; return !!SPR[si]; }
function ovl(a,b){ return a.l<=b.r&&a.r>=b.l&&a.t<=b.b&&a.b>=b.t; }
function firstHit(self,bb,t,notme){ const L=typeof t==='number'?matchList(t):instances, bl=bb.l,br=bb.r,bt=bb.t,bbm=bb.b;
  for(let k=0;k<L.length;k++){ const j=L[k]; if(j._dead||(notme&&j===self)||(L===instances&&!matchObj(j,t))) continue;
    const si=j.mask_index>=0?j.mask_index:j.sprite_index, S=SPR[si]; if(!S) continue;
    const x=j.x,y=j.y,xs=j.image_xscale,ys=j.image_yscale;
    let l=x+(S.bl-S.ox)*xs, r=x+(S.br+1-S.ox)*xs, t2=y+(S.bt-S.oy)*ys, b=y+(S.bb+1-S.oy)*ys;
    if(l>r){const q=l;l=r;r=q;} if(t2>b){const q=t2;t2=b;b=q;} r-=1e-6; b-=1e-6;
    if(bl<=r&&br>=l&&bt<=b&&bbm>=t2) return j; } return null; }
Object.assign($f,{
 instance_exists:t=>{ if(t===undefined||t===-4) return false; for(let k=0;k<instances.length;k++) if(matchObj(instances[k],t)) return true; return false; }, instance_number:t=>typeof t==='number'?matchList(t).length:instances.reduce((n,i)=>n+(matchObj(i,t)?1:0),0),
 instance_find:(t,n)=>{ if(typeof t==='number'){ const l=matchList(t); return n>=0&&n<l.length?l[n]:-4; } let k=0; for(const i of instances) if(matchObj(i,t)){ if(k===n) return i; k++; } return -4; },
 instance_nearest:(x,y,t)=>{ let b=-4,bd=1e36; for(let k=0;k<instances.length;k++){ const i=instances[k]; if(matchObj(i,t)){ const dx=i.x-x,dy=i.y-y,d=dx*dx+dy*dy; if(d<bd){bd=d;b=i;} } } return b; },
 instance_destroy:function(t){ if(t===undefined||t===-1) destroyInst(this); else if(typeof t==='number'){ for(const i of instances.slice()) if(matchObj(i,t)) destroyInst(i); } else destroyInst(t); },
 instance_create_depth:(x,y,d,obj,vars)=>{ const i=new Inst(obj); i.x=x;i.y=y;i.xprevious=x;i.yprevious=y;i.xstart=x;i.ystart=y;i.depth=d; if(vars&&typeof vars==='object') Object.assign(i,vars); instances.push(i); fire(i,'Create_0'); return i; },
 instance_copy:function(perform){ const i=Object.create(Inst.prototype); Object.assign(i,this); i.alarm=this.alarm.slice(); i.id=i; i.$id=nextId++; instances.push(i); if(perform) fire(i,'Create_0'); return i; },
 instance_deactivate_all:function(notme){ const keep=[]; for(const i of instances){ if(notme&&i===this) keep.push(i); else inactive.push(i); } instances=keep; },
 instance_activate_all:()=>{ instances=instances.concat(inactive.filter(i=>!i._dead)); inactive=[]; },
 instance_activate_object:t=>{ const keep=[]; for(const i of inactive){ if(matchObj(i,t)) instances.push(i); else keep.push(i); } inactive=keep; },
 place_meeting:function(x,y,t){ return !!firstHit(this,bboxOf(this,x,y),t,true); }, instance_place:function(x,y,t){ return firstHit(this,bboxOf(this,x,y),t,true)||-4; },
 position_meeting:function(x,y,t){ return !!firstHit(this,{l:x,r:x,t:y,b:y},t,false); }, instance_position:function(x,y,t){ return firstHit(this,{l:x,r:x,t:y,b:y},t,false)||-4; },
 collision_point:function(x,y,t,p,nm){ return firstHit(this,{l:x,r:x,t:y,b:y},t,nm)||-4; },
 collision_rectangle:function(x1,y1,x2,y2,t,p,nm){ return firstHit(this,{l:Math.min(x1,x2),r:Math.max(x1,x2),t:Math.min(y1,y2),b:Math.max(y1,y2)},t,nm)||-4; },
 collision_rectangle_list:function(x1,y1,x2,y2,t,p,nm,list){ const bb={l:Math.min(x1,x2),r:Math.max(x1,x2),t:Math.min(y1,y2),b:Math.max(y1,y2)}; let n=0;
   for(const j of instances){ if(j._dead||(nm&&j===this)||!matchObj(j,t)||!hasMask(j)) continue; if(ovl(bb,bboxOf(j))){ list.a.push(j); n++; } } return n; },
 collision_line:function(x1,y1,x2,y2,t,p,nm){ const n=Math.max(1,Math.ceil(Math.hypot(x2-x1,y2-y1)/2)), dx=x2-x1, dy=y2-y1;
   // Same result as testing a point every ~2px against every instance, but each candidate is tested once (slab test) instead of once per sample point.
   const minX=Math.min(x1,x2),maxX=Math.max(x1,x2),minY=Math.min(y1,y2),maxY=Math.max(y1,y2); let best=null,bestK=Infinity;
   for(const j of instances){ if(j._dead||(nm&&j===this)||!matchObj(j,t)||!hasMask(j)) continue; const b=bboxOf(j);
     if(maxX<b.l||minX>b.r||maxY<b.t||minY>b.b) continue;
     let ul=0,uh=1;
     if(dx===0){ if(x1<b.l||x1>b.r) continue; } else { const a=(b.l-x1)/dx, c=(b.r-x1)/dx; ul=Math.max(ul,Math.min(a,c)); uh=Math.min(uh,Math.max(a,c)); }
     if(dy===0){ if(y1<b.t||y1>b.b) continue; } else { const a=(b.t-y1)/dy, c=(b.b-y1)/dy; ul=Math.max(ul,Math.min(a,c)); uh=Math.min(uh,Math.max(a,c)); }
     if(ul>uh+1e-9) continue;
     const kmax=Math.min(n,Math.ceil(uh*n)+1);
     for(let k=Math.max(0,Math.floor(ul*n)-1);k<=kmax&&k<bestK;k++){ const x=x1+dx*k/n,y=y1+dy*k/n; if(x>=b.l&&x<=b.r&&y>=b.t&&y<=b.b){ best=j; bestK=k; break; } } }
   return best||-4; },
 distance_to_point:function(x,y){ const b=bboxOf(this); return Math.hypot(Math.max(b.l-x,0,x-b.r),Math.max(b.t-y,0,y-b.b)); },
 distance_to_object:function(t){ let best=1e5; const a=bboxOf(this); for(const j of instances){ if(j===this||!matchObj(j,t)) continue; const b=bboxOf(j); best=Math.min(best,Math.hypot(Math.max(a.l-b.r,0,b.l-a.r),Math.max(a.t-b.b,0,b.t-a.b))); } return best; },
 move_towards_point:function(x,y,s){ this.direction=$f.point_direction(this.x,this.y,x,y); this.speed=s; },
 motion_add:function(d,s){ const h=this._hs+Math.cos(d*RAD)*s, v=this._vs-Math.sin(d*RAD)*s; this._hs=h; this._vs=v; this._sp=Math.hypot(h,v); if(this._sp>0) this._dir=(Math.atan2(-v,h)/RAD+360)%360; },
 object_exists:n=>!!OBJ[n], object_get_name:n=>OBJ[n]?OBJ[n].name:'<undefined>', object_get_parent:n=>OBJ[n]?OBJ[n].parent:-1,
 object_is_ancestor:(a,b)=>OBJ[a]?isAnc(OBJ[a].parent,b):false, asset_get_index:n=>ASSET[n]===undefined?-1:ASSET[n],
 event_user:function(n){ fire(this,'Other_'+(10+n)); },
 event_perform:function(type,num){ const nm={0:'Create',1:'Destroy',2:'Alarm',3:'Step',4:'Collision',5:'Keyboard',6:'Mouse',7:'Other',8:'Draw',9:'KeyPress',10:'KeyRelease',12:'CleanUp'}[type]; fire(this,nm+'_'+num); },
 sprite_get_width:s=>SPR[s]?SPR[s].w:0, sprite_get_height:s=>SPR[s]?SPR[s].h:0, sprite_get_number:s=>SPR[s]?SPR[s].frames.length:0, sprite_get_name:s=>SPR[s]?SPR[s].name:'<undefined>',
 sprite_get_xoffset:s=>SPR[s]?SPR[s].ox:0, sprite_get_yoffset:s=>SPR[s]?SPR[s].oy:0, sprite_get_bbox_left:s=>SPR[s].bl, sprite_get_bbox_right:s=>SPR[s].br, sprite_get_bbox_top:s=>SPR[s].bt, sprite_get_bbox_bottom:s=>SPR[s].bb,
 sprite_exists:s=>!!SPR[s], sprite_duplicate:s=>{ SPR.push(JSON.parse(JSON.stringify(SPR[s]))); return SPR.length-1; }, sprite_delete:()=>{}, sprite_replace:()=>{}, sprite_collision_mask:()=>{},
 sprite_set_offset:(s,x,y)=>{ if(SPR[s]){ SPR[s].ox=x; SPR[s].oy=y; } },
 os_get_language:()=>'en', os_is_paused:()=>false, os_powersave_enable:()=>{}, parameter_count:()=>0, parameter_string:()=>'', game_end:()=>{ console.log('game_end'); }, game_restart:()=>location.reload(),
 show_debug_message:function(){ console.log([].slice.call(arguments).map(gmStr).join(' ')); }, show_message_async:s=>{ console.log('message:',s); }, get_string_async:()=>0, http_get:()=>0, url_open:u=>window.open(u),
 network_create_server:()=>-1, network_create_socket:()=>-1, network_connect_async:()=>-1, network_destroy:()=>{}, network_send_packet:()=>0,
 directory_create:()=>{}, directory_destroy:()=>{} });
for(const n of ['vertex_create_buffer','vertex_format_begin','vertex_format_end','vertex_format_add_position_3d','vertex_format_add_colour','vertex_format_add_texcoord','vertex_format_add_normal']) $f[n]=()=>0;
var fsMem={}, fsFind=[], fsFindI=0;
function fsInit(){ for(const k in VFS_INIT) fsMem[k]=VFS_INIT[k]; try{ for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k.startsWith('irule:')) fsMem[k.slice(6)]=localStorage.getItem(k); } }catch(e){} }
function fsSet(p,s){ fsMem[p]=s; try{ localStorage.setItem('irule:'+p,s); }catch(e){ console.warn('save failed',p); } }
$f.file_exists=p=>p in fsMem; $f.file_delete=p=>{ delete fsMem[p]; try{ localStorage.removeItem('irule:'+p); }catch(e){} };
$f.file_find_first=(mask)=>{ const i=mask.lastIndexOf('/'), dir=mask.slice(0,i+1), pat=mask.slice(i+1); const re=new RegExp('^'+pat.replace(/[.+^${}()|[\]\\]/g,'\\$&').replace(/\*/g,'.*')+'$');
  fsFind=Object.keys(fsMem).filter(k=>k.startsWith(dir)&&!k.slice(dir.length).includes('/')&&re.test(k.slice(dir.length))).map(k=>k.slice(dir.length)); fsFindI=0; return fsFind.length?fsFind[fsFindI++]:''; };
$f.file_find_next=()=>fsFindI<fsFind.length?fsFind[fsFindI++]:'';
$f.file_text_open_read=p=>{ const t=fsMem[p]; const lines=t===undefined?[]:t.split(/\r?\n/); if(lines.length&&lines[lines.length-1]==='') lines.pop(); return {lines:lines,i:0}; };
$f.file_text_open_write=p=>({w:true,path:p,buf:''}); $f.file_text_eof=h=>h.i>=h.lines.length; $f.file_text_read_string=h=>h.lines[h.i]||''; $f.file_text_readln=h=>{ h.i++; };
$f.file_text_write_string=(h,s)=>{ h.buf+=s; }; $f.file_text_close=h=>{ if(h&&h.w) fsSet(h.path,h.buf); };
function Buf(size,type){ this.u8=new Uint8Array(Math.max(8,size)); this.pos=0; this.size=type===0?size:0; this.type=type; this.dv=new DataView(this.u8.buffer); }
function bEnsure(b,n){ if(b.pos+n>b.u8.length){ if(b.type===0) throw new Error('buffer overflow'); let l=b.u8.length*2; while(l<b.pos+n) l*=2; const u=new Uint8Array(l); u.set(b.u8); b.u8=u; b.dv=new DataView(u.buffer); } }
function bSize(t){ return {1:1,2:1,3:2,4:2,5:4,6:4,8:4,9:8,10:1,12:8}[t]||0; }
$f.buffer_create=(s,t)=>new Buf(s,t); $f.buffer_delete=()=>{}; $f.buffer_get_size=b=>Math.max(b.size,b.type===0?b.u8.length:0);
$f.buffer_seek=(b,base,off)=>{ b.pos=base===0?off:base===1?b.pos+off:b.size+off; };
$f.buffer_write=(b,t,v)=>{ const enc=new TextEncoder(); if(t===11||t===13){ const u=enc.encode(String(v)); const n=u.length+(t===11?1:0); bEnsure(b,n); b.u8.set(u,b.pos); if(t===11) b.u8[b.pos+u.length]=0; b.pos+=n; }
  else { const n=bSize(t); bEnsure(b,n); const d=b.dv, p=b.pos; ({1:()=>d.setUint8(p,v),2:()=>d.setInt8(p,v),3:()=>d.setUint16(p,v,true),4:()=>d.setInt16(p,v,true),5:()=>d.setUint32(p,v>>>0,true),6:()=>d.setInt32(p,v|0,true),8:()=>d.setFloat32(p,v,true),9:()=>d.setFloat64(p,v,true),10:()=>d.setUint8(p,v?1:0),12:()=>d.setBigUint64(p,BigInt(Math.floor(v)),true)})[t](); b.pos+=n; }
  if(b.pos>b.size) b.size=b.pos; return 0; };
$f.buffer_read=(b,t)=>{ if(t===11){ let e=b.pos; while(e<b.u8.length&&b.u8[e]!==0) e++; const s=new TextDecoder().decode(b.u8.subarray(b.pos,e)); b.pos=e+1; return s; }
  const d=b.dv,p=b.pos; const v=({1:()=>d.getUint8(p),2:()=>d.getInt8(p),3:()=>d.getUint16(p,true),4:()=>d.getInt16(p,true),5:()=>d.getUint32(p,true),6:()=>d.getInt32(p,true),8:()=>d.getFloat32(p,true),9:()=>d.getFloat64(p,true),10:()=>d.getUint8(p)!==0,12:()=>Number(d.getBigUint64(p,true))})[t](); b.pos+=bSize(t); return v; };
function b64(u8){ let s=''; for(let i=0;i<u8.length;i++) s+=String.fromCharCode(u8[i]); return btoa(s); }
$f.buffer_save=(b,p)=>{ fsSet(p,'b64:'+b64(b.u8.subarray(0,b.size))); };
$f.buffer_load=p=>{ const t=fsMem[p]; if(!t||!t.startsWith('b64:')) return -1; const s=atob(t.slice(4)); const b=new Buf(s.length,1); for(let i=0;i<s.length;i++) b.u8[i]=s.charCodeAt(i); b.size=s.length; return b; };
$f.buffer_compress=(b,o,n)=>{ const c=new Buf(n,1); c.u8.set(b.u8.subarray(o,o+n)); c.size=n; return c; }; $f.buffer_decompress=b=>{ const c=new Buf(b.size,1); c.u8.set(b.u8.subarray(0,b.size)); c.size=b.size; return c; };
$f.base64_encode=s=>btoa(unescape(encodeURIComponent(s))); $f.base64_decode=s=>{ try{ return decodeURIComponent(escape(atob(s))); }catch(e){ return ''; } };
