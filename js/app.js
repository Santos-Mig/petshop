const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const brl=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const waLink=t=>`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`;
const OPT={a:[["caes","Cachorros"],["gatos","Gatos"],["aves","Galinhas e aves"],["outros","Outros animais"]],s:[["pequeno","Pequeno"],["medio","Médio"],["grande","Grande"]],t:[["racoes","Rações"],["acessorios","Acessórios"],["utensilios","Utensílios"],["brinquedos","Brinquedos"],["saude","Medicamentos e cuidados"],["higiene","Higiene"]]};
const PHOTOS={
  dog:'https://images.unsplash.com/photo-1552053831-71594a27632d?w=900&h=700&fit=crop&crop=faces&auto=format',
  dog2:'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=900&h=700&fit=crop&crop=faces&auto=format',
  cat:'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=900&h=700&fit=crop&crop=faces&auto=format',
  chicken:'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=900&h=700&fit=crop&auto=format',
  rabbit:'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=900&h=700&fit=crop&auto=format',
  food:'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=900&h=700&fit=crop&auto=format',
  food2:'https://images.unsplash.com/photo-1582798358481-d199fb7347e3?w=900&h=700&fit=crop&auto=format',
  bowl:'https://images.unsplash.com/photo-1601758123927-196e6ca08c7a?w=900&h=700&fit=crop&auto=format',
  leash:'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=900&h=700&fit=crop&auto=format',
  toy:'https://images.unsplash.com/photo-1535294435445-d7249524ef2e?w=900&h=700&fit=crop&auto=format',
  grooming:'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=900&h=700&fit=crop&auto=format',
  carrier:'https://images.unsplash.com/photo-1601758123927-196e6ca08c7a?w=900&h=700&fit=crop&auto=format'
};
const CATEGORY_PHOTOS={caes:PHOTOS.dog,gatos:PHOTOS.cat,aves:PHOTOS.chicken,outros:PHOTOS.rabbit,acessorios:PHOTOS.leash,utensilios:PHOTOS.bowl,brinquedos:PHOTOS.toy,saude:PHOTOS.grooming};
const state={q:"",a:"",s:"",t:"",c:"",sort:""};
PRODUTOS.forEach((p,i)=>p.id=i);
const catName=id=>CATEGORIAS.find(c=>c.id===id)?.n||"";
function productPhoto(p){
  if(p.img)return p.img;
  if(p.t==="racoes")return p.a==="gatos"?PHOTOS.cat:p.a==="aves"?PHOTOS.chicken:p.a==="outros"?PHOTOS.rabbit:(p.id%2?PHOTOS.food:PHOTOS.dog2);
  if(p.t==="acessorios")return p.a==="gatos"?PHOTOS.cat:(p.id%2?PHOTOS.dog:PHOTOS.leash);
  if(p.t==="utensilios")return p.a==="aves"?PHOTOS.chicken:(p.id%2?PHOTOS.bowl:PHOTOS.carrier);
  if(p.t==="brinquedos")return p.a==="gatos"?PHOTOS.cat:PHOTOS.toy;
  if(p.t==="higiene"||p.t==="saude")return p.a==="gatos"?PHOTOS.cat:PHOTOS.grooming;
  return CATEGORY_PHOTOS[p.c]||PHOTOS.dog;
}
function photoTag(p){return p.a==="caes"?"Cães":p.a==="gatos"?"Gatos":p.a==="aves"?"Aves":p.a==="outros"?"Outros pets":"Para todos"}
function card(p,i){
  const off=p.o?`<span class="discount">-${Math.round((1-p.p/p.o)*100)}%</span>`:"";
  const image=productPhoto(p);
  const msg=CONFIG.mensagem.replace("{produto}",p.n);
  return `<article class="product-card" style="animation-delay:${Math.min(i,10)*35}ms"><div class="product-photo"><img src="${image}" alt="${p.n}" loading="lazy" onerror="this.onerror=null;this.src='${PHOTOS.dog}'"><span class="product-tag">${photoTag(p)}</span>${off}</div><div class="product-body"><span class="product-category">${catName(p.c)}</span><h3>${p.n}</h3><p>${p.d}</p><span class="product-meta">${p.w||"Consulte tamanhos"}</span><div class="price-row">${p.o?`<s class="old-price">${brl(p.o)}</s>`:""}<strong class="product-price">${brl(p.p)}</strong></div><a class="product-wa" target="_blank" rel="noopener" href="${waLink(msg)}">Consultar disponibilidade ↗</a></div></article>`;
}
function filtered(){
 const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");const q=norm(state.q.trim());
 let list=PRODUTOS.filter(p=>(!q||norm(p.n+" "+p.d).includes(q))&&(!state.a||p.a===state.a||p.a==="todos")&&(!state.s||p.s===state.s)&&(!state.t||p.t===state.t||(state.t==="higiene"&&p.c==="saude"&&p.t!=="saude"&&p.t!=="racoes"))&&(!state.c||p.c===state.c));
 if(state.sort)list.sort((x,y)=>state.sort==="asc"?x.p-y.p:y.p-x.p);return list;
}
let renderTimer;
function activeFilters(){return [state.a,state.s,state.t,state.c,state.sort].filter(Boolean).length}
function render(){
 const list=filtered(),grid=$("#grid");grid.classList.add("is-refreshing");clearTimeout(renderTimer);
 renderTimer=setTimeout(()=>{grid.innerHTML=list.map(card).join("");grid.classList.remove("is-refreshing");$("#empty").hidden=list.length>0;$("#count").textContent=list.length?`${list.length} ${list.length===1?"produto encontrado":"produtos encontrados"}`:"";},120);
 $$(".chip").forEach(ch=>ch.classList.toggle("on",state[ch.dataset.k]===ch.dataset.v));$("#cat").value=state.c;$("#sort").value=state.sort;
 const count=activeFilters();$("#filterCount").hidden=count===0;$("#filterCount").textContent=count;
}
function closeFilters(){const panel=$("#filterPanel"),button=$("#filterToggle");panel.classList.remove("open");panel.setAttribute("aria-hidden","true");button.setAttribute("aria-expanded","false")}
function setup(){
 Object.entries(OPT).forEach(([key,items])=>{document.querySelector(`[data-f=${key}]`).innerHTML=items.map(([value,label])=>`<button class="chip" type="button" data-k="${key}" data-v="${value}">${label}</button>`).join("")});
 $$(".chip").forEach(ch=>ch.addEventListener("click",()=>{state[ch.dataset.k]=state[ch.dataset.k]===ch.dataset.v?"":ch.dataset.v;render()}));
 $("#cat").insertAdjacentHTML("beforeend",CATEGORIAS.map(c=>`<option value="${c.id}">${c.n}</option>`).join(""));$("#cat").addEventListener("change",e=>{state.c=e.target.value;render()});$("#sort").addEventListener("change",e=>{state.sort=e.target.value;render()});$("#q").addEventListener("input",e=>{state.q=e.target.value;render()});
 const clear=()=>{Object.assign(state,{q:"",a:"",s:"",t:"",c:"",sort:""});$("#q").value="";render()};$("#clear").onclick=$("#clear2").onclick=clear;
 $("#filterToggle").addEventListener("click",()=>{const panel=$("#filterPanel"),button=$("#filterToggle"),open=button.getAttribute("aria-expanded")==="true";button.setAttribute("aria-expanded",String(!open));panel.classList.toggle("open",!open);panel.setAttribute("aria-hidden",String(open))});
 $("#cats").innerHTML=CATEGORIAS.map((c,i)=>`<button class="category-card" type="button" data-id="${c.id}"><span class="cat-number">0${i+1} / 08</span><img src="${CATEGORY_PHOTOS[c.id]||PHOTOS.dog}" alt="${c.n}" loading="lazy"><div><h3>${c.n}</h3><p>${c.d}</p></div><span class="cat-arrow">↗</span></button>`).join("");
 $$(".category-card").forEach(btn=>btn.addEventListener("click",()=>{clear();state.c=btn.dataset.id;render();$("#produtos").scrollIntoView({behavior:"smooth"})}));
 $("#offers").innerHTML=PRODUTOS.filter(p=>p.o).slice(0,4).map(card).join("");
 $$('[data-wa]').forEach(a=>a.href=waLink(CONFIG.mensagemGeral));
 $("#addr").textContent=CONFIG.endereco;$("#addr").href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(CONFIG.mapa);$("#tel").textContent=CONFIG.telefone;$("#tel").href="tel:+"+CONFIG.whatsapp;
 const mapUrl="https://www.google.com/maps?q="+encodeURIComponent(CONFIG.mapa)+"&output=embed";$("#map").src=mapUrl;$("#mapLink").href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(CONFIG.mapa);
 const today=(new Date().getDay()+6)%7;$("#hours").innerHTML=CONFIG.horarios.map(([day,hours],i)=>`<li class="${i===today?"today":""}"><span>${day}</span><span>${hours}</span></li>`).join("");
 $("#fcats").innerHTML=CATEGORIAS.slice(0,6).map(c=>`<a href="#produtos" data-fc="${c.id}">${c.n}</a>`).join("");$$('[data-fc]').forEach(a=>a.addEventListener("click",()=>{state.c=a.dataset.fc;render()}));
 $("#faddr").textContent=CONFIG.endereco;$("#ftel").textContent=CONFIG.telefone;$("#yr").textContent=new Date().getFullYear();
 const nav=$("#nav"),burger=$("#burger"),closeNav=()=>{nav.classList.remove("open");burger.setAttribute("aria-expanded","false")};burger.addEventListener("click",()=>{const open=nav.classList.toggle("open");burger.setAttribute("aria-expanded",String(open))});$$("#nav a").forEach(a=>a.addEventListener("click",closeNav));document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeFilters();closeNav()}});
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});$$(".section-heading,.category-card,.about-image,.about-copy,.contact-card,.map-wrap").forEach(el=>{el.classList.add("reveal");observer.observe(el)});
}
setup();render();
