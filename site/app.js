const $ = (s) => document.querySelector(s);
const all = (s) => [...document.querySelectorAll(s)];
const money = (n) => new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 }).format(n);

const clothes = {
  chico: [
    { id:'ropa-chico-sueter', name:'Suéter Bosque', icon:'🧶', type:'Ropita · talla pequeña', description:'Tejido calientito y ligero para paseos frescos.', meta:['Pecho 28–38 cm','XS–S'], price:349, badge:'Más abrazable', color:'#e8dfcf', why:'Punto suave y abertura cómoda para colocar la correa sin apretar.' },
    { id:'ropa-chico-pijama', name:'Pijama Nochebuena', icon:'🎄', type:'Ropita · talla pequeña', description:'Pijama suave con estampado de temporada.', meta:['Pecho 30–40 cm','XS–S'], price:429, badge:'Edición navideña', color:'#ead8cf', why:'Tela flexible que cubre el lomo y deja libres patas y cola.' },
    { id:'ropa-chico-capa', name:'Capa Copito', icon:'🧥', type:'Ropita · talla pequeña', description:'Capa polar para salir a olfatear sin pasar frío.', meta:['Pecho 28–40 cm','XS–S'], price:389, badge:'Fácil de poner', color:'#dce6d8', why:'Broches ajustables y cuello cómodo; práctica para paseos cortos.' },
  ],
  mediano: [
    { id:'ropa-med-sueter', name:'Suéter Bosque', icon:'🧶', type:'Ropita · talla mediana', description:'Tejido calientito para perros de cuerpo mediano.', meta:['Pecho 42–56 cm','M'], price:429, badge:'Más abrazable', color:'#e8dfcf', why:'Punto suave y abertura cómoda para colocar la correa sin apretar.' },
    { id:'ropa-med-pijama', name:'Pijama Nochebuena', icon:'🎄', type:'Ropita · talla mediana', description:'Pijama ligera para las siestas después del paseo.', meta:['Pecho 44–58 cm','M'], price:499, badge:'Edición navideña', color:'#ead8cf', why:'Tela flexible que cubre el lomo y deja libres patas y cola.' },
    { id:'ropa-med-chaleco', name:'Chaleco Reno', icon:'🦌', type:'Ropita · talla mediana', description:'Chaleco acolchado con detalle de renito.', meta:['Pecho 42–57 cm','M'], price:559, badge:'Calientito', color:'#dce6d8', why:'Forro acolchado para el frío; el corte sin mangas ayuda a moverse.' },
  ],
  grande: [
    { id:'ropa-grande-sueter', name:'Suéter Bosque', icon:'🧶', type:'Ropita · talla grande', description:'Tejido amplio y cómodo para lomos grandes.', meta:['Pecho 60–78 cm','L–XL'], price:549, badge:'Más abrazable', color:'#e8dfcf', why:'Punto suave y abertura cómoda para colocar la correa sin apretar.' },
    { id:'ropa-grande-pijama', name:'Pijama Nochebuena', icon:'🎄', type:'Ropita · talla grande', description:'Pijama suave con espacio para moverse y estirarse.', meta:['Pecho 62–80 cm','L–XL'], price:619, badge:'Edición navideña', color:'#ead8cf', why:'Tela flexible que cubre el lomo y deja libres patas y cola.' },
    { id:'ropa-grande-chaleco', name:'Chaleco Reno', icon:'🦌', type:'Ropita · talla grande', description:'Chaleco acolchado para aventuras al aire libre.', meta:['Pecho 60–82 cm','L–XL'], price:679, badge:'Calientito', color:'#dce6d8', why:'Forro acolchado para el frío; el corte sin mangas ayuda a moverse.' },
  ],
};
const food = [
  { id:'food-economica', name:'Croquetas Buen Amigo', icon:'🐕', pack:'#cfae76', type:'Croquetas · opción económica', description:'Alimento completo de mantenimiento para perros adultos sanos.', meta:['Saco 2 kg','Adulto'], price:189, badge:'Más económica', color:'#ecdcc3', why:'Una opción accesible para el día a día. Revisa que sea adecuada para la edad y necesidades de tu perro.' },
  { id:'food-balanceada', name:'Croquetas Campo Feliz', icon:'🐶', pack:'#78936d', type:'Croquetas · opción intermedia', description:'Receta con proteína animal y fibras para una digestión equilibrada.', meta:['Saco 2 kg','Adulto'], price:369, badge:'Buen equilibrio', color:'#dce6d8', why:'Suele incluir más detalle sobre sus ingredientes y aporte nutricional. Compara la etiqueta con su etapa de vida.' },
  { id:'food-premium', name:'Croquetas Noche Estrellada', icon:'🐾', pack:'#886d87', type:'Croquetas · opción premium', description:'Receta con proteína identificada y croqueta de tamaño pequeño.', meta:['Saco 2 kg','Adulto'], price:629, badge:'Selección premium', color:'#e8dbe0', why:'La receta y el control de ingredientes pueden ser más especializados; el precio no sustituye la recomendación veterinaria.' },
];
const toys = [
  { id:'toy-peluche', name:'Peluche Pingüino', icon:'🐧', type:'Juguete · suave', description:'Compañero blandito con sonido suave para juegos tranquilos.', meta:['Talla única','Supervisa el juego'], price:179, badge:'Suavecito', color:'#e8dbe0', why:'Ideal para cargar y acurrucarse. Retíralo si lo rompe o saca el relleno.' },
  { id:'toy-cuerda', name:'Cuerda Copo', icon:'🪢', type:'Juguete · mordedera', description:'Cuerda trenzada para jugar a tirar juntos.', meta:['25 cm','Juego compartido'], price:129, badge:'Para jugar juntos', color:'#dce6d8', why:'Permite interacción contigo. Evita tirones bruscos y revisa que no se deshilache.' },
  { id:'toy-pelota', name:'Pelota Campanita', icon:'🎾', type:'Juguete · lanzar y traer', description:'Pelota ligera para juegos de búsqueda en casa o jardín.', meta:['6 cm','Rebote suave'], price:99, badge:'Favorita', color:'#eadfc9', why:'Una forma sencilla de canalizar energía. Elige un tamaño que no pueda tragarse.' },
  { id:'toy-olfato', name:'Tapete de Olfato', icon:'🌼', type:'Juguete · enriquecimiento', description:'Esconde premios entre pliegues para activar su nariz.', meta:['40 × 40 cm','Lavable'], price:389, badge:'Mente ocupada', color:'#e6e3ce', why:'Los juegos de olfato dan estimulación mental; empieza con escondites fáciles.' },
  { id:'toy-mordedor', name:'Mordedor Ramita', icon:'🦴', type:'Juguete · masticación', description:'Mordedor flexible con textura para entretenerlo.', meta:['Mediano','Material flexible'], price:219, badge:'Para morder', color:'#ecdcc3', why:'Selecciona una dureza apropiada para su mandíbula y cámbialo si se rompe.' },
];
const courses = [
  { id:'course-bases', name:'Buenos modales de casa', icon:'🏠', type:'Escuela canina · 4 sesiones', description:'Venir al llamado, sentarse y esperar con ejercicios cortos y premios.', meta:['4 clases','A tu ritmo'], prices:{chico:899,mediano:1099,grande:1299}, badge:'Primeros pasos', color:'#e8dfcf', why:'Práctica basada en refuerzo positivo, adaptada al tamaño y ritmo de cada perro.' },
  { id:'course-paseos', name:'Paseos con calma', icon:'🦮', type:'Escuela canina · 3 sesiones', description:'Aprende a caminar con correa floja y explorar con tranquilidad.', meta:['3 clases','Incluye guía'], prices:{chico:749,mediano:949,grande:1149}, badge:'Paseos felices', color:'#dce6d8', why:'Trabaja atención y buenos hábitos en paseos progresivos y amables.' },
  { id:'course-trucos', name:'Trucos y juegos', icon:'🎓', type:'Escuela canina · 3 sesiones', description:'Enseña señales divertidas y fortalece el vínculo jugando.', meta:['3 clases','Principiante'], prices:{chico:699,mediano:849,grande:999}, badge:'Aprender jugando', color:'#ead8cf', why:'Sesiones breves con premios; los ejercicios se ajustan a sus habilidades.' },
];
const products = { ropa: clothes.chico, comida: food, juguetes: toys, cursos: courses };
let view = 'ropa', size = 'chico', foodFilter = 'all', query = '', cart = [], toastTimer;
const favoriteClientId = getFavoriteClientId();
let favoriteIds = new Set(), pendingFavorites = new Set();
const viewCopy = {
  ropa:['Ropita de invierno','Suéteres suaves para paseos con aire de fiesta.'],
  comida:['Croquetas para cada pancita','Tres opciones para comparar ingredientes y presupuesto.'],
  juguetes:['Juguetes para compartir','Cinco maneras de jugar, explorar y mover la colita.'],
  cursos:['Escuela canina Bowiliño','Aprendizaje amable para perros de todos los tamaños.'],
  buscar:['Resultados de tu búsqueda','Encuentra productos y cursos en toda la tienda.'],
  favoritos:['Tus favoritos','Productos que guardaste y sincronizaste en la nube.'],
};
const sizeLabel = {chico:'Pequeño',mediano:'Mediano',grande:'Grande'};

