// Photos live in /public/images, named by id (look-1.webp, trench-coat.jpg ...). A missing file falls back to generated art.
const tones=[['#2a2a2a','#0b0b0b'],['#d8cfc2','#8c8274'],['#3a3330','#120f0e'],['#bfb5a8','#5d554b'],['#1c1c1c','#444'],['#e7ddd0','#a79a88'],['#4a4a4a','#161616'],['#cfc6ba','#6e665b']]
export const art=(i)=>{const [a,b]=tones[i%tones.length];const svg=`<svg xmlns='http://www.w3.org/2000/svg' width='400' height='560' viewBox='0 0 400 560'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/></linearGradient></defs><rect width='400' height='560' fill='url(#g)'/><circle cx='200' cy='118' r='32' fill='rgba(255,255,255,.14)'/><path d='M170 156h60l24 124 56 250H90l56-250z' fill='rgba(255,255,255,.1)'/></svg>`;return 'data:image/svg+xml;utf8,'+encodeURIComponent(svg)}
export const CATEGORIES=['Evening Wear','Modern Classics','Signature Dresses','New Arrivals']
const CL=['XS','S','M','L','XL'],SH=['36','37','38','39','40','41'],OS=['One size']
const K={noir:['Noir','#0b0b0b'],ivory:['Ivory','#f5f1eb'],stone:['Stone','#bfb5a8'],camel:['Camel','#b08d63'],espresso:['Espresso','#3a2a20'],graphite:['Graphite','#444']}
const mk=(id,name,category,price,type,cols,desc,n)=>({id,name,category,price,type,colors:cols.map(c=>K[c]),sizes:type==='shoe'?SH:type==='bag'?OS:CL,desc,img:`/images/${id}.webp`,n})
export const PRODUCTS=[
mk("noir-enchante-gown","Noir Enchanté Gown","Evening Wear",1480,"dress",["noir", "ivory"],"A sleeveless floor-length gown in matte crepe, cut close to the body with a softly flared hem.",0),
mk("satin-slip-dress","Midnight Satin Slip","Evening Wear",920,"dress",["noir", "graphite"],"Fluid satin cut on the bias with a cowl neckline and fine adjustable straps.",2),
mk("velvet-blazer","Velvet Affair Blazer","Evening Wear",760,"coat",["noir"],"A single-button tuxedo blazer in silk velvet with satin peak lapels.",6),
mk("velvet-ball-gown","Opera Velvet Gown","Evening Wear",1980,"dress",["noir"],"A sweetheart-bodice ball gown in velvet and satin, finished with a sweeping train.",4),
mk("cocktail-dress","Cocktail Hour Dress","Evening Wear",860,"dress",["noir"],"A strapless midi dress in crisp mikado with an asymmetric bodice and full skirt.",0),
mk("afterdark-dress","The Afterdark Dress","Signature Dresses",1180,"dress",["noir", "graphite"],"Our signature evening gown with an off-the-shoulder wrap, long sleeves and a satin-panelled slit.",4),
mk("sculpted-dress","Sculpted Silhouette","Signature Dresses",760,"dress",["stone", "noir"],"A structured gown with an asymmetric neckline and ruched seams that shape the waist.",3),
mk("column-dress","Ivory Column Dress","Signature Dresses",820,"dress",["ivory"],"A clean halter column dress in crepe with a folded collar and a high side slit.",7),
mk("satin-cowl-gown","Taupe Cowl Gown","Signature Dresses",1090,"dress",["stone"],"A bias-cut satin gown with a draped cowl neck, wrap waist and slit sleeves.",5),
mk("wool-coat","Atelier Wool Coat","Modern Classics",980,"coat",["camel"],"A long wrap coat in brushed wool with a self-tie belt and notch lapels.",3),
mk("tailored-trouser","Tailored Trouser","Modern Classics",420,"pants",["noir"],"High-waisted wide trousers with a sharp crease and a clean, fluid leg.",4),
mk("silk-shirt","Washed Silk Shirt","Modern Classics",360,"top",["ivory", "noir"],"A relaxed shirt in washed silk with mother-of-pearl buttons and deep cuffs.",5),
mk("knit-turtleneck","Cashmere Turtleneck","Modern Classics",280,"top",["noir"],"A fine-gauge turtleneck in Italian cashmere.",2),
mk("cashmere-sweater","Cashmere Crew Sweater","Modern Classics",260,"top",["noir", "stone"],"A soft crewneck sweater in cashmere with ribbed cuffs and hem.",2),
mk("knit-cardigan","Soft Knit Cardigan","Modern Classics",340,"top",["stone"],"A relaxed cable-knit cardigan in merino wool with horn buttons.",3),
mk("trench-coat","Modern Trench","New Arrivals",890,"coat",["stone", "noir"],"A cotton-gabardine trench with storm flap, double-breasted front and belted waist.",1),
mk("pleated-skirt","Pleated Midi Skirt","New Arrivals",380,"pants",["noir", "ivory"],"A knife-pleated midi skirt that moves with every step.",6),
mk("wide-leg-trouser","Wide-Leg Trouser","New Arrivals",460,"pants",["stone", "noir"],"Fluid wide-leg trousers with a high rise, front pleat and long line.",1),
mk("oversized-blazer","Double-Breasted Blazer","New Arrivals",640,"coat",["stone", "noir"],"A boxy double-breasted blazer in wool-blend flannel with padded shoulders.",7),
mk("leather-boot","Leather Ankle Boot","New Arrivals",540,"shoe",["noir"],"A sleek ankle boot in polished calf leather with a stacked block heel.",0),
mk("strappy-heel","Strappy Satin Heel","New Arrivals",520,"shoe",["noir"],"A slender heeled sandal in black satin with crossed ankle straps.",4),
mk("ballet-flat","Satin Ballet Flat","New Arrivals",320,"shoe",["stone", "ivory"],"A soft satin flat with a rounded toe and a bow at the vamp.",7),
mk("mini-bag","Sculpted Mini Bag","New Arrivals",460,"bag",["noir"],"A structured top-handle mini bag in smooth leather with a gold clasp.",2),
mk("clutch","Evening Clutch","New Arrivals",380,"bag",["noir"],"A slim black satin box clutch with gold edging and a hidden clasp.",2),
mk("cashmere-scarf","Cashmere Scarf","New Arrivals",240,"bag",["stone", "camel"],"An oversized scarf in double-woven cashmere with a hand-knotted fringe.",5),
]
export const byId=(id)=>PRODUCTS.find(p=>p.id===id)
export const money=(n)=>'$'+n.toLocaleString(undefined,{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})
export const LOOKS=[
{id:"look-1",name:"The City Edit",n:1,pieces:["trench-coat", "leather-boot"],crop:false,pins:[[-0.05, 0.06], [-0.01, -0.42]]},
{id:"look-2",name:"Gallery Opening",n:0,pieces:["noir-enchante-gown", "clutch"],crop:false,pins:[[-0.0, 0.18], [-0.03, 0.04]]},
{id:"look-3",name:"After Hours",n:2,pieces:["velvet-blazer", "tailored-trouser", "clutch"],crop:true,pins:[[-0.14, 0.07], [-0.14, -0.39], [-0.36, -0.34]]},
{id:"look-4",name:"Studio Day",n:3,pieces:["cashmere-sweater", "pleated-skirt"],crop:false,pins:[[0.0, 0.22], [0.0, -0.1]]},
{id:"look-5",name:"Modern Classics",n:5,pieces:["wool-coat", "silk-shirt", "wide-leg-trouser"],crop:false,pins:[[-0.04, -0.12], [0.02, 0.3], [0.02, -0.35]]},
{id:"look-6",name:"Signature Night",n:4,pieces:["satin-slip-dress", "strappy-heel"],crop:false,pins:[[-0.0, -0.0], [0.01, -0.42]]},
{id:"look-7",name:"Weekend Ease",n:3,pieces:["knit-cardigan", "wide-leg-trouser"],crop:true,pins:[[-0.11, -0.04], [0.02, -0.37]]},
{id:"look-8",name:"Cocktail Hour",n:0,pieces:["cocktail-dress", "strappy-heel"],crop:false,pins:[[0.01, -0.05], [0.02, -0.41]]},
{id:"look-9",name:"Neutral Tailoring",n:1,pieces:["trench-coat", "wide-leg-trouser"],crop:false,pins:[[-0.14, -0.01], [-0.02, -0.23]]},
{id:"look-10",name:"Noir Tailoring",n:4,pieces:["silk-shirt", "tailored-trouser"],crop:false,pins:[[0.01, 0.22], [0.01, -0.19]]},
].map(l=>({...l,img:`/images/${l.id}.webp`}))
export const COLLECTIONS=[
{name:'Evening Wear',line:'Gowns for after dark.',n:0,id:'noir-enchante-gown'},
{name:'Modern Classics',line:'Clean lines that last.',n:3,id:'wool-coat'},
{name:'Signature Dresses',line:'The pieces we are known for.',n:4,id:'afterdark-dress'},
{name:'New Arrivals',line:'This season, just in.',n:5,id:'trench-coat'},
]
