'use strict';
const hero = document.getElementById('hero-video');
const toggle = document.getElementById('video-toggle');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
hero.muted = true;
function syncVideoButton() {
  const playing = !hero.paused && !hero.ended;
  toggle.textContent = playing ? 'Ⅱ 暂停背景' : '▷ 播放背景';
  toggle.setAttribute('aria-label', playing ? '暂停背景视频' : '播放背景视频');
}
function ensureVideo() {
  if (!hero.getAttribute('src')) hero.src = hero.dataset.src;
}
async function playHero() {
  ensureVideo();
  try { await hero.play(); } catch (_) { /* Leave the poster visible when autoplay is blocked. */ }
  syncVideoButton();
}
toggle.addEventListener('click', () => {
  if (hero.paused) playHero(); else hero.pause();
});
hero.addEventListener('play', syncVideoButton);
hero.addEventListener('pause', syncVideoButton);
hero.addEventListener('error', () => { toggle.hidden = true; });
reduceMotion.addEventListener('change', e => { if (e.matches) hero.pause(); });
if (!reduceMotion.matches) playHero(); else syncVideoButton();


let brief='';document.getElementById('compose').onclick=()=>{const value=document.getElementById('dream').value.trim();if(!value){document.getElementById('result').textContent='先写下一个你记得的片段吧。';return;}brief='你好，我想了解 Voyastra 的私人梦境短片定制。\n\n我的梦境片段：\n'+value+'\n\n想了解创作方式、交付内容、费用与档期。';document.getElementById('result').textContent=brief;document.getElementById('copy').hidden=false;};document.getElementById('copy').onclick=async()=>{try{await navigator.clipboard.writeText(brief);document.getElementById('copy').textContent='已复制 ✓';}catch(e){document.getElementById('copy').textContent='请选中上方文字复制';}};
