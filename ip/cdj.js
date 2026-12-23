// Dell's CDJ-3000 toggle (from jazz-ting-worldcup sf/index.html), wired to
// iTunes preview audio for The Catalog work pages.
function buildWaveform(){var el=document.getElementById('cdj-wave');if(!el||el.children.length)return;
 var pattern=[18,32,55,70,48,82,60,38,75,50,88,42,65,30,78,52,40,68,58,35,80,44,62,28,72,55,38,85,48,60];
 pattern.forEach(function(h,i){var bar=document.createElement('div');bar.className='cdj-wave-bar';
  bar.style.height=h+'%';bar.style.animationDelay=(i*0.035)+'s';el.appendChild(bar);});}
var cdjAudio=null;
function cdjFmt(s){if(!isFinite(s))return '00:00.000';var m=Math.floor(s/60),r=s-m*60;
 return String(m).padStart(2,'0')+':'+r.toFixed(3).padStart(6,'0');}
function cdjToggle(){var unit=document.getElementById('cdj');if(!unit||!unit.dataset.preview)return;
 var btn=document.getElementById('cdj-playbtn');
 if(!cdjAudio){cdjAudio=new Audio(unit.dataset.preview);
  cdjAudio.addEventListener('timeupdate',function(){
   document.getElementById('cdj-time').textContent=cdjFmt(cdjAudio.currentTime)+' / '+cdjFmt(cdjAudio.duration);});
  cdjAudio.addEventListener('ended',function(){unit.classList.remove('playing');
   btn.innerHTML='<svg viewBox="0 0 24 24"><polygon points="5,3 19,12 5,21" fill="currentColor"/></svg>';});}
 buildWaveform();
 if(unit.classList.contains('playing')){cdjAudio.pause();unit.classList.remove('playing');
  btn.innerHTML='<svg viewBox="0 0 24 24"><polygon points="5,3 19,12 5,21" fill="currentColor"/></svg>';}
 else{cdjAudio.play();unit.classList.add('playing');
  btn.innerHTML='<svg viewBox="0 0 24 24"><rect x="5" y="4" width="4" height="16" fill="currentColor"/><rect x="15" y="4" width="4" height="16" fill="currentColor"/></svg>';}}
function cdjCue(frac){var unit=document.getElementById('cdj');if(!unit||!unit.dataset.preview)return;
 if(!cdjAudio)cdjToggle();
 var seek=function(){if(isFinite(cdjAudio.duration))cdjAudio.currentTime=cdjAudio.duration*frac;};
 if(cdjAudio.readyState>=1)seek();else cdjAudio.addEventListener('loadedmetadata',seek,{once:true});
 if(!unit.classList.contains('playing'))cdjToggle();}
document.addEventListener('DOMContentLoaded',buildWaveform);
