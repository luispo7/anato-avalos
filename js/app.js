const questions=[
{q:"¿Cuál es la unidad estructural y funcional básica del sistema nervioso?",a:["La neurona","El osteocito","El miocito","El eritrocito"],c:0,e:"La neurona recibe, procesa y transmite información mediante señales eléctricas y químicas.",tag:"NEURONA",img:"neuron",cap:"Esquema de una neurona y sus prolongaciones."},
{q:"¿Qué estructuras forman el sistema nervioso central?",a:["Nervios y ganglios","Encéfalo y médula espinal","Receptores y músculos","Pares craneales y nervios espinales"],c:1,e:"El sistema nervioso central está formado por el encéfalo y la médula espinal.",tag:"SNC",img:"spinal",cap:"Representación de la columna y la médula espinal."},
{q:"¿En qué estructura se encuentra el cerebelo?",a:["En la región anterior del cuello","En la cavidad torácica","En la fosa craneal posterior, debajo del cerebro","Dentro del conducto vertebral lumbar"],c:2,e:"El cerebelo se ubica en la fosa craneal posterior, detrás del tronco encefálico y debajo de los lóbulos occipitales.",tag:"ENCÉFALO",img:"brain",cap:"Vista esquemática del encéfalo."},
{q:"¿Cuál es la función principal del cerebelo?",a:["Producir hormonas tiroideas","Regular la coordinación y el equilibrio","Controlar directamente la digestión","Filtrar la sangre"],c:1,e:"El cerebelo participa en la coordinación de los movimientos, el equilibrio, la postura y el aprendizaje motor.",tag:"CEREBELO",img:"brain",cap:"El cerebelo forma parte del encéfalo."},
{q:"¿Qué parte del encéfalo conecta el cerebro con la médula espinal?",a:["Hipocampo","Tálamo","Tronco encefálico","Cuerpo calloso"],c:2,e:"El tronco encefálico conecta el encéfalo con la médula espinal e incluye mesencéfalo, puente y bulbo raquídeo.",tag:"TRONCO ENCEFÁLICO",img:"brainstem",cap:"Esquema del tronco encefálico."},
{q:"¿Qué estructura protege directamente al encéfalo y a la médula espinal?",a:["Las meninges","Los tendones","El periostio","Los ligamentos"],c:0,e:"Las meninges son tres membranas: duramadre, aracnoides y piamadre.",tag:"MENINGES",img:"meninges",cap:"Representación esquemática de las capas meníngeas."},
{q:"¿Cómo se denomina la capa meníngea más externa y resistente?",a:["Piamadre","Aracnoides","Duramadre","Epéndimo"],c:2,e:"La duramadre es la capa meníngea externa, gruesa y resistente.",tag:"MENINGES",img:"meninges",cap:"Capas que envuelven el sistema nervioso central."},
{q:"¿En qué espacio circula el líquido cefalorraquídeo alrededor del encéfalo y la médula?",a:["Espacio epidural","Espacio subaracnoideo","Espacio subdural","Espacio intramuscular"],c:1,e:"El líquido cefalorraquídeo circula por el espacio subaracnoideo, entre la aracnoides y la piamadre.",tag:"MENINGES",img:"meninges",cap:"Esquema de las meninges y sus espacios."},
{q:"¿Qué estructura contiene los centros que regulan funciones vitales como la respiración y la frecuencia cardíaca?",a:["Bulbo raquídeo","Lóbulo parietal","Cuerpo calloso","Hipófisis"],c:0,e:"El bulbo raquídeo contiene centros autónomos que participan en la regulación de la respiración y la actividad cardiovascular.",tag:"BULBO RAQUÍDEO",img:"brainstem",cap:"El bulbo raquídeo es parte del tronco encefálico."},
{q:"¿Qué lóbulo cerebral se relaciona principalmente con el procesamiento de la información visual?",a:["Frontal","Temporal","Occipital","Parietal"],c:2,e:"El lóbulo occipital contiene la corteza visual, relacionada con el procesamiento de la información visual.",tag:"CEREBRO",img:"brain",cap:"Vista general del cerebro."},
{q:"¿Qué estructura constituye la principal fuente de irrigación arterial del encéfalo por su circulación anterior?",a:["Arteria carótida interna","Arteria carótida externa","Arteria subclavia","Arteria temporal superficial"],c:0,e:"Las carótidas internas dan origen a ramas principales de la circulación anterior, incluidas las arterias cerebrales anterior y media.",tag:"IRRIGACIÓN ARTERIAL",img:"v",cap:"Esquema de la circulación arterial encefálica."},
{q:"¿De qué arterias se origina el sistema vertebrobasilar?",a:["Arterias vertebrales, ramas de las subclavias","Arterias carótidas externas","Arterias cerebrales medias","Arterias meníngeas medias"],c:0,e:"Las arterias vertebrales nacen de las arterias subclavias y se unen para formar la arteria basilar.",tag:"IRRIGACIÓN ARTERIAL",img:"v",cap:"Representación esquemática de los vasos que irrigan el encéfalo."},
{q:"¿Qué arterias se unen para formar la arteria basilar?",a:["Arterias cerebrales anteriores","Arterias vertebrales derecha e izquierda","Arterias comunicantes posteriores","Arterias carótidas internas"],c:1,e:"Las dos arterias vertebrales se unen en la línea media, a nivel del puente, y forman la arteria basilar.",tag:"IRRIGACIÓN ARTERIAL",img:"v",cap:"Sistema arterial vertebrobasilar."},
{q:"¿Qué territorio irriga principalmente la arteria cerebral media?",a:["Cara lateral de los hemisferios cerebrales","Cara medial del lóbulo occipital","Médula espinal lumbar exclusivamente","Cerebelo inferior exclusivamente"],c:0,e:"La arteria cerebral media irriga gran parte de la superficie lateral de los hemisferios, incluidas áreas motoras y sensitivas de cara y miembro superior.",tag:"IRRIGACIÓN ARTERIAL",img:"v",cap:"Distribución general de la irrigación cerebral."},
{q:"¿Qué región recibe irrigación principalmente de la arteria cerebral posterior?",a:["Lóbulo occipital y región inferomedial temporal","Región lateral frontal exclusivamente","Médula cervical","Lóbulo parietal superior exclusivamente"],c:0,e:"La arteria cerebral posterior irriga el lóbulo occipital y áreas inferomediales del lóbulo temporal.",tag:"IRRIGACIÓN ARTERIAL",img:"v",cap:"Territorios de irrigación cerebral."},
{q:"¿Qué estructura venosa recoge gran parte de la sangre de los senos durales y continúa hacia la vena yugular interna?",a:["Seno sigmoideo","Vena facial","Vena cerebral magna directamente","Vena yugular externa"],c:0,e:"El seno sigmoideo continúa a través del foramen yugular como vena yugular interna.",tag:"DRENAJE VENOSO",img:"v",cap:"Esquema de circulación y retorno venoso craneal."},
{q:"¿En qué seno venoso drena habitualmente la vena cerebral magna (de Galeno)?",a:["Seno recto","Seno cavernoso","Seno sagital superior","Seno transverso directamente"],c:0,e:"La vena cerebral magna se une al seno sagital inferior para formar el seno recto.",tag:"DRENAJE VENOSO",img:"brain",cap:"Vista medial del encéfalo y estructuras venosas profundas."},
{q:"¿Dónde desemboca principalmente el seno sagital superior?",a:["Confluencia de los senos","Vena yugular externa","Seno cavernoso directamente","Vena facial"],c:0,e:"El seno sagital superior suele drenar hacia la confluencia de los senos, desde donde la sangre pasa a los senos transversos.",tag:"DRENAJE VENOSO",img:"brain",cap:"Vista medial del encéfalo."},
{q:"¿Qué arteria irriga principalmente la cara lateral del puente y parte del cerebelo mediante sus ramas?",a:["Arteria basilar","Arteria cerebral anterior","Arteria comunicante anterior","Arteria oftálmica"],c:0,e:"La arteria basilar emite ramas pontinas y da origen a ramas cerebelosas, entre ellas la AICA y la SCA.",tag:"IRRIGACIÓN DEL TRONCO ENCEFÁLICO",img:"v",cap:"Sistema vertebrobasilar."},
{q:"¿Hacia qué grupo ganglionar se dirige buena parte del drenaje linfático de las meninges?",a:["Ganglios cervicales profundos","Ganglios inguinales superficiales","Ganglios poplíteos","Ganglios axilares"],c:0,e:"Los vasos linfáticos meníngeos se comunican con vías que drenan hacia ganglios cervicales profundos.",tag:"DRENAJE LINFÁTICO",img:"men",cap:"Meninges y espacios que rodean el sistema nervioso central."}
];

