const gameDefs=[
  [
    "battleship",
    "🚢",
    "Association Fleet",
    "Choose the correct form to fire at the opposing fleet.",
    "1–2 players",
    "8–12 min",
    [
      "Choose vs AI or two-player mode, then select an 8×8, 10×10 or 12×12 ocean.",
      "Place five ships of lengths 6, 5, 4, 3 and 2 without overlaps; rotate, clear or auto-deploy as needed.",
      "Choose an enemy coordinate. Before any shot is fired, answer its verb-pattern question.",
      "A wrong language answer records a language miss and ends the attack. A correct answer fires at the chosen square.",
      "A successful hit earns 100 points in two-player mode; AI-mode points use the selected difficulty multiplier.",
      "In AI mode, Cadet targets randomly, Officer uses a checkerboard pattern, and Admiral follows up beside a hit.",
      "The first player or team to sink all five opposing ships wins."
    ]
  ],
  [
    "speed",
    "⚡",
    "Grammar Rush",
    "Race the clock through common gerund and infinitive patterns.",
    "Solo / whole class",
    "2–4 min",
    [
      "Begin with 60 seconds and a score of zero.",
      "Choose the form that completes the sentence.",
      "A correct answer adds 10 points and 2 seconds; the clock never rises above 60 seconds.",
      "A wrong answer removes 5 points and 3 seconds, but the score cannot fall below zero.",
      "A new question appears after a correct answer. Keep going until the clock reaches zero."
    ]
  ],
  [
    "hangman",
    "🔐",
    "Form Decoder",
    "Complete a clue by uncovering the missing verb form.",
    "Solo / teams",
    "5–7 min",
    [
      "Decode five missing verb forms. The base verb is given in brackets.",
      "Each form starts with six lives.",
      "A correct letter adds 10 points; a wrong letter removes one life and 5 points.",
      "Completing a word adds a 50-point bonus.",
      "Hint reveals one unused letter and costs 10 points and one life. Reveal shows the form and costs 25 points.",
      "A word ends when it is solved or its lives reach zero; the score never falls below zero."
    ]
  ],
  [
    "memory",
    "🧩",
    "Pattern Pairs",
    "Match each verb or expression with its matching pattern.",
    "1–4 players",
    "3–6 min",
    [
      "Match eight labelled prompts with their unique examples. Each pair illustrates a different use of the gerund or infinitive.",
      "Adjust the clock in 10-second steps before play; the minimum is 10 seconds.",
      "Press Start, then turn over two cards. A matching pair stays visible; a mismatch closes after a short pause.",
      "Pause freezes the clock. Time adjustments are disabled while the clock is running.",
      "Match all eight pairs before time runs out."
    ]
  ],
  [
    "defuse",
    "⏱️",
    "Defuse the Form",
    "Repair ten grammar errors before the countdown reaches zero.",
    "Solo / teams",
    "2–4 min",
    [
      "Repair ten verb-pattern errors in 60 seconds.",
      "Each question has three choices.",
      "A correct answer advances to the next stage immediately.",
      "A wrong answer removes 10 seconds; the same stage remains until it is answered correctly.",
      "Clear all ten stages before the clock reaches zero to defuse the challenge."
    ]
  ],
  [
    "clash",
    "💬",
    "Sentence Clash",
    "Use two prompts to build a sentence for your team.",
    "2 teams",
    "5–10 min",
    [
      "Both teams receive a grammar pattern and a topic.",
      "Create a clear sentence about the topic using the required pattern.",
      "Use the 60-second clock; it can be started or paused.",
      "Reveal the model sentence only after teams have produced their own.",
      "The teacher awards +10 for a successful sentence or −5 for an unsuccessful attempt; scores cannot be negative.",
      "Draw Prompt starts a fresh round with a new 60-second clock."
    ]
  ],
  [
    "jeopardy",
    "🎛️",
    "Grammar Jeopardy",
    "Choose from three full boards of YDT grammar questions for two teams.",
    "2 teams",
    "10–20 min",
    [
      "Choose any of the three boards. Each has five categories and twenty different questions.",
      "Each category has questions worth 100, 200, 300 or 400 points.",
      "Open a square. Ask a team to complete, explain, correct or rewrite the clue as instructed.",
      "Reveal the suggested answer and rule, then award the points. Select Nobody if neither team earns points.",
      "Exhibition Mode has no deductions. Competitive Mode also allows the teacher to deduct the square's value for a wrong answer.",
      "Team scores never fall below zero."
    ]
  ],
  [
    "ladder",
    "🏆",
    "YDT Ladder",
    "Climb ten YDT levels using two one-use lifelines.",
    "Solo / teams",
    "5–8 min",
    [
      "Complete ten YDT-style grammar questions to become a YDT Ace.",
      "One wrong answer ends the run and reveals the correct answer.",
      "50/50 removes two wrong choices and can be used once.",
      "Ask the Audience displays a simulated poll and can be used once.",
      "A correct answer advances exactly one level; reach level ten to win."
    ]
  ],
  [
    "party",
    "🎉",
    "Festival Shuffle",
    "Open grammar and surprise tiles in a two-team points game.",
    "2 teams",
    "8–15 min",
    [
      "Two teams choose from 24 shuffled festival tiles.",
      "Eighteen tiles contain spoken grammar tasks. A successful answer earns 25 points for the selected team.",
      "Six surprise tiles may add points, remove points, transfer points, swap scores or reset one team's score.",
      "The teacher chooses which team receives a question reward or surprise effect.",
      "Every opened tile becomes unavailable. Team scores cannot fall below zero."
    ]
  ],
  [
    "confidence",
    "🎚️",
    "Confidence Remix",
    "Judge a sentence and decide how confident you are.",
    "Exactly 2 players",
    "8–10 min",
    [
      "Two students play ten rounds using only classroom points.",
      "Both students decide whether the highlighted language sounds right or needs a remix.",
      "Each student chooses a confidence level from 1 to 5, then locks the answer. A locked choice cannot be changed.",
      "The answer appears only after both students have locked their decisions.",
      "A correct decision earns confidence × 10 points. An incorrect decision removes confidence × 5 points; scores cannot fall below zero.",
      "When a sentence needs a remix, the corrected sentence and language note are shown.",
      "The higher score after round ten wins; a tie is declared if the scores match."
    ]
  ],
  [
    "mogul",
    "🎲",
    "Grammar Mogul",
    "Complete sentences aloud to buy and upgrade campus venues.",
    "1–2 players",
    "15–30 min",
    [
      "Choose starting cash and play against the AI or in two-player/team mode.",
      "Roll two dice and move clockwise. Passing START earns $200 and doubles earn another roll. Three doubles in a row end your turn and make you miss your next turn.",
      "Answer correctly to buy an available venue. A wrong answer leaves it unowned.",
      "Landing on an opponent's venue transfers its rent to the owner.",
      "Owning every venue in a colour group doubles base rent and unlocks paid upgrades.",
      "Event cards, fees, bonuses and missed gigs change money or turns.",
      "A balance below −$400 ends the game; the other player or team wins."
    ]
  ]
];

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],shuffle=a=>{a=[...a];for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};let timer=null;
function stopGameClock(){if(timer!==null){clearInterval(timer);timer=null}}

const gameTimeouts=new Set();
function afterGameDelay(callback,delay){
  const timeout=setTimeout(()=>{
    gameTimeouts.delete(timeout);
    callback();
  },delay);
  gameTimeouts.add(timeout);
}
function show(id){
  stopGameClock();
  gameTimeouts.forEach(clearTimeout);
  gameTimeouts.clear();
  closeModal();
  closeRules();
  if($('#battleship').classList.contains('active')){
    fleetState.over=true;
    cancelFleetTarget();
    hideFleetImpact();
  }
  $$('.view').forEach(v=>v.classList.remove('active'));
  $('#'+id).classList.add('active');
  $$('.arcade-nav button').forEach(button=>{
    if(button.dataset.screen===id)button.setAttribute('aria-current','page');
    else button.removeAttribute('aria-current');
  });
  scrollTo(0,0);
}
function fillOpts(item,count=4){
  const distractors=item.opts.filter(option=>option!==item.a);
  return shuffle([item.a,...shuffle(distractors).slice(0,count-1)]);
}
function explainAnswer(item){
  return item.note?`${item.a} — ${item.note}`:item.a;
}
function setRevealedAnswer(item){
  $('#modalA').textContent=explainAnswer(item);
  $('#modalA').classList.add('hidden');
}
function renderGrammarGuide(){
  const accents=['#118680','#1978ac','#c9523c','#d88b15','#24804a'];
  const cards=$('#ruleGallery');
  for(const [index,entry] of grammarGuide.entries()){
    const card=document.createElement('details');
    card.className='rule-card';
    card.style.setProperty('--rule-accent',accents[index%accents.length]);
    const heading=document.createElement('summary');
    heading.textContent=entry.title;
    const list=document.createElement('ul');
    for(const [pattern,tip,example] of entry.rules){
      const line=document.createElement('li'),label=document.createElement('strong'),model=document.createElement('span');
      label.textContent=pattern;
      model.className='rule-example';
      model.textContent=example;
      line.append(label,document.createTextNode(' — '+tip),model);
      list.append(line);
    }
    card.append(heading,list);
    cards.append(card);
  }
}
renderGrammarGuide();
const arenaStyles=['fleet','rush','decoder','pairs','defuse','clash','jeopardy','ladder','festival','confidence','mogul'];
$('#gameGrid').innerHTML=gameDefs.map((g,i)=>`
  <article class="game glass" data-arena="${arenaStyles[i]}">
    <div class="game-art" aria-hidden="true"><span>${g[1]}</span></div>
    <div class="game-copy">
      <h2>${g[2]}</h2>
      <p>${g[3]}</p>
      <div class="game-meta"><span>${g[4]}</span><span>${g[5]}</span></div>
      <div class="game-actions"><button class="btn soft" onclick="showRules('${g[0]}')">Rules</button><button class="btn primary" onclick="start('${g[0]}')">Play<span class="sr-only"> ${g[2]}</span></button></div>
    </div>
  </article>`).join('');
