/* Pure deterministic rules. Content is data; browser storage is injected. */
(function(root){
  'use strict';
  const C=root.LivesContent,KEY='silk-road-lives.v1',VERSION=1;
  const copy=x=>JSON.parse(JSON.stringify(x));
  const initialStatus=()=>({knowledge:30,connections:30,wellBeing:65,influence:25});
  const fresh=()=>({version:VERSION,era:null,characterId:null,started:false,sceneIndex:0,phase:'choose',status:initialStatus(),decisions:[],flags:[],people:[],drafts:Object.fromEntries(C.events.map(e=>[e.id,''])),reflections:Object.fromEntries(C.reflections.map(q=>[q.id,''])),notes:[],collected:[],comparison:'',networkAnswer:'',objectNotes:Object.fromEntries(C.objects.map(o=>[o.id,''])),archive:[],completed:false,settings:{language:'zh',level:'beginner',pinyin:true}});
  const character=s=>C.characters.find(c=>c.id===s.characterId);
  const scene=s=>C.events.find(e=>e.id===character(s)?.eventIds[s.sceneIndex]);
  function startGame(settings){const s=fresh();if(settings)s.settings={...s.settings,...settings};return s;}
  function chooseEra(s,id){if(s.started||!C.eras.some(e=>e.id===id))return false;s.era=id;s.characterId=null;return true;}
  function chooseCharacter(s,id){const c=C.characters.find(c=>c.id===id);if(s.started||!c?.playable||c.era!==s.era)return false;s.characterId=id;s.started=true;s.phase='story';return true;}
  function evaluateConditions(s,c){if(!c)return true;if(c.flag&&!s.flags.includes(c.flag))return false;if(c.notFlag&&s.flags.includes(c.notFlag))return false;return !c.min||Object.entries(c.min).every(([k,v])=>Number.isFinite(v)&&s.status[k]>=v);}
  function applyEffects(s,effects){for(const[k,v]of Object.entries(effects)){if(!(k in s.status)||!Number.isFinite(v))throw Error('Invalid status effect');s.status[k]=Math.max(0,Math.min(100,s.status[k]+v));}}
  function resolveChoice(s,id){
    const e=scene(s);if(!s.started||s.phase!=='story'||!e||s.decisions.some(d=>d.eventId===e.id))return false;
    const c=e.choices.find(x=>x.id===id);if(!c||!evaluateConditions(s,c.condition))return false;
    const before=copy(s.status);applyEffects(s,c.effects);s.flags=[...new Set([...s.flags,...c.flags])];if(c.person&&!s.people.includes(c.person))s.people.push(c.person);
    s.decisions.push({eventId:e.id,choiceId:id,before,after:copy(s.status)});s.phase='consequence';return true;
  }
  function advanceScene(s){if(s.phase!=='consequence')return false;const e=scene(s);if(!s.decisions.some(d=>d.eventId===e?.id))return false;if(s.sceneIndex+1<character(s).eventIds.length){s.sceneIndex++;s.phase='story';}else{s.phase='reflection';}return true;}
  const readyToComplete=s=>s.phase==='reflection'&&s.decisions.length===character(s)?.eventIds.length&&C.reflections.every(q=>(s.reflections[q.id]||'').trim().length>0);
  function completeStory(s){if(!readyToComplete(s))return false;s.completed=true;s.phase='complete';return true;}
  function collect(s,id){if(!C.vocabulary.some(v=>v.id===id)||s.collected.includes(id))return false;s.collected.push(id);return true;}
  function addNote(s,n){if(!C.categories.some(c=>c.id===n.category)||!['evidence','question'].includes(n.type)||!n.finding?.trim()||!n.explanation?.trim())return false;if(n.eventId&&!s.decisions.some(d=>d.eventId===n.eventId))return false;if(n.sourceId&&!C.sources.some(x=>x.id===n.sourceId))return false;if(n.type==='evidence'&&!n.sourceId)return false;s.notes.push({category:n.category,type:n.type,finding:n.finding.slice(0,3000),explanation:n.explanation.slice(0,3000),eventId:n.eventId||'',sourceId:n.sourceId||''});return true;}
  function snapshot(s){return copy({characterId:s.characterId,era:s.era,status:s.status,decisions:s.decisions,people:s.people,drafts:s.drafts,reflections:s.reflections,notes:s.notes,collected:s.collected,completed:s.completed});}
  function newJourney(s){const n=startGame(s.settings);n.archive=copy(s.archive);if(s.started)n.archive.push(snapshot(s));n.archive=n.archive.slice(-20);n.comparison=s.comparison;n.networkAnswer=s.networkAnswer;n.objectNotes=copy(s.objectNotes);return n;}
  function fail(message){throw Error(message);}
  function textValue(x,max=6000){return typeof x==='string'?x.slice(0,max):'';}
  function restoreSnapshot(x){
    const c=C.characters.find(c=>c.id===x?.characterId&&c.playable&&c.era===x.era);if(!c)fail('Invalid character');
    const s=fresh();s.era=c.era;chooseCharacter(s,c.id);
    if(!Array.isArray(x.decisions)||x.decisions.length>c.eventIds.length)fail('Invalid decisions');
    x.decisions.forEach((d,i)=>{if(d.eventId!==c.eventIds[i]||!resolveChoice(s,d.choiceId))fail('Invalid branch');if(i<x.decisions.length-1)advanceScene(s);});
    for(const id of c.eventIds)s.drafts[id]=textValue(x.drafts?.[id]);
    s.reflections={};for(const q of C.reflections)s.reflections[q.id]=textValue(x.reflections?.[q.id]);
    if(!Array.isArray(x.notes)||x.notes.length>500)fail('Invalid notes');x.notes.forEach(n=>{if(!addNote(s,n))fail('Invalid note');});
    if(!Array.isArray(x.collected))fail('Invalid words');for(const id of x.collected)collect(s,id);
    if(x.completed){if(s.phase==='consequence')advanceScene(s);if(!completeStory(s))fail('Invalid completion');}
    return s;
  }
  function validateSave(x){
    if(x?.version!==VERSION)fail('Unsupported backup');
    let s=x.started?restoreSnapshot(x):fresh();
    if(!x.started&&x.era!==null){if(!chooseEra(s,x.era))fail('Invalid era');}
    if(!x.started){if(!Array.isArray(x.notes)||x.notes.length>500||!Array.isArray(x.collected))fail('Invalid notebook');x.notes.forEach(n=>{if(!addNote(s,n))fail('Invalid note');});x.collected.forEach(id=>collect(s,id));}
    if(x.started&&!s.completed){if(x.phase==='story'&&s.phase==='consequence')advanceScene(s);else if(x.phase==='reflection'&&s.phase==='consequence')advanceScene(s);if(s.phase!==x.phase||s.sceneIndex!==x.sceneIndex)fail('Invalid progress');}
    if(!Array.isArray(x.archive)||x.archive.length>20)fail('Invalid archive');s.archive=x.archive.map(a=>snapshot(restoreSnapshot(a)));
    s.settings={language:x.settings?.language==='en'?'en':'zh',level:['beginner','developing','advanced'].includes(x.settings?.level)?x.settings.level:'beginner',pinyin:x.settings?.pinyin!==false};
    s.comparison=textValue(x.comparison);s.networkAnswer=textValue(x.networkAnswer);s.objectNotes={};for(const o of C.objects)s.objectNotes[o.id]=textValue(x.objectNotes?.[o.id]);return s;
  }
  function saveGame(s,storage){try{storage.setItem(KEY,JSON.stringify(s));return {ok:true};}catch{return {ok:false,error:'storage-unavailable'};}}
  function loadGame(storage){try{const raw=storage.getItem(KEY);return {state:raw?validateSave(JSON.parse(raw)):fresh()};}catch{return {state:fresh(),error:'invalid-or-unavailable-save'};}}
  function resetGame(storage){try{storage.removeItem(KEY);return {ok:true,state:fresh()};}catch{return {ok:false,state:fresh()};}}
  function importBackup(raw){return validateSave(JSON.parse(raw));}
  function exportJournal(s,language='zh'){
    const tx=o=>o?.[language]||o?.zh||'',c=character(s),lines=['MY SILK ROAD LIFE STORY · 我的丝绸之路人生故事',c?tx(c.name)+' · '+tx(c.identity):'尚未选择人物 / No character selected','教学审核草稿 · Teacher review pending','虚构人物、对话与结果；史料仅支持背景。Fictional people, dialogue and outcomes; sources support background only.',''];
    if(c)lines.push(tx(c.dailyLife),'','重要选择 / Decisions');
    for(const d of s.decisions){const e=C.events.find(e=>e.id===d.eventId),ch=e.choices.find(c=>c.id===d.choiceId);lines.push(tx(e.title),tx(ch.text),tx(ch.result),'来源支持的背景（待教师审核） / Source-linked background (pending review): '+tx(e.insight),'Source IDs: '+e.sourceIds.join(', '),'我的笔记 / My note: '+(s.drafts[e.id]||'（未填写 / not written）'),'');}
    lines.push('遇见的人 / Encounters',...s.people.map(id=>tx(C.people[id])),'','我的反思 / My reflections');
    for(const q of C.reflections)lines.push(tx(q.name),s.reflections[q.id]||'（未填写 / not written）','');
    lines.push('五因素笔记 / Fishbone notes');s.notes.forEach(n=>lines.push(tx(C.categories.find(c=>c.id===n.category).name)+' ['+n.type+'] '+n.finding,n.explanation,'Event: '+n.eventId+' | Source: '+n.sourceId));
    lines.push('','词汇 / Vocabulary',...s.collected.map(id=>{const v=C.vocabulary.find(v=>v.id===id);return v.zh+' · '+v.pinyin+' · '+v.en+' · '+v.ja;}),'','探究 / Network inquiry',s.networkAnswer,'','追踪商品 / Object notes',...C.objects.filter(o=>s.objectNotes[o.id]).map(o=>tx(o.name)+': '+s.objectNotes[o.id]),'','比较 / Comparison',s.comparison,'','证据来源 / Evidence sources');
    const ids=new Set(s.decisions.flatMap(d=>C.events.find(e=>e.id===d.eventId).sourceIds));s.notes.forEach(n=>{if(n.sourceId)ids.add(n.sourceId);});if(s.networkAnswer||Object.values(s.objectNotes).some(Boolean))C.sources.forEach(x=>ids.add(x.id));for(const id of ids){const src=C.sources.find(x=>x.id===id);lines.push(id+' · '+src.title,src.url,tx(src.scope),'Teacher review: '+src.teacherReviewStatus);}
    lines.push('','状态是虚构叙事数值，不是成绩。Status values are fictional narrative mechanics, not grades.');return lines.join('\n');
  }
  root.LivesGame={KEY,VERSION,fresh,startGame,chooseEra,chooseCharacter,character,scene,evaluateConditions,applyEffects,resolveChoice,advanceScene,readyToComplete,completeStory,collect,addNote,snapshot,newJourney,validateSave,saveGame,loadGame,resetGame,importBackup,exportJournal};
})(typeof window!=='undefined'?window:globalThis);
