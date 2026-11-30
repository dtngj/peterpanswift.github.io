(() => {
  'use strict';
  const KEY='sdg5GuildStateV1'; let state=null;
  try{state=JSON.parse(localStorage.getItem(KEY))}catch(e){}
  const completed=state?.schemaVersion===1&&state.level1Passed===true&&Object.keys(state.answers?.level2||{}).length===5;
  const cert=document.getElementById('certificate'),actions=document.getElementById('certificateActions'),locked=document.getElementById('certificateLocked');
  if(!completed){cert.hidden=true;actions.hidden=true;locked.hidden=false;return}
  const s=state.stats;let ending;if(s.power>=70&&s.fairness>=70&&s.trust>=70)ending='模範公會';else if(s.power>=70&&s.fairness<60)ending='繁榮但失衡';else if(s.fairness>=70&&s.power<50)ending='公平但資源緊張';else if(s.trust<40)ending='信任危機';else ending='持續改革';
  document.getElementById('endingName').textContent=ending;document.getElementById('certPower').textContent=s.power;document.getElementById('certFairness').textContent=s.fairness;document.getElementById('certTrust').textContent=s.trust;
  document.getElementById('completedDate').textContent=new Intl.DateTimeFormat('zh-TW',{year:'numeric',month:'long',day:'numeric'}).format(new Date());
  document.getElementById('printCertificate').addEventListener('click',()=>window.print());
})();
