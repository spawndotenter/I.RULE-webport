// ===== port additions: "Ported by Spawndotenter" social button (3rd, above the X button) =====
(function(){
  var orig=$F.scr_draw_social_buttons, spawnHover=false;
  $F.scr_draw_social_buttons=function(){
    orig.call(this);
    var s0=this, rh=$B.room_height;
    var pressed=$G.is_mobile_val?$f.mouse_check_button_released.call(s0,1):$f.mouse_check_button_pressed.call(s0,1);
    var over=$G.cursorx>0&&$G.cursorx<32&&$G.cursory>(rh-96)&&$G.cursory<(rh-64), frame=0;
    if(over){
      if(!spawnHover){ spawnHover=true; $F.s_play.call(s0,100,0.8,1); }
      frame=1;
      if(pressed&&$G.gameendtimer==0&&$G.gamestarttimer==0){ $F.s_play.call(s0,196,1,1); $f.url_open.call(s0,"https://discord.gg/f2pAnEb7Gm"); }
      $F.text.call(s0,$B.room_width/2,rh-13,"Ported by Spawndotenter",8421504,1);
    } else spawnHover=false;
    $f.draw_sprite_ext.call(s0,ASSET.ui_spawn_button,frame,0,rh-96,1,1,0,16777215,1);
  };
})();

// ===== port addition: "100% Completion" button on the File Select screen (menu_mode 8) =====
function unlockAllForSlot(self, slot){
  var sS='irule'+slot+'.dat', set=function(k){ $F.json_write.call(self,k,true); };
  $F.json_open.call(self,sS);
  for(var i=6;i<$G.ingameBabies;i++) set('unlockedbabydescription'+i);
  for(var i=2;i<$G.ingameMonsters;i++) set('unlockedenemydescription'+i);
  for(var i=0;i<$G.ingameItems1;i++) set('unlockeditem1description'+i);
  for(var i=0;i<$G.ingameItems2;i++) set('unlockeditem2description'+i);
  for(var i=0;i<$G.ingameActives;i++) set('unlockeditemActivedescription'+i);
  var total=$G.ingameBabyUnlocks+$G.ingameItem1Unlocks+$G.ingameItem2Unlocks;
  for(var u=0;u<total;u++){ var n=$F.checkAchievementNumber.call(self,u);
    if(n<1000) set('unlockedbaby'+n); else if(n<10000) set('unlockedItem1_'+(n-1000)); else set('unlockedItem2_'+(n-10000)); }
  set('hardmodeUnlocked'); set('challengesUnlocked');
  for(var c=1;c<=$G.ingameChallenges;c++) set('challengeCompleted'+c);
  $F.json_close.call(self);
  $F.load_progress.call(self,slot);   // refresh in-memory unlocks + the % shown on the file cards
}
(function(){
  var oi=ASSET.o_overgame, orig=EV[oi]['Draw_0'], hov=false, armed=0, doneT=0;
  EV[oi]['Draw_0']=function(){
    orig.call(this);
    if(this.menu_mode!==8) { armed=0; hov=false; return; }
    var s0=this, xx=$B.room_width/2, yy=272, slot=$G.fState;
    var pressed=$G.is_mobile_val?$f.mouse_check_button_released.call(s0,1):$f.mouse_check_button_pressed.call(s0,1);
    var over=$G.cursorx>xx-110&&$G.cursorx<xx+110&&$G.cursory>yy-10&&$G.cursory<yy+11, col=16777215, label="100% Completion";
    if(armed>0){ armed--; label="Click again to confirm (File "+slot+")"; col=4235007; }
    else if(doneT>0){ doneT--; label="File "+slot+" is now 100%!"; col=8454016; }
    if(over){
      if(!hov){ hov=true; $F.s_play.call(s0,ASSET.snd_blip,1,1); }
      if(col===16777215) col=65535;
      if(pressed&&$G.gameendtimer==0&&$G.gamestarttimer==0){
        if(armed>0 && armed<170){ unlockAllForSlot(s0,slot); armed=0; doneT=150; $F.s_play.call(s0,ASSET.s_achievement,1,1); }
        else if(doneT<=0){ armed=180; $F.s_play.call(s0,ASSET.s_scroll_up,1,1); }
      }
    } else hov=false;
    $F.text.call(s0,xx,yy,label,col,1);
  };
})();

