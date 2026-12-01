var actx=null, abufs={}, apromises={}, voices=new Map(), nextVoice=1000000;
function ensureAudio(){ if(!actx){ try{ actx=new (window.AudioContext||window.webkitAudioContext)(); }catch(e){ return false; } } if(actx.state==='suspended') actx.resume(); return true; }
function loadSnd(i){ const s=SND[i]; if(!s||!s.url) return Promise.resolve(null); if(apromises[i]) return apromises[i];
  return apromises[i]=fetch((window.EMBED&&EMBED[s.url])||s.url).then(r=>r.arrayBuffer()).then(b=>actx.decodeAudioData(b)).then(buf=>{ abufs[i]=buf; return buf; }).catch(e=>{ console.warn('audio load failed',s.name); return null; }); }
function vStart(v){ if(v.stopped||!v.buf) return; const src=actx.createBufferSource(); src.buffer=v.buf; src.loop=v.loop; src.playbackRate.value=v.rate; src.connect(v.gain); v.src=src; v.t0=actx.currentTime; v.playing=true;
  src.onended=()=>{ if(v.src===src&&!v.loop&&!v.paused){ v.stopped=true; voices.delete(v.id); } }; src.start(0,v.offset%v.buf.duration); }
function vPos(v){ if(!v.buf) return 0; if(!v.playing) return v.offset; const p=v.offset+(actx.currentTime-v.t0)*v.rate; return v.loop?p%v.buf.duration:Math.min(p,v.buf.duration); }
function vHalt(v){ if(v.src){ try{ v.src.onended=null; v.src.stop(); }catch(e){} v.src=null; } v.playing=false; }
$f.audio_play_sound=(snd,prio,loop)=>{ if(!ensureAudio()) return -1; const s=SND[snd]; if(!s) return -1; const v={id:nextVoice++,snd:snd,loop:!!loop,rate:s.pitch||1,gain:actx.createGain(),offset:0,stopped:false,paused:false,playing:false,buf:abufs[snd]||null,src:null};
  v.base=s.vol===undefined?1:s.vol; v.gain.gain.value=v.base; v.gain.connect(actx.destination); voices.set(v.id,v);
  if(v.buf) vStart(v); else loadSnd(snd).then(b=>{ v.buf=b; if(b&&!v.paused) vStart(v); }); return v.id; };
function vsel(x){ if(voices.has(x)) return [voices.get(x)]; const r=[]; for(const v of voices.values()) if(v.snd===x) r.push(v); return r; }
$f.audio_stop_sound=x=>{ for(const v of vsel(x)){ v.stopped=true; vHalt(v); voices.delete(v.id); } };
$f.audio_stop_all=()=>{ for(const v of [...voices.values()]){ v.stopped=true; vHalt(v); voices.delete(v.id); } };
$f.audio_is_playing=x=>vsel(x).some(v=>!v.stopped);
$f.audio_pause_all=()=>{ for(const v of voices.values()) if(v.playing){ v.offset=vPos(v); v.paused=true; vHalt(v); } };
$f.audio_resume_all=()=>{ for(const v of voices.values()) if(v.paused){ v.paused=false; vStart(v); } };
$f.audio_sound_gain=(x,g0,ms)=>{ g0=Math.max(0,+g0||0); for(const v of vsel(x)){ const p=v.gain.gain; const g=g0*(v.base===undefined?1:v.base); p.cancelScheduledValues(0); if(ms>0){ p.setValueAtTime(p.value,actx.currentTime); p.linearRampToValueAtTime(g,actx.currentTime+ms/1000); } else p.setValueAtTime(g,actx.currentTime); } };
$f.audio_sound_pitch=(x,p)=>{ for(const v of vsel(x)){ if(v.playing){ v.offset=vPos(v); v.t0=actx.currentTime; } v.rate=p; if(v.src) v.src.playbackRate.value=p; } };
$f.audio_sound_get_track_position=x=>{ const v=vsel(x)[0]; return v?vPos(v):0; };
$f.audio_sound_set_track_position=(x,t)=>{ for(const v of vsel(x)){ v.offset=t; if(v.playing){ vHalt(v); vStart(v); } } };
