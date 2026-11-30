/* iТақта: бүкіл платформаның тілін ауыстыру (kk, lat, ru, en, tr).
   Интерфейс жолдары сөздік бойынша аударылады; мұғалім жазған мәтінге тиіспейді. */
(function(){
 var lang='kk';try{var v=JSON.parse(localStorage.getItem('takta-v1')||'{}');lang=(v&&v.pref&&v.pref.lang)||'kk'}catch(e){}
 if(['kk','lat','ru','en','tr'].indexOf(lang)<0)lang='kk';
 window.ITK_LANG=lang;
 var D=window.ITK_DICT||{},X=window.ITK_DICT_X||{},TR=window.ITK_DICT_TR||{};
 var LATM={'а':'a','ә':'ä','б':'b','в':'v','г':'g','ғ':'ğ','д':'d','е':'e','ё':'io','ж':'j','з':'z','и':'i','й':'i','к':'k','қ':'q','л':'l','м':'m','н':'n','ң':'ñ','о':'o','ө':'ö','п':'p','р':'r','с':'s','т':'t','у':'u','ұ':'ū','ү':'ü','ф':'f','х':'h','һ':'h','ц':'ts','ч':'ch','ш':'ş','щ':'şş','ъ':'','ы':'y','і':'ı','ь':'','э':'e','ю':'iu','я':'ia'};
 function lat(t){return String(t).replace(/[Ѐ-ӿ]/g,function(c){var l=c.toLowerCase(),m=LATM[l];if(m===undefined)return c;if(c===l)return m;if(c==='І')return 'I';return m.charAt(0).toUpperCase()+m.slice(1)})}
 var IDX=lang==='ru'?0:1;
 function look(s){if(lang==='lat')return lat(s);var e=X[s]||D[s];if(!e)return null;if(lang==='tr'){var en=e[1];return en==null?null:(TR[en]!=null?TR[en]:en)}return e[IDX]==null?null:e[IDX]}
 /* Код ішінен шақыру үшін: t('Мәтін') */
 window.itkT=function(s){if(lang==='kk')return s;var r=look(s);return r==null?s:r};
 window.itkLat=lat;
 if(lang==='kk')return;
 if(location.hash.indexOf('#v=')===0)return;
 document.documentElement.lang=lang==='lat'?'kk-Latn':lang;
 var CY=/[А-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі]/,
  L='А-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі',
  RUN=new RegExp('['+L+'][-'+L+'0-9 ,.:;!?()«»"—–/…%№+·]*['+L+'!?.:)»…]|['+L+']','g');
 function trText(t){
  if(!CY.test(t))return t;
  var m=/^(\s*)([\s\S]*?)(\s*)$/.exec(t),core=m[2],r=look(core);
  if(r!=null)return m[1]+r+m[3];
  if(t.indexOf('iТақта')>=0)return t.split('iТақта').map(trText).join('iТақта');
  return t.replace(RUN,function(x){
   var y=look(x);if(y!=null)return y;
   var x2=x.replace(/[.:;,!?)»…]+$/,''),tail=x.slice(x2.length);y=look(x2);if(y!=null)return y+tail;
   return x.split(/(\s*[,—–·:;()«»]\s*)/).map(function(p){var q=look(p.trim());return q==null?p:p.replace(p.trim(),q)}).join('');
  })}
 var SKIP='.hlogo,.hlogo *,.ii,.abh b,[contenteditable],[contenteditable] *,textarea,script,style,[data-notr],[data-notr] *,.wtxt,.wtxt *';
 var mine=new WeakMap(),ATTR=['placeholder','title','aria-label','alt'];
 function doText(n){var p=n.parentNode;if(!p||p.nodeType!==1)return;if(p.closest&&p.closest(SKIP))return;var v=n.nodeValue;if(!v||mine.get(n)===v||!CY.test(v))return;var r=trText(v);if(r!==v){n.nodeValue=r}mine.set(n,n.nodeValue)}
 var ASKIP='.hlogo,.hlogo *,script,style';
 function doAttrs(el){if(el.closest&&el.closest(ASKIP))return;for(var i=0;i<ATTR.length;i++){var a=el.getAttribute(ATTR[i]);if(a&&CY.test(a)){var r=trText(a);if(r!==a)el.setAttribute(ATTR[i],r)}}}
 function walk(root){if(root.nodeType===3){doText(root);return}if(root.nodeType!==1)return;if(root.matches&&root.matches('script,style'))return;doAttrs(root);
  var w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT),n;while((n=w.nextNode())){if(n.nodeType===3)doText(n);else doAttrs(n)}}
 function title(){var t=document.title;if(CY.test(t)){var r=trText(t);if(r!==t)document.title=r}}
 function start(){walk(document.body);title();
  new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];
   if(m.type==='childList'){for(var j=0;j<m.addedNodes.length;j++)walk(m.addedNodes[j])}
   else if(m.type==='characterData')doText(m.target);
   else if(m.type==='attributes'&&ATTR.indexOf(m.attributeName)>=0&&m.target.nodeType===1){var a=m.target.getAttribute(m.attributeName);if(a&&CY.test(a)&&!(m.target.closest&&m.target.closest(ASKIP))){var r=trText(a);if(r!==a)m.target.setAttribute(m.attributeName,r)}}}
   title()}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR})}
 if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
