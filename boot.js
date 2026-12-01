(async function(){
  cv=document.getElementById('c'); mainCtx=cv.getContext('2d'); ctx=mainCtx; mainCtx.imageSmoothingEnabled=false; appSurf=mkCanvas(1280,720);
  const load=src=>new Promise((res,rej)=>{ const im=new Image(); im.onload=()=>res(im); im.onerror=()=>rej(new Error('img '+src)); im.src=(window.EMBED&&EMBED[src])||src; });
  atlases=await Promise.all(Array.from({length:NPAGES},(_,i)=>load('atlas_'+i+'.png'))); fontImg=await load('font.png');
  SHADER_BW=ASSET.shBlackNWhite; SHADER_NEGA=ASSET.shNega;
  fsInit(); initInput(); resizeMain();
  const unlock=()=>{ ensureAudio(); }; window.addEventListener('pointerdown',unlock); window.addEventListener('keydown',unlock);
  window.onerror=(m,s,l,c,e)=>{ console.error('uncaught',m,e&&e.stack); };
  boot(); window.__booted=true;
})();
