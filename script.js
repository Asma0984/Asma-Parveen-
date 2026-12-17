/* Asma Parveen portfolio script */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var root=document.documentElement;
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var store={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
function isDark(){return root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches}

/* ---------- data ---------- */
var SK=[
 {id:'acc',icon:'i-calc',tk:'t_acc',title:'Tally with GST',items:['Company Creation & Ledger Creation','Invoice & Bill Generation','TDS & TCS','Purchase Return & Sales Return','Multiple Price Levels','Overall & Separate Discount','Bills of Material (BOM)','Cost Centre Management','Point of Sale (POS)','Actual Billed Quantity','GST Accounting','Job Costing','Automatic Bill Generation','Payroll Management']},
 {id:'ms',icon:'i-table',tk:'t_ms',title:'MS Office',items:['MS Word','MS Excel','MS PowerPoint']},
 {id:'dm',icon:'i-mega',tk:'t_dm',tt:'c_dm',learning:true,items:['WordPress Website Creation','E-commerce Website Creation','Social Media Marketing','Google Ads','Email Marketing (Brevo)','Content & Blog Writing','SEO: On-Page, Off-Page, Technical','Backlink Building','Affiliate Marketing','Freelancing','AI Tools']},
 {id:'design',icon:'i-pal',tk:'t_design',tt:'c_canva',items:['Video Editing','Photo Editing','Creative Template Creation','Presentations in Canva','Social Media Creatives']}
];
var PROJECTS=[{title:'Farheen Khan – Portfolio',host:'usmanfarheen987.github.io',url:'https://usmanfarheen987.github.io/Farheen-Khan',d:{en:'A portfolio website with skills, services, two small tools, dark and light modes, in English and Hindi.',hi:'स्किल्स, सर्विसेज़, दो छोटे टूल्स और डार्क-लाइट मोड वाली पोर्टफोलियो वेबसाइट, अंग्रेज़ी और हिंदी में।'}}];
var RING=['Tally','GST','MS Excel','SEO','WordPress','Google Ads','Canva','Brevo'];
var WORDS=['Tally with GST','MS Excel','SEO','WordPress','Google Ads','Backlinks','Email Marketing','Canva','Content Writing','AI Tools','GST Accounting'];
var BLOG={url:'https://nextsteptofuture06.blogspot.com/?m=1',posts:[{title:'How to start a career in Web Development in 2026?',url:'https://nextsteptofuture06.blogspot.com/2026/11/how-to-start-career-in-web-development.html',date:'2026-11-07'}]};
var P={n:'OTE4MzgzOTEwODEy',u:'aXRzYXNtYTQ2Mjg=',d:'Z21haWwuY29t'};

/* ---------- translations ---------- */
var T={
en:{
 n_about:"About",n_skills:"Skills",n_blog:"Blog",n_contact:"Contact",n_ai:"Ask AI",n_projects:"Projects",cta_contact:"Contact me",open:"Open to opportunities",proj_h:"My projects",proj_sub:"Websites I have built.",proj_visit:"Visit website",proj_tag:"Portfolio website",c_ig:"Follow on Instagram",n_home:"Home",sm_pages:"Pages",sm_ext:"Elsewhere",
 eyebrow:"Accounting · MS Office · Digital Marketing",
 hello:["Hello, I'm ","Asma Parveen",""],role_pre:"I work in",
 roles:["Accounting","MS Office","Digital Marketing","Creative Design"],
 hero_sub:"A Bachelor of Arts graduate with Tally and GST, MS Office and digital marketing skills, ready to learn, grow and contribute.",
 cta_skills:"Explore my skills",cta_blog:"Read my blog",
 about_h:"About me",about_sub:"Who I am, what I know and where I studied.",
 about_q:["Detail-oriented, ","curious"," and always ","learning","."],
 about_p:"I am a motivated graduate with a Bachelor of Arts degree from IGNOU (First Division). I know MS Office, Tally with GST, accounting operations and taxation. I am currently training in Digital Marketing and building skills in WordPress, SEO, social media marketing, Google Ads, email marketing, Canva and AI tools. I am looking for an opportunity to apply my technical skills, learn professionally and contribute to organisational growth.",
 k_tally:"Tally with GST topics",k_dm:"Digital marketing topics",k_areas:"Skill areas",k_lang:"Languages",
 journey_h:"My journey",q_10:"Class 10th",q_12:"Class 12th",q_ba:"Bachelor of Arts (First Division)",now:"Now",
 train_t:"Digital Marketing, currently pursuing",train_i:"Indian Institute of Computer Science (IICS)",
 train_f:"Focus: WordPress websites, SEO, social media marketing, Google Ads, email marketing with Brevo, content and blog writing, AI in digital marketing.",
 str_h:"Key strengths",
 strengths:["Computer and technical knowledge","Accounting fundamentals; GST and taxation basics","Data entry and documentation","MS Excel and spreadsheet handling","Creative thinking and quick learning","Time management and attention to detail","Willingness to learn new skills"],
 lang_h:"Languages",l_en:"English",l_hi:"Hindi",l_ur:"Urdu",
 skills_h:"My skills",skills_sub:"Choose an area to see everything I have learned in it.",
 t_acc:"Accounting",t_ms:"MS Office",t_dm:"Digital Marketing",t_design:"Design",
 c_dm:"Digital Marketing",c_canva:"Canva & Creative Designing",learning:"Learning",topics:"topics",
 blog_h:"My blog",blog_sub:"I write on Next Step to Future. My latest posts show up here.",blog_tag:"Blog",blog_all:"Visit the blog",blog_note:"Tap a post to read it on the blog.",
 contact_h:"Let's connect",contact_sub:"Pick the way that suits you best.",
 c_wa:"Chat on WhatsApp",c_em:"Send me an email",c_li:"Connect on LinkedIn",toast_em:"Email address copied",
 ai_h:"Ask my AI helper",ai_sub:"A small helper that answers questions about me.",ai_ph:"Type your question…",
 chips:{skills:"Skills",projects:"Projects",education:"Education",contact:"Contact",blog:"Blog",languages:"Languages"},
 r:{hello:"Hi! I'm Asma's helper. Ask about her skills, education, languages, blog or how to contact her.",
 about:"Asma is a motivated BA graduate from IGNOU (First Division) with skills in Tally with GST, MS Office and digital marketing.",
 skills:"Skills: MS Office (Word, Excel, PowerPoint), Tally with GST, Digital Marketing (WordPress, e-commerce website creation, SEO, backlinks, social media, Google Ads, email marketing) and Canva design.",
 tally:"In Tally with GST she has learned company and ledger creation, invoices, TDS/TCS, purchase and sales returns, BOM, POS, job costing and payroll.",
 digital:"She is learning Digital Marketing at IICS: WordPress, e-commerce website creation, SEO, backlinks, social media marketing, Google Ads, email marketing with Brevo, content writing and AI tools.",
 design:"With Canva she does photo and video editing, creative templates, presentations and social media creatives.",
 education:"BA (First Division) from IGNOU, 2022–2025. Class 12 CBSE, 2021–2022. Class 10 CBSE, 2019–2020.",
 contact:"You can reach Asma with the WhatsApp, Email, LinkedIn and Instagram buttons in the Contact section.",
 projects:"Asma has built portfolio websites. See them in the Projects section.",
 blog:"Her blog is Next Step to Future. Open the Blog section to read her latest posts.",
 languages:"Asma speaks English, Hindi and Urdu.",
 strengths:"Strengths: computer knowledge, accounting basics, data entry, Excel, creative thinking, quick learning, time management and attention to detail.",
 fallback:"I can answer about skills, education, languages, blog and contact. Try one of the buttons below."}},
hi:{
 n_about:"परिचय",n_skills:"कौशल",n_blog:"ब्लॉग",n_contact:"संपर्क",n_ai:"AI से पूछें",n_projects:"प्रोजेक्ट",cta_contact:"संपर्क करें",open:"नए अवसरों के लिए उपलब्ध",proj_h:"मेरे प्रोजेक्ट",proj_sub:"मेरी बनाई हुई वेबसाइट।",proj_visit:"वेबसाइट देखें",proj_tag:"पोर्टफोलियो वेबसाइट",c_ig:"Instagram पर फ़ॉलो करें",n_home:"होम",sm_pages:"पेज",sm_ext:"और कहाँ",
 eyebrow:"अकाउंटिंग · MS Office · डिजिटल मार्केटिंग",
 hello:["नमस्ते, मैं ","अस्मा परवीन"," हूँ"],role_pre:"मेरा क्षेत्र:",
 roles:["अकाउंटिंग","एमएस ऑफिस","डिजिटल मार्केटिंग","क्रिएटिव डिज़ाइन"],
 hero_sub:"बैचलर ऑफ आर्ट्स की ग्रेजुएट, Tally और GST, MS Office तथा डिजिटल मार्केटिंग के कौशल के साथ, सीखने, आगे बढ़ने और योगदान देने के लिए तैयार।",
 cta_skills:"मेरे कौशल देखें",cta_blog:"मेरा ब्लॉग पढ़ें",
 about_h:"मेरे बारे में",about_sub:"मैं कौन हूँ, क्या जानती हूँ और कहाँ पढ़ी हूँ।",
 about_q:["बारीकी से काम करने वाली, ","जिज्ञासु"," और हमेशा ","सीखती हुई","।"],
 about_p:"मैं IGNOU से बैचलर ऑफ आर्ट्स (प्रथम श्रेणी) की मेहनती ग्रेजुएट हूँ। मुझे MS Office, GST के साथ Tally, अकाउंटिंग और टैक्सेशन की जानकारी है। अभी डिजिटल मार्केटिंग की ट्रेनिंग ले रही हूँ, जिसमें WordPress, SEO, सोशल मीडिया मार्केटिंग, Google Ads, ईमेल मार्केटिंग, Canva और AI टूल्स शामिल हैं। मैं ऐसा अवसर चाहती हूँ जहाँ अपने तकनीकी कौशल का उपयोग कर सकूँ, पेशेवर रूप से सीख सकूँ और संस्था की प्रगति में योगदान दे सकूँ।",
 k_tally:"Tally with GST विषय",k_dm:"डिजिटल मार्केटिंग विषय",k_areas:"कौशल क्षेत्र",k_lang:"भाषाएँ",
 journey_h:"मेरा सफ़र",q_10:"कक्षा 10वीं",q_12:"कक्षा 12वीं",q_ba:"बैचलर ऑफ आर्ट्स (प्रथम श्रेणी)",now:"अभी",
 train_t:"डिजिटल मार्केटिंग, वर्तमान में जारी",train_i:"इंडियन इंस्टीट्यूट ऑफ कंप्यूटर साइंस (IICS)",
 train_f:"फोकस: WordPress वेबसाइट, SEO, सोशल मीडिया मार्केटिंग, Google Ads, Brevo से ईमेल मार्केटिंग, कंटेंट व ब्लॉग लेखन, डिजिटल मार्केटिंग में AI।",
 str_h:"मुख्य ताकतें",
 strengths:["कंप्यूटर और तकनीकी ज्ञान","अकाउंटिंग की बुनियाद; GST और टैक्सेशन की बेसिक जानकारी","डेटा एंट्री और डॉक्यूमेंटेशन","MS Excel और स्प्रेडशीट संभालना","रचनात्मक सोच और जल्दी सीखना","समय प्रबंधन और बारीकी पर ध्यान","नई स्किल्स सीखने की इच्छा"],
 lang_h:"भाषाएँ",l_en:"अंग्रेज़ी",l_hi:"हिंदी",l_ur:"उर्दू",
 skills_h:"मेरे कौशल",skills_sub:"कोई क्षेत्र चुनें और देखें कि मैंने उसमें क्या-क्या सीखा है।",
 t_acc:"अकाउंटिंग",t_ms:"MS Office",t_dm:"डिजिटल मार्केटिंग",t_design:"डिज़ाइन",
 c_dm:"डिजिटल मार्केटिंग",c_canva:"Canva और क्रिएटिव डिज़ाइनिंग",learning:"सीख रही हूँ",topics:"विषय",
 blog_h:"मेरा ब्लॉग",blog_sub:"मैं Next Step to Future पर लिखती हूँ। मेरी ताज़ा पोस्ट यहाँ दिखती हैं।",blog_tag:"ब्लॉग",blog_all:"ब्लॉग पर जाएँ",blog_note:"पोस्ट पर टैप करके ब्लॉग पर पढ़ें।",
 contact_h:"आइए जुड़ें",contact_sub:"जो तरीका आपको ठीक लगे, वही चुनें।",
 c_wa:"WhatsApp पर चैट करें",c_em:"मुझे ईमेल भेजें",c_li:"LinkedIn पर जुड़ें",toast_em:"ईमेल पता कॉपी हो गया",
 ai_h:"मेरे AI हेल्पर से पूछें",ai_sub:"एक छोटा हेल्पर जो मेरे बारे में सवालों के जवाब देता है।",ai_ph:"अपना सवाल लिखें…",
 chips:{skills:"कौशल",projects:"प्रोजेक्ट",education:"शिक्षा",contact:"संपर्क",blog:"ब्लॉग",languages:"भाषाएँ"},
 r:{hello:"नमस्ते! मैं अस्मा का हेल्पर हूँ। उनके कौशल, शिक्षा, भाषाओं, ब्लॉग या संपर्क के बारे में पूछिए।",
 about:"अस्मा IGNOU से बीए (प्रथम श्रेणी) की मेहनती ग्रेजुएट हैं, जिन्हें Tally with GST, MS Office और डिजिटल मार्केटिंग आती है।",
 skills:"कौशल: MS Office (Word, Excel, PowerPoint), Tally with GST, डिजिटल मार्केटिंग (WordPress, ई-कॉमर्स वेबसाइट निर्माण, SEO, बैकलिंक्स, सोशल मीडिया, Google Ads, ईमेल मार्केटिंग) और Canva डिज़ाइन।",
 tally:"Tally with GST में उन्होंने कंपनी और लेजर बनाना, इनवॉइस, TDS/TCS, परचेज़ और सेल्स रिटर्न, BOM, POS, जॉब कॉस्टिंग और पेरोल सीखा है।",
 digital:"वे अभी IICS में डिजिटल मार्केटिंग सीख रही हैं: WordPress, ई-कॉमर्स वेबसाइट निर्माण, SEO, बैकलिंक्स, सोशल मीडिया मार्केटिंग, Google Ads, Brevo से ईमेल मार्केटिंग, कंटेंट राइटिंग और AI टूल्स।",
 design:"Canva से वे फोटो-वीडियो एडिटिंग, क्रिएटिव टेम्पलेट, प्रेज़ेंटेशन और सोशल मीडिया क्रिएटिव बनाती हैं।",
 education:"बीए (प्रथम श्रेणी), IGNOU, 2022–2025। कक्षा 12 CBSE, 2021–2022। कक्षा 10 CBSE, 2019–2020।",
 contact:"अस्मा से संपर्क के लिए संपर्क सेक्शन में WhatsApp, Email, LinkedIn और Instagram बटन इस्तेमाल करें।",
 projects:"अस्मा ने पोर्टफोलियो वेबसाइट बनाई हैं। उन्हें प्रोजेक्ट सेक्शन में देखें।",
 blog:"उनका ब्लॉग है Next Step to Future। ताज़ा पोस्ट पढ़ने के लिए ब्लॉग सेक्शन खोलें।",
 languages:"अस्मा अंग्रेज़ी, हिंदी और उर्दू बोलती हैं।",
 strengths:"ताकत: कंप्यूटर ज्ञान, अकाउंटिंग की बुनियाद, डेटा एंट्री, Excel, रचनात्मक सोच, जल्दी सीखना, समय प्रबंधन और बारीकी पर ध्यान।",
 fallback:"यहाँ कौशल, शिक्षा, भाषाओं, ब्लॉग और संपर्क की जानकारी मिल सकती है। नीचे दिए बटन आज़माइए।"}}
};
var LANGTAG={en:'en',hi:'hi'};
var lang='en';
function tr(k){var v=T[lang][k];return v===undefined?T.en[k]:v}


/* ---------- name + role ---------- */
function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
function graphemes(s){try{return Array.from(new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(s),function(x){return x.segment})}catch(e){return Array.from(s)}}
function typeHero(){
  var d=tr('hello'),h=$('#h1'),idx=0,byWord=lang==='hi';
  h.setAttribute('aria-label',d.join('').replace(/\s+/g,' ').trim());h.innerHTML='';
  function addWords(host,text,isName){
    text.trim().split(/\s+/).forEach(function(w,wi){
      if(wi)host.appendChild(document.createTextNode(' '));
      var ws=document.createElement('span');ws.className='w';ws.setAttribute('aria-hidden','true');
      (byWord?[w]:graphemes(w)).forEach(function(u){
        var c=document.createElement('span');c.className='ch'+(isName?' nm':'');c.textContent=u;
        c.style.setProperty('--d',(reduce?0:idx*55)+'ms');idx++;ws.appendChild(c);
      });
      host.appendChild(ws);
    });
  }
  var l1=document.createElement('span'),l2=document.createElement('span');
  l1.className='l1';l2.className='l2';h.appendChild(l1);h.appendChild(l2);
  addWords(l1,d[0],false);addWords(l2,d[1],true);
  if(d[2].trim()){var post=document.createElement('span');post.className='post';l2.appendChild(post);addWords(post,d[2],false)}
}
var roleTok=0,roleI=0,roleTimer=null,CH='ABCDEFGHIJKLMNOPRSTUVWXYZ';
function setRole(){
  var el=$('#role'),text=tr('roles')[roleI%tr('roles').length],tok=++roleTok;
  if(reduce||lang==='hi'){el.textContent=text;return}
  var n=text.length,res=[],i;
  for(i=0;i<n;i++)res.push(Math.floor(i*1.6+Math.random()*5));
  var f=0;
  (async function(){
    while(f<30&&tok===roleTok){
      var out='';for(i=0;i<n;i++){out+=(text[i]===' '||f>=res[i])?text[i]:CH[Math.floor(Math.random()*CH.length)]}
      el.textContent=out;f++;await sleep(38);
    }
    if(tok===roleTok)el.textContent=text;
  })();
}
function startRoles(){clearInterval(roleTimer);roleI=0;setRole();if(!reduce)roleTimer=setInterval(function(){roleI++;setRole()},3000)}
setInterval(function(){
  if(reduce||document.hidden)return;
  var L=$$('.nm');if(!L.length)return;
  for(var k=0;k<2;k++){(function(c){c.classList.add('gl');setTimeout(function(){c.classList.remove('gl')},360)})(L[Math.floor(Math.random()*L.length)])}
},3400);

/* ---------- about, strengths, skills, blog ---------- */
function renderQ(){
  var q=$('#aboutQ'),parts=tr('about_q');q.innerHTML='';
  parts.forEach(function(p,i){
    if(i%2){var em=document.createElement('em');em.textContent=p;q.appendChild(em)}else q.appendChild(document.createTextNode(p));
  });
}
function renderKpis(){
  var k=$('#kpis'),vals=[[SK[0].items.length,'k_tally'],[SK[2].items.length,'k_dm'],[SK.length,'k_areas'],[3,'k_lang']];
  k.innerHTML='';
  vals.forEach(function(v){
    var d=document.createElement('div');d.className='kpi';
    d.innerHTML='<b data-to="'+v[0]+'">'+v[0]+'</b><span></span>';d.lastChild.textContent=tr(v[1]);k.appendChild(d);
  });
}
function countUp(){
  $$('#kpis b').forEach(function(b){
    var to=+b.dataset.to;if(reduce){b.textContent=to;return}
    var t0=performance.now();
    (function step(t){var p=Math.min(1,(t-t0)/1100),e=1-Math.pow(1-p,3);b.textContent=Math.round(to*e);if(p<1)requestAnimationFrame(step)})(t0);
  });
}
var curTab='acc';
function skillOf(id){return SK.filter(function(s){return s.id===id})[0]}
function renderTabs(){
  var box=$('#tabs');box.innerHTML='';
  SK.forEach(function(s){
    var b=document.createElement('button');b.type='button';b.className='tab';b.setAttribute('role','tab');b.dataset.id=s.id;
    b.setAttribute('aria-selected',String(s.id===curTab));b.tabIndex=s.id===curTab?0:-1;
    b.innerHTML='<svg class="ic"><use href="#'+s.icon+'"/></svg><span></span><span class="tn">'+s.items.length+'</span>';
    b.children[1].textContent=tr(s.tk);
    b.addEventListener('click',function(){selectTab(s.id)});
    box.appendChild(b);
  });
}
function renderPanel(anim){
  var s=skillOf(curTab);
  $('#spIcon').setAttribute('href','#'+s.icon);$('#spWm').setAttribute('href','#'+s.icon);
  $('#spTitle').textContent=s.tt?tr(s.tt):s.title;
  var bd=$('#spBadge');bd.hidden=!s.learning;bd.textContent=tr('learning');
  $('#spCnt').textContent=s.items.length+' '+tr('topics');
  var ul=$('#topics');ul.innerHTML='';
  s.items.forEach(function(t,i){var li=document.createElement('li');li.textContent=t;li.style.setProperty('--i',i);ul.appendChild(li)});
  $('#panel').setAttribute('aria-label',tr(s.tk));
}
function selectTab(id){
  curTab=id;
  $$('#tabs .tab').forEach(function(b){var on=b.dataset.id===id;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1});
  renderPanel(true);
}
$('#tabs').addEventListener('keydown',function(e){
  var k=e.key;if(['ArrowDown','ArrowRight','ArrowUp','ArrowLeft'].indexOf(k)<0)return;
  e.preventDefault();var i=SK.map(function(s){return s.id}).indexOf(curTab);
  i=(i+(k==='ArrowDown'||k==='ArrowRight'?1:-1)+SK.length)%SK.length;selectTab(SK[i].id);$$('#tabs .tab')[i].focus();
});
function renderProjects(){
  var box=$('#projects-list');box.innerHTML='';
  PROJECTS.forEach(function(p){
    var c=document.createElement('article');c.className='card proj';
    c.innerHTML='<div class="win"><i></i><i></i><i></i><span></span></div><div class="pb"><small></small><h3></h3><p></p><a class="btn" target="_blank" rel="noopener noreferrer"><svg class="ic"><use href="#i-globe"/></svg><span></span></a></div>';
    c.querySelector('.win span').textContent=p.host;
    c.querySelector('small').textContent=tr('proj_tag');
    c.querySelector('h3').textContent=p.title;
    c.querySelector('p').textContent=p.d[lang]||p.d.en;
    var a=c.querySelector('a');a.href=p.url;a.querySelector('span').textContent=tr('proj_visit');
    box.appendChild(c);
  });
}
var LOCALE={en:'en-IN',hi:'hi-IN'};
function renderPosts(){
  var box=$('#posts');box.innerHTML='';
  BLOG.posts.forEach(function(p){
    var a=document.createElement('a');a.className='post';a.href=p.url;a.target='_blank';a.rel='noopener noreferrer';
    var d='';try{d=new Date(p.date).toLocaleDateString(LOCALE[lang],{day:'numeric',month:'long',year:'numeric'})}catch(e){}
    a.innerHTML='<span class="pt"></span><span class="pa"><svg class="ic"><use href="#i-arrow"/></svg></span>';
    var pt=a.firstChild;pt.textContent=p.title;
    if(d){var s=document.createElement('span');s.className='pd';s.textContent=d;pt.appendChild(s)}
    box.appendChild(a);
  });
}
function loadBlog(){
  try{fetch('blog.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():Promise.reject()}).then(function(j){
    if(j&&j.posts&&j.posts.length){BLOG=j;renderPosts()}
  }).catch(function(){})}catch(e){}
}
function renderTicker(){
  var t=$('#track');t.innerHTML='';
  WORDS.concat(WORDS).forEach(function(w){var s=document.createElement('span');s.textContent=w;t.appendChild(s)});
}
function renderRing(){
  var r=$('#ring');r.innerHTML='';
  RING.forEach(function(w,i){var t=document.createElement('div');t.className='tile'+(i%2?' g':'');t.style.setProperty('--a',(i*360/RING.length)+'deg');t.textContent=w;r.appendChild(t)});
}