for(const [index,game] of gameDefs.entries()){
  const view=$('#'+game[0]);
  view.dataset.arena=arenaStyles[index];
  const art=document.createElement('div');
  art.className='arena-strip';
  art.innerHTML=`<h1>${game[2]}</h1>`;
  view.setAttribute('aria-label',game[2]);
  view.prepend(art);
}

function showRules(id){const g=gameDefs.find(x=>x[0]===id);if(!g)return;$('#rulesTitle').textContent=g[2];$('#rulesMeta').innerHTML=`<span class="chip">${g[4]}</span><span class="chip">${g[5]}</span>`;$('#rulesList').innerHTML=g[6].map(rule=>`<li>${rule}</li>`).join('');$('#rulesModal').classList.add('show')}
function closeRules(){$('#rulesModal').classList.remove('show')}
function start(g){({battleship:initBattleship,speed:initSpeed,hangman:initHang,memory:initMemory,defuse:initDefuse,clash:initClash,jeopardy:initJeopardy,ladder:initLadder,party:initParty,confidence:initConfidence,mogul:initMogul})[g]()}

let spScore,spTime,spDeck;
function initSpeed(){
  show('speed');
  spScore=0;
  spTime=60;
  spDeck=shuffle(rushQuestions);
  nextSpeed();
  timer=setInterval(()=>changeSpeedTime(-1),1000);
}
function speedUI(){
  $('#speedScore').textContent=`Score ${spScore} · ${spTime}s`;
  $('#speedBar').style.width=(spTime/60*100)+'%';
  $('#speedBar').className='timerbar '+(spTime<11?'danger':'');
}
function changeSpeedTime(seconds){
  spTime=Math.max(0,Math.min(60,spTime+seconds));
  speedUI();
  if(spTime===0){
    alert(`Time! Final score: ${spScore}`);
    show('dashboard');
  }
}
function nextSpeed(){
  if(!spDeck.length)spDeck=shuffle(rushQuestions);
  const q=spDeck.pop();
  $('#speedHint').classList.add('hidden');
  $('#speedQ').innerHTML=`<small style="color:var(--cyan)">${q.section}</small><br>${q.q}`;
  $('#speedOpts').innerHTML=fillOpts(q).map(o=>`<button class="option">${o}</button>`).join('');
  const buttons=$$('#speedOpts .option');
  buttons.forEach(button=>button.onclick=()=>{
    if(button.textContent===q.a){
      buttons.forEach(b=>b.disabled=true);
      spScore+=10;
      button.classList.add('correct');
      changeSpeedTime(2);
      afterGameDelay(nextSpeed,350);
    }else{
      spScore=Math.max(0,spScore-5);
      button.classList.add('wrong');
      button.disabled=true;
      $('#speedHint').textContent=q.note;
      $('#speedHint').classList.remove('hidden');
      changeSpeedTime(-3);
    }
  });
  speedUI();
}

let hDeck,hIdx,hScore,hWord,hGuess,hLives,hFinished;
function initHang(){
  show('hangman');
  hDeck=shuffle(decoderQuestions).slice(0,5);
  hIdx=0;
  hScore=0;
  loadHang();
}
function loadHang(){
  if(hIdx===hDeck.length){
    alert(`Five forms decoded! Score ${hScore}`);
    show('dashboard');
    return;
  }
  const v=hDeck[hIdx];
  hWord=v.a.toUpperCase();
  hGuess=new Set();
  hLives=6;
  hFinished=false;
  $('#hangClue').textContent=v.q;
  renderHang();
}
function renderHang(revealed=false){
  const solved=[...hWord].every(c=>!/[A-Z]/.test(c)||hGuess.has(c));
  hFinished=solved||hLives===0;
  if(solved&&!revealed)hScore+=50;
  $('#hangScore').textContent=hScore;
  $('#hangProg').textContent=`Form ${hIdx+1}/${hDeck.length}`;
  $('#hangLives').textContent='◆'.repeat(hLives)+'▫️'.repeat(6-hLives);
  $('#hangSlots').innerHTML=[...hWord].map(c=>`<div class="slot">${hFinished||!/[A-Z]/.test(c)||hGuess.has(c)?c:''}</div>`).join('');
  $('#hangLetters').innerHTML=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(c=>`<button class="letter" ${hFinished||hGuess.has(c)?'disabled':''}>${c}</button>`).join('');
  $('#hangHint').disabled=hFinished||hLives<=1;
  $('#hangReveal').disabled=hFinished;
  $$('#hangLetters .letter').forEach(button=>button.onclick=()=>{
    const letter=button.textContent;
    hGuess.add(letter);
    if(hWord.includes(letter))hScore+=10;
    else{
      hLives--;
      hScore=Math.max(0,hScore-5);
    }
    renderHang();
  });
  if(hFinished)afterGameDelay(()=>{hIdx++;loadHang()},900);
}
function hangHint(){
  if(hFinished||hLives<=1)return;
  const unused=[...new Set([...hWord].filter(c=>/[A-Z]/.test(c)&&!hGuess.has(c)))];
  hGuess.add(randomFrom(unused));
  hLives--;
  hScore=Math.max(0,hScore-10);
  renderHang();
}
function hangReveal(){
  if(hFinished)return;
  [...hWord].forEach(c=>hGuess.add(c));
  hScore=Math.max(0,hScore-25);
  renderHang(true);
}

let memCards,memOpen,memMatches,memSecs,memRun;
function initMemory(){
  show('memory');
  memCards=shuffle(pairs.flatMap((pair,id)=>pair.map(t=>({id,t}))));
  memOpen=[];
  memMatches=0;
  memSecs=60;
  memRun=false;
  renderMemory();
  memUI();
}
function renderMemory(){
  $('#memGrid').innerHTML=memCards.map((c,i)=>`<button class="mcard" data-i="${i}">?</button>`).join('');
  $$('#memGrid .mcard').forEach(button=>button.onclick=()=>memFlip(button));
}
function memFlip(button){
  if(!memRun||memOpen.length===2||button.classList.contains('open'))return;
  button.classList.add('open');
  button.textContent=memCards[button.dataset.i].t;
  memOpen.push(button);
  if(memOpen.length<2)return;
  const [first,second]=memOpen;
  if(memCards[first.dataset.i].id===memCards[second.dataset.i].id){
    memOpen.forEach(card=>{card.classList.add('matched');card.disabled=true});
    memOpen=[];
    memMatches++;
    memUI();
    if(memMatches===pairs.length){
      memPause();
      alert(`All links restored with ${memSecs} seconds left!`);
    }
  }else afterGameDelay(()=>{
    memOpen.forEach(card=>{card.classList.remove('open');card.textContent='?'});
    memOpen=[];
  },700);
}
function memUI(){
  $('#memStatus').textContent=`Matches ${memMatches}/${pairs.length}`;
  $('#memTime').textContent=`${String(Math.floor(memSecs/60)).padStart(2,'0')}:${String(memSecs%60).padStart(2,'0')}`;
  $('#memStart').disabled=memRun||memSecs===0||memMatches===pairs.length;
}
function memStart(){
  if(memRun||memSecs===0||memMatches===pairs.length)return;
  memRun=true;
  memUI();
  timer=setInterval(()=>{
    memSecs--;
    memUI();
    if(memSecs===0){
      memPause();
      alert('Time is up!');
    }
  },1000);
}
function memPause(){
  memRun=false;
  stopGameClock();
  memUI();
}
function memAdjust(seconds){
  if(memRun||memMatches===pairs.length)return;
  memSecs=Math.max(10,memSecs+seconds);
  memUI();
}

let dDeck,dStage,dTime;
function initDefuse(){
  show('defuse');
  dDeck=shuffle(defuseQuestions).slice(0,10);
  dStage=0;
  dTime=600;
  nextDef();
  timer=setInterval(()=>changeDefTime(-1),100);
}
function changeDefTime(tenths){
  dTime=Math.max(0,dTime+tenths);
  defUI();
  if(dTime===0){
    alert('Time is up — restart the challenge and try again.');
    show('dashboard');
  }
}
function defUI(){
  $('#defStage').textContent=`Stage ${dStage+1}/${dDeck.length}`;
  $('#defTime').textContent=(dTime/10).toFixed(1);
}
function nextDef(){
  if(dStage===dDeck.length){
    alert(`Challenge defused with ${(dTime/10).toFixed(1)} seconds left!`);
    show('dashboard');
    return;
  }
  const q=dDeck[dStage];
  $('#defHint').classList.add('hidden');
  $('#defQ').innerHTML=`<small style="color:var(--cyan)">${q.section}</small><br>${q.q}`;
  $('#defOpts').innerHTML=fillOpts(q,3).map(o=>`<button class="option">${o}</button>`).join('');
  $$('#defOpts .option').forEach(button=>button.onclick=()=>{
    if(button.textContent===q.a){
      dStage++;
      nextDef();
    }else{
      button.classList.add('wrong');
      button.disabled=true;
      $('#defHint').textContent=q.note;
      $('#defHint').classList.remove('hidden');
      changeDefTime(-100);
    }
  });
  defUI();
}

