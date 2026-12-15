(()=>{
'use strict';
const $=id=>document.getElementById(id);
const canvas=$('videoCanvas'),ctx=canvas.getContext('2d',{alpha:false});
const ideas=[
 {title:'حوّل معلومة صعبة إلى قصة بصرية قصيرة',desc:'ابدأ بسؤال ذكي، اشرح الفكرة بثلاث لقطات متحركة، واختم بخلاصة يسهل تذكّرها.'},
 {title:'قبل أن تستخدم AI… شاهد ما يحدث خلف الكواليس',desc:'فيديو بصري يقارن بين السؤال العادي والطلب الذكي، مع انتقالات تكشف الفرق خطوة بخطوة.'},
 {title:'رحلة فكرة من ورقة إلى مشروع',desc:'اعرض كيف تتحول ملاحظة صغيرة إلى نموذج أولي ثم إلى منتج، باستخدام مشاهد موشن جرافيك.'},
 {title:'خرافة تقنية في 30 ثانية',desc:'اختر اعتقاداً شائعاً عن الذكاء الاصطناعي، اختبره بصرياً، ثم قدّم التصحيح بالمصادر.'},
 {title:'أداة واحدة… خمس استخدامات غير متوقعة',desc:'قدّم استخدامات عملية في مشاهد سريعة، مع أيقونات ورسوم نصية متحركة.'},
 {title:'كيف يفكر المساعد الذكي؟',desc:'اشرح المدخلات والسياق والمخرجات بتشبيه بصري بسيط دون ادعاء أن النموذج يفكر مثل الإنسان.'},
 {title:'من الفوضى إلى نظام: أتمتة مهمة يومية',desc:'اعرض سير عمل واضحاً من خطوة يدوية إلى خطوات مترابطة مع نتيجة قابلة للقياس.'}
];
const today=new Date(),daySeed=Math.floor(Date.UTC(today.getFullYear(),today.getMonth(),today.getDate())/86400000);
const idea=ideas[((daySeed%ideas.length)+ideas.length)%ideas.length];
$('dailyIdeaTitle').textContent=idea.title;$('dailyIdeaDesc').textContent=idea.desc;
let scenes=[
 {eyebrow:'فكرة تستحق أن تُروى',title:'ماذا لو\nبدأت من سؤال؟',body:'كل مشروع كبير يبدأ بلحظة فضول صغيرة.',duration:5,layout:'center',image:null},
 {eyebrow:'01 · اكتشف',title:'الفكرة تصنع\nالفرق',body:'حوّل المعلومة إلى قصة واضحة، والمشكلة إلى فرصة.',duration:5,layout:'center',image:null},
 {eyebrow:'02 · اصنع',title:'أعطِ الخيال\nشكلاً',body:'مشاهد، حركة، صوت، وتفاصيل تقرّب المعنى.',duration:5,layout:'quote',image:null},
 {eyebrow:'ابدأ اليوم',title:'قصتك تبدأ\nمن هنا.',body:'فكرة واحدة قد تكون بداية شيء استثنائي.',duration:5,layout:'center',image:null}
];
let selected=0,playing=false,playStart=0,playRAF=0,playOffset=0,audioUrl=null,audioElement=null,audioContext=null,audioSource=null,audioFile=null,exporting=false,renderRAF=0,downloadUrl=null;
const colors={noir:{bg:'#0b1020',bg2:'#202b42',accent:'#d8bc86',glow:'#8c76e8',text:'#f5f2eb',muted:'#c5c9d2'},editorial:{bg:'#171613',bg2:'#4b4033',accent:'#e0cda9',glow:'#a88d62',text:'#faf5eb',muted:'#d2c9b9'},electric:{bg:'#07151c',bg2:'#103747',accent:'#52e3d0',glow:'#8371ff',text:'#f3ffff',muted:'#a7cbd0'}};
function dimensions(){const f=$('videoFormat').value;return f==='horizontal'?[1920,1080]:f==='square'?[1080,1080]:[1080,1920]}
function currentTheme(){return colors[$('visualStyle').value]||colors.noir}
function totalSeconds(){return scenes.reduce((a,s)=>a+Number(s.duration||5),0)}
function formatTime(s){const n=Math.max(0,Math.floor(s));return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
function wrapText(text,maxWidth,font){ctx.font=font;const words=String(text||'').split(/\s+/);let lines=[],line='';for(const word of words){const test=line?line+' '+word:word;if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=word}else line=test}if(line)lines.push(line);return lines}
function roundedRect(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
function drawImageCover(img,w,h){const scale=Math.max(w/img.width,h/img.height),iw=img.width*scale,ih=img.height*scale;ctx.drawImage(img,(w-iw)/2,(h-ih)/2,iw,ih)}
function renderScene(scene,sceneIndex,localTime,globalTime,alpha=1){
 const W=canvas.width,H=canvas.height,T=currentTheme(),p=Math.max(0,Math.min(1,localTime/Number(scene.duration||5))),ease=1-Math.pow(1-Math.min(1,p*2.4),3);
 ctx.save();ctx.globalAlpha=alpha;
 const grad=ctx.createLinearGradient(0,0,W,H);grad.addColorStop(0,T.bg);grad.addColorStop(1,T.bg2);ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
 if(scene.image&&scene.image.complete){ctx.save();ctx.globalAlpha=.38;drawImageCover(scene.image,W,H);ctx.restore();ctx.fillStyle='#050914a8';ctx.fillRect(0,0,W,H)}
 const drift=Math.sin(globalTime*.55+sceneIndex)*W*.025;
 const glow=ctx.createRadialGradient(W*.78+drift,H*.24,0,W*.78+drift,H*.24,W*.62);glow.addColorStop(0,T.glow+'55');glow.addColorStop(1,T.glow+'00');ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);
 const small=Math.min(W,H)*.018;
 ctx.strokeStyle=T.accent+'30';ctx.lineWidth=Math.max(1,W*.001);for(let i=0;i<5;i++){const radius=Math.min(W,H)*(.18+i*.13)+Math.sin(globalTime*.5+i)*10;ctx.beginPath();ctx.arc(W*(.18+i*.15),H*(.22+i*.115),radius,0,Math.PI*2);ctx.stroke()}
 for(let i=0;i<42;i++){const x=(i*173+Math.sin(globalTime*.4+i)*28)%W,y=(i*311+globalTime*(8+i%5)*10)%H;ctx.fillStyle=T.accent+(i%3===0?'90':'35');ctx.fillRect(x,y,Math.max(2,small*.13),Math.max(2,small*.13))}
 const topY=H*.2,contentY=scene.layout==='quote'?H*.47:H*.43;
 ctx.textAlign='center';ctx.direction='rtl';ctx.globalAlpha=alpha*Math.min(1,ease*1.6);
 ctx.fillStyle=T.accent;ctx.font='700 '+Math.round(small*1.05)+'px "IBM Plex Sans Arabic",sans-serif';
 ctx.fillText(scene.eyebrow||'AI بالعربي',W/2,H*.22+(1-ease)*35);
 const titleFont='800 '+Math.round(Math.min(W,H)*.078)+'px Alexandria,"IBM Plex Sans Arabic",sans-serif';
 const titleLines=String(scene.title||'').split('\n').flatMap(line=>wrapText(line,W*.78,titleFont));
 const lineH=Math.min(W,H)*.105;const totalTitleH=titleLines.length*lineH;
 ctx.font=titleFont;ctx.shadowColor=T.glow;ctx.shadowBlur=22;
 const alignX=scene.layout==='left'?W*.53:W/2;
 titleLines.forEach((line,i)=>{const y=contentY-totalTitleH/2+(i+.78)*lineH+(1-ease)*65;ctx.fillStyle=T.text;ctx.fillText(line,alignX,y)});
 ctx.shadowBlur=0;ctx.font='500 '+Math.round(Math.min(W,H)*.029)+'px "IBM Plex Sans Arabic",sans-serif';ctx.fillStyle=T.muted;
 const bodyLines=wrapText(scene.body||'',W*.76,'500 '+Math.round(Math.min(W,H)*.029)+'px "IBM Plex Sans Arabic",sans-serif');
 bodyLines.slice(0,4).forEach((line,i)=>ctx.fillText(line,W/2,H*(scene.layout==='quote' ? .66 : .64)+i*Math.min(W,H)*.045+(1-ease)*24));
 const lineY=H*.82;ctx.fillStyle=T.accent+'66';roundedRect(W*.16,lineY,W*.68,Math.max(2,W*.003),4);
 ctx.fillStyle=T.accent;roundedRect(W*.16,lineY,W*.68*Math.min(1,p),Math.max(3,W*.004),4);
 ctx.font='600 '+Math.round(small*.82)+'px Alexandria,sans-serif';ctx.fillStyle='#ffffffa0';ctx.textAlign='left';ctx.direction='ltr';ctx.fillText('AI  /  '+String(sceneIndex+1).padStart(2,'0'),W*.16,H*.88);
 ctx.textAlign='right';ctx.fillText('CREATIVE STUDIO',W*.84,H*.88);
 ctx.restore();
}
function renderAt(seconds){
 const [w,h]=dimensions();if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;updateFrameRatio()}
 let at=Math.max(0,seconds),index=0,local=0;for(;index<scenes.length-1;index++){if(at<scenes[index].duration)break;at-=Number(scenes[index].duration||5)}
 local=Math.min(at,Number(scenes[index]?.duration||5));const previous= index>0?scenes[index-1]:null;
 renderScene(scenes[index],index,local,seconds,1);
 const d=Number(scenes[index]?.duration||5),fade=Math.min(.7,d*.18);if(previous&&local<fade){renderScene(previous,index-1,Number(previous.duration||5),seconds,1-local/fade)}
 $('playbackTime').textContent=formatTime(seconds)+' / '+formatTime(totalSeconds());
}
function drawInitial(){renderAt(0)}
function updateFrameRatio(){const f=$('videoFormat').value;const ratio=f==='horizontal'?'16 / 9':f==='square'?'1 / 1':'9 / 16';$('canvasFrame').style.aspectRatio=ratio;$('previewResolution').textContent=canvas.width+' × '+canvas.height}
function syncEditor(){const s=scenes[selected];if(!s)return;$('sceneEyebrow').value=s.eyebrow||'';$('sceneTitle').value=s.title||'';$('sceneBody').value=s.body||'';$('sceneDuration').value=String(s.duration||5);$('sceneLayout').value=s.layout||'center';$('deleteSceneBtn').disabled=scenes.length<=1;document.querySelectorAll('.scene-item').forEach((el,i)=>el.classList.toggle('selected',i===selected));drawInitial()}
function paintSceneList(){const list=$('sceneList');list.replaceChildren();scenes.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.className='scene-item'+(i===selected?' selected':'');const ix=document.createElement('span');ix.className='scene-index';ix.textContent=String(i+1).padStart(2,'0');const m=document.createElement('span');const title=document.createElement('b');title.textContent=s.title.replace(/\n/g,' ')||'مشهد جديد';const sub=document.createElement('small');sub.textContent=s.eyebrow||'مشهد موشن جرافيك';m.append(title,sub);const tm=document.createElement('span');tm.className='scene-time';tm.textContent=s.duration+'s';b.append(ix,m,tm);b.addEventListener('click',()=>{stopPreview();selected=i;paintSceneList();syncEditor();paintTimeline()});list.append(b)})}
function paintTimeline(){const track=$('timelineTrack');track.replaceChildren();scenes.forEach((s,i)=>{const b=document.createElement('button');b.className='timeline-block'+(i===selected?' selected':'');b.style.flexGrow=String(s.duration||5);const title=document.createElement('b');title.textContent=s.title.replace(/\n/g,' ');const sub=document.createElement('small');sub.textContent='SCENE '+String(i+1).padStart(2,'0');b.append(title,sub);b.addEventListener('click',()=>{stopPreview();selected=i;paintSceneList();syncEditor();paintTimeline()});track.append(b)});$('totalDuration').textContent=formatTime(totalSeconds())}
function refresh(){paintSceneList();paintTimeline();syncEditor()}
['sceneEyebrow','sceneTitle','sceneBody','sceneDuration','sceneLayout'].forEach(id=>$(id).addEventListener('input',()=>{const s=scenes[selected];if(id==='sceneEyebrow')s.eyebrow=$(id).value;else if(id==='sceneTitle')s.title=$(id).value;else if(id==='sceneBody')s.body=$(id).value;else if(id==='sceneDuration')s.duration=Number($(id).value);else s.layout=$(id).value;paintSceneList();paintTimeline();drawInitial()}));
$('addSceneBtn').addEventListener('click',()=>{scenes.push({eyebrow:'مشهد جديد',title:'أضف رسالتك\nهنا',body:'اكتب شرحاً قصيراً يدعم الفكرة الرئيسية.',duration:5,layout:'center',image:null});selected=scenes.length-1;refresh()});
$('duplicateSceneBtn').addEventListener('click',()=>{const s=scenes[selected];const copy={...s,image:s.image};scenes.splice(selected+1,0,copy);selected++;refresh()});
$('deleteSceneBtn').addEventListener('click',()=>{if(scenes.length<=1)return;scenes.splice(selected,1);selected=Math.min(selected,scenes.length-1);refresh()});
$('sceneImage').addEventListener('change',e=>{const f=e.target.files?.[0];if(!f)return;if(!/^image\/(png|jpeg|webp)$/.test(f.type)){alert('اختر صورة PNG أو JPG أو WebP.');return}const url=URL.createObjectURL(f),img=new Image();img.onload=()=>{scenes[selected].image=img;drawInitial()};img.src=url});
$('videoFormat').addEventListener('change',()=>{const [w,h]=dimensions();canvas.width=w;canvas.height=h;updateFrameRatio();drawInitial()});
$('visualStyle').addEventListener('change',drawInitial);
$('projectName').addEventListener('input',()=>{$('exportHint').textContent='اسم المشروع: '+$('projectName').value+' · سيتم تسجيل الحركة وإضافة الصوت المرفوع إن وجد.'});
$('useIdeaBtn').addEventListener('click',()=>{scenes=[{eyebrow:'فكرة اليوم',title:idea.title,body:idea.desc,duration:6,layout:'center',image:null},{eyebrow:'المشكلة',title:'لماذا تستحق\nالانتباه؟',body:'ابدأ بتوضيح المشكلة أو السؤال الذي يجعل هذه الفكرة مهمة للجمهور.',duration:5,layout:'quote',image:null},{eyebrow:'الحل',title:'بسّطها.\nوضّحها. حرّكها.',body:'استخدم مثالاً مرئياً واحداً ثم أظهر الخطوات أو النتيجة بوضوح.',duration:6,layout:'center',image:null},{eyebrow:'الخاتمة',title:'جرّب الفكرة\nبنفسك.',body:'اختم بدعوة بسيطة للتجربة أو النقاش.',duration:4,layout:'center',image:null}];selected=0;refresh();$('projectName').value=idea.title;window.location.hash='workspace'});
$('audioFile').addEventListener('change',e=>{const f=e.target.files?.[0];if(!f)return;if(!f.type.startsWith('audio/')){alert('اختر ملفاً صوتياً صالحاً.');return}audioFile=f;if(audioUrl)URL.revokeObjectURL(audioUrl);audioUrl=URL.createObjectURL(f);audioElement=new Audio(audioUrl);audioElement.preload='auto';$('audioStatus').textContent='تم تحميل: '+f.name+' · سيُضاف إلى التصدير.'});
$('removeAudioBtn').addEventListener('click',()=>{audioFile=null;if(audioUrl)URL.revokeObjectURL(audioUrl);audioUrl=null;audioElement=null;$('audioFile').value='';$('audioStatus').textContent='لا يوجد ملف صوتي مضاف.'});
function stopPreview(){playing=false;cancelAnimationFrame(playRAF);$('playPreviewBtn').innerHTML='<span>▶</span> تشغيل'}
function previewLoop(now){if(!playing)return;const elapsed=(now-playStart)/1000;const at=(playOffset+elapsed)%totalSeconds();renderAt(at);playRAF=requestAnimationFrame(previewLoop)}
$('playPreviewBtn').addEventListener('click',()=>{if(playing){stopPreview();return}playing=true;playOffset=0;playStart=performance.now();$('playPreviewBtn').innerHTML='<span>Ⅱ</span> إيقاف';playRAF=requestAnimationFrame(previewLoop)});
$('restartPreviewBtn').addEventListener('click',()=>{stopPreview();playOffset=0;drawInitial()});
function setProgress(p,label){$('exportProgressWrap').hidden=false;$('exportStatus').textContent=label;$('progressPercent').textContent=Math.round(p*100)+'%';$('progressBar').style.width=(p*100)+'%'}
function chooseMime(){const options=['video/mp4;codecs="avc1.42E01E"','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'];return options.find(t=>MediaRecorder.isTypeSupported(t))||''}
async function startExport(){
 if(exporting)return;if(!window.MediaRecorder||!canvas.captureStream){alert('المتصفح لا يدعم تسجيل الفيديو. جرّب Chrome أو Edge بأحدث إصدار.');return}
 const mime=chooseMime();if(!mime){alert('لا توجد صيغة فيديو مدعومة في هذا المتصفح.');return}
 exporting=true;stopPreview();$('exportBtn').disabled=true;$('downloadVideo').hidden=true;if(downloadUrl){URL.revokeObjectURL(downloadUrl);downloadUrl=null}
 $('exportProgressWrap').hidden=false;setProgress(0,'تجهيز المشاهد...');
 let stream=canvas.captureStream(30),audioCtx=null,audioDest=null,mediaRecorder=null,chunks=[];
 try{
  if(audioElement&&audioFile){audioCtx=new(window.AudioContext||window.webkitAudioContext)();await audioCtx.resume();audioDest=audioCtx.createMediaStreamDestination();audioSource=audioCtx.createMediaElementSource(audioElement);audioSource.connect(audioDest);audioDest.stream.getAudioTracks().forEach(t=>stream.addTrack(t));audioElement.currentTime=0;await audioElement.play().catch(()=>{});}
  const isMp4=mime.includes('mp4');mediaRecorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:9000000,audioBitsPerSecond:192000});
  mediaRecorder.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  const stopped=new Promise((resolve,reject)=>{mediaRecorder.onstop=resolve;mediaRecorder.onerror=e=>reject(e.error||new Error('Recording failed'))});
  mediaRecorder.start(1000);
  const duration=totalSeconds(),start=performance.now();let lastProgress=0;
  await new Promise(resolve=>{const frame=now=>{const elapsed=Math.min(duration,(now-start)/1000);renderAt(elapsed);const p=elapsed/duration;if(p-lastProgress>.008){setProgress(p,'يتم تسجيل الحركة والمشاهد...');lastProgress=p}if(elapsed>=duration){resolve();return}renderRAF=requestAnimationFrame(frame)};renderRAF=requestAnimationFrame(frame)});
  mediaRecorder.stop();await stopped;
  const blob=new Blob(chunks,{type:mime.split(';')[0]});downloadUrl=URL.createObjectURL(blob);const ext=isMp4?'mp4':'webm';$('downloadVideo').href=downloadUrl;$('downloadVideo').download=(($('projectName').value||'ai-video').trim().replace(/[^\p{L}\p{N}-]+/gu,'-')||'ai-video')+'.'+ext);$('downloadVideo').textContent='تنزيل الفيديو النهائي · '+ext.toUpperCase()+' ↓';$('downloadVideo').hidden=false;setProgress(1,'اكتمل التصدير بنجاح');$('exportHint').textContent='تم إنتاج فيديو فعلي من المشاهد المتحركة'+(audioFile?' مع المسار الصوتي':'')+'. الصيغة: '+ext.toUpperCase()+'.';
 }catch(err){console.error(err);setProgress(0,'تعذّر إكمال التصدير: '+(err?.message||'خطأ غير معروف'));alert('حدث خطأ أثناء التصدير: '+(err?.message||'تعذّر إنشاء الفيديو.'))}
 finally{cancelAnimationFrame(renderRAF);if(audioElement){audioElement.pause();audioElement.currentTime=0}if(audioSource){try{audioSource.disconnect()}catch{}audioSource=null}if(audioCtx){try{await audioCtx.close()}catch{}}stream.getTracks().forEach(t=>t.stop());exporting=false;$('exportBtn').disabled=false;renderAt(0)}
}
$('exportBtn').addEventListener('click',startExport);
$('projectName').addEventListener('change',()=>{document.title=($('projectName').value||'Creative Studio')+' — AI بالعربي'});
refresh();updateFrameRatio();drawInitial();
})();