/* ---------- language ---------- */
function applyLang(l){
  lang=l;root.lang=LANGTAG[l];root.dir='ltr';
  $$('[data-i]').forEach(function(e){e.textContent=tr(e.dataset.i)});
  $$('[data-ip]').forEach(function(e){e.placeholder=tr(e.dataset.ip)});
  var st=$('#strengths');st.innerHTML='';
  tr('strengths').forEach(function(s){var li=document.createElement('li');li.textContent=s;st.appendChild(li)});
  $$('[data-lang]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.lang===l))});
  renderQ();renderKpis();renderTabs();renderPanel();renderPosts();renderProjects();buildChips();resetChat();typeHero();startRoles();
  store.set('asma-lang',l);
}
$$('[data-lang]').forEach(function(b){b.addEventListener('click',function(){applyLang(b.dataset.lang)})});

/* ---------- theme ---------- */
function paintThemeIcon(){$('#themeUse').setAttribute('href',isDark()?'#i-sun':'#i-moon')}
$('#themeBtn').addEventListener('click',function(){var n=isDark()?'light':'dark';root.dataset.theme=n;store.set('asma-theme',n);paintThemeIcon()});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',paintThemeIcon);

/* ---------- private contact buttons ---------- */
var toastT=0;
function toast(msg){var t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('show')},2600)}
$$('[data-k]').forEach(function(a){
  function arm(){
    if(a.dataset.k==='wa')a.href='https://wa.me/'+atob(P.n);
    else a.href='mailto:'+atob(P.u)+'@'+atob(P.d);
  }
  ['pointerenter','focus','touchstart'].forEach(function(ev){a.addEventListener(ev,arm,{passive:true})});
  a.addEventListener('click',function(){
    arm();
    if(a.dataset.k==='em'){try{navigator.clipboard.writeText(atob(P.u)+'@'+atob(P.d)).then(function(){toast(tr('toast_em'))},function(){})}catch(e){}}
  });
});

