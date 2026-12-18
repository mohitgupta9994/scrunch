// A single split position and camera keep the two versions registered at any zoom.
function createPreview({fmt,saveItem,flashSaved,resetSaved,decode,isHeic}){
  const $=id=>document.getElementById(id);
  const dialog=$('compare'), stage=$('stage'), frame=$('frame'), range=$('cmpRange');
  const before=$('beforeLayer'), after=$('afterLayer'), video=$('movie'), status=$('previewStatus');
  const steps=[1,1.5,2,3,4,6,8];
  const arrows={ArrowLeft:[50,0],ArrowRight:[-50,0],ArrowUp:[0,50],ArrowDown:[0,-50]};
  frame.setAttribute('role','group');
  let active,drag;
  function report(text=''){
    status.textContent=text;
    status.hidden=!text;
  }
  function setSplit(value){
    range.value=value;
    frame.style.setProperty('--pos',range.value+'%');
  }
  function pan(x,y){
    const clamp=(n,d)=>Math.max(-d,Math.min(n,d));
    const extent=(steps[active.zoom]-1)/2;
    active.x=clamp(x,frame.clientWidth*extent);
    active.y=clamp(y,frame.clientHeight*extent);
    frame.style.setProperty('--px',active.x+'px');
    frame.style.setProperty('--py',active.y+'px');
  }
  function zoom(index){
    const old=steps[active.zoom],scale=steps[index];
    const focused=document.activeElement;
    active.zoom=index;
    $('zoomOut').disabled=index===0;
    $('zoomIn').disabled=index===steps.length-1;
    $('zoomFit').textContent=index?scale+'×':'Fit';
    frame.classList.toggle('magnified',index>0);
    frame.setAttribute('aria-label',index?'Pan comparison, '+scale+'× zoom':'Comparison preview');
    if(index){
      frame.tabIndex=0;
      frame.setAttribute('aria-keyshortcuts',Object.keys(arrows).join(' '));
    }else{
      frame.removeAttribute('tabindex');
      frame.removeAttribute('aria-keyshortcuts');
    }
    frame.style.setProperty('--scale',scale);
    pan(active.x*scale/old,active.y*scale/old);
    // Disabling a focused zoom button at either limit would drop keyboard focus.
    if(focused===$('zoomIn') && focused.disabled) frame.focus();
    if(focused===$('zoomOut') && focused.disabled) $('zoomFit').focus();
  }
  $('zoomOut').onclick=()=>zoom(Math.max(0,active.zoom-1));
  $('zoomFit').onclick=()=>zoom(0);
  $('zoomIn').onclick=()=>zoom(Math.min(steps.length-1,active.zoom+1));
  function place(e){
    const r=frame.getBoundingClientRect();
    setSplit(100*(e.clientX-r.left)/r.width);
  }
  frame.addEventListener('pointerdown',e=>{
    if(!active || e.button!==0 || drag) return;
    frame.classList.remove('keying');
    const edge=frame.querySelector('.divider').getBoundingClientRect().left;
    const move=active.zoom && Math.abs(e.clientX-edge)>20;
    drag={id:e.pointerId,move,x:e.clientX-active.x,y:e.clientY-active.y};
    frame.setPointerCapture(e.pointerId);
    if(!move) place(e);
    frame.classList.add('moving');
  });
  frame.addEventListener('pointermove',e=>{
    if(!active || drag?.id!==e.pointerId) return;
    if(drag.move) pan(e.clientX-drag.x,e.clientY-drag.y);
    else place(e);
  });
  frame.addEventListener('lostpointercapture',()=>{ drag=null; frame.classList.remove('moving'); });
  range.oninput=()=>setSplit(range.value);
  range.onkeydown=()=>frame.classList.add('keying');
  range.onpointerdown=()=>frame.classList.remove('keying');
  frame.onkeydown=e=>{
    if(!active?.zoom || drag || e.target!==frame || e.defaultPrevented || e.isComposing ||
       e.ctrlKey || e.altKey || e.metaKey || e.shiftKey || !Object.hasOwn(arrows,e.key)) return;
    const [x,y]=arrows[e.key];
    e.preventDefault();
    pan(active.x+x,active.y+y);
  };
  new ResizeObserver(()=>{ if(active && active.zoom) pan(active.x,active.y); }).observe(frame);

  function showPair(a,b){
    before.replaceChildren(a); after.replaceChildren(b);
    frame.hidden=false;
    setSplit(50); zoom(0); report();
  }
  async function image(url,label,file){
    if(file && isHeic(file.type)){
      // The browser may not be able to display the HEIC source in an img.
      const {src,w,h}=await decode(file);
      try{
        const scale=Math.min(1,Math.sqrt(16e6/(w*h)));
        const canvas=document.createElement('canvas');
        canvas.width=Math.max(1,Math.round(w*scale));
        canvas.height=Math.max(1,Math.round(h*scale));
        canvas.setAttribute('aria-label',label);
        canvas.getContext('2d').drawImage(src,0,0,canvas.width,canvas.height);
        return canvas;
      }finally{ src.close?.(); }
    }
    const img=new Image();
    img.alt=label; img.src=url; img.draggable=false;
    await img.decode();
    return img;
  }
  async function renderPage(source,num,label){
    const page=await source.getPage(num);
    const box=page.getViewport({scale:1});
    const scale=Math.min(2800/Math.max(box.width,box.height),Math.sqrt(5200000/(box.width*box.height)));
    const viewport=page.getViewport({scale});
    const canvas=document.createElement('canvas');
    canvas.width=Math.ceil(viewport.width); canvas.height=Math.ceil(viewport.height);
    canvas.setAttribute('aria-label',label+' page '+num);
    try{
      await page.render({canvas,viewport}).promise;
      return canvas;
    }finally{ page.cleanup(); }
  }
  async function turnPage(s,num){
    if(s!==active || !s.docs || s.rendering || num<1 || num>s.docs[0].numPages) return;
    const count=s.docs[0].numPages;
    s.rendering=true;
    $('prevPage').disabled=$('nextPage').disabled=true;
    $('pageLabel').textContent='Page '+num+' / '+count;
    report('Rendering page…');
    try{
      const pair=await Promise.all(s.docs.map((doc,i)=>renderPage(doc,num,i?'Scrunched':'Original')));
      if(active!==s) return;
      showPair(...pair);
    }catch{
      if(active===s){ frame.hidden=true; report('This page couldn’t be previewed.'); }
    }finally{
      if(active===s){
        s.page=num; s.rendering=false;
        $('prevPage').disabled=num===1;
        $('nextPage').disabled=num===count;
      }
    }
  }
  $('prevPage').onclick=()=>turnPage(active,active.page-1);
  $('nextPage').onclick=()=>turnPage(active,active.page+1);
  async function pdfPreview(s){
    const [lib,...data]=await Promise.all([import('./vendor/pdfjs/pdf.min.mjs'),s.item.file.arrayBuffer(),s.item.out.arrayBuffer()]);
    if(active!==s) return;
    const local=path=>new URL('vendor/pdfjs/'+path,document.baseURI).href;
    lib.GlobalWorkerOptions.workerSrc=local('pdf.worker.min.mjs');
    s.tasks=data.map(bytes=>lib.getDocument({
      data:bytes,standardFontDataUrl:local('standard_fonts/'),wasmUrl:local('wasm/'),
      isEvalSupported:false,maxImageSize:32000000,enableXfa:false
    }));
    s.docs=await Promise.all(s.tasks.map(t=>t.promise));
    if(active===s) await turnPage(s,1);
  }
  function switchVideo(side){
    const s=active;
    if(!s || s.side===side) return;
    const position=video.currentTime, playing=!video.paused;
    s.side=side;
    $('originalVideo').setAttribute('aria-pressed',String(!side));
    $('resultVideo').setAttribute('aria-pressed',String(!!side));
    video.pause();
    report();
    video.onloadedmetadata=()=>{
      if(s!==active || s.side!==side) return;
      if(position) video.currentTime=Math.min(video.duration,position);
      if(playing) video.play().catch(()=>{});
    };
    video.onerror=()=>{ if(s===active) report('This browser can’t play this version.'); };
    video.src=s.urls[side];
  }
  $('originalVideo').onclick=()=>switchVideo(0);
  $('resultVideo').onclick=()=>switchVideo(1);
  function release(s){
    if(!s) return;
    for(const task of s.tasks) task.destroy().catch(()=>{});
    s.urls.forEach(url=>URL.revokeObjectURL(url));
    video.onloadedmetadata=video.onerror=null;
    if(video.hasAttribute('src')){ video.pause(); video.removeAttribute('src'); video.load(); }
    before.replaceChildren(); after.replaceChildren();
    frame.classList.remove('keying','moving');
    drag=null;
  }
  $('cmpClose').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{ if(e.target===dialog) dialog.close(); });
  dialog.addEventListener('close',()=>{
    if(dialog.open) return;
    const s=active;
    active=null;
    release(s);
  });
  $('cmpSave').onclick=async()=>{
    const s=active;
    if(s && await saveItem(s.item) && active===s) flashSaved($('cmpSave'));
  };
  return async function open(item){
    if(dialog.open) return;
    release(active);
    const s=active={item,zoom:0,x:0,y:0,urls:[],tasks:[]};
    const movie=item.kind==='video',pdf=item.kind==='pdf';
    resetSaved($('cmpSave'));
    $('cmpTitle').textContent=item.file.name;
    $('tagL').textContent='Original '+fmt(item.file.size);
    $('tagR').textContent='Scrunched '+fmt(item.out.size);
    $('originalVideo').textContent='Original '+fmt(item.file.size);
    $('resultVideo').textContent='Scrunched '+fmt(item.out.size);
    $('resultVideo').hidden=item.kept;
    $('tagL').hidden=$('tagR').hidden=$('zoom').hidden=$('comparisonBar').hidden=movie;
    $('versions').hidden=video.hidden=!movie;
    $('paging').hidden=!pdf;
    $('pageLabel').textContent='';
    $('prevPage').disabled=$('nextPage').disabled=true;
    frame.hidden=true; stage.classList.toggle('video',movie);
    report('Loading preview…');
    dialog.showModal();
    try{
      if(pdf){ await pdfPreview(s); return; }
      s.urls=[item.file,item.out].map(blob=>URL.createObjectURL(blob));
      if(movie){ switchVideo(item.kept?0:1); return; }
      const pair=await Promise.all(s.urls.map((url,i)=>image(url,i?'Compressed image':'Original image',i?item.out:item.file)));
      if(active===s) showPair(...pair);
    }catch{
      if(active===s) report('This preview is unavailable. You can still save the file.');
    }
  };
}