let tA,tB,cSecs,cRun;
function initClash(){
  show('clash');
  tA=tB=0;
  clashNext();
}
function teamScore(t,n){
  if(t==='A')tA=Math.max(0,tA+n);
  else tB=Math.max(0,tB+n);
  clashUI();
}
function clashUI(){
  $('#teamA').textContent=tA;
  $('#teamB').textContent=tB;
  $('#clashTime').textContent=`${String(Math.floor(cSecs/60)).padStart(2,'0')}:${String(cSecs%60).padStart(2,'0')}`;
  $('#clashStart').disabled=cRun||cSecs===0;
}
function clashNext(){
  cSecs=60;
  clashPause();
  const [word,partner,example]=randomFrom(clashPrompts);
  $('#clashWords').innerHTML=`<div class="wordtile">${word}</div><b>+</b><div class="wordtile">${partner}</div>`;
  $('#clashExample').textContent=example;
  $('#clashExample').classList.add('hidden');
}
function toggleExample(){$('#clashExample').classList.toggle('hidden')}
function clashStart(){
  if(cRun||cSecs===0)return;
  cRun=true;
  clashUI();
  timer=setInterval(()=>{
    cSecs--;
    if(cSecs===0){
      clashPause();
      alert("Time's up!");
    }else clashUI();
  },1000);
}
function clashPause(){
  cRun=false;
  stopGameClock();
  clashUI();
}
let jScores=[0,0],jRisk=false,jCurrent,jSet=0;
const jUsed=new Set();
function initJeopardy(){
  show('jeopardy');
  jSet=0;
  jRisk=false;
  $('#jMode').textContent='Exhibition Mode';
  $('#jMode').className='btn green';
  $('#jSet').replaceChildren(...jeopardyBoards.map((_,index)=>new Option(`Board ${index+1}`,index)));
  $('#jSet').onchange=changeJeopardyBoard;
  resetJeopardyBoard();
}
function resetJeopardyBoard(){
  jScores=[0,0];
  jUsed.clear();
  jCurrent=null;
  closeModal();
  renderJeopardy();
}
function changeJeopardyBoard(){
  const select=$('#jSet');
  if(jUsed.size>0&&jUsed.size<20&&!confirm('Change board and reset both scores?')){
    select.value=jSet;
    return;
  }
  jSet=Number(select.value);
  resetJeopardyBoard();
}
function renderJeopardy(){
  let html=jeopardyCategories.map(category=>`<div class="cat">${category}</div>`).join('');
  for(let level=0;level<4;level++){
    html+=jeopardyCategories.map((category,col)=>`<button class="value" data-col="${col}" data-level="${level}" aria-label="${category}, ${(level+1)*100} points">${(level+1)*100}</button>`).join('');
  }
  $('#jBoard').innerHTML=html;
  $$('#jBoard .value').forEach(button=>button.onclick=()=>openJ(button));
  updateJeopardyScore();
}
function updateJeopardyScore(){
  const [blue,orange]=jScores;
  $('#jA').textContent=blue;
  $('#jB').textContent=orange;
  const progress=$('#jProgress');
  progress.textContent=jUsed.size===20
    ? (blue===orange?'Board complete. It’s a tie.':`Board complete. Team ${blue>orange?'Blue':'Orange'} wins.`)
    : `${jUsed.size} of 20 clues played`;
}
function toggleJMode(){
  jRisk=!jRisk;
  $('#jMode').textContent=jRisk?'Competitive Mode':'Exhibition Mode';
  $('#jMode').className='btn '+(jRisk?'red':'green');
}
function openJ(cell){
  const {col,level}=cell.dataset;
  const key=`${col}-${level}`;
  if(jUsed.has(key))return;
  const item=jeopardyBoards[jSet][col][level],points=(Number(level)+1)*100;
  jCurrent={cell,key,points};
  $('#modalQ').textContent=`${jeopardyCategories[col]} · ${points} points\n\n${item.q}`;
  setRevealedAnswer(item);
  $('#modalControls').innerHTML=`<button class="btn primary" onclick="$('#modalA').classList.remove('hidden')">Reveal Answer</button>
    <button class="btn j-blue" onclick="awardJ(0,1)">+ Blue</button>
    ${jRisk?'<button class="btn red" onclick="awardJ(0,-1)">− Blue</button>':''}
    <button class="btn j-orange" onclick="awardJ(1,1)">+ Orange</button>
    ${jRisk?'<button class="btn red" onclick="awardJ(1,-1)">− Orange</button>':''}
    <button class="btn soft" onclick="awardJ(null,0)">Nobody</button>`;
  $('#modal').classList.add('show');
  $('#modalControls button').focus();
}
function awardJ(team,sign){
  if(!jCurrent)return;
  const {key,cell,points}=jCurrent;
  if(team!==null)jScores[team]=Math.max(0,jScores[team]+sign*points);
  jUsed.add(key);
  cell.disabled=true;
  cell.classList.add('used');
  cell.textContent='✓';
  jCurrent=null;
  updateJeopardyScore();
  closeModal();
  const next=$('#jBoard .value:not(:disabled)');
  (next||$('#jSet')).focus();
}
function closeModal(){$('#modal').classList.remove('show')}