// ===== port addition: version text (bottom right) links to the itch.io page =====
var verHover=false;
$F.__verCol=function(){ return verHover?65535:16777215; };
(function(){
  var orig=$F.scr_draw_social_buttons, snd=false;
  $F.scr_draw_social_buttons=function(){
    orig.call(this);
    var s0=this, rw=$B.room_width, rh=$B.room_height;
    if(s0.version_visible!==undefined&&!$t(s0.version_visible)){ verHover=false; snd=false; return; }
    var w=$f.string_width.call(s0,$G.version), cx=$G.cursorx, cy=$G.cursory;
    verHover=cx>=rw-8-w-4&&cx<=rw-4&&cy>=rh-26&&cy<=rh-4;
    if(verHover){
      if(!snd){ snd=true; $F.s_play.call(s0,100,0.8,1); }
      var pressed=$G.is_mobile_val?$f.mouse_check_button_released.call(s0,1):$f.mouse_check_button_pressed.call(s0,1);
      if(pressed&&$G.gameendtimer==0&&$G.gamestarttimer==0){ $F.s_play.call(s0,196,1,1); $f.url_open.call(s0,"https://doctorhummer.itch.io/irule"); }
      $F.text.call(s0,rw/2,rh-13,"Itch.io page",8421504,1);
    } else snd=false;
  };
})();

// ===== port addition: main-menu "Download" button -> saves I-RULE-Webport.zip (sits next to index.html in the repo) =====
$F.__portDownload=function(){
  var a=document.createElement('a');
  a.href='I-RULE-Webport.zip'; a.download='I-RULE-Webport.zip'; a.style.display='none';
  document.body.appendChild(a); a.click();
  setTimeout(function(){ if(a.parentNode) a.parentNode.removeChild(a); },1000);
};

// ===== port addition: "Trackpad Friendly" setting (auto-collect sun/hearts when cursor is near) =====
(function(){
  var oldLoad=$F.load_data_global;
  $F.load_data_global=function(k,d){ if(k==='trackpadFriendly'&&d===undefined) d=true; return oldLoad.call(this,k,d); };
  var oldUpd=$F.scr_options_update;
  $F.scr_options_update=function(){
    var r=oldUpd.apply(this,arguments);
    $G.trackpadFriendly=$F.load_data_global.call(this,'trackpadFriendly',true);
    $G.devMode=!!$F.load_data_global.call(this,'devMode',false);
    return r;
  };
  var oi=ASSET.o_pickup, orig=EV[oi]['Step_0'];
  EV[oi]['Step_0']=function(){
    orig.call(this);
    var s=this;
    if((s.pickup_type!==0&&s.pickup_type!==1)||s.toBrazil||$G.is_mobile_val) return;
    if($G.trackpadFriendly===false||$G.trackpadFriendly===0) return;
    var l=s.bbox_left, r=s.bbox_right, t=s.bbox_top, b=s.bbox_bottom;
    var hw=(r-l), hh=(b-t);                       // 2x the hitbox: half-extent = full hitbox size
    var cx=(l+r)/2, cy=(t+b)/2, mx=$G.cursorx, my=$G.cursory;
    if(mx>=cx-hw&&mx<=cx+hw&&my>=cy-hh&&my<=cy+hh){
      if(s.pickup_type===1){ var e=$F.instance_create.call(s,s.x,s.y,105); e.sprite_index=194; e.image_xscale=1.2; e.image_yscale=1.2; }
      $F.s_play.call(s,s.pickup_sound,0.8,1);
      s.toBrazil=true;
    }
  };
})();

// ===== port addition: fixed 16:9 game area (letterboxed) so layout/hitboxes never change with window shape =====
$f.window_get_width=function(){ return 1280; };
$f.window_get_height=function(){ return 720; };


