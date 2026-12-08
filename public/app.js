const main=document.querySelector('#main');
const bank=await fetch('questions.json').then(r=>{if(!r.ok)throw Error('Question bank unavailable');return r.json()});
const key='ai-engineering-revision:v1';let records={};try{records=JSON.parse(localStorage.getItem(key)||'{}')}catch{};
let session=null,timer=null;
const el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n};
function button(txt,fn,cls){const b=el('button',txt,cls);b.onclick=fn;return b}
function resetView(){clearInterval(timer);main.replaceChildren()}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function leave(fn){if(session&&!session.finished&&!confirm('Leave the current quiz?'))return;session=null;fn()}
document.querySelector('#home').onclick=()=>leave(home);document.querySelector('#progress').onclick=()=>leave(progress);
document.querySelector('#notes').onclick=()=>leave(studyNotes);
function select(items){const s=el('select');for(const [v,t] of items){const o=el('option',t);o.value=v;s.append(o)}return s}
function home(){resetView();main.append(el('div','YOUR STUDY WORKSPACE','eyebrow'),el('h1','AI Engineering revision'),el('p','Practise the existing question bank or simulate the 45-minute exam.','muted'));const stats=el('div',undefined,'grid');for(const [label,value] of [['Questions',bank.length],['Practised',Object.keys(records).length],['To revisit',Object.values(records).filter(r=>!r.lastCorrect).length]]){const c=el('div',undefined,'card');c.append(el('div',label,'muted'),el('div',String(value),'stat'));stats.append(c)}main.append(stats);const card=el('div',undefined,'card');card.append(el('h2','Practice questions'));const topics=select([['all','All topics'],...[...new Set(bank.map(q=>q.topic))].map(t=>[t,t])]);const count=select([['10','10 questions'],['30','30 questions'],['all','All matching questions']]);const pool=select([['all','All questions'],['missed','Previously missed'],['unseen','Not yet attempted']]);const row=el('div',undefined,'row');row.append(topics,count,pool);card.append(row,el('p','Immediate feedback and explanations after each answer.','muted'),button('Start practice',()=>{let qs=bank.filter(q=>(topics.value==='all'||q.topic===topics.value)&&(pool.value==='all'||pool.value==='missed'&&records[q.id]&&!records[q.id].lastCorrect||pool.value==='unseen'&&!records[q.id]));start(shuffle(qs).slice(0,count.value==='all'?qs.length:Number(count.value)),false)},'primary'));const mock=el('div',undefined,'card');mock.append(el('h2','Mock exam'),el('p','30 random questions · 45 minutes · 30 marks. Answers revealed at the end.'),el('p','Practice marking: correct selections earn equal credit; incorrect selections deduct equal shares, with a minimum of zero per question. Official negative-marking weights are unknown.','muted'),button('Start mock exam',()=>start(shuffle(bank).slice(0,30),true),'primary'));main.append(card,mock)}
function start(qs,exam){if(!qs.length)return alert('No matching questions.');session={qs,exam,i:0,answers:{},locked:{},orders:Object.fromEntries(qs.map(q=>[q.id,q.groups.map(g=>shuffle(g.options.map((_,i)=>i)))])),deadline:exam?Date.now()+45*60000:null,finished:false};render()}
function chosen(q){return session.answers[q.id]??=q.groups.map(()=>[])}
function exact(q){return q.groups.every((g,i)=>{const a=chosen(q)[i];return a.length===g.correct.length&&a.every(v=>g.correct.includes(v))})}
function score(q){return q.groups.reduce((sum,g,i)=>{const a=chosen(q)[i];const yes=a.filter(v=>g.correct.includes(v)).length;const no=a.length-yes;return sum+Math.max(0,yes/g.correct.length-no/Math.max(1,g.options.length-g.correct.length))},0)/q.groups.length}
function record(q){if(session.locked[q.id])return;session.locked[q.id]=true;const r=records[q.id]||{attempts:0,correct:0};r.attempts++;r.lastCorrect=exact(q);r.correct+=Number(r.lastCorrect);records[q.id]=r;try{localStorage.setItem(key,JSON.stringify(records))}catch{}}
// Review each option independently: correctness is not the same as selection.
function reviewOption(label,g,oi,selected){
  const correct=g.correct.includes(oi);
  label.classList.add('reviewed',correct?'good':'bad',selected?'selected':'unselected');
  label.append(el('span',`${correct?'Correct':'Incorrect'} · ${selected?'Selected':'Not selected'}`,'option-status'));
}
function reviewGroup(q,g,gi){
  const f=el('fieldset');f.append(el('legend',g.label||'Answer review'));
  session.orders[q.id][gi].forEach((oi,pos)=>{
    const label=el('div',undefined,'option');
    const selected=chosen(q)[gi].includes(oi);
    label.append(el('span',`${String.fromCharCode(65+pos)}. ${g.options[oi]}`));
    reviewOption(label,g,oi,selected);f.append(label);
  });
  return f;
}
function render(){resetView();const s=session,q=s.qs[s.i],a=chosen(q),locked=s.locked[q.id];const top=el('div',undefined,'row controls');top.append(el('div',`${s.exam?'MOCK EXAM':'PRACTICE'} · ${s.i+1} / ${s.qs.length}`,'eyebrow'));if(s.exam){const clock=el('strong');top.append(clock);const tick=()=>{const t=Math.max(0,Math.ceil((s.deadline-Date.now())/1000));clock.textContent=`${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`;if(!t)finish()};timer=setInterval(tick,250);if(Date.now()>=s.deadline){finish();return}tick()}main.append(top);const meter=el('div',undefined,'meter'),bar=el('div');bar.style.width=`${(s.i+1)/s.qs.length*100}%`;meter.append(bar);main.append(meter);const card=el('div',undefined,'card');card.append(el('div',`${q.topic} · Bank Q${q.id}`,'muted'),el('h2',q.prompt,'question'));if(q.id===4){const img=el('img');img.src='question-4.png';img.alt='First year college progression by age, grouped counts';card.append(img)}q.groups.forEach((g,gi)=>{const f=el('fieldset');f.append(el('legend',g.label||'Select all applicable answers'));s.orders[q.id][gi].forEach((oi,pos)=>{const label=el('label',undefined,'option');const input=el('input');input.type=g.label?'radio':'checkbox';input.name=`g${gi}`;input.checked=a[gi].includes(oi);input.disabled=!!locked;input.onchange=()=>{a[gi]=g.label?[oi]:input.checked?[...a[gi],oi]:a[gi].filter(v=>v!==oi)};label.append(input,el('span',`${String.fromCharCode(65+pos)}. ${g.options[oi]}`));if(locked)reviewOption(label,g,oi,input.checked);f.append(label)});card.append(f)});if(locked){const feedback=el('div',undefined,'feedback');feedback.append(el('h3',exact(q)?'Correct':'Review your answer'),el('p',q.explanation));card.append(feedback)}const controls=el('div',undefined,'row controls');const prev=button('Previous',()=>{s.i--;render()});prev.disabled=s.i===0;controls.append(prev);if(!s.exam&&!locked)controls.append(button('Check answer',()=>{record(q);render()},'primary'));const next=button(s.i===s.qs.length-1?'Finish':'Next',()=>{if(s.i===s.qs.length-1)finish();else{s.i++;render()}},'primary');controls.append(next);card.append(controls);main.append(card);if(s.exam)main.append(button('Submit exam',()=>{if(confirm('Submit your exam now?'))finish()}))}
function finish(){if(!session||session.finished)return;const s=session;s.finished=true;resetView();s.qs.forEach(record);const total=s.qs.reduce((n,q)=>n+score(q),0);main.append(el('h1','Quiz results'),el('h2',`${total.toFixed(2)} / ${s.qs.length} marks (${(100*total/s.qs.length).toFixed(1)}%)`),el('p',`${s.qs.filter(exact).length} fully correct. Practice scoring, not official exam weights.`,'muted'));for(const q of s.qs){const c=el('details',undefined,'card');c.append(el('summary',`${exact(q)?'Correct':'Review'} · Q${q.id} · ${score(q).toFixed(2)} / 1`),el('p',q.prompt));q.groups.forEach((g,i)=>c.append(reviewGroup(q,g,i)));c.append(el('p',q.explanation));main.append(c)}main.append(button('Back to study room',()=>{session=null;home()},'primary'))}
function progress(){resetView();main.append(el('h1','Your progress'));const attempted=Object.values(records);main.append(el('p',`${attempted.length} / ${bank.length} questions attempted · ${attempted.filter(r=>r.lastCorrect).length} last answered fully correctly`));for(const topic of new Set(bank.map(q=>q.topic))){const qs=bank.filter(q=>q.topic===topic);const c=el('div',undefined,'card');c.append(el('h2',topic),el('p',`${qs.filter(q=>records[q.id]?.lastCorrect).length} / ${qs.length} correct on latest attempt`));main.append(c)}main.append(button('Reset progress',()=>{if(confirm('Delete all saved progress?')){records={};localStorage.removeItem(key);progress()}}))}home();

