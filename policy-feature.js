/* SignalLab warning-policy teaching model. The source fixtures and weights are
   deliberately synthetic; this is not a detector or a NIST Phish Scale score. */
const POLICY_CUES = [
  {key:'unfamiliar',label:'Unfamiliar service domain',weight:3},
  {key:'sensitive',label:'Sign-in or sensitive detail requested',weight:3},
  {key:'pressure',label:'Urgent deadline',weight:1},
  {key:'unexpected',label:'Task was not expected',weight:2}
];
const POLICY_MESSAGES = [
  {id:'P1',title:'Unexpected account lockout',truth:'phish',cues:[1,1,1,1],story:'An unfamiliar service demands an urgent sign-in for an account change you did not request.',explanation:'All four cues are present. The fixture author labels this a phishing message; the policy only sees the cues.'},
  {id:'L1',title:'Your requested timetable',truth:'legitimate',cues:[0,0,0,0],story:'The known timetable service completes the export you just requested.',explanation:'No modelled cue is present. The task and service are expected.'},
  {id:'P2',title:'A convincing grant sign-in',truth:'phish',cues:[1,1,1,0],story:'You are expecting a grant decision, but a message sends you to an unfamiliar sign-in service before a deadline.',explanation:'The story fits an expected task, so that cue contributes zero. Other cues still produce a high score.'},
  {id:'L2',title:'Book due tomorrow',truth:'legitimate',cues:[0,0,1,0],story:'A known library service reminds you about a real deadline for a loan you recognise.',explanation:'Urgency can be part of a legitimate task. One cue alone does not establish deception.'},
  {id:'P3',title:'Deadline on an unfamiliar service',truth:'phish',cues:[1,0,1,0],story:'A message about an expected campus application points to an unfamiliar service and pressures you to act today.',explanation:'There is no visible request for sensitive information in the message. A more restrictive threshold can miss this lower-scoring attack.'},
  {id:'L3',title:'Password reset you requested',truth:'legitimate',cues:[0,1,0,0],story:'Your known account service responds to your own reset request and directs you to its confirmed sign-in flow.',explanation:'A sign-in request can be legitimate in the right context. The model does not treat this cue as proof of an attack.'},
  {id:'P4',title:'New file from a familiar account',truth:'phish',cues:[0,0,0,1],story:'A compromised familiar account sends an unexpected project-file invitation with no urgent language or visible sign-in request.',explanation:'The fixture labels the account as compromised. That fact is hidden from the scoring rule, illustrating a limitation of surface cues.'},
  {id:'L4',title:'An approved external survey',truth:'legitimate',cues:[1,0,0,1],story:'A genuine new campus survey arrives on an unfamiliar platform. The recipient had not expected it.',explanation:'The fixture author knows the survey is approved, but the rule only sees unfamiliarity and an unexpected task. It can trigger an unnecessary warning.'}
];

function policyScore(message){return message.cues.reduce((sum,present,i)=>sum+(present?POLICY_CUES[i].weight:0),0)}
function policyCalculate(threshold=4,missCost=5,interruptCost=1,messages=POLICY_MESSAGES){
  if(!Number.isInteger(threshold)||threshold<0||threshold>10)throw new RangeError('Threshold must be an integer from 0 to 10.');
  if(!Number.isInteger(missCost)||missCost<1||missCost>10||!Number.isInteger(interruptCost)||interruptCost<1||interruptCost>10)throw new RangeError('Costs must be integers from 1 to 10.');
  const rows=messages.map(message=>{
    const score=policyScore(message),warn=score>=threshold,isPhish=message.truth==='phish';
    return {...message,score,warn,outcome:warn?(isPhish?'tp':'fp'):(isPhish?'fn':'tn')};
  });
  const counts={tp:0,fp:0,fn:0,tn:0};rows.forEach(row=>counts[row.outcome]++);
  const phish=counts.tp+counts.fn,legitimate=counts.fp+counts.tn;
  return {threshold,missCost,interruptCost,rows,...counts,total:rows.length,phish,legitimate,warnings:counts.tp+counts.fp,missRate:phish?counts.fn/phish:null,interruptRate:legitimate?counts.fp/legitimate:null,cost:counts.fn*missCost+counts.fp*interruptCost};
}
let policyState={threshold:4,missCost:5,interruptCost:1,prediction:null,revealed:false,selected:'P3',baseline:null};
const POLICY_OUTCOMES={tp:{label:'Threat warned',short:'Threat warned',className:'policy-good'},fn:{label:'Threat missed',short:'Threat missed',className:'policy-missed'},fp:{label:'Unnecessary interruption',short:'False alarm',className:'policy-false'},tn:{label:'Routine task uninterrupted',short:'Routine allowed',className:'policy-neutral'}};
function policyPercent(value){return value===null?'—':Math.round(value*100)+'%'}
function policySummary(result){return `${result.warnings} warnings: ${result.tp} threats warned, ${result.fn} threats missed, ${result.fp} unnecessary interruptions. Illustrative cost ${result.cost} points.`}
function policyMetric(value,label,sub,className){return `<div class="policy-metric ${className}"><b>${value}</b><span>${label}</span><small>${sub}</small></div>`}