function getViewProducts(){
  if(view==='favoritos') return allProducts().filter(p=>favoriteIds.has(p.id));
  if(view==='buscar') return [...clothes.chico,...clothes.mediano,...clothes.grande,...food,...toys,...courses].filter(p=>`${p.name} ${p.type} ${p.description}`.toLowerCase().includes(query.toLowerCase()));
  const list = view==='ropa'?clothes[size]:products[view];
  return list.filter(p=>view!=='comida'||foodFilter==='all'||p.id===`food-${foodFilter}`);
}
function priceOf(p){return p.prices?p.prices[size]:p.price}
function render(){
  const [title,intro]=viewCopy[view]; $('#collectionTitle').textContent=title;$('#collectionIntro').textContent=intro;
  $('#sizeFilter').hidden=!(view==='ropa'||view==='cursos');$('#foodFilter').hidden=view!=='comida';
  all('.size-filter button').forEach(b=>b.classList.toggle('active',b.dataset.size===size));
  all('.category-tab').forEach(b=>b.classList.toggle('active',b.dataset.view===view));all('.nav-link').forEach(b=>b.classList.toggle('active',b.dataset.view===view));
  all('.category-tab').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.view===view)));
  const list=getViewProducts();
  const order=$('#sortSelect').value;if(order==='low')list.sort((a,b)=>priceOf(a)-priceOf(b));if(order==='high')list.sort((a,b)=>priceOf(b)-priceOf(a));
  $('#resultCount').textContent=`${list.length} ${list.length===1?'opción':'opciones'}`;
  $('#productGrid').innerHTML=list.map((p,i)=>{const saved=favoriteIds.has(p.id);return `<article class="product-card" style="--visual:${p.color};animation-delay:${i*45}ms"><div class="product-visual"><span class="product-badge">${p.badge}</span><button class="heart ${saved?'saved':''}" aria-label="${saved?`Quitar ${p.name} de favoritos`:`Guardar ${p.name} como favorito`}" aria-pressed="${saved}" data-heart="${p.id}" ${pendingFavorites.has(p.id)?'disabled':''}>${saved?'♥':'♡'}</button>${p.pack?`<div class="food-bag" style="--pack:${p.pack}"><span class="pack-seal">bowiliño</span><span class="pack-art">${p.icon}</span><span class="pack-label">${p.name}</span><small>ALIMENTO ADULTO · 2 kg</small><span class="pack-kibble">●　●　●</span></div>`:`<span class="product-icon" aria-hidden="true">${p.icon}</span>`}</div><div class="product-info"><span class="product-type">${p.type}</span><h4>${p.name}</h4><p class="product-description">${p.description}</p><div class="product-meta">${p.meta.map(m=>`<span>${m}</span>`).join('')}</div><div class="why"><strong>¿Qué ofrece?</strong> ${p.why}</div><div class="product-buy"><strong>${money(priceOf(p))}</strong><button data-add="${p.id}" aria-label="Agregar ${p.name} al carrito">+ Agregar</button></div></div></article>`}).join('');
  $('#emptyState').hidden=list.length>0;$('#productGrid').hidden=!list.length;
  $('#emptyState').textContent=view==='favoritos'?'Aún no guardas favoritos. Toca un corazón para guardar un producto en la nube.':'No encontramos algo con ese nombre. Prueba con “juguete” o “suéter”.';
  $('#favoriteCount').textContent=String(favoriteIds.size);
}
function allProducts(){return [...clothes.chico,...clothes.mediano,...clothes.grande,...food,...toys,...courses]}
function getFavoriteClientId(){
  try{let id=localStorage.getItem('bowilino-favorites-client');if(!id){id=crypto.randomUUID?.()||`${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;localStorage.setItem('bowilino-favorites-client',id)}return id}
  catch{return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`}
}
function setFavoriteStatus(message,state='ok'){
  const status=$('#favoritesStatus');status.dataset.state=state;status.innerHTML=`<span aria-hidden="true">${state==='error'?'⚠':'☁'}</span> ${message}`;$('#favoriteCount').textContent=String(favoriteIds.size)
}
async function loadFavorites(){
  try{const response=await fetch(`/api/favoritos?clienteId=${encodeURIComponent(favoriteClientId)}`,{headers:{Accept:'application/json'}});if(!response.ok)throw new Error('No se pudo leer la lista');const data=await response.json();favoriteIds=new Set(Array.isArray(data.favoritos)?data.favoritos:[]);setFavoriteStatus(`Favoritos sincronizados: ${favoriteIds.size} en la nube`);render()}
  catch{setFavoriteStatus('No se pudo conectar con la nube', 'error')}
}
async function toggleFavorite(productId){
  if(pendingFavorites.has(productId))return;
  const wasSaved=favoriteIds.has(productId), shouldSave=!wasSaved;
  pendingFavorites.add(productId);if(shouldSave)favoriteIds.add(productId);else favoriteIds.delete(productId);
  setFavoriteStatus('Guardando favoritos…');render();
  try{const response=await fetch('/api/favoritos',{method:shouldSave?'POST':'DELETE',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({clienteId:favoriteClientId,productoId:productId})});if(!response.ok)throw new Error('No se pudo guardar');setFavoriteStatus(`Favoritos sincronizados: ${favoriteIds.size} en la nube`);showToast(shouldSave?'Guardado en tus favoritos de la nube ♡':'Quitado de tus favoritos')}
  catch{if(wasSaved)favoriteIds.add(productId);else favoriteIds.delete(productId);setFavoriteStatus('No se pudo sincronizar; intenta de nuevo', 'error');showToast('No se pudo guardar en la nube')}
  finally{pendingFavorites.delete(productId);render()}
}
function productById(id){return allProducts().find(p=>p.id===id)}
function cartPrice(p, itemSize=size){return p.prices?p.prices[itemSize]:p.price}
function drawCart(){
  const count=cart.reduce((sum,item)=>sum+item.qty,0);$('#cartCount').textContent=count;
  $('#cartItems').innerHTML=cart.map(item=>{const p=productById(item.id);return `<div class="cart-item"><span class="cart-item-visual" style="--cart-color:${p.color}">${p.icon}</span><div><strong>${p.name}</strong><small>${p.type}${p.prices?` · ${sizeLabel[item.size]}`:''}</small><div class="quantity"><button data-qty="${p.id}" data-size="${item.size||''}" data-delta="-1" aria-label="Quitar uno">−</button><span>${item.qty}</span><button data-qty="${p.id}" data-size="${item.size||''}" data-delta="1" aria-label="Agregar uno">+</button></div></div><span class="cart-item-price">${money(cartPrice(p,item.size)*item.qty)}</span></div>`}).join('');
  const empty=cart.length===0;$('#cartEmpty').hidden=!empty;$('#cartBottom').hidden=empty;$('#cartItems').hidden=empty;$('#cartTotal').textContent=money(cart.reduce((sum,item)=>sum+cartPrice(productById(item.id),item.size)*item.qty,0));
}
function setSize(s){size=s;all('.size-filter button').forEach(b=>b.classList.toggle('active',b.dataset.size===s));render()}
function setView(v){view=v;query='';$('#searchInput').value='';render();$('#catalog').scrollIntoView({behavior:'smooth',block:'start'})}
function showToast(message){const t=$('#toast');t.textContent=message;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2200)}
function openCart(){drawCart();$('#scrim').hidden=false;requestAnimationFrame(()=>$('#scrim').classList.add('visible'));$('#cartDrawer').classList.add('open');$('#cartDrawer').setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}
function closeCart(){ $('#cartDrawer').classList.remove('open');$('#cartDrawer').setAttribute('aria-hidden','true');$('#scrim').classList.remove('visible');setTimeout(()=>$('#scrim').hidden=true,250);document.body.style.overflow=''}

