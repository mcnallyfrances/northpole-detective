(() => {
const c=document.getElementById("game"),x=c.getContext("2d"); x.imageSmoothingEnabled=false;
const W=c.width,H=c.height,T=32;
const $=s=>document.querySelector(s);
const state={started:false,clues:[],cleared:new Set(),highlighter:false,dialogue:false,final:false};
const keys={};
const player={x:460,y:430,w:24,h:30,speed:2.4,dir:"up"};
const pivot={x:430,y:445};
const suspects=[
 {name:"Cupcake Jingles",fabric:"Green",hair:"Brown",hat:"Red",bell:"Yes",job:"Present maker"},
 {name:"Gumdrop Silver Bell",fabric:"Green",hair:"Yellow",hat:"Green",bell:"Yes",job:"Present maker"},
 {name:"Bonbon Sticky Ribbon",fabric:"Red",hair:"Brown",hat:"Green",bell:"No",job:"Library keeper"},
 {name:"Marshmallow Ladrizzle",fabric:"Red",hair:"Yellow",hat:"Blue",bell:"Yes",job:"Kitchen cook"},
 {name:"Scarlet Sugarplum",fabric:"Green",hair:"Yellow",hat:"Green",bell:"No",job:"Reindeer shepherd"}
];
const clues=[
 {id:"hat",name:"Green Hat",detail:"A green hat was found in the reindeer stable.",at:"Stable",x:785,y:175},
 {id:"bell",name:"Shoe With No Bell",detail:"A shoe with no bell was left in the bedchamber.",at:"Bedchamber",x:170,y:185},
 {id:"fabric",name:"Green Fabric",detail:"A little piece of green dress fabric was left in the library.",at:"Library",x:170,y:385},
 {id:"hair",name:"Yellow Hair",detail:"A strand of yellow hair was found near the lockers.",at:"Lockers",x:780,y:385}
];
const buildings=[
 {name:"Bedchamber",x:70,y:65,w:210,h:145,roof:"#d44b56",body:"#9a552f",doorX:160},
 {name:"Santa's Workshop",x:340,y:45,w:280,h:175,roof:"#d83b46",body:"#8a4a2c",doorX:465},
 {name:"Stable",x:680,y:65,w:210,h:145,roof:"#6a3f27",body:"#a36538",doorX:775},
 {name:"Library",x:70,y:285,w:210,h:145,roof:"#c93644",body:"#9b5930",doorX:160},
 {name:"Lockers",x:680,y:285,w:210,h:145,roof:"#338d65",body:"#98512e",doorX:775}
];
const npc={name:"Cupcake Jingles",x:390,y:245};
const santa={name:"Santa",x:555,y:245};
const trap={x:735,y:165,w:115,h:45};
let snow=Array.from({length:80},()=>({x:Math.random()*W,y:Math.random()*H,s:1+Math.random()*2}));

function rect(a,b,c,d,col){x.fillStyle=col;x.fillRect(Math.round(a),Math.round(b),c,d)}
function txt(t,a,b,size=12,col="#fff",align="left"){x.font=`bold ${size}px "Courier New"`;x.textAlign=align;x.fillStyle="#071020";x.fillText(t,a+2,b+2);x.fillStyle=col;x.fillText(t,a,b);x.textAlign="left"}
function dist(a,b){return Math.hypot(player.x-a,player.y-b)}
function drawSky(){
 let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"#101d58");g.addColorStop(.55,"#193b75");g.addColorStop(1,"#a9d8ec");x.fillStyle=g;x.fillRect(0,0,W,H);
 x.globalAlpha=.35;x.strokeStyle="#52f0c0";x.lineWidth=12;x.beginPath();x.moveTo(0,40);x.bezierCurveTo(250,120,350,0,600,60);x.bezierCurveTo(760,100,850,30,960,70);x.stroke();
 x.strokeStyle="#ff70c8";x.lineWidth=7;x.beginPath();x.moveTo(0,80);x.bezierCurveTo(230,10,420,120,650,35);x.stroke();x.globalAlpha=1;
}
function drawGround(){rect(0,150,W,H-150,"#dff4ff"); for(let i=0;i<16;i++){rect(445+i*8,220+i*14,18,18,i%3===0?"#e94458":i%3===1?"#5ecf76":"#f6db54")}}
function drawBuilding(b){
 rect(b.x,b.y+35,b.w,b.h-35,b.body); rect(b.x-8,b.y+25,b.w+16,18,"#fff");
 x.fillStyle=b.roof;x.beginPath();x.moveTo(b.x-15,b.y+40);x.lineTo(b.x+b.w/2,b.y-10);x.lineTo(b.x+b.w+15,b.y+40);x.fill();
 for(let i=0;i<4;i++){rect(b.x+20+i*48,b.y+70,25,28,"#ffd85c");rect(b.x+22+i*48,b.y+72,9,24,"#ff9f43")}
 rect(b.doorX,b.y+b.h-48,34,48,"#4a2d2b"); txt(b.name,b.x+b.w/2,b.y+58,12,"#fff6b7","center");
 // candy trim
 for(let i=0;i<b.w;i+=22) rect(b.x+i,b.y+b.h-5,12,7,i%44?"#58c96d":"#ef4f5f");
}
function drawTree(){
 const cx=480,cy=350;x.fillStyle="#176c45";
 for(let i=0;i<4;i++){x.beginPath();x.moveTo(cx,cy-135+i*28);x.lineTo(cx-75-i*12,cy-35+i*35);x.lineTo(cx+75+i*12,cy-35+i*35);x.fill()}
 rect(cx-10,cy+65,20,45,"#6e402b");txt("★",cx,cy-140,28,"#ffe46a","center");
 for(let i=0;i<20;i++){let a=i*.9,r=15+(i%5)*15;rect(cx+Math.cos(a)*r-3,cy-55+Math.sin(a)*r*.8,7,7,i%2?"#ffdd55":"#f04d68")}
}
function drawElf(px,py,col="#2fa65d"){rect(px-8,py-12,16,20,col);rect(px-6,py-22,12,12,"#f2b78c");x.fillStyle="#e53e51";x.beginPath();x.moveTo(px-9,py-20);x.lineTo(px,py-34);x.lineTo(px+9,py-20);x.fill();rect(px-8,py+8,6,9,"#4b2b32");rect(px+2,py+8,6,9,"#4b2b32")}
function drawSanta(){rect(santa.x-12,santa.y-12,24,28,"#d83b46");rect(santa.x-9,santa.y-25,18,15,"#f0b58d");rect(santa.x-11,santa.y-10,22,7,"#fff");txt("SANTA",santa.x,santa.y-32,10,"#fff","center")}
function drawPlayer(){
 let bob=Math.sin(performance.now()/180)*1.5,px=player.x,py=player.y+bob;
 x.fillStyle="#fff";x.beginPath();x.arc(px,py,13,0,7);x.fill();x.beginPath();x.arc(px,py-20,10,0,7);x.fill();
 rect(px-11,py-7,22,22,"#c49b73");rect(px-13,py-31,26,5,"#b9916c");rect(px-8,py-40,16,10,"#b9916c");
 rect(px-13,py-14,26,4,"#e8434e");rect(px-5,py-14,5,4,"#fff");rect(px+4,py-14,5,4,"#47a968");
 rect(px-10,py+12,8,8,"#49342c");rect(px+2,py+12,8,8,"#49342c");
 // magnifier
 x.strokeStyle="#342c2b";x.lineWidth=3;x.beginPath();x.arc(px+17,py-12,7,0,7);x.stroke();x.beginPath();x.moveTo(px+22,py-7);x.lineTo(px+29,py);x.stroke()
}
function drawPivot(){
 pivot.x+=(player.x-30-pivot.x)*.06;pivot.y+=(player.y+12-pivot.y)*.06;
 let py=pivot.y+Math.sin(performance.now()/120)*1.2;x.fillStyle="#d8a66e";x.beginPath();x.arc(pivot.x,py,10,0,7);x.fill();x.beginPath();x.arc(pivot.x+8,py-8,8,0,7);x.fill();rect(pivot.x-8,py+6,4,8,"#9d724e");rect(pivot.x+5,py+6,4,8,"#9d724e");rect(pivot.x+2,py-1,14,3,"#d53b4f");txt("🔔",pivot.x+7,py+3,9,"#ffe65d","center");
}
function drawTrap(){
 if(dist(trap.x+trap.w/2,trap.y+trap.h/2)<135){x.save();x.setLineDash([7,5]);x.strokeStyle="#ff3155";x.lineWidth=3;x.strokeRect(trap.x,trap.y,trap.w,trap.h);x.restore();txt("PIVOT SCAN: TRIP WIRE!",trap.x+trap.w/2,trap.y-8,10,"#ffef68","center")}
}
function drawClues(){clues.forEach(q=>{if(!state.clues.includes(q.id)){let s=3+Math.sin(performance.now()/130)*2;txt("✦",q.x,q.y,s+13,"#ffe75d","center")}})}
function draw(){
 drawSky();drawGround();buildings.forEach(drawBuilding);drawTree();
 // pretzel-ish rails
 for(let i=0;i<7;i++){txt("∞",300+i*55,485,22,"#9a572e")}
 drawElf(npc.x,npc.y);txt("Cupcake",npc.x,npc.y-38,10,"#fff","center");drawSanta();drawClues();drawTrap();drawPlayer();drawPivot();
 snow.forEach(s=>{rect(s.x,s.y,s.s,s.s,"#fff");s.y+=.35;if(s.y>H){s.y=0;s.x=Math.random()*W}});
}
function nearClue(){return clues.find(q=>!state.clues.includes(q.id)&&dist(q.x,q.y)<48)}
function setPrompt(t){let p=$("#prompt");p.textContent=t;p.style.display=t?"block":"none"}
function update(){
 if(!state.dialogue&&!anyModal()){
  let dx=(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0),dy=(keys.ArrowDown||keys.s?1:0)-(keys.ArrowUp||keys.w?1:0);
  if(dx||dy){let l=Math.hypot(dx,dy);player.x=Math.max(20,Math.min(W-20,player.x+dx/l*player.speed));player.y=Math.max(225,Math.min(H-25,player.y+dy/l*player.speed))}
 }
 let p="";
 if(dist(npc.x,npc.y)<55&&!state.started)p="SPACE: Talk to Cupcake Jingles";
 else if(dist(santa.x,santa.y)<60&&state.clues.length===4)p="SPACE: Show Santa the evidence";
 else {let q=nearClue();if(q)p=`SPACE: Inspect sparkling clue — ${q.at}`}
 setPrompt(p);draw();requestAnimationFrame(update)
}
function anyModal(){return !$("#bagPanel").classList.contains("hidden")||!$("#chartPanel").classList.contains("hidden")||!$("#evidencePanel").classList.contains("hidden")||!$("#endingPanel").classList.contains("hidden")}
const intro=[
 ["Cupcake Jingles","Detective! Someone stole our energy cookies. Without them, the elves are falling behind!"],
 ["Detective","Tell me everything you know."],
 ["Cupcake Jingles","I know the whole story... which probably sounds suspicious! Please find the real culprit."],
 ["Scarlet Sugarplum","I saw a reindeer shepherd feeding the reindeer cookies."],
 ["Santa","Hmm. Scarlet Sugarplum is our ONLY reindeer shepherd."],
 ["Detective","That story doesn't fit. Time to search for clues!"]
];
function dialogue(lines,done){state.dialogue=true;let i=0;const show=()=>{let [a,b]=lines[i];$("#speaker").textContent=a;$("#speech").textContent=b;$("#portrait").textContent=a==="Santa"?"🎅":a==="Detective"?"☃️":"🧝";$("#dialogue").classList.remove("hidden")};$("#nextDialogue").onclick=()=>{i++;if(i>=lines.length){$("#dialogue").classList.add("hidden");state.dialogue=false;done&&done()}else show()};show()}
function action(){
 if(state.dialogue||anyModal())return;
 if(dist(npc.x,npc.y)<55&&!state.started){dialogue(intro,()=>{state.started=true;$("#mission").textContent="Search the village for four sparkling clues. Pivot can detect traps.";toast("Mystery started! Look for sparkles ✦")});return}
 if(dist(santa.x,santa.y)<60&&state.clues.length===4){showEvidence();return}
 let q=nearClue();if(q){if(!state.started){toast("Talk to Cupcake Jingles first.");return}collect(q)}
}
function collect(q){
 if(q.id==="hat"&&dist(trap.x+trap.w/2,trap.y+trap.h/2)<140){dialogue([["Pivot","WOOF! 🔔 My collar scan sees a hidden trip wire!"],["Detective","Good catch, Pivot. We'll carefully go around it and grab the clue."]],()=>finishCollect(q));return}
 finishCollect(q)
}
function finishCollect(q){
 state.clues.push(q.id);toast(`CLUE FOUND: ${q.name}`);$("#clueCount").textContent=`${state.clues.length}/4`;
 $("#mission").textContent=state.clues.length<4?"Open the chart and clear suspects who don't match. Then find the next clue.":"All clues found! Take the evidence to Santa.";
 renderBag();renderChart();
}
function toast(t){let e=$("#toast");e.textContent=t;e.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("show"),2600)}
function renderBag(){
 let h=state.clues.length?state.clues.map(id=>{let q=clues.find(c=>c.id===id);return `<div class="clueCard"><strong>✦ ${q.name}</strong><br>${q.detail}</div>`}).join(""):"<p>Your bag is empty. Find sparkling clues!</p>";
 $("#bagContents").innerHTML=h
}
function renderChart(){
 let html='<div class="chartGrid">'+suspects.map((s,i)=>`<div class="suspect ${state.cleared.has(i)?"cleared":""}" data-i="${i}"><h3>${s.name}</h3><p>Dress: ${s.fabric}</p><p>Hair: ${s.hair}</p><p>Hat: ${s.hat}</p><p>Shoe bell: ${s.bell}</p>${state.cleared.has(i)?'<div class="stamp">NOT THE CULPRIT</div>':""}</div>`).join("")+"</div>";
 $("#chart").innerHTML=html;$("#chartPanel").classList.toggle("highlightMode",state.highlighter);
 document.querySelectorAll(".suspect").forEach(el=>el.onclick=()=>markSuspect(+el.dataset.i))
}
function validToClear(i){
 let s=suspects[i],found=state.clues;
 // An elf is clear if any found clue contradicts their attributes.
 return (found.includes("hat")&&s.hat!=="Green")||(found.includes("bell")&&s.bell!=="No")||(found.includes("fabric")&&s.fabric!=="Green")||(found.includes("hair")&&s.hair!=="Yellow");
}
function markSuspect(i){
 if(!state.highlighter||state.cleared.has(i))return;
 if(validToClear(i)){state.cleared.add(i);toast(`${suspects[i].name}: NOT THE CULPRIT`);state.highlighter=false;renderChart()}
 else toast("That elf still matches every clue you've found!")
}
function showEvidence(){
 $("#evidence").innerHTML=clues.map(q=>`<div class="evidenceRow">✦ <b>${q.name}</b> — ${q.detail}</div>`).join("")+'<div class="evidenceRow"><b>Only one elf matches all four clues...</b></div>';
 $("#evidencePanel").classList.remove("hidden")
}
function finish(){
 $("#evidencePanel").classList.add("hidden");toast("BWOMP BWOMP! 🔴 CULPRIT!");
 setTimeout(()=>{let p=$("#endingPanel");p.classList.remove("hidden");p.insertAdjacentHTML("afterbegin",'<div class="stamp culpritStamp" style="position:relative;inset:auto;display:inline-block;margin:5px">SCARLET SUGARPLUM — CULPRIT</div>')},800)
}
document.addEventListener("keydown",e=>{keys[e.key]=true;if([" ","e","E"].includes(e.key)){e.preventDefault();action()}});
document.addEventListener("keyup",e=>keys[e.key]=false);
$("#bagBtn").onclick=()=>{renderBag();$("#bagPanel").classList.remove("hidden")};
$("#chartBtn").onclick=()=>{renderChart();$("#chartPanel").classList.remove("hidden")};
document.querySelectorAll(".close").forEach(b=>b.onclick=()=>b.parentElement.classList.add("hidden"));
$("#highlighterBtn").onclick=()=>{state.highlighter=true;renderChart();toast("Highlighter ready! Tap an elf contradicted by a clue.")};
$("#accuseBtn").onclick=finish;$("#restartBtn").onclick=()=>location.reload();$("#actionBtn").onclick=action;
document.querySelectorAll("[data-key]").forEach(b=>{let k=b.dataset.key;b.addEventListener("pointerdown",e=>{e.preventDefault();keys[k]=true});["pointerup","pointercancel","pointerleave"].forEach(ev=>b.addEventListener(ev,()=>keys[k]=false))});
renderBag();renderChart();update();
})();