let lDeck,lLevel,lCurrent,lAnswered,lUsedFifty,lUsedAudience;
function initLadder(){
  show('ladder');
  lDeck=ladderQuestions.flatMap(group=>shuffle(group).slice(0,2));
  lLevel=0;
  lUsedFifty=lUsedAudience=false;
  renderLevels();
  nextLad();
}
function renderLevels(){
  $('#levels').innerHTML=['Warm-up','Pattern Check','Gerund Round','Infinitive Round','Context Check','Error Check','Meaning Shift','Structure Challenge','YDT Challenge','YDT Ace'].map((x,i)=>`<div class="level ${i===lLevel?'active':''}">${i+1}. ${x}</div>`).join('');
}
function updateLadderLifelines(){
  $('#fifty').disabled=lAnswered||lUsedFifty;
  $('#audience').disabled=lAnswered||lUsedAudience;
}
function nextLad(){
  if(lLevel===lDeck.length){
    alert('You are a YDT Ace!');
    show('dashboard');
    return;
  }
  lCurrent=lDeck[lLevel];
  lAnswered=false;
  updateLadderLifelines();
  $('#ladQ').innerHTML=`<small style="color:var(--cyan)">${lCurrent.section}</small><br>${lCurrent.q}`;
  $('#poll').classList.add('hidden');
  $('#ladOpts').innerHTML=fillOpts(lCurrent).map(o=>`<button class="option">${o}</button>`).join('');
  const buttons=$$('#ladOpts .option');
  buttons.forEach(button=>button.onclick=()=>{
    lAnswered=true;
    buttons.forEach(b=>b.disabled=true);
    updateLadderLifelines();
    const item=lCurrent;
    if(button.textContent===item.a){
      button.classList.add('correct');
      lLevel++;
      renderLevels();
      afterGameDelay(nextLad,350);
    }else{
      button.classList.add('wrong');
      afterGameDelay(()=>{
        alert(`The correct answer was: ${explainAnswer(item)}`);
        show('dashboard');
      },500);
    }
  });
}
function use5050(){
  if(lAnswered||lUsedFifty)return;
  const wrong=$$('#ladOpts .option').filter(b=>b.textContent!==lCurrent.a);
  shuffle(wrong).slice(0,2).forEach(b=>b.classList.add('hidden'));
  $('#poll').classList.add('hidden');
  lUsedFifty=true;
  updateLadderLifelines();
}
function useAudience(){
  if(lAnswered||lUsedAudience)return;
  const buttons=$$('#ladOpts .option:not(.hidden)');
  const correctShare=Math.floor(62+Math.random()*20),wrongShare=100-correctShare,wrongCount=buttons.length-1;
  let wrongIndex=0;
  $('#poll').textContent=buttons.map(button=>{
    const share=button.textContent===lCurrent.a?correctShare:Math.floor(wrongShare/wrongCount)+(wrongIndex++<wrongShare%wrongCount?1:0);
    return `${button.textContent}: ${share}%`;
  }).join(' · ');
  $('#poll').classList.remove('hidden');
  lUsedAudience=true;
  updateLadderLifelines();
}
let partyData,pScores=[0,0],partyCurrent;
function initParty(){pScores=[0,0];partyData=shuffle([...shuffle(festivalQuestions).slice(0,18).map(q=>({type:'q',q})),{type:'p',act:'gain',n:50,text:'Bonus Tile: +50'},{type:'p',act:'lose',n:25,text:'Missed Deadline: −25'},{type:'p',act:'steal',n:50,text:'Score Transfer: steal 50'},{type:'p',act:'swap',text:'Remix: swap scores'},{type:'p',act:'zero',text:'Technical Failure: score becomes 0'},{type:'p',act:'gain',n:100,text:'Golden Ticket: +100'}]);show('party');renderParty()}function renderParty(){$('#pA').textContent=pScores[0];$('#pB').textContent=pScores[1];$('#partyTiles').innerHTML=partyData.map((x,i)=>`<button class="tile" data-i="${i}">${i+1}</button>`).join('');$$('.tile').forEach(b=>b.onclick=()=>openParty(+b.dataset.i,b))}function openParty(i,cell){if(cell.classList.contains('used'))return;partyCurrent={item:partyData[i],cell};let x=partyCurrent.item;if(x.type==='q'){$('#modalQ').textContent=x.q.q;setRevealedAnswer(x.q);$('#modalControls').innerHTML=`<button class="btn primary" onclick="$('#modalA').classList.remove('hidden')">Reveal</button> <button class="btn green" onclick="resolveParty(0,25)">+25 Blue</button> <button class="btn red" onclick="resolveParty(1,25)">+25 Orange</button> <button class="btn soft" onclick="resolveParty(-1,0)">Incorrect</button>`}else{$('#modalQ').textContent=x.text;$('#modalA').classList.add('hidden');$('#modalControls').innerHTML=`<button class="btn green" onclick="powerParty(0)">Apply to Blue</button> <button class="btn red" onclick="powerParty(1)">Apply to Orange</button>`}$('#modal').classList.add('show')}function resolveParty(t,n){if(t>=0)pScores[t]+=n;partyCurrent.cell.classList.add('used');$('#pA').textContent=pScores[0];$('#pB').textContent=pScores[1];closeModal()}function powerParty(t){let x=partyCurrent.item,o=1-t;if(x.act==='gain')pScores[t]+=x.n;if(x.act==='lose')pScores[t]=Math.max(0,pScores[t]-x.n);if(x.act==='steal'){let n=Math.min(x.n,pScores[o]);pScores[o]-=n;pScores[t]+=n}if(x.act==='swap')[pScores[0],pScores[1]]=[pScores[1],pScores[0]];if(x.act==='zero')pScores[t]=0;partyCurrent.cell.classList.add('used');$('#pA').textContent=pScores[0];$('#pB').textContent=pScores[1];closeModal()}
let conf={deck:[],round:0,scores:[0,0],verdict:[null,null],level:[0,0],locked:[false,false],finished:false};
function initConfidence(){conf={deck:shuffle(confidenceItems).slice(0,10),round:0,scores:[0,0],verdict:[null,null],level:[0,0],locked:[false,false],finished:false};show('confidence');renderConfidence()}
function renderConfidence(){if(conf.round>=10){finishConfidence();return}const item=conf.deck[conf.round];$('#confRound').textContent=conf.round+1;$('#confScoreA').textContent=conf.scores[0];$('#confScoreB').textContent=conf.scores[1];$('#confFocus').textContent=item.focus;$('#confFocus').classList.remove('hidden');$('#confSentence').innerHTML=item.s;$('#confReveal').classList.add('hidden');$('#confNext').classList.add('hidden');$('.conf-prompt').classList.remove('hidden');$('.conf-players').classList.remove('hidden');conf.verdict=[null,null];conf.level=[0,0];conf.locked=[false,false];[0,1].forEach(p=>{const panel=$('#confPanel'+(p?'B':'A'));panel.classList.remove('locked');panel.querySelectorAll('[data-verdict]').forEach(b=>{b.classList.remove('selected');b.disabled=false;b.onclick=()=>selectConfidenceVerdict(p,b.dataset.verdict==='true')});const meter=panel.querySelector('.confidence-meter');meter.innerHTML=[1,2,3,4,5].map(n=>`<button data-level="${n}" aria-label="Confidence ${n}">${'★'.repeat(n)}</button>`).join('');meter.querySelectorAll('button').forEach(b=>b.onclick=()=>selectConfidenceLevel(p,+b.dataset.level));const lock=panel.querySelector('[data-lock]');lock.textContent=p?'Lock B':'Lock A';lock.disabled=true;lock.onclick=()=>lockConfidence(p)})}
function selectConfidenceVerdict(p,value){if(conf.locked[p])return;conf.verdict[p]=value;const panel=$('#confPanel'+(p?'B':'A'));panel.querySelectorAll('[data-verdict]').forEach(b=>b.classList.toggle('selected',(b.dataset.verdict==='true')===value));updateConfidenceLock(p)}
function selectConfidenceLevel(p,value){if(conf.locked[p])return;conf.level[p]=value;const panel=$('#confPanel'+(p?'B':'A'));panel.querySelectorAll('[data-level]').forEach(b=>b.classList.toggle('selected',+b.dataset.level===value));updateConfidenceLock(p)}
function updateConfidenceLock(p){$('#confPanel'+(p?'B':'A')).querySelector('[data-lock]').disabled=conf.verdict[p]===null||!conf.level[p]}
function lockConfidence(p){if(conf.locked[p]||conf.verdict[p]===null||!conf.level[p])return;conf.locked[p]=true;const panel=$('#confPanel'+(p?'B':'A'));panel.classList.add('locked');panel.querySelectorAll('button').forEach(b=>b.disabled=true);panel.querySelector('[data-lock]').textContent='Locked ✓';if(conf.locked.every(Boolean))revealConfidence()}
function revealConfidence(){const item=conf.deck[conf.round],changes=[0,0];[0,1].forEach(p=>{const right=conf.verdict[p]===item.ok;changes[p]=right?conf.level[p]*10:-conf.level[p]*5;conf.scores[p]=Math.max(0,conf.scores[p]+changes[p])});$('#confScoreA').textContent=conf.scores[0];$('#confScoreB').textContent=conf.scores[1];$('#confReveal').innerHTML=`<b>${item.ok?'✓ Sounds right':'↻ Needs a remix'}</b><p>${item.fix}</p><p>${item.note}</p><div class="conf-result"><span>Student A: ${changes[0]>=0?'+':''}${changes[0]}</span><span>Student B: ${changes[1]>=0?'+':''}${changes[1]}</span></div>`;$('#confReveal').classList.remove('hidden');$('#confNext').textContent=conf.round===9?'See final result →':'Next round →';$('#confNext').classList.remove('hidden')}
function nextConfidence(){if(conf.finished||!conf.locked.every(Boolean))return;conf.round++;renderConfidence()}
function finishConfidence(){conf.finished=true;$('#confFocus').classList.add('hidden');$('#confRound').textContent=10;$('.conf-prompt').classList.add('hidden');$('.conf-players').classList.add('hidden');const a=conf.scores[0],b=conf.scores[1],result=a===b?'It’s a tie — both students earned the same score.':a>b?'Student A wins!':'Student B wins!';$('#confSentence').innerHTML=`<div class="conf-winner">${result}</div>`;$('#confReveal').innerHTML=`<div class="conf-result"><span>Student A: <b>${a}</b></span><span>Student B: <b>${b}</b></span></div><p style="text-align:center"><button class="btn primary" onclick="initConfidence()">Play again</button> <button class="btn soft" onclick="show('dashboard')">Back to Hub</button></p>`;$('#confReveal').classList.remove('hidden');$('#confNext').classList.add('hidden')}
function confirmConfidenceExit(){if(!conf.finished&&conf.round<10&&!confirm('Leave this match? Current scores will be cleared.'))return;show('dashboard')}
const mogGroupColors={brown:'#92400e',cyan:'#0891b2',magenta:'#c026d3',orange:'#ea580c',red:'#dc2626',yellow:'#eab308',green:'#16a34a',blue:'#2563eb'};
const mogSpaces=[
{name:'START',type:'start',icon:'🎤'},{name:'Library Desk',type:'property',group:'brown',price:120,rent:35},{name:'Campus Event',type:'event',icon:'💿'},{name:'Bookshop',type:'property',group:'brown',price:120,rent:35},{name:'Media Lab',type:'property',group:'cyan',price:160,rent:50},{name:'Project Room',type:'property',group:'cyan',price:160,rent:50},{name:'Lab Fee',type:'fee',amount:100,icon:'🔌'},{name:'Language Lab',type:'property',group:'cyan',price:180,rent:55},{name:'Study Break',type:'rest',icon:'🛋️'},{name:'Lecture Theatre',type:'property',group:'magenta',price:200,rent:70},{name:'Debate Hall',type:'property',group:'magenta',price:200,rent:70},{name:'Campus Event',type:'event',icon:'🎴'},{name:'Conference Hall',type:'property',group:'magenta',price:220,rent:75},{name:'Learning Centre',type:'property',group:'orange',price:240,rent:85},{name:'Activity Fee',type:'fee',amount:140,icon:'🧾'},{name:'Study Café',type:'property',group:'orange',price:240,rent:85},{name:'SCHOLARSHIP',type:'bonus',amount:200,icon:'🏆'},{name:'Writing Centre',type:'property',group:'orange',price:260,rent:90},{name:'Print Room',type:'property',group:'red',price:280,rent:100},{name:'Campus Event',type:'event',icon:'🎧'},{name:'Robotics Lab',type:'property',group:'red',price:280,rent:100},{name:'Science Lab',type:'property',group:'red',price:300,rent:110},{name:'Field Trip Fee',type:'fee',amount:120,icon:'📣'},{name:'Summer School',type:'property',group:'yellow',price:320,rent:120},{name:'MISSED LESSON',type:'skip',icon:'⏸️'},{name:'Sports Hall',type:'property',group:'yellow',price:320,rent:120},{name:'Art Studio',type:'property',group:'green',price:360,rent:140},{name:'Campus Event',type:'event',icon:'✨'},{name:'Design Workshop',type:'property',group:'green',price:360,rent:140},{name:'Student Union',type:'property',group:'blue',price:400,rent:160},{name:'Exam Bonus',type:'bonus',amount:150,icon:'📈'},{name:'Graduation Hall',type:'property',group:'blue',price:450,rent:180}];
const mogCards=[
  {text:'Your project earns a school grant: +$180.',delta:180},
  {text:'The debate team wins first prize: +$220.',delta:220},
  {text:'A broken projector needs replacing: −$120.',delta:-120},
  {text:'Both teams receive a study stipend: +$100 each.',both:100},
  {text:'Your team earns an $80 transfer from its rival.',steal:80},
  {text:'An unexpected activity fee costs $90.',delta:-90},
  {text:'The headteacher grants one free venue upgrade.',upgrade:true},
  {text:'A successful school fair earns +$150.',delta:150},
  {text:'A missed meeting costs your next turn.',skip:true}
];
let m={};
const compactMogBoard=matchMedia('(max-width:1024px)');
compactMogBoard.addEventListener('change',placeMogControls);

