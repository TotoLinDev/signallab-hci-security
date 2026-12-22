/* SignalLab adapters for the selected transitions.dev CSS recipes.
   Native controls and the app's synchronous state updates remain authoritative. */
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const motionStyle=()=>getComputedStyle(document.documentElement);
function ms(token,fallback){
 const value=motionStyle().getPropertyValue(token).trim(),n=parseFloat(value);
 return Number.isFinite(n)?(value.endsWith('ms')?n:value.endsWith('s')?n*1000:n):fallback;
}
const cleanup=new WeakMap();
const stopTimer=el=>{clearTimeout(cleanup.get(el));cleanup.delete(el)};
const later=(el,fn,delay)=>{stopTimer(el);cleanup.set(el,setTimeout(()=>{cleanup.delete(el);fn()},delay))};
function pressables(root){
 root.querySelectorAll('button').forEach(button=>{
  button.classList.add('t-press');
  if(button.matches('.sender-inspect, .icon-btn'))button.classList.add('t-press--icon');
 });
}
document.addEventListener('touchstart',()=>{},{passive:true});

// Persistent route navigation (the app owns aria-current, not an artificial tab role).
function syncNav(animate=true){
 const bar=document.querySelector('.desk-header nav');if(!bar)return;
 const tabs=[...bar.querySelectorAll('button[data-view]')];if(!tabs.length)return;
 let pill=bar.querySelector('.t-tabs-pill'),first=!pill;
 if(first){bar.classList.add('t-tabs');pill=document.createElement('span');pill.className='t-tabs-pill';pill.setAttribute('aria-hidden','true');bar.prepend(pill);tabs.forEach(t=>t.classList.add('t-tab'))}
 const active=tabs.find(t=>t.getAttribute('aria-current')==='page');
 if(!active||!bar.getClientRects().length){pill.hidden=true;return}
 const snap=first||pill.hidden||!animate||reduced();
 pill.hidden=false;
 if(snap)pill.style.transition='none';
 pill.style.transform=`translateX(${active.offsetLeft}px)`;
 pill.style.width=active.offsetWidth+'px';
 pill.style.top=active.offsetTop+'px';pill.style.height=active.offsetHeight+'px';
 if(snap){void pill.offsetWidth;pill.style.transition=''}
}
window.addEventListener('resize',()=>syncNav(false));

// Panel reveal: open on the same render, then release the temporary CSS hook
// so the element never keeps a composited layer or affects later interactions.
function revealPanel(el,kind='route'){
 if(!el||reduced())return;
 stopTimer(el);
 el.classList.add('t-panel-slide');el.dataset.motionPanel=kind;el.dataset.open='false';
 void el.offsetWidth;
 el.dataset.open='true';
 const duration=kind==='evidence'?ms('--duration-slow',400):ms('--duration-fast',250);
 later(el,()=>{el.classList.remove('t-panel-slide');delete el.dataset.motionPanel;delete el.dataset.open},duration+40);
}

// Native details/summary semantics, including keyboard operation and external
// programmatic open changes. Keep the body open only while the close runs;
// immediately remove closed content from focus navigation.
const disclosureState=new WeakMap();
function wireDisclosure(details,mode){
 if(disclosureState.has(details))return;
 const head=details.querySelector(':scope > summary');
 if(!head)return;
 let panel,inner;
 if(mode==='accordion'){
  panel=document.createElement('div');panel.className='t-acc-panel';
  const existing=details.querySelector(':scope > .disclosure-body');
  if(existing){inner=existing;inner.classList.add('t-acc-panel-inner')}
  else{inner=document.createElement('div');inner.className='t-acc-panel-inner';[...details.childNodes].filter(n=>n!==head).forEach(n=>inner.append(n))}
  panel.append(inner);details.append(panel);details.classList.add('t-acc');
 }else{
  panel=[...details.children].find(e=>e!==head);
  if(!panel)return;
  panel.classList.add('t-dropdown');panel.dataset.origin='bottom-center';inner=panel;
 }
 const state={desired:details.open,closing:false};disclosureState.set(details,state);
 const visual=open=>{
  if(mode==='accordion')details.dataset.open=String(open);
  else{
   panel.classList.toggle('is-open',open);
   panel.classList.toggle('is-closing',!open&&state.closing);
  }
  head.setAttribute('aria-expanded',String(open));
  inner.inert=!open;
 };
 visual(state.desired);
 function open(){
  stopTimer(details);state.closing=false;state.desired=true;
  if(!details.open){visual(false);details.open=true;void panel.offsetWidth}
  visual(true);
 }
 function close(){
  stopTimer(details);state.desired=false;state.closing=true;
  if(inner.contains(document.activeElement))head.focus({preventScroll:true});
  visual(false);
  const finish=()=>{state.closing=false;details.open=false;visual(false)};
  if(reduced()){finish();return}
  later(details,finish,ms(mode==='accordion'?'--acc-collapse':'--dropdown-close-dur',mode==='accordion'?250:150)+20);
 }
 head.addEventListener('click',e=>{e.preventDefault();state.desired?close():open()});
 details.addEventListener('toggle',()=>{
  // A delayed native toggle from our own click must not reopen a panel.
  if(state.closing&&details.open)return;
  if(!details.open){stopTimer(details);state.closing=false}
  state.desired=details.open;visual(state.desired);
 });
}