/* ---------- AI helper ---------- */
var INTENTS=[
 ['tally',['tally','gst','tds','payroll','टैली','जीएसटी']],
 ['design',['canva','design','डिज़ाइन','डिजाइन','video','photo']],
 ['digital',['e-commerce','ecommerce','ई-कॉमर्स','digital','seo','wordpress','google ads','marketing','मार्केटिंग','brevo']],
 ['projects',['project','projects','प्रोजेक्ट','website','वेबसाइट','portfolio','built','bnayi','banayi']],
 ['blog',['blog','ब्लॉग','next step','post']],
 ['contact',['contact','email','mail','phone','call','whatsapp','linkedin','instagram','address','number','संपर्क','ईमेल','पता']],
 ['education',['educat','study','degree','ignou','cbse','padhai','qualification','school','college','पढ़ाई','शिक्षा']],
 ['languages',['language','languages','bhasha','speak','bolti','urdu','hindi','भाषा']],
 ['strengths',['strength','khoobi','ताकत','खूबी']],
 ['skills',['skill','skills','aata','कौशल','स्किल']],
 ['about',['about','who','kaun','intro','कौन','परिचय']],
 ['hello',['hi','hello','hey','namaste','salam','नमस्ते','हेलो']]
];
function detect(text){
  var s=text.toLowerCase(),tokens=s.split(/[\s,.!?؟،।;:]+/);
  for(var i=0;i<INTENTS.length;i++){
    var keys=INTENTS[i][1];
    for(var j=0;j<keys.length;j++){var k=keys[j];if(k.length<=3?tokens.indexOf(k)>-1:s.indexOf(k)>-1)return INTENTS[i][0]}
  }
  return 'fallback';
}
var log=$('#log'),ai=$('#ai'),fab=$('#fab');
function addMsg(text,who){var d=document.createElement('div');d.className='msg '+who;d.textContent=text;log.appendChild(d);log.scrollTop=log.scrollHeight;return d}
function botReply(intent){
  var d=addMsg('','bot typing');d.innerHTML='<i></i><i></i><i></i>';
  setTimeout(function(){d.classList.remove('typing');d.textContent=T[lang].r[intent];log.scrollTop=log.scrollHeight},reduce?0:500);
}
function resetChat(){log.innerHTML='';addMsg(T[lang].r.hello,'bot')}
function buildChips(){
  var box=$('#qchips');box.innerHTML='';var c=tr('chips');
  Object.keys(c).forEach(function(k){
    var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=c[k];
    b.addEventListener('click',function(){addMsg(c[k],'me');botReply(k)});box.appendChild(b);
  });
}
function setAI(open){
  ai.classList.toggle('open',open);ai.inert=!open;fab.setAttribute('aria-expanded',String(open));
  if(open)setTimeout(function(){$('#askIn').focus({preventScroll:true})},250);else fab.focus({preventScroll:true});
}
fab.addEventListener('click',function(){setAI(!ai.classList.contains('open'))});
$('#aiClose').addEventListener('click',function(){setAI(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ai.classList.contains('open'))setAI(false)});
$('#askForm').addEventListener('submit',function(e){
  e.preventDefault();var inp=$('#askIn'),v=inp.value.trim();if(!v)return;
  addMsg(v,'me');inp.value='';botReply(detect(v));
});

