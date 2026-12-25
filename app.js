const worlds={
 junior:{name:"L’île des savoirs",age:"8–12 ans",subtitle:"Une expédition vers un trésor légendaire",desc:"Explore l’île, aide ses habitants et récupère les quatre fragments de la carte au trésor.",hero:"Mila",tags:["Multiplications","Divisions","Fractions","Problèmes"],missions:[
 {title:"Le pont des cristaux",topic:"Multiplications",icon:"💎",short:"Cristaux",story:"Le pont magique a besoin de 4 rangées de 6 cristaux pour s’activer. Combien dois-tu récupérer ?",type:"number",formula:"4 × 6 = ?",answer:24,unit:"cristaux",hint:"Additionne 6 quatre fois : 6 + 6 + 6 + 6.",success:"4 × 6 = 24. Le pont est activé !",visual:"crystals"},
 {title:"Le marché de l’île",topic:"Divisions",icon:"🧺",short:"Marché",story:"Répartis les 18 mangues équitablement dans les 3 paniers du village. Touche chaque panier pour y déposer une mangue.",type:"baskets",answer:6,hint:"18 ÷ 3 signifie que chaque panier doit contenir autant de mangues. Tu peux vider et recommencer.",success:"18 ÷ 3 = 6 mangues par panier. Le village est sauvé !"},
 {title:"La pizza du gardien",topic:"Fractions",icon:"🍕",short:"Cuisine",story:"Le gardien souhaite manger trois quarts de la pizza. Sélectionne les parts à lui servir.",type:"pizza",answer:3,hint:"Le dénominateur 4 indique le nombre total de parts égales. Le numérateur 3 indique combien en choisir.",success:"3 parts sur 4 représentent bien 3/4 de la pizza."},
 {title:"Le trésor des pirates",topic:"Problèmes",icon:"🧰",short:"Trésor",story:"Tu trouves 5 coffres contenant chacun 8 pièces d’or. Tu offres ensuite 12 pièces au village. Combien te reste-t-il ?",type:"number",formula:"5 coffres × 8 pièces − 12",answer:28,unit:"pièces",hint:"Calcule d’abord le nombre total de pièces dans les coffres, puis retire les 12 pièces offertes.",success:"5 × 8 − 12 = 40 − 12 = 28. Tu as découvert le trésor !",visual:"coins"}
 ]},
 teen:{name:"Le laboratoire Omega",age:"12–16 ans",subtitle:"Une mission sous haute tension",desc:"Infiltre un laboratoire abandonné et désactive les quatre systèmes de sécurité avant de libérer l’intelligence Omega.",hero:"Alex",tags:["Équations","Géométrie","Pourcentages","Algèbre"],missions:[
 {title:"La serrure électronique",topic:"Équations",icon:"🔐",short:"Serrure",story:"Le terminal est verrouillé par une équation. Trouve x pour rétablir l’alimentation.",type:"equation",formula:"3x + 5 = 26",answer:7,unit:"x",hint:"Commence par soustraire 5 aux deux membres, puis divise les deux membres par 3.",success:"3x = 21, donc x = 7. Le terminal est déverrouillé."},
 {title:"La salle des lasers",topic:"Géométrie",icon:"🔷",short:"Lasers",story:"Pour couvrir la zone de détection, programme un bouclier de la même aire que le rectangle de sécurité.",type:"number",formula:"Aire du rectangle ?",answer:48,unit:"m²",hint:"L’aire d’un rectangle est égale à sa longueur multipliée par sa largeur : 8 × 6.",success:"8 × 6 = 48 m². Le bouclier couvre toute la zone.",visual:"rectangle"},
 {title:"Le réacteur d’urgence",topic:"Pourcentages",icon:"⚡",short:"Réacteur",story:"Le réacteur dispose de 240 unités d’énergie. Il faut en transférer 35 % au système de secours. Règle la puissance.",type:"range",answer:84,hint:"35 % = 35 ÷ 100. Multiplie 240 par 0,35.",success:"240 × 0,35 = 84 unités. Le système est alimenté."},
 {title:"Le code Omega",topic:"Algèbre",icon:"💻",short:"Omega",story:"Simplifie l’expression du code de sortie. Choisis l’expression équivalente pour ouvrir la dernière porte.",type:"choice",formula:"2(3x + 4) − x",options:["5x + 8","6x + 7","5x + 4","7x + 8"],answer:"5x + 8",hint:"Développe la parenthèse : 2 × 3x + 2 × 4. Regroupe ensuite les termes contenant x.",success:"6x + 8 − x = 5x + 8. La porte est ouverte !"}
 ]}
};
Object.assign(worlds,{
 space:{name:"Mission Galaxie",age:"8–12 ans",subtitle:"Décolle vers les étoiles",desc:"Rejoins l’astronaute Nova et son robot Pixel pour réparer la station lunaire et lancer la fusée.",hero:"Nova",tags:["Multiplications","Divisions","Fractions","Mesures"],missions:[
 {title:"Les batteries lunaires",topic:"Multiplications",icon:"🔋",short:"Batteries",story:"La station comporte 5 rangées de 7 batteries. Calcule le nombre de batteries nécessaires pour remettre le courant.",type:"number",formula:"5 × 7 = ?",answer:35,unit:"batteries",visual:"batteries",hint:"5 groupes de 7 : additionne cinq fois 7, ou utilise la table de 7.",success:"5 × 7 = 35. La station s’illumine !"},
 {title:"Les réservoirs",topic:"Divisions",icon:"⛽",short:"Carburant",story:"Répartis les 24 capsules de carburant dans 3 réservoirs. Ils doivent tous contenir la même quantité.",type:"baskets",total:24,item:"capsules",container:"réservoir",basketIcon:"⛽",answer:8,hint:"24 ÷ 3. Chaque réservoir doit recevoir 8 capsules.",success:"24 ÷ 3 = 8. Les moteurs sont alimentés !"},
 {title:"Les panneaux solaires",topic:"Fractions",icon:"☀️",short:"Panneaux",story:"Pour réparer la station, active les trois quarts des 8 panneaux solaires en les touchant.",type:"panels",answer:6,hint:"8 ÷ 4 = 2 panneaux par quart. Trois quarts représentent 3 × 2 panneaux.",success:"6 panneaux sur 8 représentent 3/4. Les panneaux s’allument !"},
 {title:"Trajectoire de la fusée",topic:"Mesures",icon:"🚀",short:"Décollage",story:"La navette parcourt 120 kilomètres par minute. Combien de kilomètres parcourt-elle en 4 minutes à vitesse constante ?",type:"number",formula:"120 km/min × 4 min",answer:480,unit:"km",hint:"Multiplie la distance parcourue chaque minute par le nombre de minutes.",success:"120 × 4 = 480 km. En route vers les étoiles !"}
 ]},
 arena:{name:"Maths Arena",age:"12–16 ans",subtitle:"Deviens le stratège du terrain",desc:"Entraîne Sami, analyse les statistiques et prépare le tir final pour remporter la coupe des champions.",hero:"Sami",tags:["Pourcentages","Repérage","Statistiques","Algèbre"],missions:[
 {title:"La séance de tirs",topic:"Pourcentages",icon:"⚽",short:"Tirs",story:"Sur 20 tirs, Sami marque 14 buts. Quel est son pourcentage de réussite ?",type:"number",formula:"14 buts sur 20 tirs",answer:70,unit:"%",visual:"shots",hint:"Divise le nombre de réussites par le total, puis multiplie par 100.",success:"14 ÷ 20 × 100 = 70 %. Super séance de tirs !"},
 {title:"La passe décisive",topic:"Repérage",icon:"🎯",short:"Passe",story:"Le partenaire se trouve au point (4 ; 3). Touche la case correspondante sur le terrain pour diriger ta passe.",type:"grid",answer:"4,3",hint:"Déplace-toi de 4 cases vers la droite (abscisse), puis de 3 vers le haut (ordonnée).",success:"La passe atteint bien le point (4 ; 3) !"},
 {title:"Les statistiques du club",topic:"Statistiques",icon:"📊",short:"Analyse",story:"Ton équipe a marqué 2, 4, 1, 3 et 5 buts au cours des 5 derniers matchs. Calcule sa moyenne de buts par match.",type:"number",formula:"2 + 4 + 1 + 3 + 5",answer:3,unit:"buts/match",visual:"matches",hint:"Additionne les cinq résultats, puis divise la somme par 5.",success:"15 ÷ 5 = 3 buts par match. Le club progresse !"},
 {title:"La finale",topic:"Algèbre",icon:"🏆",short:"Finale",story:"Le score de la stratégie vaut 4x + 6. Pour débloquer le tir final, il doit atteindre 34. Trouve x.",type:"equation",formula:"4x + 6 = 34",answer:7,unit:"x",hint:"Retire 6 de chaque côté : 4x = 28. Divise par 4.",success:"4 × 7 + 6 = 34. BUT ! La coupe est à toi !"}
 ]}
});
Object.assign(worlds,cebWorlds);
const freshSave=()=>({...Object.fromEntries(Object.keys(worlds).map(k=>[k,[]])),attempts:0});
const totalMissions=()=>Object.values(worlds).reduce((n,w)=>n+w.missions.length,0);
const isTeen=k=>k==="teen"||k==="arena";
const $=id=>document.getElementById(id);
let save=freshSave();
try {const s=JSON.parse(localStorage.getItem("mathquest-v1"));if(s&&typeof s==="object"){for(const k of Object.keys(worlds))if(Array.isArray(s[k]))save[k]=[...new Set(s[k].filter(i=>Number.isInteger(i)&&i>=0&&i<worlds[k].missions.length))];save.attempts=Number(s.attempts)||0}}catch{}
function persist(){try{localStorage.setItem("mathquest-v1",JSON.stringify(save))}catch{} updateHeader()}
function count(){return Object.keys(worlds).reduce((n,k)=>n+save[k].length,0)}
function updateHeader(){$("stars").textContent=count();$("xp").textContent=count()*100}
let active=null,idx=0,position=8,arrived=false,solved=false,busy=false,moveToken=0,items=[0,0,0],slices=new Set(),choice=null,hints=false;
const locations=[23,44,65,84];
// Soundtrack preferences are independent from the student's progress.
const soundtrack={junior:"music-jungle.mp3",teen:"music-lab.mp3",space:"music-space.mp3",arena:"music-arena.mp3",cebGrandeurs:"music-jungle.mp3",cebFigures:"music-lab.mp3",cebNombres:"music-arena.mp3"};
let soundPrefs={enabled:true,volume:35};
try{const v=JSON.parse(localStorage.getItem("mathquest-sound-v1"));if(v&&typeof v.enabled==="boolean"&&Number.isFinite(v.volume))soundPrefs={enabled:v.enabled,volume:Math.min(100,Math.max(0,v.volume))}}catch{}
const track=$("worldMusic");let soundtrackWorld=null,playToken=0,playBlocked=false;
// Short game cues share the master audio setting; each cue has its own reusable player.
const effectsGain={step:.42,jump:.58,object:.60,correct:.86,tryagain:.55,victory:.90};
const effects=Object.fromEntries(Object.keys(effectsGain).map(name=>{
  const audio=document.createElement("audio");
  audio.id="sfx-"+name;audio.src="sfx-"+name+".mp3";audio.preload="auto";
  document.body.appendChild(audio);
  return [name,audio];
}));
const lastEffect={};
function stopEffects(){Object.values(effects).forEach(a=>{a.pause();a.currentTime=0})}
function playEffect(name){
  if(!soundPrefs.enabled||soundPrefs.volume===0||!effects[name])return;
  const now=performance.now(), cooldown=name==="step"?170:name==="object"?220:100;
  if(now-(lastEffect[name]??-Infinity)<cooldown)return;
  lastEffect[name]=now;
  const a=effects[name];a.volume=Math.min(1,soundPrefs.volume/100*effectsGain[name]);a.muted=false;
  a.currentTime=0;const p=a.play();if(p?.catch)p.catch(()=>{});
}
// Character speech uses device-provided French text-to-speech (no microphone or network API).
const speech = "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined" ? window.speechSynthesis : null;
let voiceEnabled = true, talking = false, spokenToken = 0, speechTimer = null, currentUtterance = null, dialogue = null;
const voiceAudio = $("characterVoice");
const voiceCues = {...window.MathQuestVoiceCues,...window.MathQuestCebVoiceCues};
let playingCue = null;
function clearRecordedVoice(){playingCue=null;voiceAudio.pause();voiceAudio.onplaying=null;voiceAudio.ontimeupdate=null;voiceAudio.onended=null;voiceAudio.onerror=null;}
function finishRecordedVoice(token){if(token!==spokenToken)return;clearTimeout(speechTimer);clearRecordedVoice();setSpeechState(false);}
function playRecordedVoice(cue,token){
 const src=cue.src||"voice-"+dialogue.world+".mp3";
 playingCue=cue;
 if(voiceAudio.getAttribute("src")!==src){voiceAudio.src=src;voiceAudio.load();}
 voiceAudio.currentTime=cue.start;
 voiceAudio.volume=Math.min(1,soundPrefs.volume/100*1.35);
 voiceAudio.muted=false;
 voiceAudio.onplaying=()=>{if(token===spokenToken)setSpeechState(true)};
 voiceAudio.ontimeupdate=()=>{if(token===spokenToken&&playingCue&&voiceAudio.currentTime>=cue.end)finishRecordedVoice(token)};
 voiceAudio.onended=()=>finishRecordedVoice(token);
 voiceAudio.onerror=()=>{if(token===spokenToken){finishRecordedVoice(token);setSpeechState(false,"Lecture audio indisponible. Réessaie avec Réécouter.")}};
 setSpeechState(true,"Lecture…");
 speechTimer=setTimeout(()=>finishRecordedVoice(token),Math.max(12000,(cue.end-cue.start+10)*1000));
 const p=voiceAudio.play();if(p?.catch)p.catch(()=>{if(token===spokenToken){finishRecordedVoice(token);setSpeechState(false,"Appuie sur Réécouter pour écouter le personnage.")}});
}
try { voiceEnabled = localStorage.getItem("mathquest-voices-v1") !== "off"; } catch {}
const voiceProfiles = {
 junior:{pitch:1.16,rate:.94,voice:0,welcome:"Salut ! Je suis Mila. Ensemble, on va découvrir le trésor de l’île. Approche-toi de l’objet lumineux !"},
 teen:{pitch:.91,rate:1.0,voice:1,welcome:"Salut, moi c’est Alex. Le laboratoire doit être sécurisé. Suis-moi jusqu’au terminal lumineux."},
 space:{pitch:1.05,rate:.92,voice:2,welcome:"Bienvenue à bord ! Je suis Nova. Avec Pixel, nous allons réparer la station. Rejoins le premier signal lumineux."},
 arena:{pitch:.82,rate:1.02,voice:3,welcome:"Salut, c’est Sami ! Prêt à décrocher la coupe ? Rejoins le prochain défi sur le terrain."}
};
const missionLines = {
 junior:["Il nous faut quatre rangées de six cristaux. Calcule quatre fois six et entre le résultat !","Il y a dix-huit mangues pour trois paniers. Touche les paniers pour les remplir en parts égales.","Le gardien veut trois quarts de pizza. Sélectionne trois parts sur les quatre.","Cinq coffres contiennent huit pièces chacun. Puis tu donnes douze pièces au village. Combien en reste-t-il ?"],
 teen:["Résous l’équation : trois x plus cinq égale vingt-six. Quelle est la valeur de x ?","Le rectangle mesure huit mètres de long et six mètres de large. Calcule son aire en mètres carrés.","Transfère trente-cinq pour cent des deux cent quarante unités d’énergie. Ajuste le curseur ou saisis le résultat.","Réduis l’expression : deux fois, entre parenthèses, trois x plus quatre, puis moins x. Choisis l’expression équivalente."],
 space:["Il faut cinq rangées de sept batteries. Calcule leur nombre total pour éclairer la station.","Partage vingt-quatre capsules entre trois réservoirs, en donnant à chacun la même quantité.","Active les trois quarts des huit panneaux solaires. Combien faut-il en sélectionner ?","La fusée parcourt cent vingt kilomètres par minute. Quelle distance parcourt-elle en quatre minutes ?"],
 arena:["Sami a marqué quatorze buts sur vingt tirs. Quel pourcentage des tirs a-t-il réussi ?","Envoie la passe au point d’abscisse quatre et d’ordonnée trois. Sélectionne le bon point sur le terrain.","Les cinq résultats sont deux, quatre, un, trois et cinq buts. Calcule la moyenne par match.","Trouve x : quatre x plus six égale trente-quatre. À toi de débloquer le tir final !"]
};
const endings={junior:"Bravo, aventurier ! Grâce à tes calculs, nous avons retrouvé le trésor !",teen:"Mission accomplie. Tous les systèmes sont désactivés et Omega est libre. Excellent travail !",space:"Bravo ! La station fonctionne et nous pouvons repartir vers les étoiles !",arena:"C’est gagné ! Grâce à tes calculs, nous avons remporté la coupe. Félicitations, champion !"};
// Belgian French numbers are written out before speech synthesis, even if the device has only a French voice.
function belgianInteger(n){
 const small=["zéro","un","deux","trois","quatre","cinq","six","sept","huit","neuf","dix","onze","douze","treize","quatorze","quinze","seize"];
 if(n<17)return small[n];
 if(n<20)return "dix-"+small[n-10];
 if(n<100){
  const t=Math.floor(n/10),r=n%10,base=["","","vingt","trente","quarante","cinquante","soixante","septante","quatre-vingt","nonante"][t];
  if(!r)return base+(t===8?"s":"");
  return base+(r===1&&t!==8?" et ":"-")+small[r];
 }
 if(n<1000){const h=Math.floor(n/100),r=n%100;return (h===1?"cent":small[h]+" cent"+(!r?"s":""))+(r?" "+belgianInteger(r):"")}
 if(n<1000000){const h=Math.floor(n/1000),r=n%1000;return (h===1?"mille":belgianInteger(h).replace(/(cent|vingt)s$/,"$1")+" mille")+(r?" "+belgianInteger(r):"")}
 if(n<1000000000){const h=Math.floor(n/1000000),r=n%1000000;return belgianInteger(h)+" million"+(h>1?"s":"")+(r?" "+belgianInteger(r):"")}
 return String(n).split("").map(d=>small[Number(d)]).join(" ");
}
function belgianNumber(token){
 const [whole,decimal]=token.replace(/[ \u00a0\u202f]/g,"").split(/[,.]/);
 const n=belgianInteger(Number(whole));
 return decimal===undefined?n:n+" virgule "+(decimal.startsWith("0")?decimal.split("").map(d=>belgianInteger(Number(d))).join(" "):belgianInteger(Number(decimal)));
}
function spokenText(s){
 return s.replace(/m²/g,"mètres carrés").replace(/km\/min/g,"kilomètres par minute").replace(/3\/4/g,"trois quarts").replace(/2\/3/g,"deux tiers").replace(/(\d)x/g,"$1 x").replace(/×/g," fois ").replace(/÷/g," divisé par ").replace(/−/g," moins ").replace(/\+/g," plus ").replace(/=/g," égale ").replace(/%/g," pour cent ").replace(/°/g," degrés ").replace(/€/g," euros ").replace(/\bsoixante[- ]et[- ]onze\b/gi,"septante et un").replace(/\b(soixante|quatre[- ]vingt)[- ](dix[- ](?:sept|huit|neuf)|dix|onze|douze|treize|quatorze|quinze|seize)\b/gi,(_,t,u)=>belgianInteger((t.toLowerCase()==="soixante"?60:80)+({"dix":10,"onze":11,"douze":12,"treize":13,"quatorze":14,"quinze":15,"seize":16,"dix-sept":17,"dix-huit":18,"dix-neuf":19}[u.toLowerCase().replace(/ /g,"-")]))).replace(/\d{1,3}(?:[ \u00a0\u202f]\d{3})+(?:[,.]\d+)?|\d+(?:[,.]\d+)?/g,belgianNumber).replace(/\s+/g," ").trim();
}
function setSpeechState(on, message=""){
 talking=on;
 track.volume=soundPrefs.volume/100*(on?.28:1);
 const avatar=$("avatar");if(avatar)avatar.classList.toggle("speaking",on);
 const panel=$("dialogue");if(panel){panel.classList.toggle("speaking",on);const status=$("voiceStatus");if(status)status.textContent=message||(on?"En train de parler":"");}
 const replay=$("voiceReplay");if(replay){replay.textContent=on?"Arrêter":"Réécouter";replay.setAttribute("aria-label",on?"Arrêter la voix":"Réécouter le personnage");}
}
function cancelSpeech(){
 spokenToken++;clearTimeout(speechTimer);speechTimer=null;
 if(speech)speech.cancel();clearRecordedVoice();currentUtterance=null;setSpeechState(false);
}
function refreshVoiceButton(){
 const b=$("voiceToggle");if(b){b.setAttribute("aria-pressed",voiceEnabled);b.textContent=voiceEnabled?"Voix activées":"Voix coupées";}
}
function speakDialogue(){
 cancelSpeech();
 if(!dialogue||!voiceEnabled||!soundPrefs.enabled||soundPrefs.volume===0)return;
 const token=++spokenToken, profile=voiceProfiles[dialogue.world]||voiceProfiles[worlds[dialogue.world].voiceBase];
 const base=worlds[dialogue.world].voiceBase;const baseCue=base&&["retry","next"].includes(dialogue.key)?voiceCues[base]?.[dialogue.key]:null;
 const cue=voiceCues[dialogue.world]?.[dialogue.key]||(baseCue?{...baseCue,src:"voice-"+base+".mp3"}:null);
 if(cue){playRecordedVoice(cue,token);return;}
 if(!speech){setSpeechState(false,"Lecture vocale indisponible sur cet appareil.");return;}
 const u=new SpeechSynthesisUtterance(spokenText(dialogue.text));currentUtterance=u;u.lang="fr-BE";
 const frenchVoices=speech.getVoices().filter(v=>/^fr(?:[-_]|$)/i.test(v.lang));
 const belgianVoices=frenchVoices.filter(v=>/^fr[-_]BE$/i.test(v.lang));
 const voices=belgianVoices.length?belgianVoices:frenchVoices;
 if(voices.length)u.voice=voices[profile.voice%voices.length];
 u.pitch=profile.pitch;u.rate=profile.rate;u.volume=Math.min(1,soundPrefs.volume/100*1.35);
 u.onstart=()=>{if(token===spokenToken)setSpeechState(true)};
 u.onend=()=>{if(token===spokenToken){clearTimeout(speechTimer);currentUtterance=null;setSpeechState(false)}};
 u.onerror=e=>{if(token===spokenToken){clearTimeout(speechTimer);currentUtterance=null;setSpeechState(false,e.error==="canceled"||e.error==="interrupted"?"":"Voix française indisponible. Tu peux lire le message.");}};
 setSpeechState(true,"Lecture…");
 speechTimer=setTimeout(()=>{if(token===spokenToken){cancelSpeech();setSpeechState(false,"Lecture arrêtée. Réessaie avec Réécouter.")}},Math.max(12000,dialogue.text.length*115));
 try{speech.speak(u)}catch{cancelSpeech();setSpeechState(false,"Lecture vocale indisponible sur cet appareil.")}
}
function dialogueMarkup(k){return '<div class="hero-dialogue '+k+'" id="dialogue"><div class="dialogue-avatar" aria-hidden="true">'+({junior:"🧭",teen:"🔬",space:"🚀",arena:"⚽",...cebIcons}[k])+'</div><div class="dialogue-content"><div class="dialogue-top"><strong>'+worlds[k].hero+'</strong><span id="voiceStatus" class="voice-status"></span></div><p id="voiceText" aria-live="polite"></p><div class="dialogue-actions"><button class="ghost" id="voiceReplay" type="button">Réécouter</button><button class="ghost voice-toggle" id="voiceToggle" type="button" aria-pressed="true">Voix activées</button></div></div></div>'}
function bindDialogue(){
 refreshVoiceButton();
 $("voiceReplay").onclick=()=>{if(talking){cancelSpeech();return}if(!voiceEnabled){voiceEnabled=true;try{localStorage.setItem("mathquest-voices-v1","on")}catch{}refreshVoiceButton()}if(!soundPrefs.enabled||!soundPrefs.volume){setSpeechState(false,"Active le son dans la barre du haut.");return}speakDialogue()};
 $("voiceToggle").onclick=()=>{voiceEnabled=!voiceEnabled;try{localStorage.setItem("mathquest-voices-v1",voiceEnabled?"on":"off")}catch{}refreshVoiceButton();if(voiceEnabled)speakDialogue();else cancelSpeech()};
}
function say(k,text,key){dialogue={world:k,text,key};const line=$("voiceText");if(line)line.textContent=text;speakDialogue()}