// ===== port addition: "Dev Mode" setting (Game settings, off by default) =====
// Shows an alive-enemy counter (bottom-left). Click the counter to list each alive enemy (id, name, position, hp).
(function(){
  var ctrl=ASSET.o_control, orig=EV[ctrl]['Draw_64'], show=false, SC=1.5;
  function alive(){
    var out=[]; for(var k=0;k<instances.length;k++){ var i=instances[k]; if(i&&!i._dead&&matchObj(i,81)) out.push(i); }
    return out;
  }
  EV[ctrl]['Draw_64']=function(){
    orig.call(this);
    if(!$G.devMode){ show=false; return; }
    var s=this, list=alive(), RW=$B.room_width, RH=$B.room_height, GW=$f.display_get_gui_width.call(s), GH=$f.display_get_gui_height.call(s), k=GW/RW;
    var label='Enemies: '+list.length+(show?' [-]':' [+]');
    var x=8, y=GH-30, tw=$f.string_width.call(s,label)*SC, lh=18;
    if($f.mouse_check_button_pressed.call(s,1)){
      var cx=$G.cursorx*k, cy=$G.cursory*k;
      if(cx>=x-4&&cx<=x+tw+4&&cy>=y-4&&cy<=y+lh) show=!show;
    }
    $f.draw_set_halign.call(s,0);
    $F.text.call(s,x,y,label,65535,1,SC);
    if(show){
      var max=Math.min(list.length,16), rows=max+(list.length>max?1:0), top=y-16-rows*lh;
      for(var n=0;n<max;n++){
        var e=list[n], name=(OBJ[e.object_index]&&OBJ[e.object_index].name)||('obj'+e.object_index);
        var off=(e.x>RW||e.x<0||e.y>RH||e.y<0)?' OFFSCREEN':'';
        $F.text.call(s,x,top+n*lh,'#'+(e.$id!==undefined?e.$id:e.id)+' '+name+' ('+(e.x|0)+','+(e.y|0)+') hp '+(e.hp|0)+(e.charmed===1?' charmed':'')+off,off?4227327:16777215,1,SC);
      }
      if(list.length>max) $F.text.call(s,x,top+max*lh,'+'+(list.length-max)+' more',8421504,1,SC);
    }
    $f.draw_set_halign.call(s,1);
  };
})();

// ===== port fix: enemies freezing off-screen (win trophy never appears) =====
// check_pushed decays `pushed` by *0.75 every step and never reaches exactly 0 (it bottoms out at ~1e-323).
// GameMaker's `==` treats values within ~1e-5 as equal, so `pushed == 0` was true in the original; in JS it is false forever,
// which froze o_squirt (and any enemy gated on pushed == 0) at the right edge of the screen. Snap tiny values to 0.
(function(){
  var orig=$F.check_pushed;
  $F.check_pushed=function(){
    var r=orig.apply(this,arguments);
    if(this.pushed>0&&this.pushed<0.00001){ this.pushed=0; if(this.speed>0&&this.speed<0.0001) this.speed=0; }
    return r;
  };
})();

// ===== port fix: off-screen tiles softlocking the final flag =====
// o_hardy / o_squirt park sorbet / iceberg(safe) / poop tiles just past the right edge (x > room_width). Some of them hold an enemy and
// some count towards evil_tiles() (golden poop never breaks by itself), and the player can't reach any of them. On the final flag,
// once every other hostile enemy is dead, break ALL off-screen tiles in one go so each releases its enemy (the win check then waits for those).
(function(){
  var oi=ASSET.o_tile, orig=EV[oi]['Step_0'];
  EV[oi]['Step_0']=function(){
    orig.call(this);
    var s=this;
    if(s.dead||s.x<$B.room_width) return;
    var c=$oi(15);
    if(!c||c.totalwaves!==$G.maxwaves||c.level_finished||$G.gameover) return;
    if($F.charmed_enemies.call(s,-1,0)>0) return;
    var all=$with(s,oi);
    for(var k=0;k<all.length;k++){ var t=all[k]; if(!t.dead&&t.x>=$B.room_width) $F.hit_tile.call(t,2000,-1); }
  };
  evCache2.length=0;
})();

