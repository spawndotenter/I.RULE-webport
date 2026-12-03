// ===== graphics, text, surfaces, cameras, input =====
var cv, mainCtx, ctx, appSurf, atlases=[], fontImg, base=[1,0,0,1,0,0], targetStack=[];
var gui={w:1280,h:720}, appSize={w:1280,h:720};
var D={color:16777215,alpha:1,halign:0,valign:0,blend:0,fog:null,filter:'none'};
function mkCanvas(w,h){ const c=document.createElement('canvas'); c.width=Math.max(1,w|0); c.height=Math.max(1,h|0); const x=c.getContext('2d'); x.imageSmoothingEnabled=false; return {canvas:c,ctx:x,w:c.width,h:c.height}; }
function css(c){ return 'rgb('+(c&255)+','+((c>>8)&255)+','+((c>>16)&255)+')'; }
function applyBase(){ ctx.setTransform(base[0],base[1],base[2],base[3],base[4],base[5]); }
function setTarget(c,b){ ctx=c; base=b; applyBase(); ctx.imageSmoothingEnabled=false; }
var variantCache=new Map();
function variant(img,sx,sy,w,h,col,silhouette,key){ let v=variantCache.get(key); if(v) return v; if(variantCache.size>6000) variantCache.clear();
  const c=mkCanvas(w,h), x=c.ctx; x.drawImage(img,sx,sy,w,h,0,0,w,h);
  if(silhouette){ x.globalCompositeOperation='source-in'; x.fillStyle=css(col); x.fillRect(0,0,w,h); }
  else { x.globalCompositeOperation='multiply'; x.fillStyle=css(col); x.fillRect(0,0,w,h); x.globalCompositeOperation='destination-in'; x.drawImage(img,sx,sy,w,h,0,0,w,h); }
  variantCache.set(key,c.canvas); return c.canvas; }
function blendOp(){ return D.blend===1?'lighter':'source-over'; }
function drawSprite(spr,sub,x,y,xs,ys,rot,col,alpha){
  const S=SPR[spr]; if(!S||!S.frames.length) return; const n=S.frames.length; let fi=Math.floor(sub)%n; if(fi<0) fi+=n;
  const f=S.frames[fi]; let img=atlases[f[0]]; if(!img) return; let sx=f[1],sy=f[2],w=f[3],h=f[4];
  if(w<=0||h<=0) return;
  const fog=D.fog; if(fog!==null){ img=variant(img,sx,sy,w,h,fog,true,'f'+spr+'|'+fi+'|'+fog); sx=0;sy=0; }
  else if(col!==16777215){ img=variant(img,sx,sy,w,h,col,false,'t'+spr+'|'+fi+'|'+col); sx=0;sy=0; }
  const ga=alpha<0?0:alpha>1?1:alpha, bo=D.blend===1?'lighter':'source-over', fl=D.filter, c=ctx;
  if(c.globalAlpha!==ga) c.globalAlpha=ga; if(c.globalCompositeOperation!==bo) c.globalCompositeOperation=bo; if(c.filter!==fl) c.filter=fl;
  if(rot===0&&xs===1&&ys===1){ c.drawImage(img,sx,sy,w,h,Math.round(x-S.ox+f[5]),Math.round(y-S.oy+f[6]),w,h); }
  else { c.save(); c.translate(x,y); if(rot) c.rotate(-rot*RAD); c.scale(xs,ys); c.drawImage(img,sx,sy,w,h,f[5]-S.ox,f[6]-S.oy,w,h); c.restore(); }
  if(ga!==1) c.globalAlpha=1; if(bo!=='source-over') c.globalCompositeOperation='source-over'; if(fl!=='none') c.filter='none'; }