function saveSound(){try{localStorage.setItem("mathquest-sound-v1",JSON.stringify(soundPrefs))}catch{}}
function refreshSound(){const on=soundPrefs.enabled&&soundPrefs.volume>0;$("soundToggle").setAttribute("aria-pressed",on);$("soundToggle").setAttribute("aria-label",!on||playBlocked?"Activer le son":"Couper le son");$("soundIcon").textContent=on?"♫":"🔇";$("soundLabel").textContent=playBlocked?"Activer":on?"Son":"Muet";$("soundVolume").value=soundPrefs.volume;track.volume=soundPrefs.volume/100*(talking?.28:1);track.muted=!soundPrefs.enabled;voiceAudio.volume=Math.min(1,soundPrefs.volume/100*1.35);voiceAudio.muted=!on;Object.entries(effects).forEach(([name,a])=>{a.volume=soundPrefs.volume/100*effectsGain[name];a.muted=!on});if(!on){stopEffects();cancelSpeech();}}
function stopMusic(){cancelSpeech();dialogue=null;playToken++;track.pause();stopEffects();soundtrackWorld=null;playBlocked=false;refreshSound()}
function startMusic(k){if(!soundtrack[k])return;const token=++playToken;playBlocked=false;if(soundtrackWorld!==k){track.pause();track.src=soundtrack[k];soundtrackWorld=k;track.load()}refreshSound();if(!soundPrefs.enabled||soundPrefs.volume===0)return;const p=track.play();if(p&&typeof p.catch==="function")p.catch(()=>{if(token===playToken){playBlocked=true;refreshSound()}})}
$("soundToggle").onclick=()=>{if(playBlocked||!soundPrefs.enabled||soundPrefs.volume===0){soundPrefs.enabled=true;if(soundPrefs.volume===0)soundPrefs.volume=35;playBlocked=false;if(active)startMusic(active);}else{soundPrefs.enabled=false;track.pause();playToken++}saveSound();refreshSound()};
$("soundVolume").oninput=()=>{soundPrefs.volume=Number($("soundVolume").value);if(soundPrefs.volume>0){soundPrefs.enabled=true;if(active&&track.paused)startMusic(active)}else{track.pause();playToken++}saveSound();refreshSound()};
track.addEventListener("error",()=>{if(active&&soundPrefs.enabled){playBlocked=true;refreshSound()}});
refreshSound();