function placeMogControls(){
  const controls=$('#mogControls');
  if(compactMogBoard.matches)$('#mogGame').prepend(controls);
  else $('#mogBoard').append(controls);
}
function initMogul(){
  show('mogul');
  m={setupCash:1500,mode:'ai'};
  $('#mogSetup').classList.remove('hidden');
  $('#mogGame').classList.add('hidden');
  const cashChoices=$$('#mogCashChoices .choice'),modeChoices=$$('#mogModeChoices .choice');
  cashChoices.forEach(button=>{
    button.classList.toggle('selected',+button.dataset.cash===m.setupCash);
    button.onclick=()=>{
      m.setupCash=+button.dataset.cash;
      cashChoices.forEach(choice=>choice.classList.toggle('selected',choice===button));
    };
  });
  modeChoices.forEach(button=>{
    button.classList.toggle('selected',button.dataset.mode===m.mode);
    button.onclick=()=>{
      m.mode=button.dataset.mode;
      modeChoices.forEach(choice=>choice.classList.toggle('selected',choice===button));
    };
  });
}
function startMogulGame(){
  const {setupCash:cash,mode}=m;
  m={
    mode,money:[cash,cash],pos:[0,0],owner:{},levels:{},turn:0,skip:[false,false],
    freeUpgrade:[0,0],dice:[0,0],doublesCount:0,extraRoll:false,phase:'roll',
    status:'Team Blue opens the campus.',log:[]
  };
  $('#mogSetup').classList.add('hidden');
  $('#mogGame').classList.remove('hidden');
  mogLog(`Game started with $${cash} per player · ${mode==='ai'?'against AI':'VS mode'}.`);
  renderMog();
}
function mogPlayerName(t){return t===0?'Team Blue':(m.mode==='ai'?'AI Orange':'Team Orange')}
function mogFormatMoney(n){return `${n<0?'−':''}$${Math.abs(n)}`}
function mogBoardPosition(i){
  if(i<9)return {r:1,c:i+1};
  if(i<16)return {r:i-7,c:9};
  if(i<25)return {r:9,c:25-i};
  return {r:33-i,c:1};
}
function mogOwnsGroup(t,group){
  return t!==undefined&&mogSpaces.every((space,i)=>space.group!==group||m.owner[i]===t);
}
function mogRent(i){
  const s=mogSpaces[i],level=m.levels[i]||0,setBonus=mogOwnsGroup(m.owner[i],s.group)?2:1;
  return Math.round(s.rent*setBonus*(1+level*.75));
}
function mogUpgradeCost(i){return Math.round(mogSpaces[i].price*.5)}
function mogCanUpgrade(i){
  const s=mogSpaces[i],level=m.levels[i]||0,t=m.turn;
  return s.type==='property'&&m.owner[i]===t&&mogOwnsGroup(t,s.group)&&level<3&&(m.freeUpgrade[t]>0||m.money[t]>=mogUpgradeCost(i));
}
function mogLog(msg){
  m.log.push(msg);
  if(m.log.length>12)m.log.shift();
}
function mogIsAI(){return m.mode==='ai'&&m.turn===1}
function mogTurnStatus(){
  const name=mogPlayerName(m.turn);
  switch(m.phase){
    case 'roll': return m.doublesCount?`${name} can roll again.`:`${name}'s turn. Roll two dice.`;
    case 'moving': return `${name} is moving…`;
    case 'quiz': return mogIsAI()?'AI Orange is answering…':'Answer the venue question.';
    case 'upgrade': return 'Upgrade this venue or end your turn.';
    case 'ai-wait': return 'AI Orange is planning its move…';
    case 'over': return 'Game over';
  }
}
function renderMog(){
  const board=$('#mogSpaces'),controls=$('#mogControls');
  board.innerHTML=mogSpaces.map((s,i)=>{
    const {r,c}=mogBoardPosition(i),owner=m.owner[i],level=m.levels[i]||0;
    const tokens=m.pos.map((position,t)=>position===i?(t?'🟠':'🔵'):'').join('');
    const property=s.type==='property',corner=[0,8,16,24].includes(i);
    return `<div class="mog-space ${corner?'corner':''} ${tokens?'current':''}" style="grid-row:${r};grid-column:${c};${property?`--group:${mogGroupColors[s.group]}`:''}" title="${property?`Price $${s.price} · Base rent $${s.rent}`:s.name}">
      ${property?'<span class="mog-stripe"></span>':''}<b>${s.icon||''} ${s.name}</b><div class="mog-tokens">${tokens}</div>
      ${property?`<span class="mog-price">$${s.price} · rent $${mogRent(i)}</span>`:''}
      ${owner!==undefined?`<span class="mog-owner p${owner}">${mogPlayerName(owner)}</span>`:''}
      ${level?`<span class="mog-upgrades">${'★'.repeat(level)}</span>`:''}
    </div>`;
  }).join('');
  const canRoll=m.phase==='roll'&&!mogIsAI(),canUpgrade=m.phase==='upgrade',venue=m.pos[m.turn];
  const playerCards=m.money.map((money,t)=>`<div class="mog-player ${m.turn===t?'active':''}">
    <b>${t===0?'🔵':'🟠'} ${mogPlayerName(t).toUpperCase()}</b>
    <span class="mog-money ${money<0?'low':''}">${mogFormatMoney(money)}</span>
    <small>${Object.values(m.owner).filter(owner=>owner===t).length} venues</small>
  </div>`).join('');
  controls.innerHTML=`
    <div class="eyebrow">Campus property game</div>
    <div class="mog-logo">GRAMMAR<br>MOGUL</div>
    <div class="mog-player-cards">${playerCards}</div>
    <div class="mog-dice">${m.dice[0]?`⚄ ${m.dice[0]} &nbsp; ⚄ ${m.dice[1]}`:'🎲 🎲'}</div>
    <div class="mog-center-status" aria-live="polite"><strong class="mog-turn-status">${mogTurnStatus()}</strong>${m.status}</div>
    <div class="mog-actions">
      <button class="btn primary" onclick="mogRoll()" ${canRoll?'':'disabled'}>Roll Two Dice</button>
      ${canUpgrade?`<button class="btn green" onclick="mogUpgradeVenue()">Upgrade ${m.freeUpgrade[m.turn]?'Free':`$${mogUpgradeCost(venue)}`}</button>
      <button class="btn soft" onclick="finishMogTurn()">End Turn</button>`:''}
      <button class="btn soft" onclick="initMogul()">New Game</button>
    </div>
    <div class="mog-log">${m.log.map(x=>`<div>${x}</div>`).join('')}</div>`;
  placeMogControls();
}
function mogRoll(){
  if(m.phase!=='roll')return;
  m.phase='moving';
  const d1=1+Math.floor(Math.random()*6),d2=1+Math.floor(Math.random()*6);
  const t=m.turn,raw=m.pos[t]+d1+d2;
  m.dice=[d1,d2];
  if(raw>=mogSpaces.length){
    m.money[t]+=200;
    mogLog(`${mogPlayerName(t)} passed START and earned $200.`);
  }
  const landing=raw%mogSpaces.length;
  m.pos[t]=landing;
  m.extraRoll=d1===d2;
  m.doublesCount=m.extraRoll?m.doublesCount+1:0;
  if(m.doublesCount>=3){
    m.extraRoll=false;
    m.skip[t]=true;
    m.status=`${mogPlayerName(t)} rolled three doubles and will miss the next turn.`;
    mogLog(m.status);
    finishMogTurn();
    return;
  }
  m.status=`${mogPlayerName(t)} rolled ${d1} + ${d2} and landed on ${mogSpaces[landing].name}.${m.extraRoll?' Doubles!':''}`;
  mogLog(m.status);
  renderMog();
  afterGameDelay(()=>resolveMogSpace(landing),350);
}
function resolveMogSpace(i){
  if(m.phase!=='moving')return;
  const s=mogSpaces[i],t=m.turn,name=mogPlayerName(t);
  switch(s.type){
    case 'start':
      m.money[t]+=50;
      m.status+=' START bonus: +$50.';
      break;
    case 'event':
      drawMogCard();
      return;
    case 'fee':
      m.money[t]-=s.amount;
      m.status+=` Paid ${mogFormatMoney(s.amount)}.`;
      mogLog(`${name} paid ${s.name}: $${s.amount}.`);
      break;
    case 'bonus':
      m.money[t]+=s.amount;
      m.status+=` Collected $${s.amount}.`;
      mogLog(`${name} collected ${s.name}: $${s.amount}.`);
      break;
    case 'skip':
      m.skip[t]=true;
      m.status+=' The next turn will be missed.';
      mogLog(`${name} will miss the next turn.`);
      break;
    case 'rest':
      m.status+=' Take a short study break.';
      break;
    case 'property': {
      const owner=m.owner[i];
      if(owner===undefined){
        mogQuiz(i);
        return;
      }
      if(owner!==t){
        const rent=mogRent(i);
        m.money[t]-=rent;
        m.money[owner]+=rent;
        m.status+=` Paid $${rent} in rent to ${mogPlayerName(owner)}.`;
        mogLog(`${name} paid $${rent} rent for ${s.name}.`);
      }else if(mogCanUpgrade(i)&&!mogIsAI()){
        m.phase='upgrade';
        m.status+=' This venue can be upgraded.';
        renderMog();
        return;
      }else if(mogCanUpgrade(i)&&(m.freeUpgrade[t]>0||m.money[t]>mogUpgradeCost(i)+250)){
        m.phase='upgrade';
        mogUpgradeVenue();
        return;
      }else m.status+=' Already owned.';
      break;
    }
  }
  finishMogTurn();
}
function drawMogCard(){
  const card=randomFrom(mogCards),t=m.turn,o=1-t;
  m.status=`Campus Event: ${card.text}`;
  mogLog(m.status);
  if(card.delta)m.money[t]+=card.delta;
  if(card.both){m.money[0]+=card.both;m.money[1]+=card.both}
  if(card.steal){m.money[o]-=card.steal;m.money[t]+=card.steal}
  if(card.upgrade)m.freeUpgrade[t]++;
  if(card.skip)m.skip[t]=true;
  finishMogTurn();
}
function mogQuiz(i){
  const s=mogSpaces[i],q=randomFrom(mogulQuestions);
  m.phase='quiz';
  renderMog();
  if(mogIsAI()){
    afterGameDelay(()=>{
      const correct=Math.random()<.72;
      mogLog(`AI Orange answered ${correct?'correctly':'incorrectly'}.`);
      buyMogVenue(correct?'correct':'incorrect');
    },650);
    return;
  }
  $('#modalQ').textContent=`${q.q} Correct answers let you buy ${s.name} for $${s.price}.`;
  setRevealedAnswer(q);
  $('#modalControls').innerHTML=`
    <button class="btn primary" onclick="$('#modalA').classList.remove('hidden')">Reveal</button>
    <button class="btn green" onclick="buyMogVenue('correct')">Correct — ${m.money[m.turn]>=s.price?'Buy':'Continue'}</button>
    <button class="btn red" onclick="buyMogVenue('incorrect')">Incorrect</button>
    <button class="btn soft" onclick="buyMogVenue('pass')">Pass</button>`;
  $('#modal').classList.add('show');
  $('#modalControls button').focus();
}
function buyMogVenue(result){
  if(m.phase!=='quiz')return;
  const t=m.turn,i=m.pos[t],s=mogSpaces[i],name=mogPlayerName(t);
  closeModal();
  if(result==='correct'&&m.money[t]>=s.price){
    m.money[t]-=s.price;
    m.owner[i]=t;
    m.status=`${name} acquired ${s.name} for $${s.price}.`;
  }else if(result==='correct'){
    m.status=`${name} answered correctly but cannot afford ${s.name}.`;
  }else if(result==='pass'){
    m.status=`${name} passed on ${s.name}.`;
  }else m.status=`${name} missed the question. ${s.name} remains available.`;
  mogLog(m.status);
  finishMogTurn();
}
function mogUpgradeVenue(){
  const t=m.turn,i=m.pos[t];
  if(m.phase!=='upgrade'||!mogCanUpgrade(i))return;
  if(m.freeUpgrade[t]>0)m.freeUpgrade[t]--;
  else m.money[t]-=mogUpgradeCost(i);
  m.levels[i]=(m.levels[i]||0)+1;
  m.status=`${mogPlayerName(t)} upgraded ${mogSpaces[i].name} to level ${m.levels[i]}.`;
  mogLog(m.status);
  finishMogTurn();
}
function finishMogTurn(){
  const loser=m.money.findIndex(balance=>balance< -400);
  if(loser>=0){
    m.phase='over';
    m.status=`${mogPlayerName(loser)} fell below −$400. ${mogPlayerName(1-loser)} wins the campus!`;
    mogLog(m.status);
    renderMog();
    return;
  }
  if(m.extraRoll)m.extraRoll=false;
  else{
    m.doublesCount=0;
    m.turn=1-m.turn;
    while(m.skip[m.turn]){
      const missed=`${mogPlayerName(m.turn)} missed this turn.`;
      mogLog(missed);
      m.status+=` ${missed}`;
      m.skip[m.turn]=false;
      m.turn=1-m.turn;
    }
  }
  if(mogIsAI()){
    m.phase='ai-wait';
    afterGameDelay(()=>{
      m.phase='roll';
      mogRoll();
    },700);
  }else m.phase='roll';
  renderMog();
}

