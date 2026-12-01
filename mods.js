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

// ===== port addition: main-menu "Download" button -> pulls the repo zip from GitHub and saves it in-page =====
$F.__portDownload=function(){
  var name='I.RULE-webport-main.zip';
  if($F.__portDownload.busy) return; $F.__portDownload.busy=true;
  var urls=['https://codeload.github.com/spawndotenter/I.RULE-webport/zip/refs/heads/main',
            'https://api.github.com/repos/spawndotenter/I.RULE-webport/zipball/main'];
  function clickLink(href,dl){
    var a=document.createElement('a'); a.href=href; if(dl) a.download=name; a.rel='noopener';
    a.style.display='none'; document.body.appendChild(a); a.click();
    setTimeout(function(){ if(a.parentNode) a.parentNode.removeChild(a); },1000);
  }
  function save(blob){
    var u=URL.createObjectURL(blob); clickLink(u,true);
    setTimeout(function(){ URL.revokeObjectURL(u); },30000);
  }
  (async function(){
    try{
      for(var i=0;i<urls.length;i++){
        try{ var r=await fetch(urls[i]); if(!r.ok) continue; save(await r.blob()); return; }
        catch(e){ console.warn('download fetch failed',urls[i],e); }
      }
      // fetch blocked (CORS / opened from file://): fall back to a plain file download link.
      // GitHub serves the archive as an attachment, so the page stays open.
      console.warn('Falling back to direct download link');
      clickLink('https://github.com/spawndotenter/I.RULE-webport/archive/refs/heads/main.zip',false);
    } finally { setTimeout(function(){ $F.__portDownload.busy=false; },1500); }
  })();
};

// ===== port addition: "Trackpad Friendly" setting (auto-collect sun/hearts when cursor is near) =====
(function(){
  var oldLoad=$F.load_data_global;
  $F.load_data_global=function(k,d){ if(k==='trackpadFriendly'&&d===undefined) d=true; return oldLoad.call(this,k,d); };
  var oldUpd=$F.scr_options_update;
  $F.scr_options_update=function(){
    var r=oldUpd.apply(this,arguments);
    $G.trackpadFriendly=$F.load_data_global.call(this,'trackpadFriendly',true);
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
