/* Shared spaces, local persistence and rewards */
const SharedPlaces = (() => {
 const key='enchanted-shared-places';
 let data={}; try {data=JSON.parse(localStorage.getItem(key)||'{}')||{}} catch(e){}
 let root, stop, exit;
 const names={cottage:'Casita del Rosal',garden:'El Jardín Secreto',boutique:'La Pequeña Boutique',fountain:'La Fuente de los Deseos'};
 const colors=['#dfb4bb','#f1e3ce','#788064','#c5b5cf'];
 function save(){try{localStorage.setItem(key,JSON.stringify(data));return true}catch(e){return false}}
 function read(k,f){try{return JSON.parse(localStorage.getItem(k)||JSON.stringify(f))}catch(e){return f}}
 function open(place,characters,onExit){close();exit=onExit;root=document.getElementById('shared-container');root.replaceChildren(); const panel=document.createElement('div');panel.className='shared-panel';root.append(panel);
 const add=(tag,t,parent=panel)=>{const n=document.createElement(tag);n.textContent=t;parent.append(n);return n};
 const btn=(t,fn,parent=panel)=>{const n=add('button',t,parent);n.type='button';n.className='small-button';n.onclick=fn;return n};
 btn('← Villa Rosal',()=>{close();onExit()});add('h2',names[place]);
 if(place==='garden')add('p','Este jardín no es un memorama: es su espacio para decorar juntos. Elige un objeto, toca un lugar del césped para colocarlo y vuelve a tocarlo para moverlo. Los tesoros se ganan en el Jardín de Mariposas. Todo se guarda automáticamente.');
 if(place==='boutique')add('p','Colección de moda artesanal · Elige un conejito y prueba cada accesorio antes de guardarlo.');
 const g=PixelEngine.create(640,360,{resolution:2});panel.append(g.canvas);g.canvas.className='shared-scene';
 const controls=add('div','');controls.className='shared-controls';const status=add('p','');
 const rewards=ButterflyMemory.getUnlockedRewards();
 const settings=data[place]||(data[place]={color:0,items:{}});settings.items ||= {}; settings.positions ||= {};
 let selected=null;
 const spots={bench:[110,220],flowers:[450,220],'rose-planter':[210,240],'butterfly-lantern':[430,245],'enchanted-flower-arch':[320,150]};
 const pos=id=>settings.positions[id]||spots[id];
 if(place==='garden')g.canvas.addEventListener('click',ev=>{if(!selected)return;const b=g.canvas.getBoundingClientRect();const x=Math.round((ev.clientX-b.left)*640/b.width),y=Math.round((ev.clientY-b.top)*360/b.height);settings.positions[selected]=[Math.max(45,Math.min(595,x)),Math.max(150,Math.min(325,y))];settings.items[selected]=true;change();const label=controls.querySelector('[data-decoration="'+selected+'"]');if(label)label.textContent='Colocado';});
 function change(){status.textContent=save()?'♡ Guardado en este navegador':'No se pudo guardar';draw(0)}
 function draw(t){g.clear(); const r=(x,y,w,h,c)=>g.rect(x,y,w,h,c); const e=(x,y,a,b,c)=>g.ellipse(x,y,a,b,c);
 if(place==='garden'||place==='fountain'){VillageDecorations.grass(g,640,360);VillageDecorations.stonePath(g,260,0,120,360,4);VillageDecorations.cherryTree(g,85,125,3);VillageDecorations.cherryTree(g,555,125,7);VillageDecorations.fence(g,0,155,240);VillageDecorations.fence(g,400,155,240);VillageDecorations.flowerPatch(g,110,245,4);VillageDecorations.flowerPatch(g,530,245,8);if(place==='fountain'){e(320,200,95,30,'#88634f');e(320,190,90,28,'#f1e3ce');e(320,185,78,20,'#8faeaa');r(310,120,20,65,'#d9c5ab');e(320,120,40,12,'#f1e3ce');for(let i=0;i<12;i++){let a=i/12;r(300+a*40,100+Math.abs(a-.5)*55+(t*12+i)%8,2,4,'#fff4e5')}}else{if(settings.items.bench)VillageDecorations.bench(g,...pos("bench"));if(settings.items.flowers)VillageDecorations.flowerPatch(g,...pos("flowers"),12);if(settings.items['rose-planter'])MemoryArt.drawRosePlanter(g,...pos("rose-planter"),1);if(settings.items['butterfly-lantern'])MemoryArt.drawButterflyLantern(g,...pos("butterfly-lantern"),1);if(settings.items['enchanted-flower-arch'])MemoryArt.drawFlowerArch(g,...pos("enchanted-flower-arch"),1);VillageDecorations.butterfly(g,170+Math.sin(t)*30,170,t);}}
 else {r(0,0,640,235,colors[settings.color%4]);for(let x=0;x<640;x+=24)r(x,0,8,235,'#f1e3ce');r(0,205,640,30,'#d9c5ab');r(0,235,640,125,'#88634f');for(let y=240;y<360;y+=15)r(0,y,640,1,'#49302b');for(let x of [70,450]){r(x,35,120,130,'#49302b');r(x+5,40,110,120,'#c5d9cc');r(x+58,40,4,120,'#88634f');r(x+5,98,110,4,'#88634f');r(x-8,30,18,145,'#591d35');r(x+110,30,18,145,'#591d35')}e(320,300,125,35,'#591d35');e(320,300,115,29,'#c18d9a');if(place==='cottage'){if(settings.items.bed!==false){r(55,175,135,75,'#49302b');r(60,180,125,65,'#fff4e5');r(60,210,125,35,'#c18d9a');r(70,185,45,20,'#fff4e5')}if(settings.items.table){r(455,220,100,12,'#49302b');r(465,232,8,35,'#49302b');r(535,232,8,35,'#49302b');MemoryArt.drawRosePlanter(g,505,220,.6)}}else{
 const gold='#b49a68',dark='#49302b',wine='#591d35',cream='#fff4e5';
 for(let x=0;x<640;x+=32){g.flower(x+16,20,'#c18d9a','#b49a68',3);r(x,205,2,30,gold)}
 for(let y=240;y<360;y+=15)for(let x=(y%30?0:30);x<640;x+=60)r(x,y,1,15,'#69483c');
 for(const x of [12,495]){r(x,72,130,164,dark);r(x+4,76,122,156,gold);r(x+8,80,114,148,'#e9d8bb');for(let y of [125,174,223]){r(x+8,y,114,5,dark);for(let i=0;i<3;i++){const cx=x+25+i*36;e(cx,y-12,12,8,['#c18d9a',wine,'#788064'][i]);g.polygon([[cx-12,y-17],[cx,y-12],[cx-12,y-7]],cream);g.polygon([[cx+12,y-17],[cx,y-12],[cx+12,y-7]],cream);e(cx,y-12,3,3,gold)}}}
 e(320,116,72,89,dark);e(320,116,67,84,gold);e(320,116,61,78,'#c8d8d1');g.line(283,145,340,65,'#fff4e5',3);g.line(294,157,351,77,'#e9f1e9',2);r(313,200,14,25,dark);e(320,225,45,7,dark);
 for(let x of [205,435]){r(x-2,0,4,35,gold);e(x,40,17,8,gold);g.polygon([[x-18,42],[x+18,42],[x+24,67],[x-24,67]],wine);e(x,68,24,5,gold);g.glow(x,72,35,'#e4cea0',.22)}
 r(18,245,120,38,dark);r(22,249,112,30,'#c18d9a');for(let x=30;x<130;x+=20)g.heart(x,263,5,wine);r(25,283,6,16,dark);r(125,283,6,16,dark);
 r(495,247,115,10,dark);r(500,257,8,37,dark);r(597,257,8,37,dark);MemoryArt.drawRosePlanter(g,550,247,.65);
 }}
 if(place==='cottage')VillageV5.drawDecor(g);
 for(const [i,b] of Object.values(characters).entries()){BunnyCharacters.render(b,t);g.ctx.drawImage(b.renderer.canvas,260+i*75,place==='garden'||place==='fountain'?255:245,75,75)} }
 if(place==='cottage'){VillageV5.decorate(g,controls,change);btn('Cambiar papel tapiz',()=>{settings.color=(settings.color+1)%4;change()},controls);for(const [id,label] of [['bed','Cama'],['table','Mesa con rosas']])btn(label,()=>{settings.items[id]=!(settings.items[id]??(id==='bed'));change()},controls)}
 if(place==='garden'){
 const hint=add('p','Selecciona una decoración para empezar.',controls);hint.className='garden-hint';
 for(const [id,label] of [['bench','Banco'],['flowers','Flores'],...Object.values(ButterflyMemory.REWARDS).map(r=>[r.id,r.name])]){
 const card=add('div','',controls);card.className='garden-item';const locked=!['bench','flowers'].includes(id)&&!rewards.includes(id);
 if(!['bench','flowers'].includes(id))card.append(MemoryArt.createReward(id));else add('span',id==='bench'?'❦':'✿',card);
 add('strong',label,card);const state=add('small',locked?'Gana una partida de la dificultad correspondiente':settings.items[id]?'Colocado':'Disponible',card);
 state.dataset.decoration=id;const b=btn(locked?'Bloqueado':'Colocar / mover',()=>{selected=id;hint.textContent='Toca el jardín para colocar: '+label;g.canvas.style.cursor='crosshair';},card);b.disabled=locked;
 const remove=btn('Retirar',()=>{settings.items[id]=false;selected=null;g.canvas.style.cursor='default';state.textContent='Disponible';change()},card);remove.disabled=locked;
 }
 btn('Terminar de decorar',()=>{selected=null;g.canvas.style.cursor='default';hint.textContent='¡Tu jardín está guardado!';change()},controls);
 }
 if(place==='boutique'){
 let active='rosie',category='bow';const tabs=add('div','',controls);tabs.className='boutique-tabs';const cats=add('div','',controls);cats.className='boutique-tabs';const grid=add('div','',controls);grid.className='boutique-grid';
 function catalog(){grid.replaceChildren();const original=characters[active];for(const [id,item] of Object.entries(BunnyCharacters.collections[category])){
 const card=add('button','',grid);card.type='button';card.className='boutique-item';card.classList.toggle('chosen',original.appearance[category]===id);
 const preview=BunnyCharacters.create({name:original.name,theme:original.theme});preview.appearance={...original.appearance,[category]:id};BunnyCharacters.render(preview,0);card.append(preview.renderer.canvas);add('strong',item.name,card);add('small',original.appearance[category]===id?'En uso':'Probar y guardar',card);
 card.onclick=()=>{BunnyCharacters.setAppearance(original,category,id);status.textContent=BunnyCharacters.saveAppearance(original,active)?'♡ '+original.name+' · '+item.name+' guardado':'No se pudo guardar';draw(0);catalog()};}}
 for(const [id,b] of Object.entries(characters))btn(b.name,()=>{active=id;catalog()},tabs);
 for(const [id,label] of [['fur','Pelajes'],['bow','Moñitos'],['hat','Sombreros'],['accessory','Accesorios']])btn(label,()=>{category=id;catalog()},cats);catalog();
 }
 if(place==='fountain'){const wins=read('enchanted-ludo-victories',{});add('p','Victorias de Ludo: '+Object.values(wins).reduce((a,b)=>a+Number(b||0),0),controls);add('p','Tesoros del jardín: '+rewards.length+' / 3',controls);add('p','Ilustraciones desbloqueadas: '+read('enchanted-gallery-unlocked',[]).length,controls);for(const reward of Object.values(ButterflyMemory.REWARDS))add('p',(rewards.includes(reward.id)?'♡ ':'🔒 ')+reward.name,controls)}
 draw(0);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)stop=PixelEngine.animate(({time})=>draw(time)); }
 function close(){if(typeof stop==='function')stop();stop=null;if(root)root.replaceChildren();root=null;}
 return {open,close};
})();