let current=0,score=0,correct=0,answered=false;
const $=id=>document.getElementById(id);

const imageExtensions = {1: ".jpeg", 2: ".jpeg", 3: ".jpeg", 4: ".jpeg", 5: ".jpeg", 6: ".jpeg", 7: ".jpeg", 8: ".jpeg", 9: ".jpeg", 10: ".jpeg", 11: ".jpeg", 12: ".jpg", 13: ".png", 14: ".png", 15: ".png", 16: ".png", 17: ".jpeg", 18: ".jpeg", 19: ".jpeg", 20: ".jpeg"};
function getImageExtension(n){
  return imageExtensions[n] || ".jpg";
}

function render(){
 const x=questions[current];
  const imageEl = $("questionImage");
  const captionEl = $("imageCaption");
  if (imageEl) { imageEl.src = `img/${String(current + 1).padStart(2, "0")}${getImageExtension(current + 1)}`; imageEl.alt = x.cap || x.tag || "Imagen anatómica"; }
  if (captionEl) captionEl.textContent = x.cap || ""; answered=false;
 $("question").textContent=x.q;
 $("counter").textContent=`Pregunta ${current+1} de ${questions.length}`;
 $("level").textContent=String(current+1).padStart(2,"0");
 $("progress").style.width=((current+1)/questions.length*100)+"%";
 $("points").textContent="+1 punto";
 $("feedback").textContent="";
 $("nextBtn").disabled=true;
 $("answers").innerHTML=x.a.map((v,i)=>`<button class="answer" onclick="choose(${i})">${String.fromCharCode(65+i)}. ${v}</button>`).join("");
}