/* ---------- pointer effects ---------- */
var spot=$('#spot');
document.addEventListener('pointermove',function(e){
  if(e.pointerType==='touch')return;
  spot.style.setProperty('--x',e.clientX+'px');spot.style.setProperty('--y',e.clientY+'px');
  var c=e.target.closest&&e.target.closest('.card');
  if(c){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}
},{passive:true});
$$('.tilt').forEach(function(el){
  el.addEventListener('pointermove',function(e){
    if(e.pointerType==='touch'||reduce)return;
    var r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
    el.style.setProperty('--rx',(py*-7).toFixed(2)+'deg');el.style.setProperty('--ry',(px*9).toFixed(2)+'deg');
  });
  el.addEventListener('pointerleave',function(){el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')});
});
var mags=$$('.magnet');
document.addEventListener('pointermove',function(e){
  if(reduce||e.pointerType==='touch')return;
  mags.forEach(function(m){
    var r=m.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,dx=e.clientX-cx,dy=e.clientY-cy,d=Math.hypot(dx,dy),lim=Math.max(r.width,r.height)*.8;
    if(d<lim){var f=(1-d/lim)*.22;m.style.translate=(dx*f).toFixed(1)+'px '+(dy*f).toFixed(1)+'px'}else m.style.translate='';
  });
},{passive:true});
(function(){
  if(reduce)return;
  var hero=$('#hero'),raf=0,last=null,oi=$('#orbitIn');
  function apply(){
    raf=0;var e=last;if(!e)return;
    $$('.nm').forEach(function(c){
      var r=c.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),k=Math.max(0,1-Math.hypot(dx,dy)/250);
      c.style.setProperty('--ly',(Math.max(-1,Math.min(1,dx/200))*30*k).toFixed(1)+'deg');
      c.style.setProperty('--lx',(Math.max(-1,Math.min(1,dy/200))*-30*k).toFixed(1)+'deg');
      c.style.setProperty('--z',(k*38).toFixed(0)+'px');
    });
    var R=hero.getBoundingClientRect();
    oi.style.setProperty('--oy',(((e.clientX-R.left)/R.width-.5)*26).toFixed(1)+'deg');
    oi.style.setProperty('--ox',(-12+((e.clientY-R.top)/R.height-.5)*-14).toFixed(1)+'deg');
  }
  hero.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;last=e;if(!raf)raf=requestAnimationFrame(apply)});
  hero.addEventListener('pointerleave',function(){
    last=null;$$('.nm').forEach(function(c){c.style.setProperty('--ly','0deg');c.style.setProperty('--lx','0deg');c.style.setProperty('--z','0px')});
    oi.style.setProperty('--oy','0deg');oi.style.setProperty('--ox','-12deg');
  });
})();