// ===== port addition: "Keybinds" settings category (above Audio) =====
var KB_DEFS=[ // id, label, default key code, description
 ["active","Active item",69,null],["shovel","Shovel",81,null],["speedup","Speed up",32,null],
 ["slowdown","Slow down",83,"Slow down is gained from the Stopwatch"],["pause","Pause",27,null],
 ["slot1","Slot 1",49,null],["slot2","Slot 2",50,null],["slot3","Slot 3",51,null],["slot4","Slot 4",52,null],
 ["slot5","Slot 5",53,"Slot 5 is gained with the Schoolbag or Friendly Ball"],
 ["slot6","Slot 6",54,"Slot 6 is gained when you have both Slot 5 items"]];
var KB_CACHE={};
function kbDef(id){ for(var i=0;i<KB_DEFS.length;i++) if(KB_DEFS[i][0]===id) return KB_DEFS[i]; return null; }
$F.__kbGet=function(id){
  if(id in KB_CACHE) return KB_CACHE[id];
  var d=kbDef(id); if(!d) return -1;
  var v=$F.load_data_global.call($G,'kb_'+id,d[2]); v=(typeof v==='number')?v:d[2];
  return KB_CACHE[id]=v; };
$F.__kbSet=function(id,v){ KB_CACHE[id]=v; $F.save_data_global.call($G,'kb_'+id,v); };
$F.__kbWait=function(){ var o=$oi(59); return !!(o&&o.await_input); };
$F.__kbHit=function(id){
  if($F.__kbWait()) return false;
  var c=$F.__kbGet(id); if(c<0) return false;
  return c<=3?!!$f.mouse_check_button_pressed.call(this,c):!!$f.keyboard_check_pressed.call(this,c); };
$F.__kbNumOk=function(){ return !(this.await_input||this.__kbFrame===frameNo); };
function kbName(c){
  if(c<0) return "(Click to set)";
  var n=$F.scr_key_name.call($G,c); if(n!=="??") return n;
  var m={8:"BACKSPACE",20:"CAPS",33:"PAGE UP",34:"PAGE DOWN",36:"HOME",45:"INSERT",91:"WIN",186:";",187:"=",188:",",189:"-",190:".",191:"/",219:"[",220:"\\",221:"]",222:"'",106:"NUM *",107:"NUM +",109:"NUM -",110:"NUM .",111:"NUM /"};
  if(m[c]) return m[c];
  if(c>=96&&c<=105) return "NUM "+(c-96);
  return "KEY "+c; }
$F.__kbElements=function(){
  var out=[];
  KB_DEFS.forEach(function(d){
    var id=d[0];
    out.push({type:"keybind",name:d[1],key:"kb_"+id,description:d[3]||"Click to set a bind. Press Esc to unbind",
      value_get:function(){ return kbName($F.__kbGet(id)); }});
  });
  return out; };
(function(){
  var oi=ASSET.o_options, orig=EV[oi]['Other_10'];
  EV[oi]['Other_10']=function(){
    var s=this, ab=s.await_keybind;
    if(!s.await_input) s.__kbStart=undefined;
    else if(s.__kbStart===undefined) s.__kbStart=frameNo;
    if(s.await_input&&ab&&typeof ab.key==='string'&&ab.key.indexOf('kb_')===0&&frameNo-s.__kbStart>=6){
      var k=-1, lk=$B.keyboard_lastkey, mb=$B.mouse_lastbutton;
      if(lk!==-1&&$f.keyboard_check_pressed.call(s,lk)) k=lk;
      else if(mb!==-1&&$f.mouse_check_button_pressed.call(s,mb)) k=mb;
      if(k!==-1){
        var id=ab.key.slice(3), old=$F.__kbGet(id);
        if(k===27) $F.__kbSet(id,-1);
        else {
          KB_DEFS.forEach(function(d){ if(d[0]!==id&&$F.__kbGet(d[0])===k) $F.__kbSet(d[0],old); }); // swap if already used
          $F.__kbSet(id,k);
        }
        s.__kbFrame=frameNo; s.await_input=false; s.await_keybind=undefined; s.wait=true; s.__kbStart=undefined;
        $F.s_play.call(s,196);
        $B.keyboard_lastkey=-1; $B.mouse_lastbutton=-1;
      }
    }
    return orig.apply(this,arguments);
  };
})();