function choose(i){
 if(answered)return;
 answered=true;
 const x=questions[current], buttons=[...document.querySelectorAll(".answer")];
 buttons.forEach((b,n)=>{
   if(n===x.c)b.classList.add("correct");
   if(n===i&&i!==x.c)b.classList.add("incorrect");
 });
 if(i===x.c){
   score++;
   correct++;
   $("feedback").textContent="✓ Correcto. +1 punto. "+x.e;
   $("feedback").style.color="#6e9d35";
 }else{
   $("feedback").textContent="✕ Incorrecto. "+x.e;
   $("feedback").style.color="#bd675b";
 }
 $("nextBtn").disabled=false;
 $("score").textContent=score;
}

function nextQuestion(){
 if(!answered)return;
 if(current<questions.length-1){
   current++;
   render();
   document.getElementById("reto").scrollIntoView({behavior:"smooth"});
 }else{
   finish();
 }
}

function finish(){
 $("resultTitle").textContent=correct===20?"¡Excelente dominio anatómico!":correct>=12?"¡Buen trabajo!":"Sigue practicando";
 $("correct").textContent=correct;
 $("wrong").textContent=questions.length-correct;
 $("accuracy").textContent=Math.round(correct/questions.length*100)+"%";
 $("score").textContent=score;
 $("message").textContent=correct===20
   ?"Has completado el reto con una puntuación perfecta de 20 puntos."
   :"Has terminado el reto. Revisa tus resultados y vuelve a intentarlo para mejorar tu puntuación.";
 $("resultado").scrollIntoView({behavior:"smooth"});
}

function startQuiz(){
 document.getElementById("reto").scrollIntoView({behavior:"smooth"});
}

function restart(){
 current=0;score=0;correct=0;
 $("score").textContent=0;
 render();
 startQuiz();
}

$("modeBtn").onclick=()=>{
 document.body.classList.toggle("dark");
 $("modeBtn").textContent=document.body.classList.contains("dark")?"☀":"☾";
};

render();
