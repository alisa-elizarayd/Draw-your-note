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
el('backgroundOptions').addEventListener('click',()=>{menu.hidden=true;panel.hidden=false;refresh()});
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
window.DrawNotesV6={refreshBackground:refresh};
refresh();
})();