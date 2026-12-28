"use strict";
const modules = [
["Introdução à Academy","Comece pela formação e entenda como organizar sua jornada de aprendizado."],
["Fundamentos do mercado financeiro","Entenda os conceitos fundamentais do mercado, ativos, demanda, preço e liquidez."],
["Opções binárias","Conheça o funcionamento e os riscos desse tipo de produto financeiro."],
["Plataformas e ferramentas","Familiarize-se com o ambiente de análise, gráficos e ferramentas operacionais."],
["Candlesticks","Aprenda a interpretar o corpo, pavios e a estrutura dos candles."],
["Padrões de candles","Reconheça formações gráficas e seus contextos de interpretação."],
["Estrutura de mercado e price action","Estude tendências, regiões e estrutura do preço."],
["Indicadores técnicos","Conheça ferramentas de análise técnica e seus usos no contexto."],
["Gestão de risco e de capital","Estude exposição, limites e princípios de proteção do capital."],
["Psicologia, plano de trading e prática em simulação","Organize suas regras e desenvolva disciplina em ambiente simulado."],
["Figuras gráficas e Fibonacci","Explore padrões, retrações e projeções."],
["Indicadores avançados","Aprenda conceitos de tendência, momentum e volatilidade."],
["Volume e contexto","Entenda como analisar atividade negociada e leitura do preço."],
["Smart Money e liquidez","Explore estrutura, desequilíbrios e zonas de liquidez."],
["Macroeconomia e notícias","Compreenda eventos econômicos e o contexto de mercado."],
["Análise de múltiplos tempos","Conecte contextos em diferentes períodos gráficos."],
["Estratégias de price action","Organize regras e hipóteses com base na ação do preço."],
["Estratégias com indicadores","Estude a combinação de indicadores e critérios."],
["Construção e validação de estratégias","Desenvolva regras, use backtest e avalie hipóteses."],
["Gestão de risco avançada","Estude cenários adversos e controle de exposição."],
["Psicologia operacional aplicada","Conheça comportamentos, autocontrole e rotina."],
["Laboratório prático em simulação","Analise estudos de caso em ambiente simulado."],
["Plano operacional e formação final","Organize seu planejamento, avaliação e projeto final."],
["Conclusão e certificação","Encerre a jornada de estudos e revise os aprendizados."]
].map((m,i)=>({img:"assets/modules/"+String(i+1).padStart(2,"0")+".webp",title:m[0],desc:m[1],label:"Módulo "+String(i+1).padStart(2,"0")}));
const manager=[
["manager-dashboard","Dashboard","Acompanhe o resumo de saldo, resultados, disciplina e desempenho."],
["manager-binarias","Mercados e contas","Organize os dados das suas diferentes contas e mercados."],
["manager-diary","Diário de trading","Consulte operações, calendário e histórico."],
["manager-analytics","Analytics","Explore métricas, evolução de desempenho e filtros."],
["manager-plan","Plano operacional","Organize limites, metas e regras do seu dia."],
["manager-tools","Ferramentas e relatórios","Acesse recursos de planejamento e análise."]
].map(([img,title,desc])=>({img:"assets/apps/"+img+".webp",title,desc}));
const finance=[
["finance-dashboard","Painel patrimonial","Acompanhe contas, patrimônio, receitas, despesas e evolução."],
["finance-planning","Orçamento mensal","Compare o planejado com gastos e acompanhe categorias."],
["finance-investments","Investimentos","Visualize a carteira, posições, aportes e proventos."],
["finance-goals","Metas financeiras","Organize objetivos e acompanhe seu progresso."],
["finance-simulator","Simulador de futuro","Compare cenários hipotéticos de aportes, taxas e prazos."],
["finance-budget","Central de ferramentas","Explore a organização financeira e as funções do app."]
].map(([img,title,desc])=>({img:"assets/apps/"+img+".webp",title,desc}));
const manual=[
{img:"assets/manual/page-4.webp",title:"Sumário",desc:"Conheça os temas que estruturam a primeira parte do manual."},
{img:"assets/manual/page-7.webp",title:"A mente do trader",desc:"Uma amostra da abordagem sobre controle emocional."},
{img:"assets/manual/page-46.webp",title:"Protocolo Anti-Quebra",desc:"Exercícios e ferramentas educativas para organizar decisões."}
];
const groups={modules,"manager-gallery":manager,"finance-gallery":finance,"manual-gallery":manual};
const dialog=document.querySelector("#lightbox");
let currentGroup=null,currentIndex=0,trigger=null;
function showImage(group,index,act){
  currentGroup=group;currentIndex=(index+group.length)%group.length;
  const item=group[currentIndex];
  dialog.dataset.kind=group===modules?"module":group===manager?"manager":group===manual?"manual":"finance";
  const img=document.getElementById("lightbox-image");
  document.getElementById("original-image").href=item.img;
  img.src=item.img;img.alt=(item.label?item.label+" — ":"")+item.title;
  document.getElementById("lightbox-title").textContent=(item.label?item.label+" — ":"")+item.title;
  document.getElementById("lightbox-desc").textContent=item.desc;
  if(!dialog.open){trigger=act;dialog.showModal();}
}
Object.entries(groups).forEach(([id,group])=>{
  const container=document.getElementById(id);
  group.forEach((item,i)=>{
    const button=document.createElement("button");
    button.type="button";
    button.className=id==="modules"?"module-card":"gallery-card";
    button.setAttribute("aria-label","Ampliar "+(item.label?item.label+" — ":"")+item.title);
    const visual=document.createElement(id==="modules"?"div":"div");visual.className=id==="modules"?"module-shot":"shot";
    const image=document.createElement("img");image.src=item.img;image.alt=item.title;image.loading=i<2?"eager":"lazy";image.decoding="async";
    visual.append(image);button.append(visual);
    const copy=document.createElement("div");copy.className="card-text";
    if(item.label){const small=document.createElement("small");small.textContent=item.label;copy.append(small);}
    const title=document.createElement("b");title.textContent=item.title;copy.append(title);
    if(id!=="modules"){const desc=document.createElement("span");desc.textContent=item.desc;copy.append(desc);}
    button.append(copy);button.addEventListener("click",()=>showImage(group,i,button));container.append(button);
  });
});
const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
document.querySelectorAll("[data-slide]").forEach(button=>{
  button.addEventListener("click",()=>{
    const rail=document.getElementById(button.dataset.slide);
    if(rail.classList.contains("expanded")) {rail.classList.remove("expanded");document.getElementById("all-modules").setAttribute("aria-expanded","false");document.getElementById("all-modules").textContent="Ver todos os módulos";}
    const n=Number(button.dataset.direction);
    const distance=Math.max(rail.clientWidth*.8,180);
    rail.scrollBy({left:n*distance,behavior:motion.matches?"auto":"smooth"});
  });
});
const moduleRail=document.getElementById("modules");
function updateModuleProgress(){
  const max=Math.max(0,moduleRail.scrollWidth-moduleRail.clientWidth);
  const bar=document.getElementById("modules-progress");
  if(moduleRail.classList.contains("expanded")){bar.style.width="100%";bar.style.transform="translateX(0)";document.getElementById("modules-count").textContent="24 módulos";return;}
  const ratio=Math.min(1,moduleRail.clientWidth/Math.max(1,moduleRail.scrollWidth));
  bar.style.width=(ratio*100)+"%";bar.style.transform="translateX("+(max?moduleRail.scrollLeft/max*(1-ratio)/ratio*100:0)+"%)";
  const sl=moduleRail.scrollLeft; const east=sl+moduleRail.clientWidth;
  const items=[...moduleRail.children];
  const cardWidth=items[0]?.offsetWidth||1;const rowStart=Math.min(24,Math.floor(sl/(cardWidth+14))+1);const rowEnd=Math.min(24,Math.ceil(east/(cardWidth+14)));
  document.getElementById("modules-count").textContent="Módulos "+String(rowStart).padStart(2,"0")+"–"+String(rowEnd).padStart(2,"0")+" de 24";
}
moduleRail.addEventListener("scroll",updateModuleProgress,{passive:true});
window.addEventListener("resize",updateModuleProgress,{passive:true});
document.getElementById("all-modules").addEventListener("click",e=>{
  const expanded=moduleRail.classList.toggle("expanded");
  e.target.textContent=expanded?"Voltar ao carrossel":"Ver todos os módulos";e.target.setAttribute("aria-expanded",String(expanded));
  moduleRail.scrollLeft=0;updateModuleProgress();
});
dialog.addEventListener("close",()=>{if(trigger)trigger.focus({preventScroll:true});trigger=null;document.getElementById("lightbox-image").removeAttribute("src")});
document.getElementById("close-lightbox").addEventListener("click",()=>dialog.close());
document.getElementById("lightbox-prev").addEventListener("click",()=>showImage(currentGroup,currentIndex-1));
document.getElementById("lightbox-next").addEventListener("click",()=>showImage(currentGroup,currentIndex+1));
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")showImage(currentGroup,currentIndex-1);if(e.key==="ArrowRight")showImage(currentGroup,currentIndex+1)});
updateModuleProgress();