/* ---------- scroll: progress, section spy, reveals ---------- */
(function(){
  var bar=$('#progBar'),tt=$('#toTop');
  tt.addEventListener('click',function(){scrollTo({top:0,behavior:reduce?'auto':'smooth'})});
  function prog(){var h=document.documentElement.scrollHeight-innerHeight;bar.style.width=(h>0?Math.min(100,scrollY/h*100):0).toFixed(1)+'%';tt.classList.toggle('show',scrollY>700)}
  addEventListener('scroll',prog,{passive:true});addEventListener('resize',prog);prog();
  if(!('IntersectionObserver' in window))return;
  var links=$$('.nav a, .dots a');
  var spy=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting)links.forEach(function(a){a.setAttribute('aria-current',String(a.getAttribute('href')==='#'+e.target.id))})
  })},{rootMargin:'-35% 0px -60% 0px'});
  $$('main section[id]').forEach(function(s){spy.observe(s)});
  if(reduce)return;
  var kp=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){countUp();kp.disconnect()}})},{threshold:.4});
  kp.observe($('#kpis'));
  var rv=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('play');rv.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  $$('.rv').forEach(function(c){
    var sib=Array.prototype.indexOf.call(c.parentNode.children,c);
    c.style.setProperty('--rd',Math.min(sib,4)*90+'ms');rv.observe(c);
  });
})();

/* ---------- init ---------- */
var sTheme=store.get('asma-theme');if(sTheme==='dark'||sTheme==='light')root.dataset.theme=sTheme;
paintThemeIcon();renderTicker();renderRing();
var sLang=store.get('asma-lang');
applyLang(T[sLang]?sLang:'en');
loadBlog();
})();