$f.draw_sprite=function(s,i,x,y){ drawSprite(s,i,x,y,1,1,0,16777215,D.alpha); };
$f.draw_sprite_ext=function(s,i,x,y,xs,ys,r,c,a){ drawSprite(s,i,x,y,xs,ys,r,c,a); };
$f.draw_self=function(){ drawSprite(this.sprite_index,this.image_index,this.x,this.y,this.image_xscale,this.image_yscale,this.image_angle,this.image_blend,this.image_alpha); };
$f.draw_set_color=$f.draw_set_colour=function(c){ D.color=c; }; $f.draw_get_color=function(){ return D.color; };
$f.draw_set_alpha=function(a){ D.alpha=a; }; $f.draw_get_alpha=function(){ return D.alpha; };
$f.draw_set_halign=function(h){ D.halign=h; }; $f.draw_get_halign=function(){ return D.halign; };
$f.draw_set_valign=function(v){ D.valign=v; }; $f.draw_get_valign=function(){ return D.valign; };
$f.draw_set_font=function(){};
$f.gpu_set_blendmode=function(b){ D.blend=b; };
$f.gpu_set_fog=function(on,col){ D.fog=on?col:null; };
$f.shader_is_compiled=function(){ return true; };
$f.shader_set=function(sh){ const n=(ASSETNAME[sh]||''); D.filter=sh===SHADER_BW?'grayscale(1)':sh===SHADER_NEGA?'invert(1)':'none'; };
$f.shader_reset=function(){ D.filter='none'; };
var SHADER_BW=0, SHADER_NEGA=1, ASSETNAME={};
$f.draw_clear=function(c){ ctx.save(); ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=1; ctx.fillStyle=css(c); ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height); ctx.restore(); };
$f.draw_rectangle=function(x1,y1,x2,y2,outline){ ctx.globalAlpha=D.alpha; ctx.globalCompositeOperation=blendOp(); const c=css(D.color);
  if(outline){ ctx.strokeStyle=c; ctx.lineWidth=1; ctx.strokeRect(Math.min(x1,x2)+.5,Math.min(y1,y2)+.5,Math.abs(x2-x1),Math.abs(y2-y1)); }
  else { ctx.fillStyle=c; ctx.fillRect(Math.min(x1,x2),Math.min(y1,y2),Math.abs(x2-x1)+1,Math.abs(y2-y1)+1); } ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over'; };
$f.draw_circle=function(x,y,r,outline){ ctx.globalAlpha=D.alpha; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); if(outline){ctx.strokeStyle=css(D.color);ctx.stroke();} else {ctx.fillStyle=css(D.color);ctx.fill();} ctx.globalAlpha=1; };
$f.draw_line_width=function(x1,y1,x2,y2,w){ ctx.globalAlpha=D.alpha; ctx.strokeStyle=css(D.color); ctx.lineWidth=w; ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke(); ctx.globalAlpha=1; };
// ---- text (bitmap heart_font)
function str2(s){ return $f.string.call(null,s); }
function lineWidth(l){ let w=0; for(const ch of l){ const g=FONT.g[ch.codePointAt(0)]; if(g) w+=g[4]; } return w; }
function textLines(s){ return String(s).split(/\r\n|\n|\r/); }
$f.string_width=function(s){ let m=0; for(const l of textLines(s)) m=Math.max(m,lineWidth(l)); return m; };
$f.string_height=function(s){ return textLines(s).length*FONT.line; };
function drawText(x,y,s,xs,ys,rot){ s=String(s); const lines=textLines(s); const th=lines.length*FONT.line;
  ctx.globalAlpha=D.alpha; ctx.globalCompositeOperation=blendOp(); ctx.filter=D.filter; ctx.save(); ctx.translate(x,y); if(rot) ctx.rotate(-rot*RAD); ctx.scale(xs,ys);
  const col=D.fog!==null?D.fog:D.color; let img=fontImg, sx0=0, sy0=0;
  if(col!==16777215) img=variant(fontImg,0,0,fontImg.width,fontImg.height,col,D.fog!==null,'font'+col+(D.fog!==null?'s':''));
  let oy=D.valign===1?-th/2:D.valign===2?-th:0;
  for(const l of lines){ const lw=lineWidth(l); let cx=D.halign===1?-lw/2:D.halign===2?-lw:0;
    for(const ch of l){ const g=FONT.g[ch.codePointAt(0)]; if(!g) continue; if(g[2]>0&&g[3]>0) ctx.drawImage(img,g[0],g[1],g[2],g[3],Math.round(cx+g[5]),Math.round(oy),g[2],g[3]); cx+=g[4]; }
    oy+=FONT.line; }
  ctx.restore(); ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over'; ctx.filter='none'; }
$f.draw_text=function(x,y,s){ drawText(x,y,s,1,1,0); };
$f.draw_text_nt=$f.draw_text;
$f.draw_text_transformed=function(x,y,s,xs,ys,a){ drawText(x,y,s,xs,ys,a); };
$f.draw_text_shadow=function(x,y,s){ const c=D.color; D.color=0; drawText(x+1,y+1,s,1,1,0); D.color=c; drawText(x,y,s,1,1,0); };
$f.fancy_text=function(){};
// ---- surfaces
$f.surface_create=function(w,h){ const s=mkCanvas(w,h); s.surf=true; return s; };
$f.surface_exists=function(s){ return !!(s&&s.canvas); };
$f.surface_free=function(s){ if(s&&s.canvas&&s!==appSurf){ s.canvas.width=1; s.canvas.height=1; s.canvas=null; } };
$f.surface_resize=function(s,w,h){ if(s===appSurf){ appSize.w=w|0; appSize.h=h|0; } else if(s&&s.canvas){ s.canvas.width=w; s.canvas.height=h; s.w=w; s.h=h; } };
$f.surface_set_target=function(s){ targetStack.push({ctx:ctx,base:base}); setTarget(s.ctx,[1,0,0,1,0,0]); };
$f.surface_reset_target=function(){ const t=targetStack.pop(); if(t) setTarget(t.ctx,t.base); };
$f.surface_save=function(){};
$f.draw_surface_ext=function(s,x,y,xs,ys,rot,col,a){ if(!s||!s.canvas) return; ctx.globalAlpha=a; ctx.save(); ctx.translate(x,y); if(rot) ctx.rotate(-rot*RAD); ctx.scale(xs,ys);
  let im=s.canvas; if(col!==16777215){ ctx.drawImage(im,0,0); ctx.globalCompositeOperation='multiply'; ctx.fillStyle=css(col); ctx.fillRect(0,0,s.w,s.h); ctx.globalCompositeOperation='source-over'; } else ctx.drawImage(im,0,0);
  ctx.restore(); ctx.globalAlpha=1; };
$f.draw_surface=function(s,x,y){ $f.draw_surface_ext(s,x,y,1,1,0,16777215,1); };
// ---- cameras / views / window
var cams=[], viewCamArr=[-1], viewVis=[true];
$B.view_camera=viewCamArr; $B.view_enabled=true; $B.view_visible=viewVis; $B.application_surface=null; $B.os_type=0; $B.os_version=0; $B.display_aa=0;
$B.mouse_x=0; $B.mouse_y=0; $B.current_time=0; $B.delta_time=16667; $B.view_current=0; $B.keyboard_string=''; $B.keyboard_key=0; $B.keyboard_lastkey=0; $B.mouse_lastbutton=0; $B.async_load=null;
$f.camera_create_view=function(x,y,w,h){ cams.push({x:x,y:y,w:w,h:h,ang:0,bx:0,by:0,sx:0,sy:0,tgt:-1}); return cams.length-1; };
$f.camera_create=function(){ return $f.camera_create_view(0,0,640,360); };
$f.camera_destroy=function(){};
const CG=(n,k)=>{ $f['camera_get_view_'+n]=function(c){ return cams[c]?cams[c][k]:0; }; };
CG('x','x');CG('y','y');CG('width','w');CG('height','h');CG('angle','ang');CG('border_x','bx');CG('border_y','by');CG('speed_x','sx');CG('speed_y','sy');CG('target','tgt');
$f.camera_set_view_pos=function(c,x,y){ if(cams[c]){cams[c].x=x;cams[c].y=y;} };
$f.camera_set_view_size=function(c,w,h){ if(cams[c]){cams[c].w=w;cams[c].h=h;} };
$f.camera_set_view_angle=function(c,a){ if(cams[c]) cams[c].ang=a; };
$f.camera_set_view_border=function(c,x,y){ if(cams[c]){cams[c].bx=x;cams[c].by=y;} };
$f.camera_set_view_speed=function(c,x,y){ if(cams[c]){cams[c].sx=x;cams[c].sy=y;} };
$f.camera_set_view_target=function(c,t){ if(cams[c]) cams[c].tgt=t; };
$f.view_get_camera=function(v){ return viewCamArr[v]; }; $f.view_set_camera=function(v,c){ viewCamArr[v]=c; };
$f.room_get_camera=function(){ return viewCamArr[0]; }; $f.room_set_camera=function(){}; $f.room_set_viewport=function(){};
$f.view_get_visible=function(v){ return viewVis[v]; }; $f.view_set_visible=function(v,b){ viewVis[v]=b; };
for(const n of ['wport','hport','xport','yport','surface_id']){ $f['view_get_'+n]=function(){ return 0; }; $f['view_set_'+n]=function(){}; }
$f.display_set_gui_size=function(w,h){ gui.w=w|0; gui.h=h|0; resizeMain(); };
$f.display_get_gui_width=function(){ return gui.w; }; $f.display_get_gui_height=function(){ return gui.h; };
$f.display_reset=function(){}; $f.layer_force_draw_depth=function(){};
$f.window_get_width=function(){ return window.innerWidth; }; $f.window_get_height=function(){ return window.innerHeight; };
$f.window_set_min_width=$f.window_set_min_height=$f.window_set_caption=$f.window_set_fullscreen=$f.window_has_focus=function(){ return true; };
$f.window_get_fullscreen=function(){ return !!document.fullscreenElement; };
$f.window_set_cursor=function(c){ if(cv) cv.style.cursor=c===-1?'none':'default'; };
function resizeMain(){ if(!cv) return; if(cv.width!==gui.w||cv.height!==gui.h){ cv.width=gui.w; cv.height=gui.h; mainCtx.imageSmoothingEnabled=false; } }
// ---- frame
function drawFrame(){
  if(appSurf.w!==appSize.w||appSurf.h!==appSize.h){ appSurf.canvas.width=appSize.w; appSurf.canvas.height=appSize.h; appSurf.w=appSize.w; appSurf.h=appSize.h; }
  appSurf.ctx.imageSmoothingEnabled=false; $B.application_surface=appSurf;
  const cam=cams[viewCamArr[0]]||{x:0,y:0,w:$B.room_width,h:$B.room_height}; const sx=appSurf.w/cam.w, sy=appSurf.h/cam.h;
  setTarget(appSurf.ctx,[1,0,0,1,0,0]); $f.draw_clear(0); setTarget(appSurf.ctx,[sx,0,0,sy,-cam.x*sx,-cam.y*sy]);
  D.alpha=1; D.color=16777215; D.fog=null; D.blend=0; D.filter='none';
  const list=instances.filter(i=>!i._dead&&i.visible).sort((a,b)=>b.depth-a.depth);
  for(const i of list){ if(i._dead) continue; const e=findEv(i.object_index,'Draw_0'); if(e) e.call(i); else if(i.sprite_index>=0) $f.draw_self.call(i); }
  setTarget(mainCtx,[1,0,0,1,0,0]); mainCtx.setTransform(1,0,0,1,0,0); mainCtx.fillStyle='#000'; mainCtx.fillRect(0,0,cv.width,cv.height);
  mainCtx.drawImage(appSurf.canvas,0,0,appSurf.w,appSurf.h,0,0,cv.width,cv.height);
  setTarget(mainCtx,[cv.width/gui.w,0,0,cv.height/gui.h,0,0]);
  D.alpha=1; D.color=16777215; D.fog=null; D.blend=0; D.filter='none';
  for(const i of list){ if(i._dead) continue; const e=findEv(i.object_index,'Draw_64'); if(e) e.call(i); }
  D.fog=null; D.blend=0; D.filter='none'; }
// ---- input
var keysDown=new Set(), keysPressed=new Set(), keysReleased=new Set(), mDown=[0,0,0,0], mPressed=[0,0,0,0], mReleased=[0,0,0,0], mouseRaw={x:0,y:0}, wheel=0, typed='';
function initInput(){
  window.addEventListener('keydown',e=>{ if(!e.repeat){ keysDown.add(e.keyCode); keysPressed.add(e.keyCode); } $B.keyboard_lastkey=e.keyCode; $B.keyboard_key=e.keyCode;
    if(e.key.length===1) $B.keyboard_string+=e.key; else if(e.keyCode===8) $B.keyboard_string=$B.keyboard_string.slice(0,-1);
    if([32,37,38,39,40,8,9].includes(e.keyCode)) e.preventDefault(); });
  window.addEventListener('keyup',e=>{ keysDown.delete(e.keyCode); keysReleased.add(e.keyCode); });
  cv.addEventListener('mousemove',e=>{ const r=cv.getBoundingClientRect(); mouseRaw.x=(e.clientX-r.left)/r.width; mouseRaw.y=(e.clientY-r.top)/r.height; });
  cv.addEventListener('mousedown',e=>{ const b=e.button===0?1:e.button===2?2:3; mDown[b]=1; mPressed[b]=1; $B.mouse_lastbutton=b; e.preventDefault(); });
  window.addEventListener('mouseup',e=>{ const b=e.button===0?1:e.button===2?2:3; mDown[b]=0; mReleased[b]=1; });
  cv.addEventListener('contextmenu',e=>e.preventDefault());
  cv.addEventListener('wheel',e=>{ wheel=e.deltaY<0?1:-1; e.preventDefault(); },{passive:false});
}
function guiMouse(){ return {x:mouseRaw.x*gui.w, y:mouseRaw.y*gui.h}; }
function updateMouse(){ const cam=cams[viewCamArr[0]]||{x:0,y:0,w:640,h:360}; $B.mouse_x=cam.x+mouseRaw.x*cam.w; $B.mouse_y=cam.y+mouseRaw.y*cam.h; }
function inputEvents(){ updateMouse();
  for(const i of instances.slice()){ if(i._dead) continue;
    for(const k of keysPressed) fire(i,'KeyPress_'+k); for(const k of keysReleased) fire(i,'KeyRelease_'+k); for(const k of keysDown) fire(i,'Keyboard_'+k);
    if(wheel>0) fire(i,'Mouse_60'); if(wheel<0) fire(i,'Mouse_61');
    for(let b=1;b<=3;b++){ if(mDown[b]) fire(i,'Mouse_'+(49+b)); if(mPressed[b]) fire(i,'Mouse_'+(52+b)); if(mReleased[b]) fire(i,'Mouse_'+(55+b)); }
    const bb=bboxOf(i), inside=$B.mouse_x>=bb.l&&$B.mouse_x<=bb.r&&$B.mouse_y>=bb.t&&$B.mouse_y<=bb.b&&(i.sprite_index>=0||i.mask_index>=0);
    if(inside){ for(let b=1;b<=3;b++){ if(mDown[b]) fire(i,'Mouse_'+(b-1)); if(mPressed[b]) fire(i,'Mouse_'+(b+3)); if(mReleased[b]) fire(i,'Mouse_'+(b+6)); } if(!i._mIn){ i._mIn=true; fire(i,'Mouse_10'); } }
    else if(i._mIn){ i._mIn=false; fire(i,'Mouse_11'); } } }
function endInput(){ keysPressed.clear(); keysReleased.clear(); mPressed.fill(0); mReleased.fill(0); wheel=0; }
$f.keyboard_check=function(k){ if(k===1) return keysDown.size>0; if(k===16) return keysDown.has(16); return keysDown.has(k)||(k===160&&keysDown.has(16))||(k===162&&keysDown.has(17)); };
$f.keyboard_check_pressed=function(k){ return k===1?keysPressed.size>0:keysPressed.has(k); };
$f.keyboard_check_released=function(k){ return k===1?keysReleased.size>0:keysReleased.has(k); };
$f.mouse_check_button=function(b){ return b===-1?!!(mDown[1]||mDown[2]||mDown[3]):!!mDown[b]; };
$f.mouse_check_button_pressed=function(b){ return b===-1?!!(mPressed[1]||mPressed[2]||mPressed[3]):!!mPressed[b]; };
$f.mouse_check_button_released=function(b){ return b===-1?!!(mReleased[1]||mReleased[2]||mReleased[3]):!!mReleased[b]; };
$f.device_mouse_check_button=function(d,b){ return $f.mouse_check_button(b); }; $f.device_mouse_check_button_pressed=function(d,b){ return $f.mouse_check_button_pressed(b); }; $f.device_mouse_check_button_released=function(d,b){ return $f.mouse_check_button_released(b); };
$f.device_mouse_x=function(){ return $B.mouse_x; }; $f.device_mouse_y=function(){ return $B.mouse_y; };
$f.device_mouse_x_to_gui=function(){ return guiMouse().x; }; $f.device_mouse_y_to_gui=function(){ return guiMouse().y; };
$f.mouse_wheel_up=function(){ return wheel>0; }; $f.mouse_wheel_down=function(){ return wheel<0; };
$f.gamepad_button_check_pressed=$f.input_gamepad_check=$f.input_gamepad_check_pressed=$f.input_gamepad_check_released=$f.scr_gamepad_anykey=function(){ return false; };
$f.device_get_tilt_y=function(){ return 0; }; $f.keyboard_virtual_hide=$f.scrShowVirtualKeyboard=function(){}; $f.keyboard_virtual_status=function(){ return false; };
$f.clipboard_get_text=function(){ return ''; };