// Native dialog top layer + real Escape and focus restoration; the CSS state
// stays mounted for the closing duration. A second close is ignored.
const dialogStates=new WeakMap();
function wireDialog(dialog){
 if(dialogStates.has(dialog))return;
 const state={closing:false};dialogStates.set(dialog,state);
 dialog.classList.add('t-modal');dialog.classList.toggle('is-open',dialog.open);
 dialog.addEventListener('cancel',event=>{event.preventDefault();closeDialog(dialog)});
 dialog.addEventListener('close',()=>{
  // Ignore a queued close event after a rapid reopen.
  if(dialog.open)return;
  stopTimer(dialog);state.closing=false;dialog.classList.remove('is-open','is-closing');dialog.inert=false;
 });
}
function openDialog(dialog){
 if(!dialog)return;wireDialog(dialog);
 const state=dialogStates.get(dialog);stopTimer(dialog);state.closing=false;dialog.inert=false;
 dialog.classList.remove('is-closing','is-open');
 if(!dialog.open)dialog.showModal();
 void dialog.offsetWidth;dialog.classList.add('is-open');
}
function closeDialog(dialog,after){
 if(!dialog){after?.();return}
 wireDialog(dialog);
 const state=dialogStates.get(dialog);
 if(state.closing)return;
 if(!dialog.open){after?.();return}
 state.closing=true;dialog.classList.remove('is-open');dialog.classList.add('is-closing');dialog.inert=true;
 const finish=()=>{
  state.closing=false;dialog.inert=false;dialog.close();dialog.classList.remove('is-closing');after?.();
 };
 if(reduced())finish();else later(dialog,finish,ms('--modal-close-dur',150)+10);
}

// Keep the existing live-region announcement and display interval, then ease out.
function showToast(el,message){
 stopTimer(el);el.classList.add('t-toast');el.textContent=message;
 if(el.hidden){el.classList.remove('is-open');el.hidden=false;void el.offsetWidth}
 el.classList.add('is-open');
 later(el,()=>{
  el.classList.remove('is-open');
  if(reduced())el.hidden=true;
  else later(el,()=>{el.hidden=true},ms('--toast-close',250)+20);
 },3500);
}

// Digits-only subtle transition. Snapshot actual model-rendered numbers, not
// the animated text (old digits are decorative and removed after landing).
function snapshotNumbers(root){
 return new Map([...root.querySelectorAll('[data-motion-value]')].map(el=>[el.dataset.motionValue,Number(el.dataset.value)]));
}
function animateNumbers(root,previous){
 if(!previous?.size||reduced())return;
 root.querySelectorAll('[data-motion-value]').forEach(el=>{
  const prior=previous.get(el.dataset.motionValue),next=Number(el.dataset.value);
  if(!Number.isFinite(prior)||!Number.isFinite(next)||prior===next)return;
  const prev=prior.toLocaleString('en-US'),str=next.toLocaleString('en-US'),sameLength=prev.length===str.length;
  el.classList.add('t-subtle-number');el.style.setProperty('--subtle-dir',next>=prior?'1':'-1');
  el.setAttribute('aria-label',str);el.classList.remove('is-animating');el.replaceChildren();
  [...str].forEach((ch,i)=>{
   if(sameLength&&prev[i]===ch){el.append(ch);return}
   const slot=document.createElement('span');slot.className='t-subtle-slot';
   if(sameLength){const old=document.createElement('span');old.className='t-subtle-old';old.setAttribute('aria-hidden','true');old.textContent=prev[i];slot.append(old)}
   const fresh=document.createElement('span');fresh.className='t-subtle-new';fresh.textContent=ch;slot.append(fresh);el.append(slot);
  });
  void el.offsetHeight;el.classList.add('is-animating');
  later(el,()=>{el.textContent=str;el.classList.remove('is-animating');el.removeAttribute('aria-label')},ms('--subtle-dur',250)+25);
 });
}

// Two-axis FLIP uses the current visual rect, cancels the prior glide,
// then starts the next glide from that position. No blocking state changes.
function cancelPolicyMove(button){
 for(const animation of button.getAnimations())if(animation.id==='signallab-policy-flip')animation.cancel();
}
function movePolicyItem(button,dx,dy){
 if(reduced()||(Math.abs(dx)<.5&&Math.abs(dy)<.5))return;
 cancelPolicyMove(button);
 const ease=motionStyle().getPropertyValue('--tsort-ease').trim()||'cubic-bezier(0.22, 1, 0.36, 1)';
 const animation=button.animate([{translate:`${dx}px ${dy}px`},{translate:'0px 0px'}],{duration:ms('--tsort-dur',300),easing:ease});
 animation.id='signallab-policy-flip';
}
function wireDynamic(root){
 pressables(root);
 root.querySelectorAll('details.desk-options, details.disclosure-section').forEach(d=>wireDisclosure(d,'accordion'));
 root.querySelectorAll('details.case-picker').forEach(d=>wireDisclosure(d,'dropdown'));
}
function wireMotion(root){
 pressables(document);syncNav();wireDynamic(root);
 document.querySelectorAll('dialog.modal').forEach(wireDialog);
}
// Honor an OS preference change in flight, without adding a UI preference switch.
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{
 syncNav(false);
 if(!e.matches)return;
 document.querySelectorAll('.t-panel-slide').forEach(el=>{stopTimer(el);el.classList.remove('t-panel-slide');delete el.dataset.motionPanel;delete el.dataset.open});
 document.querySelectorAll('.t-subtle-number.is-animating').forEach(el=>{stopTimer(el);el.textContent=el.dataset.value;el.classList.remove('is-animating');el.removeAttribute('aria-label')});
 document.querySelectorAll('[data-policy-message]').forEach(cancelPolicyMove);
});
export {wireMotion,wireDynamic,revealPanel,openDialog,closeDialog,showToast,snapshotNumbers,animateNumbers,cancelPolicyMove,movePolicyItem,ms};