/* BattleShip — self-contained ELT grid game */
const fleetShips=[{name:'Flagship',size:6},{name:'Cruiser',size:5},{name:'Frigate',size:4},{name:'Submarine',size:3},{name:'Patrol',size:2}];
const fleetQuestionWords=["ROUND A","ROUND B","ROUND C","ROUND D","ROUND E","ROUND F","ROUND G","ROUND H","ROUND I","ROUND J","ROUND K","ROUND L"];
let fleetTopics=[];
const fleetMultipliers={cadet:1,officer:1.5,admiral:2};
let fleetState={};
const fleetKey=(r,c)=>`${r},${c}`;
function initBattleship(){
  fleetTopics=shuffle(fleetQuestions).slice(0,12).map((question,i)=>({term:`Clue ${i+1}`,question}));
  show('battleship');fleetState={mode:'ai',size:8,difficulty:'cadet',orientation:'H',selectedShip:'Flagship',playerShips:[],enemyShips:[],student1Ships:[],playerShots:new Map(),aiShots:new Map(),hits:0,misses:0,score:0,opponentHits:0,opponentMisses:0,opponentScore:0,turn:'player',deployPlayer:1,pending:null,aiQueue:[],passAction:'',resolving:false,over:false};
  $$('#fleetModeChoices .choice').forEach(b=>{b.classList.toggle('selected',b.dataset.mode==='ai');b.onclick=()=>{$$('#fleetModeChoices .choice').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');fleetState.mode=b.dataset.mode;$('#fleetDifficultyCard').classList.toggle('hidden',fleetState.mode==='pvp')}});
  $$('#fleetSizeChoices .choice').forEach(b=>{b.classList.toggle('selected',+b.dataset.size===8);b.onclick=()=>{$$('#fleetSizeChoices .choice').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');fleetState.size=+b.dataset.size}});
  $$('#fleetDifficultyChoices .choice').forEach(b=>{b.classList.toggle('selected',b.dataset.difficulty==='cadet');b.onclick=()=>{$$('#fleetDifficultyChoices .choice').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');fleetState.difficulty=b.dataset.difficulty}});
  $('#fleetDifficultyCard').classList.remove('hidden');
  fleetPhase('fleetSetup');
}
function fleetPhase(id){$$('#battleship .fleet-view').forEach(v=>v.classList.remove('active'));$('#'+id).classList.add('active');scrollTo(0,0)}
function restartFleetBriefing(){fleetState.over=true;fleetState.pending=null;$('#fleetTargetModal').classList.remove('show');hideFleetImpact();fleetPhase('fleetSetup')}
function beginFleetDeployment(){
  fleetState.orientation='H';fleetState.selectedShip='Flagship';fleetState.deployPlayer=1;fleetState.playerShips=fleetShips.map(s=>({...s,cells:[]}));fleetState.enemyShips=[];fleetState.student1Ships=[];fleetState.playerShots=new Map();fleetState.aiShots=new Map();fleetState.aiQueue=[];fleetState.over=false;fleetState.resolving=false;
  $('#rotateFleetBtn').textContent='↻ Rotate (R) · Horizontal';fleetPhase('fleetDeploy');renderDeployment();
}
function shipCells(row,col,size,orientation){return Array.from({length:size},(_,i)=>({r:row+(orientation==='V'?i:0),c:col+(orientation==='H'?i:0)}))}
function canPlaceShip(cells,ships,ignoreName=''){const used=new Set(ships.filter(s=>s.name!==ignoreName).flatMap(s=>s.cells||[]).map(p=>fleetKey(p.r,p.c)));return cells.every(p=>p.r>=0&&p.c>=0&&p.r<fleetState.size&&p.c<fleetState.size&&!used.has(fleetKey(p.r,p.c)))}
function fleetShipSvg(orientation='H'){
  if(orientation==='V')return `<svg viewBox="0 0 40 120" preserveAspectRatio="none" aria-hidden="true"><path d="M20 2 34 19 32 99 20 118 8 99 6 19Z" fill="#64748b" stroke="#e2e8f0" stroke-width="2"/><path d="M20 13 27 27 26 94 20 107 14 94 13 27Z" fill="#334155"/><rect x="15" y="42" width="10" height="30" rx="3" fill="#cbd5e1"/><rect x="17" y="48" width="6" height="6" rx="1" fill="#0ea5e9"/><circle cx="20" cy="82" r="4" fill="#fbbf24"/></svg>`;
  return `<svg viewBox="0 0 120 40" preserveAspectRatio="none" aria-hidden="true"><path d="M2 20 19 6 99 8 118 20 99 32 19 34Z" fill="#64748b" stroke="#e2e8f0" stroke-width="2"/><path d="M13 20 27 13 94 14 107 20 94 26 27 27Z" fill="#334155"/><rect x="42" y="11" width="32" height="18" rx="4" fill="#cbd5e1"/><rect x="49" y="14" width="7" height="6" rx="1" fill="#0ea5e9"/><rect x="60" y="14" width="7" height="6" rx="1" fill="#0ea5e9"/><circle cx="87" cy="20" r="4" fill="#fbbf24"/></svg>`;
}
function fleetShipArtwork(ship){if(!ship?.cells?.length)return'';const origin=ship.cells[0],orientation=ship.cells.length>1&&ship.cells[1].r!==origin.r?'V':'H';return `<span class="ship-image ${orientation==='H'?'horizontal':'vertical'}" style="--ship-size:${ship.size}" aria-label="${ship.name}">${fleetShipSvg(orientation)}</span>`}
function renderDeployment(){renderShipRoster();renderOcean('deployGrid',fleetState.playerShips,new Map(),true,'deploy');const ready=fleetState.playerShips.every(s=>s.cells.length===s.size),pvp=fleetState.mode==='pvp';$('#deployHeading').textContent=pvp?`Student ${fleetState.deployPlayer}: position your fleet`:'Position your fleet';$('#engageBtn').textContent=pvp?(fleetState.deployPlayer===1?'Lock Student 1 Fleet':'Lock Student 2 Fleet & Begin Battle'):'Engage Enemy';$('#engageBtn').disabled=!ready;$('#deployNotice').innerHTML=ready?`<span class="ready-text">${pvp?`Student ${fleetState.deployPlayer}'s fleet is ready.`:'Fleet ready. The fleet is ready to sail.'}</span>`:'Place all five ships to engage.'}
function renderShipRoster(){$('#shipRoster').innerHTML=fleetState.playerShips.map(s=>`<button class="ship-pick ${s.name===fleetState.selectedShip?'selected':''} ${s.cells.length?'placed':''}" data-ship="${s.name}" ${s.cells.length?'disabled':''}><span><b>${s.name}</b><small class="ship-size-label">${s.size} cells</small></span><span class="roster-ship" aria-hidden="true">${fleetShipSvg('H')}</span></button>`).join('');$$('#shipRoster .ship-pick:not([disabled])').forEach(b=>b.onclick=()=>{fleetState.selectedShip=b.dataset.ship;renderShipRoster()})}
function rotateFleet(){if(!$('#fleetDeploy').classList.contains('active'))return;fleetState.orientation=fleetState.orientation==='H'?'V':'H';$('#rotateFleetBtn').textContent=`↻ Rotate (R) · ${fleetState.orientation==='H'?'Horizontal':'Vertical'}`;renderDeployment()}
function placeFleetShip(row,col){const ship=fleetState.playerShips.find(s=>s.name===fleetState.selectedShip);if(!ship||ship.cells.length)return;const cells=shipCells(row,col,ship.size,fleetState.orientation);if(!canPlaceShip(cells,fleetState.playerShips,ship.name)){fleetLogMessage('Invalid deployment: overlap or map edge.','deploy');return}ship.cells=cells;const next=fleetState.playerShips.find(s=>!s.cells.length);fleetState.selectedShip=next?.name||'';renderDeployment()}
function previewFleetShip(row,col,on){$$('#deployGrid .sea-cell').forEach(e=>e.classList.remove('good-preview','bad-preview'));if(!on)return;const ship=fleetState.playerShips.find(s=>s.name===fleetState.selectedShip);if(!ship||ship.cells.length)return;const cells=shipCells(row,col,ship.size,fleetState.orientation),ok=canPlaceShip(cells,fleetState.playerShips,ship.name);cells.forEach(p=>$(`#deployGrid .sea-cell[data-r="${p.r}"][data-c="${p.c}"]`)?.classList.add(ok?'good-preview':'bad-preview'))}
function clearFleetDeployment(){fleetState.playerShips=fleetShips.map(s=>({...s,cells:[]}));fleetState.selectedShip='Flagship';renderDeployment()}
function makeRandomFleet(){for(let restart=0;restart<80;restart++){const ships=fleetShips.map(s=>({...s,cells:[]}));let failed=false;for(const ship of ships){let placed=false;for(let tries=0;tries<500;tries++){const orientation=Math.random()<.5?'H':'V',row=Math.floor(Math.random()*fleetState.size),col=Math.floor(Math.random()*fleetState.size),cells=shipCells(row,col,ship.size,orientation);if(canPlaceShip(cells,ships,ship.name)){ship.cells=cells;placed=true;break}}if(!placed){failed=true;break}}if(!failed)return ships}throw new Error('Unable to deploy fleet')}
function autoDeployFleet(){fleetState.playerShips=makeRandomFleet();fleetState.selectedShip='';renderDeployment()}
function copyFleet(ships){return ships.map(s=>({...s,cells:s.cells.map(p=>({...p}))}))}
function showFleetPass(title,text,action,buttonLabel){fleetState.passAction=action;$('#fleetTargetModal').classList.remove('show');$('#fleetPassTitle').textContent=title;$('#fleetPassText').textContent=text;$('#fleetPassBtn').textContent=buttonLabel;fleetPhase('fleetPass')}
function continueFleetPass(){const action=fleetState.passAction;fleetState.passAction='';if(action==='deploy2'){fleetPhase('fleetDeploy');renderDeployment()}else if(action==='battle'){fleetState.resolving=false;fleetPhase('fleetBattle');resetFleetConsole();renderFleetBattle()}}
function resetFleetConsole(){$('#consoleTarget').textContent='Hover over enemy waters';$('#consoleQuestion').textContent='Each target opens a grammar question.';$('#consoleDefinition').textContent='Choose the correct form from four options.'}
function engageFleetBattle(){if(!fleetState.playerShips.every(s=>s.cells.length===s.size))return;if(fleetState.mode==='pvp'&&fleetState.deployPlayer===1){fleetState.student1Ships=copyFleet(fleetState.playerShips);fleetState.playerShips=fleetShips.map(s=>({...s,cells:[]}));fleetState.selectedShip='Flagship';fleetState.orientation='H';fleetState.deployPlayer=2;$('#rotateFleetBtn').textContent='↻ Rotate (R) · Horizontal';showFleetPass('Student 1 fleet locked','Pass the device to Student 2. Student 1 should look away while the second fleet is deployed.','deploy2','Student 2: Deploy Fleet');return}if(fleetState.mode==='pvp'){fleetState.enemyShips=copyFleet(fleetState.playerShips);fleetState.playerShips=copyFleet(fleetState.student1Ships)}else fleetState.enemyShips=makeRandomFleet();startFleetCombat()}
function startFleetCombat(){fleetState.playerShots=new Map();fleetState.aiShots=new Map();fleetState.aiQueue=[];fleetState.hits=0;fleetState.misses=0;fleetState.score=0;fleetState.opponentHits=0;fleetState.opponentMisses=0;fleetState.opponentScore=0;fleetState.turn='player';fleetState.over=false;$('#fleetLog').innerHTML='';fleetState.playerShips.forEach(s=>fleetLogMessage(`${fleetState.mode==='pvp'?'Student 1':'Your'} ${s.name} deployed.`));if(fleetState.mode==='pvp'){fleetState.enemyShips.forEach(s=>fleetLogMessage(`Student 2 ${s.name} deployed.`));fleetLogMessage('Both fleets locked. Student 1 begins.');showFleetPass('Both fleets are ready','Pass the device to Student 1 to begin the first turn.','battle','Student 1: Start Turn')}else{fleetPhase('fleetBattle');fleetLogMessage('Enemy contact established. Your turn.');renderFleetBattle()}}
function renderOcean(containerId,ships,shots,revealShips,mode){const el=$('#'+containerId),n=fleetState.size,words=fleetQuestionWords.slice(0,n),topics=fleetTopics.slice(0,n);el.innerHTML=`<div class="ocean" style="grid-template-columns:var(--fleet-label) repeat(${n},var(--fleet-cell))"><div class="corner">CLUE × ROUND</div>${words.map(w=>`<div class="col-head" title="${w}">${w}</div>`).join('')}${topics.flatMap((t,r)=>[`<div class="row-head" title="${t.term}">${t.term}</div>`,...words.map((w,c)=>{const k=fleetKey(r,c),ship=ships.find(s=>s.cells.some(p=>p.r===r&&p.c===c)),origin=ship?.cells?.[0],isOrigin=!!ship&&origin.r===r&&origin.c===c,shot=shots.get(k),sunk=ship&&ship.cells.every(p=>shots.get(fleetKey(p.r,p.c))==='hit');return `<button class="sea-cell ${revealShips&&ship?'ship':''} ${revealShips&&isOrigin?'ship-origin':''} ${shot==='hit'?'hit':''} ${shot==='miss'||shot==='language'?'miss':''} ${sunk?'sunk':''} ${mode==='static'?'disabled':''}" data-r="${r}" data-c="${c}" aria-label="${w} by ${t.term}">${revealShips&&isOrigin?fleetShipArtwork(ship):''}</button>`})]).join('')}</div>`;if(mode==='deploy'){$$('#'+containerId+' .sea-cell').forEach(b=>{const r=+b.dataset.r,c=+b.dataset.c;b.onclick=()=>placeFleetShip(r,c);b.onmouseenter=()=>previewFleetShip(r,c,true);b.onmouseleave=()=>previewFleetShip(r,c,false)})}if(mode==='enemy'){$$('#'+containerId+' .sea-cell').forEach(b=>{const r=+b.dataset.r,c=+b.dataset.c;b.onclick=()=>chooseFleetTarget(r,c);b.onmouseenter=()=>updateFleetConsole(r,c)})}}
function activeFleetPlayer(){return fleetState.turn==='player'?1:2}
function activeFleetStats(){if(fleetState.mode==='ai'||fleetState.turn==='player')return{hits:fleetState.hits,misses:fleetState.misses,score:fleetState.score};return{hits:fleetState.opponentHits,misses:fleetState.opponentMisses,score:fleetState.opponentScore}}
function activeAttackContext(){if(fleetState.mode==='ai'||fleetState.turn==='player')return{targetShips:fleetState.enemyShips,shots:fleetState.playerShots,ownShips:fleetState.playerShips,incomingShots:fleetState.aiShots};return{targetShips:fleetState.playerShips,shots:fleetState.aiShots,ownShips:fleetState.enemyShips,incomingShots:fleetState.playerShots}}
function renderFleetBattle(){const ctx=activeAttackContext(),stats=activeFleetStats(),pvp=fleetState.mode==='pvp',playerName=pvp?`Student ${activeFleetPlayer()}`:'Student';renderOcean('enemyGrid',ctx.targetShips,ctx.shots,false,'enemy');renderOcean('playerBattleGrid',ctx.ownShips,ctx.incomingShots,true,'static');$('#fleetModeStat').textContent=pvp?'Two Students':'vs AI';$('#fleetDifficultyPill').classList.toggle('hidden',pvp);$('#fleetDiffStat').textContent=fleetState.difficulty[0].toUpperCase()+fleetState.difficulty.slice(1);$('#fleetPlayerStat').textContent=playerName;$('#fleetHitStat').textContent=stats.hits;$('#fleetMissStat').textContent=stats.misses;$('#fleetScoreStat').textContent=Math.round(stats.score);$('#fleetTurnTitle').textContent=pvp?`${playerName}'s turn · solve the grammar challenge`:(fleetState.turn==='player'?'Your turn · solve the grammar challenge':'Enemy scanning your waters…');$('#enemyGrid').classList.toggle('turn-lock',fleetState.resolving||(!pvp&&fleetState.turn!=='player'))}
function updateFleetConsole(r,c){const word=fleetQuestionWords[c],topic=fleetTopics[r];$('#consoleTarget').textContent=`${word} × ${topic.term}`;$('#consoleQuestion').textContent='Grammar clue ready.';$('#consoleDefinition').textContent='Four choices will appear. Choose the one that completes the clue.'}
function chooseFleetTarget(r,c){
  if(fleetState.over||fleetState.resolving||fleetState.pending||(fleetState.mode==='ai'&&fleetState.turn!=='player'))return;
  const shots=activeAttackContext().shots,status=shots.get(fleetKey(r,c));
  if(status&&status!=='language')return;
  const topic=fleetTopics[r],item=topic.question;
  const options=fillOpts(item);
  fleetState.pending={r,c,correct:item.a,options,item};
  $('#targetCoordinate').textContent=coordinateLabel(r,c);
  $('#targetPrompt').textContent=item.q;
  $('#targetDefinition').textContent='Choose the form that completes the sentence.';
  $('#fleetChoiceOptions').innerHTML=options.map((option,i)=>`<button class="option" data-choice="${i}">${option}</button>`).join('');
  $$('#fleetChoiceOptions .option').forEach(button=>button.onclick=()=>answerFleetQuestion(+button.dataset.choice));
  $('#fleetTargetModal').classList.add('show');
}
function cancelFleetTarget(){fleetState.pending=null;$('#fleetTargetModal').classList.remove('show')}
function answerFleetQuestion(choiceIndex){if(!fleetState.pending)return;const {r,c,correct,options,item}=fleetState.pending,isCorrect=options[choiceIndex]===correct;$('#fleetTargetModal').classList.remove('show');fleetState.pending=null;fleetLogMessage(explainAnswer(item));resolvePlayerFleetShot(r,c,isCorrect)}
let fleetImpactTimers=[];
function hideFleetImpact(){fleetImpactTimers.forEach(clearTimeout);fleetImpactTimers=[];$$('.sea-cell.impact-damage,.sea-cell.impact-miss').forEach(cell=>cell.classList.remove('impact-damage','impact-miss'));const overlay=$('#fleetImpactOverlay');if(!overlay)return;overlay.classList.remove('show','firing','damage','miss')}
function playFleetImpact(damaged,callback,gridId,r,c){const overlay=$('#fleetImpactOverlay'),target=$(`#${gridId} .sea-cell[data-r="${r}"][data-c="${c}"]`);hideFleetImpact();overlay.classList.add('show','firing');$('#fleetImpactVisual').textContent='🚀';$('#fleetImpactText').textContent='FIRING!';fleetImpactTimers.push(setTimeout(()=>{overlay.classList.remove('firing');overlay.classList.add(damaged?'damage':'miss');$('#fleetImpactVisual').textContent=damaged?'💥':'💦';$('#fleetImpactText').textContent=damaged?'DIRECT HIT — DAMAGE!':'SPLASH — MISS'},400));fleetImpactTimers.push(setTimeout(()=>{overlay.classList.remove('show','damage','miss');target?.classList.add(damaged?'impact-damage':'impact-miss')},1150));fleetImpactTimers.push(setTimeout(()=>{hideFleetImpact();callback?.()},1850))}
function shipAt(ships,r,c){return ships.find(s=>s.cells.some(p=>p.r===r&&p.c===c))}
function isSunk(ship,shots){return ship.cells.every(p=>shots.get(fleetKey(p.r,p.c))==='hit')}
function allSunk(ships,shots){return ships.every(s=>isSunk(s,shots))}
function coordinateLabel(r,c){return `${fleetQuestionWords[c]} × ${fleetTopics[r].term}`}
function addActiveFleetStat(kind,amount){if(fleetState.turn==='player'){if(kind==='hit')fleetState.hits+=amount;if(kind==='miss')fleetState.misses+=amount;if(kind==='score')fleetState.score+=amount}else{if(kind==='hit')fleetState.opponentHits+=amount;if(kind==='miss')fleetState.opponentMisses+=amount;if(kind==='score')fleetState.opponentScore+=amount}}
function resolvePlayerFleetShot(r,c,correct){fleetState.resolving=true;const key=fleetKey(r,c),label=coordinateLabel(r,c),ctx=activeAttackContext(),attacker=fleetState.mode==='pvp'?`Student ${activeFleetPlayer()}`:'Student',ship=correct?shipAt(ctx.targetShips,r,c):null,damaged=!!ship;if(!correct){ctx.shots.set(key,'language');addActiveFleetStat('miss',1);fleetLogMessage(`${attacker} missed at ${label}: incorrect answer.`)}else if(ship){ctx.shots.set(key,'hit');addActiveFleetStat('hit',1);addActiveFleetStat('score',100*(fleetState.mode==='pvp'?1:fleetMultipliers[fleetState.difficulty]));fleetLogMessage(`${attacker} hit at ${label}!`);if(isSunk(ship,ctx.shots))fleetLogMessage(`${attacker} sunk the opposing ${ship.name}.`)}else{ctx.shots.set(key,'miss');addActiveFleetStat('miss',1);fleetLogMessage(`${attacker} found clear water at ${label}.`)}renderFleetBattle();const targetDefeated=allSunk(ctx.targetShips,ctx.shots);playFleetImpact(damaged,()=>{if(fleetState.over)return;if(targetDefeated){finishFleetGame(fleetState.turn==='player');return}if(fleetState.mode==='ai'){fleetState.turn='ai';renderFleetBattle();afterGameDelay(aiFleetTurn,500);return}const finishedPlayer=activeFleetPlayer();fleetState.turn=fleetState.turn==='player'?'ai':'player';const nextPlayer=activeFleetPlayer();showFleetPass(`Student ${finishedPlayer}'s turn complete`,`Pass the device to Student ${nextPlayer}. The new player's target grid will remain hidden until they continue.`,'battle',`Student ${nextPlayer}: Start Turn`)},'enemyGrid',r,c)}
function randomFrom(a){return a[Math.floor(Math.random()*a.length)]}
function availableAITargets(){const cells=[];for(let r=0;r<fleetState.size;r++)for(let c=0;c<fleetState.size;c++)if(!fleetState.aiShots.has(fleetKey(r,c)))cells.push({r,c});return cells}
function chooseAITarget(){const available=availableAITargets(),has=k=>available.some(p=>fleetKey(p.r,p.c)===k);if(fleetState.difficulty==='admiral'){while(fleetState.aiQueue.length){const p=fleetState.aiQueue.shift();if(has(fleetKey(p.r,p.c)))return p}}if(fleetState.difficulty==='cadet')return randomFrom(available);const checker=available.filter(p=>(p.r+p.c)%2===0);return randomFrom(checker.length?checker:available)}
function queueAIAdjacents(r,c){[{r:r-1,c},{r:r+1,c},{r,c:c-1},{r,c:c+1}].filter(p=>p.r>=0&&p.c>=0&&p.r<fleetState.size&&p.c<fleetState.size&&!fleetState.aiShots.has(fleetKey(p.r,p.c))).forEach(p=>{if(!fleetState.aiQueue.some(x=>x.r===p.r&&x.c===p.c))fleetState.aiQueue.push(p)})}
function aiFleetTurn(){if(fleetState.over||fleetState.turn!=='ai')return;const target=chooseAITarget();if(!target)return;const {r,c}=target,key=fleetKey(r,c),ship=shipAt(fleetState.playerShips,r,c),damaged=!!ship;if(ship){fleetState.aiShots.set(key,'hit');fleetLogMessage(`Enemy hit at ${coordinateLabel(r,c)}.`);if(fleetState.difficulty==='admiral'){if(isSunk(ship,fleetState.aiShots))fleetState.aiQueue=[];else queueAIAdjacents(r,c)}if(isSunk(ship,fleetState.aiShots))fleetLogMessage(`Enemy sunk your ${ship.name}!`)}else{fleetState.aiShots.set(key,'miss');fleetLogMessage(`Enemy missed at ${coordinateLabel(r,c)}.`)}renderFleetBattle();const playerDefeated=allSunk(fleetState.playerShips,fleetState.aiShots);playFleetImpact(damaged,()=>{if(fleetState.over)return;if(playerDefeated){finishFleetGame(false);return}fleetState.turn='player';fleetState.resolving=false;renderFleetBattle()},'playerBattleGrid',r,c)}
function fleetLogMessage(message,mode='battle'){if(mode==='deploy'){const n=$('#deployNotice');n.textContent=message;afterGameDelay(()=>{if(n.textContent===message)n.textContent='Place all five ships to engage.'},1500);return}const log=$('#fleetLog');if(!log)return;const stamp=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',second:'2-digit'});log.insertAdjacentHTML('beforeend',`<div><time>${stamp}</time>${message}</div>`);log.scrollTop=log.scrollHeight}
function finishFleetGame(playerWon){fleetState.over=true;fleetState.turn='over';fleetPhase('fleetGameOver');const pvp=fleetState.mode==='pvp',winner=playerWon?'Student 1':'Student 2';$('#fleetResultIcon').textContent=playerWon||pvp?'🏆':'📡';$('#fleetResultTitle').textContent=pvp?`${winner} wins!`:(playerWon?'Fleet defeated!':'Mission lost');$('#fleetResultText').textContent=pvp?`${winner} sank all five opposing ships. Both fleets remained private between turns.`:(playerWon?'Accurate questions carried the day. Admirals everywhere are quietly updating their lesson plans.':'The enemy found your fleet first. Recalibrate the questions and launch another mission.');$('#resultHits').textContent=pvp?fleetState.hits+fleetState.opponentHits:fleetState.hits;$('#resultMisses').textContent=pvp?fleetState.misses+fleetState.opponentMisses:fleetState.misses;$('#resultScore').textContent=Math.round(pvp?fleetState.score+fleetState.opponentScore:fleetState.score)}
function confirmFleetExit(){if(confirm('End this mission and return to the arcade hub?')){fleetState.over=true;$('#fleetTargetModal').classList.remove('show');hideFleetImpact();show('dashboard')}}
document.addEventListener('keydown',e=>{if((e.key==='r'||e.key==='R')&&$('#battleship').classList.contains('active')&&$('#fleetDeploy').classList.contains('active')){e.preventDefault();rotateFleet()}});