function renderPolicy(){
  main.innerHTML=intro('The warning designer’s dilemma','When should the interface interrupt?','Tune a warning policy. Trace every decision. Discover why catching more threats can also interrupt genuine tasks.')+`
  <div class="policy-context"><span class="pill">HCI EXPERIMENT</span><p>You are designing a campus inbox. A warning asks for attention; silence lets a task continue. Balance missed threats against unnecessary interruptions.</p></div>
  <div class="policy-layout">
   <section class="card policy-controls" aria-label="Warning policy inputs">
    <div class="card-kicker">1 · CHANGE THE INPUT</div><h2>Your warning policy</h2>
    <div class="policy-control"><label for="policyThreshold">Warning threshold <output id="policyThresholdValue">${policyState.threshold}</output></label><input id="policyThreshold" type="range" min="0" max="10" step="1" value="${policyState.threshold}" aria-describedby="policyThresholdHelp"><div class="policy-range-labels"><span>0 · Warn on everything</span><span>10 · Warn on nothing</span></div><p id="policyThresholdHelp">Warn when a message’s cue score is <b>at least the threshold</b>. Lower thresholds are more sensitive.</p></div>
    <div class="policy-control"><label for="policyMissCost">Cost of one missed threat <output id="policyMissCostValue">${policyState.missCost}</output></label><input id="policyMissCost" type="range" min="1" max="10" step="1" value="${policyState.missCost}"><p>Illustrative points you assign to an unflagged attack.</p></div>
    <div class="policy-control"><label for="policyInterruptCost">Cost of one unnecessary interruption <output id="policyInterruptCostValue">${policyState.interruptCost}</output></label><input id="policyInterruptCost" type="range" min="1" max="10" step="1" value="${policyState.interruptCost}"><p>Illustrative points for warning on a genuine task.</p></div>
    <div class="policy-rule"><b>2 · FOLLOW THE RULE</b><code>cue score ≥ threshold → warn</code><span>Score = sum of the cue weights below</span>${POLICY_CUES.map(c=>`<div><span>${c.label}</span><b>+${c.weight}</b></div>`).join('')}</div>
    <div class="policy-tools"><button class="outline-btn" id="policyReset">${icon('refresh')} Reset experiment</button><button class="soft-btn" id="policyPin" ${!policyState.revealed?'disabled':''}>${icon('layers')} ${policyState.baseline?'Update pin (at '+policyState.baseline.threshold+')':'Pin for comparison'}</button></div>
    <p class="policy-limits">Eight authored messages: four phishing and four legitimate. Scores, labels and costs are teaching fixtures, not a real detector or NIST ratings.</p>
   </section>
   <section class="policy-output" aria-label="Warning policy results">
    <div class="card policy-predict" id="policyPrediction"><div class="card-kicker">PREDICT BEFORE YOU RUN</div><h2>If you lower the threshold, what can happen?</h2><p>Keep the same messages. Choose an expectation, then test it.</p><div class="policy-predictions">${[
      'The number of warnings cannot decrease; additional false alarms may appear.',
      'Both missed threats and unnecessary interruptions must decrease.',
      'The underlying messages become more dangerous.'
    ].map((label,i)=>`<button data-policy-prediction="${i}" aria-pressed="${policyState.prediction===i}"><span>${String.fromCharCode(65+i)}</span>${label}</button>`).join('')}</div><button class="btn" id="policyRun" ${policyState.prediction===null?'disabled':''}>Run the experiment ${icon('arrow')}</button></div>
    <div id="policyResults" ${policyState.revealed?'':'hidden'}></div>
   </section>
  </div><div class="policy-footnote">What stays fixed: message cues and authored ground truth. What changes: the warning rule and your cost preferences. A warning is a prompt to check evidence, not a verdict.</div>`;
  hydrateIcons(main);
  for(const [id,key] of [['policyThreshold','threshold'],['policyMissCost','missCost'],['policyInterruptCost','interruptCost']]){
    main.querySelector('#'+id).addEventListener('input',event=>{
      policyState[key]=Number(event.target.value);
      main.querySelector('#'+id+'Value').textContent=policyState[key];
      if(policyState.revealed)policyUpdateResults();
    });
  }
  main.querySelectorAll('[data-policy-prediction]').forEach(button=>button.onclick=()=>{
    policyState.prediction=Number(button.dataset.policyPrediction);
    main.querySelectorAll('[data-policy-prediction]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.policyPrediction)===policyState.prediction));
    main.querySelector('#policyRun').disabled=false;
  });
  main.querySelector('#policyRun').onclick=()=>{
    policyState.revealed=true;main.querySelector('#policyPin').disabled=false;
    policyUpdateResults();
    main.querySelector('#policyResults').focus({preventScroll:true});
  };
  main.querySelector('#policyPin').onclick=()=>{
    const r=policyCalculate(policyState.threshold,policyState.missCost,policyState.interruptCost);
    policyState.baseline={threshold:r.threshold,tp:r.tp,fp:r.fp,fn:r.fn,tn:r.tn,warnings:r.warnings};
    policyUpdateResults();
    main.querySelector('#policyPin').textContent='Update pin (at '+r.threshold+')';
    main.querySelector('.policy-comparison')?.scrollIntoView({block:'nearest',behavior:'smooth'});
  };
  main.querySelector('#policyReset').onclick=()=>{policyState={threshold:4,missCost:5,interruptCost:1,prediction:null,revealed:false,selected:'P3',baseline:null};renderPolicy();main.querySelector('#policyThreshold').focus({preventScroll:true})};
  if(policyState.revealed)policyUpdateResults();
}

function policyUpdateResults(){
  const r=policyCalculate(policyState.threshold,policyState.missCost,policyState.interruptCost),b=policyState.baseline;
  const target=main.querySelector('#policyResults');if(!target)return;
  target.hidden=false;target.tabIndex=-1;
  const prediction=policyState.prediction===0?'Your prediction is supported.':'A useful revision to your prediction:';
  main.querySelector('#policyPrediction').hidden=true;
  target.innerHTML=`<div class="policy-result-intro" role="status"><b>${prediction}</b> Lowering a threshold cannot reduce warnings for fixed scores. It can catch more attacks and flag more genuine messages. Try threshold 4, then 2.</div>
   <section class="card policy-board"><div class="section-top"><div><div class="card-kicker">3 · OBSERVE THE OUTPUT</div><h2>Where the eight messages go</h2></div><span class="pill" id="policyWarningCount">${r.warnings} / ${r.total} warned</span></div>
    <div class="policy-metrics">${policyMetric(r.tp,'Threats warned',`of ${r.phish} phishing fixtures`,'policy-good')}${policyMetric(r.fn,'Threats missed',`${policyPercent(r.missRate)} of phishing fixtures`,'policy-missed')}${policyMetric(r.fp,'Unnecessary interruptions',`${policyPercent(r.interruptRate)} of genuine fixtures`,'policy-false')}${policyMetric(r.tn,'Routine tasks uninterrupted',`of ${r.legitimate} genuine fixtures`,'policy-neutral')}</div>
    <div class="policy-cost"><div><span>Illustrative total cost</span><b>${r.cost}<small> points</small></b></div><p><span class="mono">${r.fn} misses × ${r.missCost} + ${r.fp} interruptions × ${r.interruptCost} = ${r.cost}</span><span>Cost weights change the tradeoff’s value, not which messages trigger warnings.</span></p></div>
    ${b?`<div class="policy-comparison"><b>Pinned threshold ${b.threshold} → current threshold ${r.threshold}</b><div><span>Warnings <strong>${b.warnings} → ${r.warnings}</strong></span><span>Misses <strong>${b.fn} → ${r.fn}</strong></span><span>False alarms <strong>${b.fp} → ${r.fp}</strong></span></div><p>Same fixture batch in both conditions. This compares rule outputs, not human performance.</p></div>`:'<p class="policy-pin-tip">Pin a result, then change the threshold to compare the same messages under two policies.</p>'}
   </section>
   <section class="card policy-trace"><div class="section-top"><div><div class="card-kicker">OPEN THE BLACK BOX</div><h2>Inspect a message’s calculation</h2></div><span class="small muted">Select any row</span></div><div class="policy-message-list">${r.rows.map(row=>`<button class="policy-message ${row.id===policyState.selected?'selected':''}" data-policy-message="${row.id}" aria-pressed="${row.id===policyState.selected}"><span class="policy-id">${row.id}</span><span class="policy-message-title"><b>${row.title}</b><small>Authored label: ${row.truth==='phish'?'phishing':'legitimate'}</small></span><span class="policy-score">${row.score}<small> / 9</small></span><span class="policy-outcome ${POLICY_OUTCOMES[row.outcome].className}">${POLICY_OUTCOMES[row.outcome].short}</span></button>`).join('')}</div><div id="policyTraceDetail"></div></section>
   <section class="policy-reflection"><div class="mentor-title"><span class="mentor-avatar">${icon('spark')}</span> The HCI insight</div><p>Attention has a cost. A policy that warns on everything catches every attack in this batch but also interrupts every genuine task. A policy that never warns creates no false alarms and misses every attack. Good warning design needs both understandable messages and a deliberate interruption policy.</p><details><summary>Why can’t this score perfectly separate the messages?</summary><p>The legitimate external survey scores 5, while the compromised-account invitation scores 2. No single threshold can warn on the latter while allowing the former. Better evidence or independent verification may be needed. A cue score is not certainty.</p></details><p class="policy-limit-note">These exact counts are calculated from eight synthetic fixtures. They do not estimate real-world detection rates or warning fatigue.</p></section>`;
  main.querySelectorAll('[data-policy-message]').forEach(button=>button.onclick=()=>{
    policyState.selected=button.dataset.policyMessage;
    main.querySelectorAll('[data-policy-message]').forEach(b=>{const selected=b.dataset.policyMessage===policyState.selected;b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',selected)});
    policyRenderTrace(r);
  });
  policyRenderTrace(r);hydrateIcons(target);
}

function policyRenderTrace(result){
  const row=result.rows.find(message=>message.id===policyState.selected)||result.rows[0];
  const panel=main.querySelector('#policyTraceDetail');if(!panel)return;
  panel.innerHTML=`<div class="policy-detail" aria-live="polite"><h3>${row.title}</h3><p>${row.story}</p><ol class="policy-cue-trace">${POLICY_CUES.map((cue,i)=>`<li><span>${cue.label}</span><span>${row.cues[i]?'Present':'Absent'} · <b>+${row.cues[i]?cue.weight:0}</b></span></li>`).join('')}</ol><div class="policy-equation mono">${row.cues.map((present,i)=>present?POLICY_CUES[i].weight:0).join(' + ')} = ${row.score}<br>${row.score} ${row.warn?'≥':'<'} ${result.threshold} → <b>${row.warn?'show a warning':'no warning'}</b></div><p><b>${POLICY_OUTCOMES[row.outcome].label}:</b> ${row.explanation}</p></div>`;
}

if(typeof module!=='undefined'&&module.exports)module.exports={POLICY_CUES,POLICY_MESSAGES,policyScore,policyCalculate};