// ===== port addition: real browser fullscreen (Video > Fullscreen, and the F key) =====
(function(){
  var el=function(){ return document.documentElement; };
  $f.window_set_fullscreen=function(on){
    try{
      if(on&&!document.fullscreenElement){
        var ua=navigator.userActivation; 
        if(ua&&!ua.isActive){ $F.save_data_global.call($G,'fullscreen',false); $G.fullscreen=false; return; } // boot-time restore: browsers need a click, so start windowed
        var p=el().requestFullscreen&&el().requestFullscreen(); if(p&&p.catch) p.catch(function(){});
      } else if(!on&&document.fullscreenElement){ var q=document.exitFullscreen(); if(q&&q.catch) q.catch(function(){}); }
    }catch(e){}
  };
  $f.window_get_fullscreen=function(){ return !!document.fullscreenElement; };
  document.addEventListener('fullscreenchange',function(){
    var on=!!document.fullscreenElement;
    try{ $F.save_data_global.call($G,'fullscreen',on); $G.fullscreen=on; }catch(e){}
    var o=$oi(59); if(o&&o.options) o.options.forEach(function(cat){ (cat||[]).forEach(function(it){ if(it&&it.key==='fullscreen') it.value=on; }); });
  });
})();

// ===== port addition: touch controls =====
// Touch on the game = mouse (cursor jumps to the finger; press happens ~2 frames later so the game sees the new cursor position).
// Portrait phones also get a row of big buttons under the game (#mp) that press the bound keys.
(function(){
  var cvs=document.getElementById('c'), mp=document.getElementById('mp'); if(!cvs) return;
  var tid=null, downT=0, upTimer=null, downTimer=null;
  function pos(t){ var r=cvs.getBoundingClientRect(); mouseRaw.x=Math.max(0,Math.min(1,(t.clientX-r.left)/r.width)); mouseRaw.y=Math.max(0,Math.min(1,(t.clientY-r.top)/r.height)); }
  function press(){ mDown[1]=1; mPressed[1]=1; $B.mouse_lastbutton=1; downT=performance.now(); }
  function release(){ mDown[1]=0; mReleased[1]=1; }
  cvs.addEventListener('touchstart',function(e){ e.preventDefault(); if(tid!==null) return; var t=e.changedTouches[0]; tid=t.identifier; pos(t);
    clearTimeout(upTimer); clearTimeout(downTimer); if(mDown[1]){ release(); } downTimer=setTimeout(press,40); },{passive:false});
  cvs.addEventListener('touchmove',function(e){ e.preventDefault(); for(var i=0;i<e.changedTouches.length;i++) if(e.changedTouches[i].identifier===tid) pos(e.changedTouches[i]); },{passive:false});
  function end(e){ for(var i=0;i<e.changedTouches.length;i++) if(e.changedTouches[i].identifier===tid){ e.preventDefault(); pos(e.changedTouches[i]); tid=null;
    if(mDown[1]){ upTimer=setTimeout(release,Math.max(0,60-(performance.now()-downT))); }
    else { clearTimeout(downTimer); downTimer=setTimeout(function(){ press(); upTimer=setTimeout(release,60); },40); } } }
  cvs.addEventListener('touchend',end,{passive:false}); cvs.addEventListener('touchcancel',end,{passive:false});
  if(!mp) return;
  var touchUI=function(){ return window.matchMedia&&matchMedia('(pointer:coarse)').matches; };
  // hide the in-game shovel/active cards and speed/slow/pause buttons on touch devices; the HTML buttons replace them
  var oldDSE=$f.draw_sprite_ext;
  $f.draw_sprite_ext=function(sp){ if((sp===29||sp===30||sp===31)&&touchUI()) return; return oldDSE.apply(this,arguments); };
  var oc=ASSET.o_card, cardDraw=EV[oc]['Draw_0'];
  EV[oc]['Draw_0']=function(){ if(touchUI()&&(this.type===1||this.card_slot===-1)) return; return cardDraw.apply(this,arguments); };
  var BTN=[["shovel"],["active"],["speedup"],["slowdown"],["pause"],["slot1"],["slot2"],["slot3"],["slot4"],["slot5"],["slot6"]], els={}, cvx={};
  function paint(id,layers,price){
    var e=cvx[id], f0=SPR[layers[0][0]]; if(!f0) return;
    var key=JSON.stringify(layers)+'|'+price; if(e.key===key) return; e.key=key;
    var c=e.cv, x=e.x; if(c.width!==f0.w||c.height!==f0.h){ c.width=f0.w; c.height=f0.h; } x.clearRect(0,0,c.width,c.height);
    layers.forEach(function(L){ var S=SPR[L[0]]; if(!S) return; var f=S.frames[((L[1]%S.frames.length)+S.frames.length)%S.frames.length]; x.drawImage(atlases[f[0]],f[1],f[2],f[3],f[4],f[5],f[6],f[3],f[4]); });
    if(price>0){ x.font='bold 9px sans-serif'; x.textAlign='right'; x.fillStyle='#000'; x.fillText(price,c.width-2,c.height-3); x.fillStyle='#fff'; x.fillText(price,c.width-3,c.height-4); }
  }
  BTN.forEach(function(b){ var id=b[0], e=document.createElement('button'), cv=document.createElement('canvas'), bar=document.createElement('i'); bar.appendChild(document.createElement('b'));
    e.appendChild(cv); e.appendChild(bar); if(id==='pause') e.className='w2'; els[id]=e; cvx[id]={cv:cv,x:cv.getContext('2d'),bar:bar}; cvx[id].x.imageSmoothingEnabled=false; mp.appendChild(e);
    function tap(ev){ ev.preventDefault(); var o=$oi(15);
      if(id==='pause'){ if(o.paused){ $F.scr_game_unpause.call(o); $G.settings=false; } else o.gonnapause=true; return; }
      var c=$F.__kbGet(id); if(c>3) keysPressed.add(c); }
    e.addEventListener('touchstart',tap,{passive:false}); e.addEventListener('mousedown',function(ev){ if(!('ontouchstart' in window)) tap(ev); }); });
  setInterval(function(){
    try{
      if(!atlases.length) return;
      var cards=instances.filter(function(i){ return !i._dead&&i.object_index===18; }), inRun=curRoom===1&&$oi(15).level_started, has={}, card={};
      cards.forEach(function(c){ var k=c.type===1?'shovel':c.card_slot===-1?'active':c.card_slot>0?'slot'+c.card_slot:null; if(k){ has[k]=1; card[k]=c; } });
      has.speedup=has.pause=inRun; has.slowdown=inRun&&$F.check_item.call($oi(15),0,21);
      for(var k in els) els[k].classList.toggle('off',!has[k]);
      if(has.speedup) paint('speedup',[[30,$G.gSpeed>1?2:0]],0);
      if(has.slowdown) paint('slowdown',[[31,$G.gSpeed<1?2:0]],0);
      if(has.pause) paint('pause',[[29,$oi(15).paused?1:0]],0);
      var s=card.shovel; if(s) paint('shovel',[[s.sprite_index,s.image_index]],0);
      var a=card.active; if(a){ paint('active',[[a.sprite_index,a.image_index]],0); var bar=cvx.active.bar; bar.style.display=a.charge_max>0?'block':'none'; if(a.charge_max>0) bar.firstChild.style.width=Math.min(100,100*a.charge/a.charge_max)+'%'; }
      for(var n=1;n<=6;n++){ var c=card['slot'+n]; if(c) paint('slot'+n,(c.type>=2&&c.type<1000)?[[2,0],[4,c.type-1]]:[[c.sprite_index,c.image_index]],c.price); }
    }catch(e){}
  },150);
})();

// ===== Keybinds page: "Set to default" next to Back =====
$F.__kbFixRow=function(){
  var l=this.option_list, rst=l[l.length-1], back=l[l.length-2];
  rst.click=function(){ KB_DEFS.forEach(function(d){ $F.__kbSet(d[0],d[2]); }); $F.s_play.call($G,201); };
  rst.bottom=true; rst.samerow=true; rst.halign=1; rst.available=true;
  var gap=20, bw=$f.string_width.call(this,$F.loc.call(this,back.name)), rw=$f.string_width.call(this,rst.name), tot=bw+gap+rw;
  back.xoff=-tot/2+bw/2; rst.xoff=tot/2-rw/2;
  back.width=bw+8; rst.width=rw+8; // keep click areas from overlapping
};