function setNav(p){$("worldBtn").classList.toggle("active",p==="home");$("progressBtn").classList.toggle("active",p==="progress")}
function bar(n){return '<div class="progress-track"><div class="progress-fill" style="width:'+n/4*100+'%"></div></div>'}
function worldCards(entries){return entries.map(([k,w])=>'<article class="world '+(isTeen(k)?"teen-card":"")+'"><div class="world-art '+k+'"><span class="age">'+w.age+'</span><div><h2>'+w.name+'</h2><p>'+w.subtitle+'</p></div></div><div class="world-info"><p>'+w.desc+'</p><div class="tags">'+w.tags.map(t=>'<span class="tag">'+t+'</span>').join("")+'</div><div class="progressline"><span>Progression</span><strong>'+save[k].length+' / 4 missions</strong></div>'+bar(save[k].length)+'<button class="primary '+(isTeen(k)?"purple":"")+'" data-world="'+k+'">'+(save[k].length===4?"Rejouer l’aventure":save[k].length?"Reprendre l’aventure":"Commencer l’aventure")+'</button></div></article>').join("");}
function showHome(){stopMusic();moveToken++;active=null;setNav("home");$("app").innerHTML='<section class="intro"><div class="eyebrow">Prêt à partir à l’aventure ?</div><h1>Les maths deviennent<br><span class="mint">une aventure.</span></h1><p>7 mondes à explorer, 28 missions à accomplir. Choisis ton héros, déplace-toi et résous les énigmes.</p></section><section id="cebPath" class="ceb-path"><div class="section-title"><div><div class="eyebrow">6e primaire · Fédération Wallonie-Bruxelles</div><h2>Préparation au CEB</h2><p>12 missions originales pour réviser les trois domaines demandés.</p></div><span class="ceb-badge">CEB</span></div><div class="worlds ceb-worlds">'+worldCards(Object.entries(worlds).filter(([k])=>isCeb(k)))+'</div></section><section><div class="section-title"><h2>Les autres aventures</h2></div><div class="worlds">'+worldCards(Object.entries(worlds).filter(([k])=>!isCeb(k)))+'</div></section>'+'<div class="summary"><span class="big">🏆</span><div><h3>Ton carnet d’aventure</h3><p><strong>'+count()+' / '+totalMissions()+' missions</strong> accomplies · '+count()*100+' XP gagnés. À toi de jouer !</p></div><button class="ghost" style="margin-left:auto" id="viewProgress">Voir</button></div>';document.querySelectorAll("[data-world]").forEach(b=>b.onclick=()=>begin(b.dataset.world));$("viewProgress").onclick=showProgress;window.scrollTo(0,0)}
function showProgress(){stopMusic();moveToken++;active=null;setNav("progress");$("app").innerHTML='<div class="intro"><div class="eyebrow">Carnet d’aventure</div><h1>Mes progrès</h1><p>Retrouve tes missions et les compétences que tu as travaillées.</p></div><div class="statgrid"><div class="stat"><span>Étoiles gagnées</span><b>⭐ '+count()+'</b></div><div class="stat"><span>Expérience</span><b>'+count()*100+' XP</b></div><div class="stat"><span>Mondes terminés</span><b>'+(Object.keys(worlds).filter(k=>save[k].length===worlds[k].missions.length).length)+'</b></div></div><div class="progress-cards">'+Object.entries(worlds).map(([k,w])=>'<div class="world-info"><h2>'+w.name+'</h2><div class="progressline"><span>'+save[k].length+' sur 4 missions</span></div>'+bar(save[k].length)+'<div class="tags">'+w.missions.map((m,i)=>'<span class="tag">'+(save[k].includes(i)?"✓ ":"○ ")+m.topic+'</span>').join("")+'</div><button class="primary '+(isTeen(k)?"purple":"")+'" data-world="'+k+'">Jouer</button></div>').join("")+'</div><p>Ta progression est enregistrée dans ce navigateur.</p><button class="ghost" id="reset">Réinitialiser mes progrès</button>';document.querySelectorAll("[data-world]").forEach(b=>b.onclick=()=>begin(b.dataset.world));$("reset").onclick=()=>{if(confirm("Effacer toutes tes étoiles et tes missions terminées ?")){save=freshSave();persist();showProgress()}};window.scrollTo(0,0)}
function begin(k){active=k;startMusic(k);idx=worlds[k].missions.findIndex((m,i)=>!save[k].includes(i));if(idx<0)idx=0;position=idx?locations[idx-1]:8;resetMission();renderGame();say(k,worlds[k].welcome||voiceProfiles[k].welcome,"welcome");window.scrollTo(0,0)}
function resetMission(){ordered=[];cancelSpeech();moveToken++;arrived=false;solved=false;busy=false;items=[0,0,0];slices=new Set();choice=null;hints=false}
function renderGame(){if(!active)return;setNav("home");let w=worlds[active],m=w.missions[idx];$("app").innerHTML='<div class="gamehead"><div><div class="eyebrow">'+w.age+' · '+(idx+1)+'/4</div><h1>'+w.name+'</h1><p>'+m.topic+' • '+m.title+'</p></div><button class="ghost" id="back">Retour aux mondes</button></div><div class="gamegrid"><section><div class="scene '+active+'" id="scene"><div class="scene-label"><span>❖ '+w.name+'</span><span class="status" id="sceneStatus">🎯 '+m.short+'</span></div><div class="path"></div>'+companion(w,active)+''+w.missions.map((x,i)=>'<button aria-label="'+x.title+'" class="point '+(i===idx?"current":i<idx?"done":"lock")+'" style="left:'+locations[i]+'%" data-point="'+i+'">'+(i<idx?"✓":x.icon)+'<span>'+x.short+'</span></button>').join("")+'<div class="avatar" id="avatar" style="left:'+position+'%"><div class="sprite-body" aria-hidden="true"><canvas class="sprite-frame" width="240" height="340"></canvas></div><span class="avatar-name">'+w.hero+'</span></div><div class="scene-controls"><button class="ghost" id="left" aria-label="Aller à gauche">◀</button><button class="ghost jumpbtn" id="jump" aria-label="Sauter">↑ Sauter</button><span class="hinttext">Flèches : déplacement · ↑ : saut</span><button class="ghost" id="right" aria-label="Aller à droite">▶</button></div></div>'+dialogueMarkup(active)+'<div class="maprow">'+w.missions.map((x,i)=>'<div class="mapstep '+(i===idx?"current":i<idx?"done":"")+'">'+(i<idx?"✓":i===idx?"◆":"○")+' '+x.topic+'</div>').join("")+'</div></section><aside class="mission" id="mission"></aside></div>';
$("back").onclick=showHome;$("left").onclick=()=>move(-9);$("right").onclick=()=>move(9);$("jump").onclick=jumpHero;document.querySelectorAll("[data-point]").forEach(b=>b.onclick=()=>{if(+b.dataset.point===idx)walkTo(locations[idx],true);else $("sceneStatus").textContent=+b.dataset.point<idx?"✓ Mission accomplie":"🔒 Termine la mission actuelle"});bindDialogue();renderMission()}
function move(delta){if(active&&!busy)walkTo(Math.max(8,Math.min(arrived?94:locations[idx],position+delta)),false)}
function walkTo(dest,auto){if(!active||busy)return;const previous=position;if(dest!==previous)playEffect("step");const token=++moveToken;busy=true;position=dest;let av=$("avatar");av.classList.add("walk");av.classList.toggle("facing-left",dest<Number.parseFloat(av.style.left));const duration=Math.max(210,Math.min(850,Math.abs(dest-Number.parseFloat(av.style.left))*25));av.style.transitionDuration=duration+"ms";av.style.left=dest+"%";if(duration>420)setTimeout(()=>{if(token===moveToken&&active&&busy)playEffect("step")},duration/2);setTimeout(()=>{if(token!==moveToken||!active)return;av.classList.remove("walk");busy=false;if(!arrived&&(Math.abs(dest-locations[idx])<3||auto)){arrived=true;playEffect("object");$("sceneStatus").textContent="✦ Défi activé";renderMission();say(active,worlds[active].missions[idx].speak||missionLines[active][idx],"mission"+idx);}},duration)}
document.addEventListener("keydown",e=>{if(!active||["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName))return;if(e.key==="ArrowLeft"){e.preventDefault();move(-9)}if(e.key==="ArrowRight"){e.preventDefault();move(9)}if((e.key===" "&&document.activeElement.tagName!=="BUTTON")||e.key==="ArrowUp"){e.preventDefault();jumpHero()}});
const spriteFiles={junior:"hero-jungle.png",teen:"hero-lab.png",space:"hero-space.png",arena:"hero-football.png"};
Object.entries(cebWorlds).forEach(([k,w])=>spriteFiles[k]=spriteFiles[w.voiceBase]);
const spriteImages=Object.fromEntries(Object.entries(spriteFiles).map(([k,src])=>{let img=new Image();img.src=src;return[k,img]}));
const spriteFrames={"junior":[[27,0,303,887],[393,0,453,887],[864,0,478,887],[1342,0,391,887]],"teen":[[102,0,201,887],[373,0,491,887],[888,0,423,887],[1398,0,330,887]],"space":[[57,0,282,887],[413,0,435,887],[893,0,431,887],[1367,0,365,887]],"arena":[[100,0,225,887],[367,0,467,887],[872,0,493,887],[1414,0,295,887]]};
Object.entries(cebWorlds).forEach(([k,w])=>spriteFrames[k]=spriteFrames[w.voiceBase]);
const spriteRendered=new WeakMap();
function animateSprites(now){
 if(active&&spriteFrames[active]){
  const img=spriteImages[active], frames=spriteFrames[active];
  if(img.complete&&img.naturalWidth){
   document.querySelectorAll(".scene .sprite-frame").forEach(canvas=>{
    const avatar=canvas.closest(".avatar"),runner=canvas.closest(".runner");
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const frame=avatar?.classList.contains("jumping")?3:(!reduced&&(avatar?.classList.contains("walk")||runner)?(Math.floor(now/170)%2+1):0);
    if(spriteRendered.get(canvas)===frame)return;
    spriteRendered.set(canvas,frame);
    const [sx,sy,sw,sh]=frames[frame], ctx=canvas.getContext("2d");
    const scale=Math.min(canvas.width/Math.max(...frames.map(f=>f[2])),canvas.height/img.naturalHeight);
    const dw=sw*scale, dh=sh*scale;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(img,sx,sy,sw,sh,(canvas.width-dw)/2,sy*scale,dw,dh);
   });
  }
 }
 requestAnimationFrame(animateSprites);
}
requestAnimationFrame(animateSprites);
function companion(w,k){
 if(isCeb(k))return '<div class="ceb-scene-prop" aria-hidden="true">'+cebIcons[k]+'</div>';
 if(k==="space")return '<div class="floating-robot" aria-label="Pixel, le robot compagnon"><div class="robot-eye">••</div><div class="robot-foot"></div><span>Pixel</span></div><div class="scene-rocket" id="sceneProp" aria-hidden="true">🚀</div>';
 if(k==="arena")return '<div class="runner" aria-hidden="true"><div class="sprite-body" aria-hidden="true"><canvas class="sprite-frame" width="240" height="340"></canvas></div></div><div id="sceneProp" class="scene-ball" aria-hidden="true">⚽</div><div class="goal" aria-hidden="true"></div>';
 if(k==="junior")return '<div class="scene-bird" aria-hidden="true">🦜</div>';
 return '<div class="hover-drone" aria-hidden="true">◈</div>';
}
function jumpHero(withSound=true){const av=$("avatar");const body=av?.querySelector(".sprite-body");if(!body||av.classList.contains("jumping"))return;if(withSound)playEffect("jump");av.classList.add("jumping");let anim=body.animate([{transform:"translateY(0)"},{transform:"translateY(-58px)"},{transform:"translateY(0)"}],{duration:570,easing:"ease-out"});anim.onfinish=()=>av.classList.remove("jumping");anim.oncancel=()=>av.classList.remove("jumping")}
function celebrate(){jumpHero(false);let p=$("sceneProp");if(!p)return;if(active==="space"){p.classList.remove("launch");void p.offsetWidth;p.classList.add("launch")}else if(active==="arena"){p.classList.remove("shoot");void p.offsetWidth;p.classList.add("shoot")}}
function visual(m){if(m.visual==="batteries")return '<div class="powergrid">'+Array.from({length:35},()=>'<span>▣</span>').join("")+'</div>';if(m.visual==="shots")return '<div class="shotgrid">'+Array.from({length:20},(_,i)=>'<span class="'+(i<14?"scored":"miss")+'">'+(i<14?"⚽":"×")+'</span>').join("")+'</div>';if(m.visual==="matches")return '<div class="matchbars">'+[2,4,1,3,5].map((n,i)=>'<div><span style="height:'+n*18+'px">'+n+'</span><small>M'+(i+1)+'</small></div>').join("")+'</div>';if(m.visual==="rectangle")return '<div class="rectangle"><span class="w">8 m</span><span class="h">6 m</span></div>';if(m.visual==="crystals")return '<div class="items">'+Array.from({length:4},()=>'<div style="width:100%;text-align:center;line-height:1.15">💎 💎 💎 💎 💎 💎</div>').join("")+'</div>';if(m.visual==="coins")return '<div class="items">'+Array.from({length:5},()=>'<span class="item">🧰</span>').join("")+'</div>';return ""}
function renderMission(){let w=worlds[active],m=w.missions[idx],panel=$("mission");if(!arrived){panel.innerHTML='<div class="mission-top"><span>MISSION '+(idx+1)+'</span><span>'+m.topic+'</span></div><div style="font-size:52px;margin:12px 0">'+m.icon+'</div><h2>'+m.title+'</h2><p>'+m.story+'</p><p>Approche-toi de l’objet lumineux sur la scène pour commencer le défi.</p><div class="mission-actions"><button class="primary '+(isTeen(active)?"purple":"")+'" id="go">Aller vers '+m.short.toLowerCase()+'</button></div>';$("go").onclick=()=>walkTo(locations[idx],true);return}
let task="";
if(isCeb(active))task=cebTask(m);
else if(m.type==="baskets")task='<div class="formula"><span id="remaining">'+(m.total||18)+'</span> '+(m.item||"mangues")+' restantes</div><div class="baskets">'+[0,1,2].map((x)=>'<button class="basket" data-basket="'+x+'" aria-label="Ajouter un élément au '+(m.container||"panier")+" "+(x+1)+'">'+(m.basketIcon||"🧺")+'<b id="b'+x+'">0</b></button>').join("")+'</div><button class="ghost" id="clear" style="width:100%;margin-top:8px">Vider les '+(m.container==='réservoir'?'réservoirs':'paniers')+'</button>';
else if(m.type==="pizza")task='<div class="formula">3/4 de pizza</div><div class="pizza">'+[0,1,2,3].map(i=>'<button class="slice" data-slice="'+i+'" aria-pressed="false" aria-label="Sélectionner la part '+(i+1)+'">●</button>').join("")+'</div><div style="text-align:center" id="fraction">0 / 4 parts</div>';
else if(m.type==="panels")task='<div class="formula">3/4 de 8 panneaux</div><div class="solargrid">'+Array.from({length:8},(_,i)=>'<button data-panel="'+i+'" aria-pressed="false" aria-label="Activer panneau '+(i+1)+'" class="solar-panel">▦</button>').join("")+'</div><p id="panelcount" style="text-align:center">0 / 8 panneaux activés</p>';
else if(m.type==="grid")task='<div class="formula">Point (4 ; 3)</div><div class="coord-grid" aria-label="Terrain de coordonnées">'+Array.from({length:5},(_,row)=>Array.from({length:7},(_,col)=>col===0?'<span class="axis">'+(4-row)+'</span>':'<button class="coord" data-coord="'+(col-1)+','+(4-row)+'" aria-label="Point '+(col-1)+', '+(4-row)+'">·</button>').join("")).join("")+'<span></span>'+Array.from({length:6},(_,x)=>'<span class="axis">'+x+'</span>').join("")+'</div><p id="coordchoice" style="text-align:center">Sélectionne un point</p>';
else if(m.type==="choice")task='<div class="formula">'+m.formula+'</div><div class="optiongrid">'+m.options.map((x,i)=>'<button class="option" data-option="'+i+'">'+x+'</button>').join("")+'</div>';
else if(m.type==="range")task='<div class="formula">35 % de 240</div><p style="text-align:center">Énergie transférée : <strong id="rangeVal">0</strong> unités</p><input class="range" id="range" aria-label="Énergie transférée" type="range" min="0" max="240" step="1" value="0"><input type="number" id="answer" class="entry" min="0" max="240" value="0" aria-label="Nombre d’unités">';
else task='<div class="formula">'+m.formula+'</div>'+visual(m)+(m.type==="equation"?'<div style="text-align:center;font-size:27px">⚖️</div>':'')+'<input class="entry" type="number" step="any" id="answer" placeholder="Ta réponse — '+m.unit+'" aria-label="Ta réponse">';
panel.innerHTML='<div class="mission-top"><span>MISSION '+(idx+1)+'</span><span>'+m.topic+'</span></div><h2>'+m.title+'</h2><p>'+m.story+'</p><div class="task">'+task+'</div><div id="hint" hidden class="hint"></div><div id="feedback" aria-live="polite" class="feedback"></div><div class="mission-actions"><button class="ghost" id="hintBtn">💡 Indice</button><button class="primary '+(isTeen(active)?"purple":"")+'" id="verify">Valider</button></div>';
if(isCeb(active))bindCebTask(m);
if(m.type==="baskets"){document.querySelectorAll("[data-basket]").forEach(b=>b.onclick=()=>{if(solved||items.reduce((a,b)=>a+b,0)>=(m.total||18))return;items[+b.dataset.basket]++;playEffect("object");updateBasket()});$("clear").onclick=()=>{if(!solved){items=[0,0,0];playEffect("object");updateBasket()}}}
if(m.type==="pizza")document.querySelectorAll("[data-slice]").forEach(b=>b.onclick=()=>{if(solved)return;playEffect("object");const n=+b.dataset.slice;slices.has(n)?slices.delete(n):slices.add(n);b.setAttribute("aria-pressed",slices.has(n));$("fraction").textContent=slices.size+" / 4 parts"});
if(m.type==="panels")document.querySelectorAll("[data-panel]").forEach(b=>b.onclick=()=>{if(solved)return;playEffect("object");let n=+b.dataset.panel;slices.has(n)?slices.delete(n):slices.add(n);b.setAttribute("aria-pressed",slices.has(n));$("panelcount").textContent=slices.size+" / 8 panneaux activés"});
if(m.type==="grid")document.querySelectorAll("[data-coord]").forEach(b=>b.onclick=()=>{if(solved)return;playEffect("object");choice=b.dataset.coord;document.querySelectorAll("[data-coord]").forEach(x=>x.classList.toggle("chosen",x===b));$("coordchoice").textContent="Point choisi : ("+choice.replace(",", " ; ")+")"});
if(m.type==="choice")document.querySelectorAll("[data-option]").forEach(b=>b.onclick=()=>{if(solved)return;playEffect("object");choice=m.options[+b.dataset.option];document.querySelectorAll("[data-option]").forEach(x=>x.classList.toggle("selected",x===b))});
if(m.type==="range"){$("range").oninput=()=>{$("answer").value=$("range").value;$("rangeVal").textContent=$("range").value};$("answer").oninput=()=>{$("range").value=$("answer").value;$("rangeVal").textContent=$("answer").value}}
$("hintBtn").onclick=()=>{if(!hints)playEffect("object");hints=true;$("hint").hidden=false;$("hint").textContent=m.hint;say(active,"Voici un indice. "+m.hint,"hint"+idx)};$("verify").onclick=verify;if($("answer"))$("answer").addEventListener("keydown",e=>{if(e.key==="Enter")verify()});}
function updateBasket(){items.forEach((v,i)=>$("b"+i).textContent=v);$("remaining").textContent=(worlds[active].missions[idx].total||18)-items.reduce((a,b)=>a+b,0)}
function verify(){if(!active||solved||!arrived)return;let m=worlds[active].missions[idx],ok=false;if(isCeb(active))ok=checkCeb(m);else if(m.type==="baskets")ok=items.every(v=>v===m.answer);else if((m.type==="pizza"||m.type==="panels"))ok=slices.size===m.answer;else if(m.type==="choice"||m.type==="grid")ok=choice===m.answer;else ok=$("answer").value.trim()!==""&&Number($("answer").value)===m.answer;save.attempts++;let f=$("feedback");if(!ok){playEffect("tryagain");f.className="feedback bad";f.textContent="Pas encore ! Réessaie ou demande un indice.";say(active,"Tu y es presque ! Prends ton temps. Tu peux réessayer ou demander un indice.","retry");persist();return}solved=true;playEffect("correct");let fresh=!save[active].includes(idx);if(fresh)save[active].push(idx);persist();f.className="feedback good";f.textContent="✦ Bravo ! "+m.success+(fresh?" +100 XP ⭐":"");$("sceneStatus").textContent="✓ Mission réussie";say(active,"Bravo ! "+m.success,"correct"+idx);celebrate();$("mission").querySelectorAll(".task button,.task input").forEach(x=>x.disabled=true);$("verify").textContent=idx===3?"Terminer l’aventure":"Mission suivante";$("verify").onclick=next;$("hintBtn").disabled=true}
function next(){if(idx===3){showCompletion();return}idx++;resetMission();renderGame();say(active,"Mission suivante ! Rejoins le nouvel objet lumineux.","next")}
function showCompletion(){let k=active,w=worlds[k];stopMusic();playEffect("victory");active=null;moveToken++;$("app").innerHTML='<div class="completion"><div class="medal">'+({junior:"🏆",teen:"🔓",space:"🚀",arena:"🏆",...cebIcons}[k])+'</div><div class="eyebrow">Aventure réussie</div><h1>'+ ({junior:"Trésor découvert !",teen:"Omega est libre !",space:"Mission spatiale réussie !",arena:"Champions de l’Arena !",cebGrandeurs:"Expert des grandeurs !",cebFigures:"Architecte des figures !",cebNombres:"Champion des nombres !"}[k])+'</h1><p>Tu as réussi les quatre missions de '+w.name+'.<br>Tu peux être fier de toi !</p><div class="statgrid"><div class="stat"><b>4 ⭐</b><span>Missions</span></div><div class="stat"><b>400 XP</b><span>Expérience du monde</span></div><div class="stat"><b>100 %</b><span>Exploration</span></div></div>'+dialogueMarkup(k)+'<button class="primary" id="finish">Retour aux aventures</button> <button class="ghost" id="replay">Rejouer</button></div>';bindDialogue();say(k,worlds[k].end||endings[k],"end");$("finish").onclick=showHome;$("replay").onclick=()=>begin(k);window.scrollTo(0,0)}
$("homeBtn").onclick=showHome;$("worldBtn").onclick=showHome;$("progressBtn").onclick=showProgress;updateHeader();showHome();
