const routes=document.querySelectorAll("[data-route]");
const pages=document.querySelectorAll(".page");
const jumps=document.querySelectorAll("[data-jump]");
const library=document.getElementById("library");
const searchInput=document.getElementById("searchInput");
const countBadge=document.getElementById("countBadge");
const modalOverlay=document.getElementById("modalOverlay");
const modalBody=document.getElementById("modalBody");
const closeModal=document.getElementById("closeModal");
const controlsBox=document.querySelector(".map-controls");
const roadmapList=document.getElementById("roadmapList");
const mapTitle=document.getElementById("mapTitle");

function showPage(id){
  pages.forEach(p=>p.classList.remove("active-page"));
  document.getElementById(id).classList.add("active-page");
  routes.forEach(r=>r.classList.toggle("active",r.dataset.route===id));
  location.hash=id;
  window.scrollTo({top:0,behavior:"instant"});
}
routes.forEach(r=>r.addEventListener("click",e=>{e.preventDefault();showPage(r.dataset.route)}));
jumps.forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.jump)));

function group(items,key){return items.reduce((a,x)=>{(a[x[key]]??=[]).push(x);return a},{})}
function refreshMath(){if(window.MathJax?.typesetPromise)MathJax.typesetPromise();}

function renderControls(){
  const cats=Object.keys(group(FORMULAS,"category"));
  cats.forEach(cat=>{
    const btn=document.createElement("button");
    btn.className="control";
    btn.dataset.filter=cat;
    btn.textContent=cat;
    controlsBox.appendChild(btn);
  });
  controlsBox.querySelectorAll(".control").forEach(btn=>btn.addEventListener("click",()=>{
    controlsBox.querySelectorAll(".control").forEach(c=>c.classList.remove("active"));
    btn.classList.add("active");
    renderMap(btn.dataset.filter);
  }));
}

function renderLibrary(items=FORMULAS){
  library.innerHTML="";
  countBadge.textContent=`${items.length} formulas`;
  const cats=group(items,"category");
  Object.entries(cats).forEach(([cat,list])=>{
    const sec=document.createElement("section");
    sec.className="category-section";
    sec.innerHTML=`<h2 class="category-title">${cat}<span>${list.length} formulas</span></h2><div class="formula-grid"></div>`;
    const grid=sec.querySelector(".formula-grid");
    list.forEach(f=>{
      const card=document.createElement("article");
      card.className="formula-card";
      card.innerHTML=`<h3>${f.name}</h3><div class="card-formula">\\(${f.latex}\\)</div><p>${f.meaning}</p>`;
      card.addEventListener("click",()=>openModal(f));
      grid.appendChild(card);
    });
    library.appendChild(sec);
  });
  refreshMath();
}

searchInput.addEventListener("input",()=>{
  const q=searchInput.value.toLowerCase().trim();
  const filtered=FORMULAS.filter(f=>[f.name,f.category,f.topic,f.meaning,f.latex,(f.related||[]).join(" ")].join(" ").toLowerCase().includes(q));
  renderLibrary(filtered);
});

function openModal(f){
  modalBody.innerHTML=`
    <span class="tag">${f.category} · ${f.topic}</span>
    <h2>${f.name}</h2>
    <div class="big-formula">$$${f.latex}$$</div>
    <div class="modal-section"><h3>Meaning</h3><p>${f.meaning}</p></div>
    <div class="modal-section"><h3>Variables</h3><ul>${(f.variables||[]).map(v=>`<li>${v}</li>`).join("")}</ul></div>
    <div class="modal-section"><h3>Conditions</h3><p>${f.conditions}</p></div>
    <div class="modal-section"><h3>Worked Example</h3><p>${f.example}</p></div>
    <div class="modal-section"><h3>Common Mistakes</h3><ul>${(f.mistakes||[]).map(m=>`<li>${m}</li>`).join("")}</ul></div>
    <div class="modal-section"><h3>Related Concepts</h3><div class="concepts">${(f.relatedConcepts||[]).map(c=>`<span>${c}</span>`).join("")}</div></div><div class="modal-section"><h3>Related Formulas</h3><div class="related">${(f.related||[]).map(r=>`<button data-related="${r}">${r}</button>`).join("")}</div></div>
  `;
  modalBody.querySelectorAll("[data-related]").forEach(btn=>btn.addEventListener("click",()=>{
    const found=FORMULAS.find(x=>x.name===btn.dataset.related);
    if(found)openModal(found);
  }));
  modalOverlay.classList.add("show");
  refreshMath();
}
closeModal.addEventListener("click",()=>modalOverlay.classList.remove("show"));
modalOverlay.addEventListener("click",e=>{if(e.target===modalOverlay)modalOverlay.classList.remove("show")});

function renderMap(filter="all"){
  const items=filter==="all"?FORMULAS:FORMULAS.filter(f=>f.category===filter);
  mapTitle.textContent=filter==="all"?"All Mathematics":filter+" Roadmap";
  roadmapList.innerHTML="";
  if(filter==="all"){
    const cats=group(items,"category");
    Object.entries(cats).forEach(([cat,list])=>roadmapList.appendChild(makeCategoryNode(cat,list)));
  }else{
    const topics=group(items,"topic");
    Object.entries(topics).forEach(([topic,list])=>roadmapList.appendChild(makeTopicNode(topic,list)));
  }
}
function makeCategoryNode(cat,list){
  const node=document.createElement("div");
  node.className="road-node";
  const topics=group(list,"topic");
  node.innerHTML=`<button class="road-btn"><span>▸ ${cat}</span><span class="meta">${Object.keys(topics).length} branches · ${list.length} formulas</span></button><div class="branch"></div>`;
  const branch=node.querySelector(".branch");
  Object.entries(topics).forEach(([topic,arr])=>branch.appendChild(makeTopicNode(topic,arr,true)));
  node.querySelector(".road-btn").addEventListener("click",()=>toggleNode(node,cat));
  return node;
}
function makeTopicNode(topic,list){
  const node=document.createElement("div");
  node.className="road-node";
  node.innerHTML=`<button class="road-btn"><span>▸ ${topic}</span><span class="meta">${list.length} formulas</span></button><div class="branch"></div>`;
  const branch=node.querySelector(".branch");
  list.forEach(f=>{
    const chip=document.createElement("button");
    chip.className="formula-chip";
    chip.textContent="∑ "+f.name;
    chip.addEventListener("click",()=>openModal(f));
    branch.appendChild(chip);
  });
  node.querySelector(".road-btn").addEventListener("click",()=>toggleNode(node,topic));
  return node;
}
function toggleNode(node,label){
  node.classList.toggle("open");
  const btn=node.querySelector(".road-btn span");
  btn.textContent=(node.classList.contains("open")?"▾ ":"▸ ")+label;
}
function init(){
  renderControls();
  renderLibrary();
  renderMap();
  const hash=location.hash.replace("#","");
  if(["home","map","formulas"].includes(hash))showPage(hash);
}
init();
