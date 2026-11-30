/* Draw your notes v6: background presets and grid options. */
(()=>{
'use strict';
const app=window.DrawNotesAPI, el=id=>document.getElementById(id);
if(!app)return;
const panel=el('backgroundPanelV6'), menu=el('menu');
function refresh(){
 document.querySelectorAll('[data-bg]').forEach(b=>{b.setAttribute('aria-pressed',String(app.model.background===b.dataset.bg));b.style.background=b.dataset.bg;b.style.color=b.dataset.bg==='#26343d'?'white':'#254c4a'});
 document.querySelectorAll('[data-grid]').forEach(b=>b.setAttribute('aria-pressed',String((app.model.gridStyle||'dots')===b.dataset.grid)));
}
el('backgroundOptions').addEventListener('click',()=>{menu.hidden=true;panel.hidden=false;refresh();refreshTextures()});
el('closeBackgroundV6').addEventListener('click',()=>panel.hidden=true);
document.querySelectorAll('[data-bg]').forEach(b=>b.addEventListener('click',()=>{
 const before=app.snap();app.model.background=b.dataset.bg;app.commit(before);refresh();
}));
document.querySelectorAll('[data-grid]').forEach(b=>b.addEventListener('click',()=>{
 const before=app.snap();app.model.gridStyle=b.dataset.grid;app.commit(before);refresh();
}));
el('backgroundHSBV6').addEventListener('click',()=>{
 panel.hidden=true;
 // Reuse the established v5 HSB picker without modifying its implementation.
 const trigger=el('boardHSB');if(trigger)trigger.click();else app.notify('HSB палитра пока недоступна');
});

/* v7 surface selection extends the existing panel, never replaces HSB. */
const surfaceSection=document.createElement('div');
surfaceSection.className='background-surfaces-v7';
surfaceSection.innerHTML='<div style="font-size:12px;font-weight:700;color:#60777a;margin:15px 0 8px">Фактура доски</div><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px"><button data-surface="plain">◻ Обычная</button><button data-surface="cork">◌ Пробка</button><button data-surface="wood">▤ Светлое дерево</button><button data-surface="kraft">▧ Крафт</button><button data-surface="darkwood">▥ Тёмное дерево</button></div>';
panel.insertBefore(surfaceSection,el('backgroundHSBV6'));
for(const b of surfaceSection.querySelectorAll('[data-surface]')){
 b.style.cssText='padding:11px 6px;border:1px solid #d5e0dc;border-radius:12px;background:#f4f7f4;color:#344e4d;font-size:12px;min-height:44px';
 b.addEventListener('click',()=>{
  const before=app.snap();app.model.surface=b.dataset.surface;
  if(b.dataset.surface!=='plain')app.model.gridStyle='none';
  app.commit(before);refresh();refreshTextures();
 });
}
function refreshTextures(){
 for(const b of surfaceSection.querySelectorAll('[data-surface]')){
  const chosen=(app.model.surface||'plain')===b.dataset.surface;
  b.setAttribute('aria-pressed',String(chosen));
  b.style.outline=chosen?'2px solid #247a70':'none';
  b.style.background=b.dataset.surface==='cork'?'#d1a77b':b.dataset.surface==='wood'?'#e7c39e':b.dataset.surface==='kraft'?'#ead6b2':b.dataset.surface==='darkwood'?'#604638':'#f4f7f4';
  if(b.dataset.surface!=='plain'){
   b.style.backgroundImage='linear-gradient(#0005,#0005),url("./assets/surface-'+b.dataset.surface+'.webp")';
   b.style.backgroundSize='cover';
  }
  b.style.color=b.dataset.surface==='plain'?'#344e4d':'white';
 }
}
refreshTextures();

window.DrawNotesV6={refreshBackground:refresh};
refresh();
})();