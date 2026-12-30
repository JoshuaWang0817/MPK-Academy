// Runs with Node only; tests generated UI markup and state transitions in a lightweight DOM stub.
// Use smoke.cjs for real browser layout & persistence tests when Chromium is available.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const base=path.resolve(__dirname,'..'),bank=JSON.parse(fs.readFileSync(path.join(base,'question-bank/chemistry/form-4/chapter-02.json'),'utf8'));
const ids=new Set();let count=0;
for(const q of bank.questions){assert(!ids.has(q.id));ids.add(q.id);assert(q.stem&&q.topic&&q.topicName&&q.options.length>=2&&q.options.length<=4&&q.correct>=0&&q.correct<q.options.length&&q.explanation.en&&q.explanation.zh);if(q.diagram)assert(fs.existsSync(path.join(base,q.diagram)));if(q.table)assert(q.table.every(row=>row.length===q.table[0].length));count++}
const elements=new Map(),listeners={};
const mockElement=s=>({innerHTML:'',textContent:'',hidden:true,dataset:{},addEventListener:(event,cb)=>{listeners[event]=cb},setAttribute(){},classList:{toggle(){}},prepend(){}});
const document={querySelector:s=>{if(!elements.has(s))elements.set(s,mockElement(s));return elements.get(s)},querySelectorAll:()=>[],documentElement:{dataset:{}},createElement:()=>mockElement('new')};
let stored=null, seq=0;
const context={structuredClone,console,document,location:{hash:'#home'},window:{innerWidth:1440,scrollTo(){},addEventListener(){}},fetch:async()=>({ok:true,json:async()=>bank}),preference:(k,d)=>d,setPreference(){},load:async()=>stored,save:async x=>{stored=structuredClone(x)},id:()=>String(++seq).padStart(4,'0'),alert(){},setTimeout,Date};
vm.createContext(context);
let script=fs.readFileSync(path.join(base,'scripts/app.js'),'utf8').replace(/^import[^\n]*\n/,'').replace(/\ninit\(\);\s*$/,'');
vm.runInContext(script,context);
const evalJS=s=>vm.runInContext(s,context);
(async()=>{
 await evalJS('init()');assert(document.querySelector('#app').innerHTML.includes('Learn. Practise. Master.'));
 evalJS('chapter()');assert.equal((document.querySelector('#app').innerHTML.match(/data-action="start-at"/g)||[]).length,count);
 evalJS("begin([questions[0].id],'Sample');renderPractice()"); // session created; manually render route in mock
 let q=bank.questions[0];evalJS('selection=(questions[0].correct+1)%questions[0].options.length; location.hash="#practice"');await evalJS('submit()');assert(document.querySelector('#app').innerHTML.includes('Incorrect'));assert.equal(evalJS('stats().unresolved'),1);assert.equal(stored.attempts.length,1);
 evalJS('lang="zh";renderPractice()');assert(document.querySelector('#app').innerHTML.includes(q.explanation.zh));evalJS('mistakes()');assert(document.querySelector('#app').innerHTML.includes('Unresolved'));
 await evalJS('init()');assert(evalJS('session.answers[questions[0].id].correct===false'));assert.equal(evalJS('stats().unresolved'),1);
 const invoke=async(action,dataset={})=>listeners.click({target:{closest:()=>({dataset:{action,...dataset}})}});
 await invoke('retry');evalJS('selection=questions[0].correct');await evalJS('submit()');assert(document.querySelector('#app').innerHTML.includes('View explanation'));assert.equal(evalJS('stats().unresolved'),0);assert.equal(stored.attempts.length,2);await invoke('explain');assert(document.querySelector('#app').innerHTML.includes('Explanation'));evalJS('mistakes()');assert(document.querySelector('#app').innerHTML.includes('Mastered'));
 await invoke('retry');evalJS('selection=(questions[0].correct+1)%questions[0].options.length');await evalJS('submit()');assert.equal(evalJS('stats().unresolved'),1);assert.equal(stored.attempts.length,3);
 assert.equal(evalJS('validateBackup(state).attempts.length'),3);assert.throws(()=>evalJS('validateBackup({version:1,attempts:[{}]})'));
 evalJS('finish()');assert.equal(evalJS('session'),null);evalJS('results()');assert(document.querySelector('#app').innerHTML.includes('Practice complete'));
 evalJS('state.lastResult=null;begin(questions.map(q=>q.id),"Full chapter");renderPractice()');assert.equal((document.querySelector('#app').innerHTML.match(/data-action="jump"/g)||[]).length,count);evalJS('move(1)');assert.equal(evalJS('session.index'),1);await evalJS('persist()');await evalJS('init()');assert.equal(evalJS('session.index'),1);assert.equal(evalJS('state.attempts.length'),3);
 evalJS('window.innerWidth=390;renderPractice()');assert(document.querySelector('#app').innerHTML.includes('<aside class="card navigator"><details >'));
 // Original-image and image-choice UI verification (DOM markup only).
 const firstImage=bank.questions.findIndex(q=>q.originalImage&&!q.imageOptions);
 assert(firstImage>=0);evalJS('location.hash="#practice";move('+firstImage+')');const imageMarkup=document.querySelector('#app').innerHTML;
 assert(imageMarkup.includes('data-action="zoom-image"')&&imageMarkup.includes('Original source image'));
 assert(imageMarkup.includes(bank.questions[firstImage].diagram));
 if(bank.questions[firstImage].prompt)assert(imageMarkup.includes('class="question-prompt"'));
 const imageChoices=bank.questions.findIndex(q=>q.imageOptions);
 assert(imageChoices>=0);evalJS('move('+imageChoices+')');assert(document.querySelector('#app').innerHTML.includes('image-only-choices'));
 assert.equal((document.querySelector('#app').innerHTML.match(/data-action="select"/g)||[]).length,bank.questions[imageChoices].options.length);
 console.log('PASS: '+count+' question records; chapter groups, navigator, marking, bilingual feedback, mock save/restore, retries, mastered/reopened, backup validation, result calculations, mobile navigator markup.');
})().catch(e=>{console.error(e);process.exitCode=1});