async function studyNotes(){
  resetView();
  const view=el('section',undefined,'study-notes');
  main.append(view);
  view.append(el('div','EXAM REVISION','eyebrow'),el('h1','Study notes'),el('p','Concise notes organised by module topic. Search by concept, formula or acronym.','muted'));
  const download=el('a','Download Markdown notes');download.href='study-notes.md';download.download='AI-Engineering-Study-Notes.md';
  const search=el('input');search.type='search';search.placeholder='Search notes…';search.setAttribute('aria-label','Search study notes');search.className='notes-search';
  const topics=select([['all','All topics']]);
  const controls=el('div',undefined,'row');controls.append(search,topics,download);view.append(controls);
  const count=el('p',undefined,'muted');count.setAttribute('aria-live','polite');view.append(count);
  const body=el('div');view.append(body);
  try{
    const response=await fetch('study-notes.md');if(!response.ok)throw Error('Notes unavailable');
    const markdown=await response.text();
    if(!view.isConnected)return;
    const sections=[];let current={title:'Exam format and sources',lines:[]};
    for(const line of markdown.split(/\r?\n/)){
      if(line.startsWith('## ')){sections.push(current);current={title:line.slice(3),lines:[]}}
      else if(!line.startsWith('# '))current.lines.push(line);
    }
    sections.push(current);
    sections.forEach((s,i)=>{const option=el('option',s.title);option.value=String(i);topics.append(option)});
    function format(node,text){
      for(const token of text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)){
        if(token.startsWith('**')&&token.endsWith('**'))node.append(el('strong',token.slice(2,-2)));
        else if(token.startsWith('`')&&token.endsWith('`'))node.append(el('code',token.slice(1,-1)));
        else node.append(document.createTextNode(token));
      }
    }
    function draw(){
      body.replaceChildren();
      const query=search.value.trim().toLowerCase();
      const matches=sections.filter((s,i)=>(topics.value==='all'||topics.value===String(i))&&(!query||(s.title+' '+s.lines.join(' ')).toLowerCase().includes(query)));
      count.textContent=matches.length+' of '+sections.length+' sections';
      for(const s of matches){
        const card=el('article',undefined,'card notes-card');card.append(el('h2',s.title));
        let list=null;
        for(const line of s.lines){
          if(!line.trim()){list=null;continue}
          if(line.startsWith('- ')){
            if(!list){list=el('ul');card.append(list)}
            const item=el('li');format(item,line.slice(2));list.append(item);
          }else{list=null;const p=el('p');format(p,line);card.append(p)}
        }
        body.append(card);
      }
      if(!matches.length)body.append(el('p','No matching notes. Try another term.'));
    }
    search.addEventListener('input',draw);topics.addEventListener('change',draw);draw();
  }catch{if(view.isConnected)body.append(el('p','Could not load notes. Restart the local server and reload.'))}
}
