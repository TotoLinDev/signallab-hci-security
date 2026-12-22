import { gsap } from 'gsap';
import { createObservatory as createDesk, exhibitFallback } from './observatory.js';
import { caseVisual } from './case-fallbacks.js';
import { wireMotion, wireDynamic, revealPanel, openDialog, closeDialog, showToast, snapshotNumbers, animateNumbers, cancelPolicyMove, movePolicyItem, ms } from './transitions.js';

const media=matchMedia('(prefers-reduced-motion: reduce)');
let context=null,disposeDesk=null,revision=0,pending=null,lastView=null,listeners=null;
const transient=new Set();
const reduced=()=>media.matches;
const find=s=>document.querySelector(s);
function tween(target,vars){if(!target||reduced()||((Array.isArray(target)||target instanceof NodeList)&&!target.length))return;return gsap.to(target,{duration:ms('--duration-fast',250)/1000,ease:'power2.out',overwrite:'auto',...vars});}
function enter(target,vars={}){if(!target||reduced())return;return gsap.fromTo(target,{y:12,opacity:.72,...vars},{y:0,x:0,opacity:1,rotationX:0,rotationY:0,scale:1,duration:.35,ease:'power3.out',clearProps:'transform,opacity'});}
function clean(){listeners?.abort();listeners=null;revision++;disposeDesk?.();disposeDesk=null;context?.revert();context=null;}
function flyClue(action){const target=find(`[data-clue="${action.clue}"]`);if(!target)return;target.classList.add('scan-in');revealPanel(target,'evidence');const source=find(`[data-evidence-source="${action.clue}"]`);if(!source)return;const from=source.getBoundingClientRect(),to=target.getBoundingClientRect();if(to.top>innerHeight||to.bottom<0)return;
 const chip=document.createElement('span');chip.className='clue-flight';chip.textContent=action.clue==='sender'?'01':'02';chip.setAttribute('aria-hidden','true');chip.style.left=`${Math.min(innerWidth-40,from.right-20)}px`;chip.style.top=`${Math.max(10,Math.min(innerHeight-40,from.top))}px`;document.body.append(chip);transient.add(chip);const removeChip=()=>{chip.remove();transient.delete(chip)};gsap.to(chip,{x:to.left+15-parseFloat(chip.style.left),y:to.top+14-parseFloat(chip.style.top),scale:.75,rotation:8,opacity:0,duration:.48,ease:'power2.inOut',onComplete:removeChip,onInterrupt:removeChip});
 tween(source,{boxShadow:'0 0 0 3px #43b7bd',duration:.12,onComplete:()=>gsap.to(source,{boxShadow:'0 0 0 0px transparent',duration:.35,clearProps:'boxShadow'})});
}
function carryDesk(){const host=find('#deskScene');if(!host||!disposeDesk)return;const rect=host.getBoundingClientRect();if(rect.bottom<0||rect.top>innerHeight)return;const dispose=disposeDesk;disposeDesk=null;host._desk?.open();Object.assign(host.style,{position:'fixed',left:rect.left+'px',top:rect.top+'px',width:rect.width+'px',height:rect.height+'px',margin:0,zIndex:18,pointerEvents:'none'});host.inert=true;host.setAttribute('aria-hidden','true');host.removeAttribute('id');document.body.append(host);transient.add(host);host._dispose=dispose;gsap.to(host,{opacity:0,scale:1.03,duration:.5,ease:'power2.inOut',onComplete:()=>{dispose();host.remove();transient.delete(host)}});}
function ghostFile(button){const source=button.closest('.case-file')?.querySelector('.case-generated');if(!source)return;const rect=source.getBoundingClientRect();if(rect.bottom<0||rect.top>innerHeight)return;const clone=source.cloneNode();clone.setAttribute('aria-hidden','true');clone.alt='';clone.className='case-image-flight';Object.assign(clone.style,{position:'fixed',left:rect.left+'px',top:rect.top+'px',width:rect.width+'px',height:rect.height+'px',margin:0,zIndex:20,pointerEvents:'none',borderRadius:'8px',objectFit:'cover',transformOrigin:'top left'});document.body.append(clone);transient.add(clone);queueMicrotask(()=>{const target=find('.case-mail .case-visual'),to=target?.getBoundingClientRect();gsap.to(clone,{x:to?to.left-rect.left:0,y:to?to.top-rect.top:-20,scaleX:to?to.width/rect.width:1,scaleY:to?to.height/rect.height:1,opacity:0,duration:.42,ease:'power3.inOut',onComplete:()=>{clone.remove();transient.delete(clone)}});});}
function bindDetails(root){root.querySelectorAll('details:not(.t-acc):not(.case-picker)').forEach(d=>{const summary=d.querySelector(':scope > summary');summary?.addEventListener('click',()=>{if(reduced())return;const opening=!d.open;if(opening)queueMicrotask(()=>{const children=[...d.children].filter(e=>e!==summary);if(children.length)enter(children,{y:-5,opacity:.65});if(d.id==='miraOptions'){const avatar=d.querySelector('.mira-guide > svg');if(avatar)gsap.fromTo(avatar,{rotation:-4},{rotation:0,duration:.4,transformOrigin:'bottom center',ease:'power2.out',clearProps:'transform'})}});else{tween(summary,{x:2,duration:.1,onComplete:()=>tween(summary,{x:0,clearProps:'transform'})})}},{signal:listeners.signal})});}
function bindCards(root){
 if(reduced())return;
 const finePointer=matchMedia('(hover:hover) and (pointer:fine)').matches;
 root.querySelectorAll('.case-file, .experiment-card').forEach(card=>{
  const stage=card.querySelector('.file-art, .experiment-art')||card;
  const layers=[...stage.querySelectorAll('.sample-warning, .sample-message, .sample-lanes > div')];
  const image=stage.querySelector('.case-generated');
  const targets=[stage,...layers,...(image?[image]:[])];
  listeners.signal.addEventListener('abort',()=>{
   gsap.killTweensOf(targets);
   gsap.set(targets,{clearProps:'transform'});
  },{once:true});
  function pose(x,y){
   tween(stage,{rotationX:-y*5,rotationY:x*7,transformPerspective:800,y:-1,duration:ms('--duration-fast',250)/1000});
   tween(image,{scale:1.025,x:x*3,y:y*2,duration:ms('--duration-slow',400)/1000});
   layers.forEach((layer,i)=>tween(layer,{z:6+i*6,x:x*(3+i*2),y:-y*(2+i),duration:ms('--duration-fast',250)/1000}));
  }
  function reset(){
   tween(stage,{rotationX:0,rotationY:0,y:0,duration:.5,clearProps:'transform'});
   tween(image,{scale:1,x:0,y:0,duration:.5,clearProps:'transform'});
   layers.forEach(layer=>tween(layer,{x:0,y:0,z:0,duration:.5,clearProps:'transform'}));
  }
  if(finePointer){
   card.addEventListener('pointermove',event=>{
    const r=card.getBoundingClientRect();
    pose(Math.max(-.5,Math.min(.5,(event.clientX-r.left)/r.width-.5)),Math.max(-.5,Math.min(.5,(event.clientY-r.top)/r.height-.5)));
   },{signal:listeners.signal});
   card.addEventListener('pointerleave',reset,{signal:listeners.signal});
  }
  card.addEventListener('focusin',()=>pose(.25,-.25),{signal:listeners.signal});
  card.addEventListener('focusout',reset,{signal:listeners.signal});
 });
}
function mount({view='home'}={}){
 clean();const previousView=lastView;lastView=view;const ticket=revision,action=pending;
 queueMicrotask(()=>{if(ticket!==revision)return;document.documentElement.dataset.motion=reduced()?'off':'on';const root=find('#main');if(!root)return;
  root.dataset.view=view;
  listeners=new AbortController();
  wireMotion(root);
  context=gsap.context(()=>{
   bindDetails(root);
   bindCards(root);
   if(!reduced()){
    if(action?.kind==='inspect'&&!action.closing)flyClue(action);
    else if(action?.kind==='inspect')revealPanel(find('#evidenceEntries'),'evidence');
    else if(action?.kind==='decide')revealPanel(find('.decision, .stage-heading'),'evidence');
    else if(action?.kind==='answer')revealPanel(find('.result-card'),'evidence');
    else if(action?.kind==='retry'||action?.kind==='case')revealPanel(find('.case-mail'));
    else if(action?.kind==='field-desk')revealPanel(find('#deskScene'));
    else if(action?.kind==='recall')revealPanel(find('.recall-feedback, .recall-question'),'evidence');
    else if(previousView&&previousView!==view){
      revealPanel(root.querySelector(view==='home'?'.welcome-hero':view==='simulation'?'.case-mail':'.intro'));
      // The new screen is already interactive; avoid fading its entire content.
    }
    else if(action?.kind==='next')revealPanel(root.querySelector(view==='transfer'?'.transfer-layout, .metrics':'.case-mail, .intro'));
   }
  },root);
  const host=find('#deskScene');if(host){try{disposeDesk=createDesk(host,{reduced:reduced(),onNavigate:route=>{if(route==='practice')find('.home-next, .hero-start')?.click();else document.querySelector(`[data-view="${route==='report'?'report':'experiments'}"]`)?.click()}})}catch(e){host.dataset.scene='fallback';host.querySelector('canvas')?.remove();console.warn('InboxLens: static illustration retained.',e.message)}}
 });
}
function capture(event){const button=event.target.closest('button');if(!button||button.disabled)return;
 let kind='button',clue=null,closing=false;const id=button.id;
 if(button.dataset.inspect){kind='inspect';clue=button.dataset.inspect;closing=button.getAttribute('aria-expanded')==='true';}
 else if(button.dataset.answer)kind='answer';else if(button.dataset.openCase!==undefined||button.dataset.jump!==undefined||button.dataset.reviewOne!==undefined)kind='case';else if(id==='readyDecision'||id==='backInspect')kind='decide';else if(id==='retryScenario')kind='retry';else if(id==='toggleFieldDesk')kind='field-desk';else if(id==='next'||id==='previous'||id==='openTransfer'||id==='confirmReset'||button.closest('#transferForm'))kind='next';else if(button.dataset.recall!==undefined||id==='resetRecall')kind='recall';else if(button.dataset.openview||button.dataset.view)kind='route';
 const action={kind,clue,closing},ticket=revision;
 pending=action;
 if(!reduced()){
  if(kind==='case'){if(button.matches('.hero-start, .home-next'))carryDesk();else ghostFile(button);}
  // CSS t-press owns button feedback; no competing click tween.
 }
 // Run after the app's target handler and its render microtask have completed.
 setTimeout(()=>{
  if(ticket!==revision||reduced()){if(pending===action)pending=null;return;}
  // These actions update a local part of the DOM without a full app render.
  // Design warning transitions are driven directly by updateDesignWarning.
  if(id==='policyRun'){revealPanel(find('.policy-overview'));revealPanel(find('.policy-trace'));revealPanel(find('.policy-board'));}
  if(id==='policyPin'||id==='policyCompareExample')revealPanel(find('.policy-comparison'),'evidence');
  if(button.dataset.policyMessage)revealPanel(find('#policyTraceDetail'),'evidence');
  if(button.dataset.locateClue){const source=find(`[data-evidence-source="${button.dataset.locateClue}"]`);tween(source,{boxShadow:'0 0 0 3px #9bbd77',onComplete:()=>tween(source,{boxShadow:'0 0 0 0px transparent',clearProps:'boxShadow'})});}
  // Native modal / toast transitions are driven by their actual open/close state.
  if(pending===action)pending=null;
 },0);
}
// Capture precedes app handlers; app state never waits for a tween to finish.
document.addEventListener('click',capture,true);
media.addEventListener('change',()=>{for(const el of transient){gsap.killTweensOf(el);el._dispose?.();el.remove();}transient.clear();mount({view:lastView})});
window.SignalMotion={mount,clean,reduced,gsap,exhibitFallback,caseArt:caseVisual,wireDynamic,revealPanel,openDialog,closeDialog,showToast,snapshotNumbers,animateNumbers,cancelPolicyMove,policyMove:movePolicyItem};
