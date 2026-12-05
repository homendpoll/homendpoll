const YACHTS=[{"id": "emerald50", "name": "Emerald 50", "category": "Motor Yacht", "price": 1280000, "length": "50 ft", "year": "2024", "desc": "Contemporary motor yacht concept with spacious deck areas, premium interiors, and coastal cruising capability.", "accent": "#15803d", "image": "assets/yachts/emerald50.svg"}, {"id": "verde62", "name": "Verde 62", "category": "Luxury Yacht", "price": 2150000, "length": "62 ft", "year": "2023", "desc": "Luxury yacht concept focused on refined interiors, private entertaining spaces, and extended cruising comfort.", "accent": "#166534", "image": "assets/yachts/verde62.svg"}, {"id": "marina44", "name": "Marina 44 Sport", "category": "Sport Yacht", "price": 890000, "length": "44 ft", "year": "2024", "desc": "Sport yacht concept with sleek styling, open deck space, and a performance-focused profile.", "accent": "#22c55e", "image": "assets/yachts/marina44.svg"}, {"id": "ocean58", "name": "Ocean 58", "category": "Motor Yacht", "price": 1780000, "length": "58 ft", "year": "2022", "desc": "Motor yacht concept designed for comfortable coastal travel, guest accommodation, and premium leisure use.", "accent": "#16a34a", "image": "assets/yachts/ocean58.svg"}, {"id": "harbor48", "name": "Harbor 48", "category": "Pre-Owned", "price": 740000, "length": "48 ft", "year": "2020", "desc": "Pre-owned yacht concept with practical cruising layout, upgraded amenities, and organized listing information.", "accent": "#4ade80", "image": "assets/yachts/harbor48.svg"}, {"id": "prestige70", "name": "Prestige 70", "category": "Luxury Yacht", "price": 3250000, "length": "70 ft", "year": "2023", "desc": "Flagship luxury yacht concept with expansive social areas, premium cabins, and long-range cruising potential.", "accent": "#14532d", "image": "assets/yachts/prestige70.svg"}];
let currentFilter="All",currentSort="featured";
const $=id=>document.getElementById(id);
const money=n=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(n);
function render(){
 let list=YACHTS.filter(y=>currentFilter==="All"||y.category===currentFilter);
 if(currentSort==="low")list.sort((a,b)=>a.price-b.price);
 if(currentSort==="high")list.sort((a,b)=>b.price-a.price);
 if(currentSort==="name")list.sort((a,b)=>a.name.localeCompare(b.name));
 $("yachtGrid").innerHTML=list.map(y=>`<article class="yacht-card"><img src="${y.image}" alt="${y.name}"><div class="yacht-body"><div class="yacht-top"><h3>${y.name}</h3><b>${money(y.price)}</b></div><div class="category">${y.category}</div><p>${y.desc}</p><div class="specs"><span>${y.length}</span><span>${y.year}</span></div><button class="view-btn" data-view="${y.id}">View Yacht</button></div></article>`).join("");
 $("emptyState").style.display=list.length?"none":"block";
}
function openModal(id){const y=YACHTS.find(x=>x.id===id);if(!y)return;$("modalImage").src=y.image;$("modalCategory").textContent=y.category;$("modalName").textContent=y.name;$("modalPrice").textContent=money(y.price)+"*";$("modalLength").textContent=y.length;$("modalYear").textContent=y.year;$("modalDesc").textContent=y.desc;$("modal").classList.add("open");$("overlay").classList.add("show");}
function closeModal(){$("modal").classList.remove("open");$("overlay").classList.remove("show");}
document.querySelectorAll(".filter").forEach(btn=>btn.onclick=()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));btn.classList.add("active");currentFilter=btn.dataset.filter;render();});
$("sortSelect").onchange=e=>{currentSort=e.target.value;render();};
document.addEventListener("click",e=>{const x=e.target.closest("[data-view]");if(x)openModal(x.dataset.view);});
$("modalClose").onclick=closeModal;$("overlay").onclick=closeModal;$("modalContact").onclick=closeModal;
$("menuBtn").onclick=()=>$("navMenu").classList.toggle("open");
document.querySelectorAll("#navMenu a").forEach(a=>a.onclick=()=>$("navMenu").classList.remove("open"));
$("contactForm").onsubmit=e=>{e.preventDefault();alert("Demo yacht inquiry submitted. Connect your official secure inquiry workflow before commercial use.");};
render();