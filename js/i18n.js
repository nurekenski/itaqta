/* iТақта: бүкіл платформаның тілін ауыстыру (kk, ru, en, tr).
   Интерфейс жолдары сөздік бойынша аударылады; мұғалім жазған мәтінге тиіспейді. */
(function(){
 var lang='kk';try{var v=JSON.parse(localStorage.getItem('takta-v1')||'{}');lang=(v&&v.pref&&v.pref.lang)||'kk'}catch(e){}
 if(['kk','ru','en','tr'].indexOf(lang)<0)lang='kk';
 window.ITK_LANG=lang;
 var D=window.ITK_DICT||{},PAT=window.ITK_PAT||[];
 var IDX=lang==='ru'?0:lang==='tr'?2:1;
 function look(s){var e=Object.prototype.hasOwnProperty.call(D,s)?D[s]:null;return !e||e[IDX]==null?null:e[IDX]}
 function lk(s){var r=look(s);return r==null?s:r}
 function pat(s){for(var i=0;i<PAT.length;i++){var m=PAT[i][0].exec(s);if(m)return PAT[i][1](m,lk,function(x){return trText(x)})[IDX]}return null}
 /* Код ішінен шақыру үшін: t('Мәтін') */
 window.itkT=function(s){if(lang==='kk')return s;var r=look(s);if(r==null)r=pat(s);return r==null?s:r};
 var RD=document.documentElement.classList,VP=location.hash.indexOf('#v=')===0;if(lang==='kk'&&!VP)RD.add('rdy');
 if(lang==='kk')return;
 if(location.hash.indexOf('#v=')===0)return;
 document.documentElement.lang=lang;
 var CY=/[А-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі]/,
  L='А-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі',
  RUN=new RegExp('['+L+'][-'+L+'0-9 ,.:;!?()«»"—–/…%№+·]*['+L+'!?.:)»…]|['+L+']','g');
 /* Саны бар тіркестер: «4 экран дайын», «0 дауыс» — санға қарай жалғау таңдалады. */
 var PL={'экран дайын':[['экран готов','экрана готово','экранов готово'],['screen ready','screens ready']],'экран':[['экран','экрана','экранов'],['screen','screens']],'дауыс':[['голос','голоса','голосов'],['vote','votes']],'топ':[['группа','группы','групп'],['group','groups']],'сұрақ':[['вопрос','вопроса','вопросов'],['question','questions']],'жол':[['строка','строки','строк'],['line','lines']],'есім':[['имя','имени','имён'],['name','names']],'қалды':[['остался','осталось','осталось'],['left','left']],'тақта':[['доска','доски','досок'],['board','boards']],'слайд':[['слайд','слайда','слайдов'],['slide','slides']],'құрал':[['инструмент','инструмента','инструментов'],['tool','tools']],'үлгі':[['шаблон','шаблона','шаблонов'],['template','templates']],'жауап':[['ответ','ответа','ответов'],['answer','answers']],'адам':[['чел.','чел.','чел.'],['person','people']]},
  PT={'экран дайын':'ekran hazır','экран':'ekran','дауыс':'oy','топ':'grup','сұрақ':'soru','жол':'satır','тақта':'tahta','слайд':'slayt','есім':'isim','қалды':'kaldı','құрал':'araç','үлгі':'şablon','жауап':'cevap','адам':'kişi'},
  PLR=new RegExp('(\\d+)( )('+Object.keys(PL).join('|')+')(?!['+L+'])','g');
 function plural(t){return t.replace(PLR,function(m,n,sp,w){n=+n;var f=PL[w][IDX];if(lang==='tr')return n+sp+(look(w)||PT[w]||w);if(lang==='en')return n+sp+f[n===1?0:1];var a=n%10,b=n%100;return n+sp+f[a===1&&b!==11?0:a>=2&&a<=4&&(b<12||b>14)?1:2]})}
 function trText(t){
  if(!CY.test(t))return t;
  var m=/^(\s*)([\s\S]*?)(\s*)$/.exec(t),core=m[2],r=look(core);if(r==null)r=pat(core);
  if(r!=null)return m[1]+r+m[3];
  t=t.replace(/«([^»]+)»/g,function(x,q){var y=look(q);return y==null?x:'«'+y+'»'});
  t=plural(t);if(!CY.test(t))return t;
  if(t.indexOf('iТақта')>=0)return t.split('iТақта').map(trText).join('iTakta');
  return t.replace(RUN,function(x){
   var y=look(x);if(y!=null)return y;
   var x2=x.replace(/[.:;,!?)»…]+$/,''),tail=x.slice(x2.length);y=look(x2);if(y!=null)return y+tail;
   return x.split(/(\s*[,—–·:;()«»]\s*)/).map(function(p){var q=look(p.trim());return q==null?p:p.replace(p.trim(),q)}).join('');
  })}
 var SKIP='.hlogo,.hlogo *,.ii,.abh b,[contenteditable],[contenteditable] *,textarea,script,style,[data-notr],[data-notr] *,.wtxt,.wtxt *';
 var mine=new WeakMap(),ATTR=['placeholder','title','aria-label','alt','data-tip'];
 function doText(n){var p=n.parentNode;if(!p||p.nodeType!==1)return;if(p.closest&&p.closest(SKIP))return;var v=n.nodeValue;if(!v||mine.get(n)===v||!CY.test(v))return;var r=trText(v);if(r!==v){n.nodeValue=r}mine.set(n,n.nodeValue)}
 var ASKIP='.hlogo,.hlogo *,script,style';
 function doAttrs(el){if(el.closest&&el.closest(ASKIP))return;for(var i=0;i<ATTR.length;i++){var a=el.getAttribute(ATTR[i]);if(a&&CY.test(a)){var r=trText(a);if(r!==a)el.setAttribute(ATTR[i],r)}}}
 function walk(root){if(root.nodeType===3){doText(root);return}if(root.nodeType!==1)return;if(root.matches&&root.matches('script,style'))return;doAttrs(root);
  var w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT),n;while((n=w.nextNode())){if(n.nodeType===3)doText(n);else doAttrs(n)}}
 function title(){var t=document.title;if(CY.test(t)){var r=trText(t);if(r!==t)document.title=r}}
 function start(){walk(document.body);title();RD.add('rdy');
  new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];
   if(m.type==='childList'){for(var j=0;j<m.addedNodes.length;j++)walk(m.addedNodes[j])}
   else if(m.type==='characterData')doText(m.target);
   else if(m.type==='attributes'&&ATTR.indexOf(m.attributeName)>=0&&m.target.nodeType===1){var a=m.target.getAttribute(m.attributeName);if(a&&CY.test(a)&&!(m.target.closest&&m.target.closest(ASKIP))){var r=trText(a);if(r!==a)m.target.setAttribute(m.attributeName,r)}}}
   title()}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR})}
 if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