all('[data-view]').forEach(b=>b.addEventListener('click',()=>setView(b.dataset.view)));
$('#favoritesView').addEventListener('click',()=>setView('favoritos'));
all('[data-jump]').forEach(b=>b.addEventListener('click',()=>$('#'+b.dataset.jump).scrollIntoView({behavior:'smooth'})));
all('.size-filter button').forEach(b=>b.addEventListener('click',()=>setSize(b.dataset.size)));
all('.price-filter button').forEach(b=>b.addEventListener('click',()=>{foodFilter=b.dataset.food;all('.price-filter button').forEach(x=>x.classList.toggle('selected',x===b));render()}));
$('#sortSelect').addEventListener('change',render);
$('#weightRange').addEventListener('input',e=>{const kg=Number(e.target.value);size=kg<=10?'chico':kg<=25?'mediano':'grande';const label=sizeLabel[size];$('#weightValue').textContent=`${kg} kg · ${label}`;$('#sizeBadge').innerHTML=`<span>✦</span> Talla ${label.toLowerCase()}`;e.target.style.setProperty('--green-progress',`${((kg-1)/49)*100}%`);if(view==='ropa'||view==='cursos')render()});
$('#productGrid').addEventListener('click',e=>{const add=e.target.closest('[data-add]');if(add){const p=productById(add.dataset.add);const existing=cart.find(x=>x.id===p.id&&(!p.prices||x.size===size));if(existing)existing.qty++;else cart.push({id:p.id,qty:1,...(p.prices?{size}:{})});drawCart();showToast(`${p.name} se agregó a tu canastita ♡`)}const heart=e.target.closest('[data-heart]');if(heart)toggleFavorite(heart.dataset.heart)});
$('#cartItems').addEventListener('click',e=>{const b=e.target.closest('[data-qty]');if(!b)return;const item=cart.find(x=>x.id===b.dataset.qty&&(!b.dataset.size||x.size===b.dataset.size));item.qty+=Number(b.dataset.delta);if(item.qty<=0)cart=cart.filter(x=>x!==item);drawCart()});
$('#cartOpen').addEventListener('click',openCart);$('#cartClose').addEventListener('click',closeCart);$('#scrim').addEventListener('click',closeCart);$('#continueShopping').addEventListener('click',closeCart);
$('#checkoutButton').addEventListener('click',()=>showToast('¡Gracias! Esta demostración no procesa pagos.'));
$('#themeToggle').addEventListener('click',()=>{const root=document.documentElement;const dark=root.dataset.theme==='dark';root.dataset.theme=dark?'light':'dark';$('#themeToggle span').textContent=dark?'☾':'☀';document.querySelector('meta[name="theme-color"]').content=dark?'#f5eee1':'#211f1a'});
$('#searchOpen').addEventListener('click',()=>{$('#searchPanel').hidden=false;$('#searchInput').focus()});$('#searchClose').addEventListener('click',()=>{$('#searchPanel').hidden=true;query='';if(view==='buscar'){view='ropa';render()}});
$('#searchInput').addEventListener('input',e=>{query=e.target.value.trim();if(query){view='buscar';render();$('#searchHint').textContent=`Buscando “${query}” en toda la tienda.`}else{view='ropa';render();$('#searchHint').textContent='Escribe para encontrar productos y cursos.'}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#cartDrawer').classList.contains('open'))closeCart();$('#searchPanel').hidden=true}});
const snow = $('#snowfall');
const flakes = window.innerWidth < 680 ? 42 : 76;
for (let i=0;i<flakes;i++) {
  const flake=document.createElement('span');
  flake.className='snowflake';
  flake.textContent=['❄','❅','❆'][Math.floor(Math.random()*3)];
  flake.style.setProperty('--snow-left',`${Math.random()*100}%`);
  flake.style.setProperty('--snow-size',`${8+Math.random()*9}px`);
  flake.style.setProperty('--snow-opacity',`${.68+Math.random()*.32}`);
  flake.style.setProperty('--snow-duration',`${9+Math.random()*11}s`);
  flake.style.setProperty('--snow-delay',`${-Math.random()*20}s`);
  flake.style.setProperty('--snow-drift',`${-24+Math.random()*48}px`);
  flake.style.setProperty('--snow-drift-back',`${-22+Math.random()*44}px`);
  snow.append(flake);
}
function setChristmasCalendar(){
  const now=new Date();
  let targetYear=now.getFullYear();
  let target=new Date(targetYear,11,25);
  if(now>=target){targetYear++;target=new Date(targetYear,11,25)}
  $('#calendarYear').textContent=targetYear;
  const firstDay=(new Date(targetYear,11,1).getDay()+6)%7;
  const daysInMonth=new Date(targetYear,12,0).getDate();
  const cells=Array.from({length:firstDay},()=>'<span class="blank">0</span>');
  for(let day=1;day<=daysInMonth;day++)cells.push(`<span${day===25?' class="christmas-day" aria-label="Navidad"':''}>${day}</span>`);
  $('#calendarDates').innerHTML=cells.join('');
  const update=()=>{
    const left=Math.max(0,Math.floor((target-new Date())/1000));
    $('#daysLeft').textContent=String(Math.floor(left/86400)).padStart(2,'0');
    $('#hoursLeft').textContent=String(Math.floor(left%86400/3600)).padStart(2,'0');
    $('#minutesLeft').textContent=String(Math.floor(left%3600/60)).padStart(2,'0');
    $('#secondsLeft').textContent=String(left%60).padStart(2,'0');
  };
  update();setInterval(update,1000);
}
const surprises=['un juguete navideño para jugar juntos 🧸','un suéter calientito para los paseos 🧣','un tapete de olfato lleno de diversión 🌼','un curso de trucos para compartir 🎓','una pelota para perseguir con alegría 🎾'];
$('#surpriseButton').addEventListener('click',()=>{
  const prize=surprises[Math.floor(Math.random()*surprises.length)];
  const card=$('.surprise-card');card.classList.remove('opened');void card.offsetWidth;card.classList.add('opened');
  $('#surpriseResult').hidden=false;
  $('#surpriseResult').textContent=`En esta demo, tu huellita sorpresa es: ${prize}`;
  $('#surpriseButton').innerHTML='Probar otra vez <span>♡</span>';
});
setChristmasCalendar();
$('#weightRange').style.setProperty('--green-progress',`${((Number($('#weightRange').value)-1)/49)*100}%`);
render();drawCart();loadFavorites();setTimeout(()=>$('#loader').classList.add('done'),1750);
