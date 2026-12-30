/* iТақта сөздігіне толықтыру: қазақша → [орысша, ағылшынша, түрікше].
   Мұндағы аударма i18n-dict.js пен i18n-dict-tr.js ішіндегіден басым тұрады.
   ITK_PAT: ішінде саны не атауы бар сөйлемдер (реттік өрнек → [ru, en, tr]). */
(function(){
var X={
/* Түзетулер */
"Тек тілді":["Только стрелки","Hands only","Yalnızca akrep ve yelkovan"],
"жойылмаған":["не удалено","not deleted","silinmedi"],
"Сан":["Решка","Tails","Yazı"],
"Күн":["Солнце","Sun","Güneş"],
"Қызғылт сары":["Оранжевый","Orange","Turuncu"],
"Көркем еңбек":["Художественный труд","Arts and crafts","Görsel sanatlar"],
"Жай":["Так себе","So-so","Şöyle böyle"],"Ұнады":["Нравится","Liked it","Sevdim"],"Ұнамады":["Не нравится","Didn't like it","Sevmedim"],
"Қозғал":["Двигайся","Move","Hareket et"],"Жуан":["Жирный","Bold","Kalın"],"Қалың":["Жирный","Bold","Kalın"],
"Назарға шығару":["Выделить на экране","Focus on this","Odağa al"],
"Белгі қызарады, егер:":["Метка краснеет, когда остаются:","The marker turns red during:","İşaret şu durumda kızarır:"],
"соңғы":["последние","the last","son"],"% қалса":["% времени","% of the time","% kalınca"],"секунд қалса":["секунд","seconds","saniye kalınca"],
"Топ: 1-топ":["Команда: группа 1","Team: group 1","Takım: grup 1"],"Сұраққа жауап":["Ответы на вопросы","Answering questions","Sorulara cevap"],"Қорғау":["Защита","Presentation","Sunum"],
"Таңдаңыз":["Выберите","Select","Seçin"],
"Үй – Қонақ (2 топ)":["Хозяева – Гости (2 команды)","Home – Away (2 teams)","Ev sahibi – Misafir (2 takım)"],
"1-нұсқа":["Вариант 1","Option 1","Seçenek 1"],"2-нұсқа":["Вариант 2","Option 2","Seçenek 2"],"3-нұсқа":["Вариант 3","Option 3","Seçenek 3"],"4-нұсқа":["Вариант 4","Option 4","Seçenek 4"],
"Әлия\nАрман\nДана\nЕрлан\nЖансая\nҚанат\nМадина\nНұрлан\nСәуле\nТимур\nҮміт\nІңкәр":["Алия\nАрман\nДана\nЕрлан\nЖансая\nКанат\nМадина\nНурлан\nСауле\nТимур\nУмит\nИнкар","Aliya\nArman\nDana\nYerlan\nZhansaya\nKanat\nMadina\nNurlan\nSaule\nTimur\nUmit\nInkar","Aliya\nArman\nDana\nYerlan\nJansaya\nKanat\nMadina\nNurlan\nSaule\nTimur\nÜmit\nİnkar"],
"Әә Ғғ Ққ Ңң Өө Ұұ Үү Һһ Іі — Сәлем, сынып!":["Аа Бб Вв Жж Ёё Йй Щщ Ыы Ээ — Привет, класс!","Aa Bb Cc Dd Ee Gg Qq Ww — Hello, class!","Çç Ğğ Iı İi Öö Şş Üü — Merhaba, sınıf!"],
"→ Рұқсат беру» таңдаңыз, сосын «Қайта көру» басыңыз.":["→ Разрешить», затем «Попробовать снова».","→ Allow\", then click \"Try again\".",0],
"Құрылғыны қосып, «Қайта көру» басыңыз":["Подключите устройство и нажмите «Попробовать снова»","Connect the device and click \"Try again\"","Cihazı bağlayın ve \"Tekrar dene\"ye tıklayın"],
"есім":["имя","name","isim"],"сұрақ":["вопросов","questions","soru"],"дауыс":["голосов","votes","oy"],"жол":["строк","lines","satır"],"қалды":["осталось","left","kaldı"],"фон":["фонов","backgrounds","arka plan"],
"Бүгін":["Сегодня","Today","Bugün"],"сынақ":["пробный период","trial","deneme"],
"(көшірме)":["(копия)","(copy)","(kopya)"],
"iTakta сақтық көшірме":["iTakta резервная копия","iTakta backup","iTakta yedek"],
"мәтіні":["текст","text","metni"],"бейнесі":["видео","video","videosu"]};
/* Түрікше: бұрын ағылшынша шығып тұрған жолдар */
var T={
"Қайта көру":"Tekrar dene","Қазақша":"Kazakça","Құрылғыны қосып, «Қайта көру» басыңыз.":"Cihazı bağlayın ve \"Tekrar dene\"ye tıklayın.",
"Үлкейту":"Büyüt","Бүгінге оралу":"Bugüne dön","Суретті алып тастау":"Resmi kaldır","Бейнені алып тастау":"Videoyu kaldır","Алып тастау":"Kaldır",
"Әзірге сақталған тізім жоқ. Төменде тізім жазып, «Тізімді сақтау» батырмасын басыңыз — кейін кез келген «Есім таңдау» құралында пайдалана аласыз.":"Henüz kayıtlı liste yok. Aşağıya bir liste yazıp \"Listeyi kaydet\" düğmesine tıklayın; sonra bu listeyi her \"Rastgele isim\" aracında kullanabilirsiniz.",
"Тізімді тазарту":"Listeyi temizle","+ Жауап нұсқасын қосу":"+ Cevap seçeneği ekle","Жауап нұсқасын қосу":"Cevap seçeneği ekle",
"Камера табылмады немесе рұқсат берілмеген.":"Kamera bulunamadı veya izin verilmedi.",
"+ Топ қосу":"+ Takım ekle","Топ қосу":"Takım ekle",
"Мұнда жойылған сурет тек кітапханадан алынады. Оны қолданып тұрған экрандарда сурет көріне береді.":"Burada silinen resim yalnızca kitaplıktan kaldırılır. Resmi kullanan ekranlarda görünmeye devam eder.",
"Ештеңе табылмады. Басқа сөзбен іздеп көріңіз немесе бізге жазыңыз.":"Hiçbir şey bulunamadı. Başka bir kelimeyle arayın veya bize yazın.",
"Шектеулер мен бағалар әзірленіп жатыр — толық ақпарат:":"Sınırlar ve fiyatlar hazırlanıyor. Ayrıntılı bilgi:",
"Жаңа қойындыда ашу ↗":"Yeni sekmede aç ↗","жаңа қойындыда ашу":"yeni sekmede aç","Жаңа қойындыда ашу":"Yeni sekmede aç",
"Шифрлаусыз":"Şifresiz","Шифрлау":"Şifrele",
"Көшірмені құпиясөзбен шифрлауға болады. Құпиясөзді ұмытсаңыз, көшірмені ашу мүмкін болмайды.":"Yedeği bir parolayla şifreleyebilirsiniz. Parolayı unutursanız yedek açılamaz.",
"Бұл көшірме құпиясөзбен шифрланған.":"Bu yedek parolayla şifrelenmiş.",
"Дөңгелекті айналдырыңыз":"Çarkı çevirin","Дауыс беруді ашу":"Oylamayı aç","Дауыс беруді жабу":"Oylamayı kapat","Дауыс беру жабық":"Oylama kapalı",
"Нәтижені көрсету":"Sonuçları göster","Нәтижені жасыру":"Sonuçları gizle","Күлгін":"Mor","жұмыс":"iş","Бүгін!":"Bugün!","Өтіп кетті":"Geçti","сағ":"sa",
"Біткен соң таймерді қайта орнату":"Süre bitince zamanlayıcıyı sıfırla","Қызыл белгіні көрсету":"Kırmızı işareti göster","Кіші":"Küçük","Үлкен":"Büyük",
"А–Я бойынша":"A'dan Z'ye","Я–А бойынша":"Z'den A'ya","Кездейсоқ":"Rastgele","Дөңгелек":"Yuvarlak","Анимацияны қосу":"Animasyonu aç",
"Таңдалған оқушыларды есте сақтау":"Seçilen öğrencileri hatırla","әзірге ешкім":"henüz kimse yok","Бағаналы":"Sütunlu","Сақина":"Halka",
"Сипаттаманы көрсету":"Açıklamayı göster","Дабыл дыбысын қосу":"Uyarı sesini aç","Шектен асқан санын көрсету":"Sınırın kaç kez aşıldığını göster","Күнді көрсету":"Tarihi göster",
"Келесі дабылға дейінгі уақытты көрсету":"Sonraki alarma kalan süreyi göster","Уақытты санмен көрсету":"Süreyi rakamla göster","Біткен соң қайта орнату":"Bitince sıfırla",
"прогресс":"ilerleme","кері санақ":"geri sayım","Зымыран":"Roket","Көлік":"Araba","Көлденең":"Yatay",
"Топ мақсатқа жеткенде дыбыс беру":"Takım hedefe ulaşınca ses çal","Мәреге жеткенде дыбыс беру":"Bitiş çizgisine ulaşınca ses çal","Белгінің түсіндірмесін көрсету":"Simgenin açıklamasını göster","Режим ауысқанда дыбыс беру":"Mod değişince ses çal",
"Тек осы экранда":"Yalnızca bu ekranda","Назардан алу":"Odaktan çıkar","Суретті жою":"Resmi sil","Тақтаға қою":"Tahtaya yerleştir","Суретті басып, құралдағы суретті ауыстырыңыз.":"Araçtaki resmi değiştirmek için bir resme tıklayın.",
"Сынақ аяқталды":"Deneme süresi doldu",
"Бұл жерде әлі тақта жоқ. Жоғарыдағы үлгілердің бірін немесе «Бос тақта» батырмасын басыңыз.":"Burada henüz tahta yok. Yukarıdan bir şablon seçin veya \"Boş tahta\"ya tıklayın.",
"Сізде Pro жазылымы бар.":"Pro aboneliğiniz var.","Сынақ ұнады ма? Pro-ны бір жылға алыңыз!":"Denemeyi beğendiniz mi? Pro'yu bir yıllığına alın!","Pro мүмкіндіктерін қайта қосыңыз":"Pro özelliklerini yeniden açın",
"Тақталарды бұлтта сақтап, кез келген құрылғыдан ашасыз":"Tahtaları bulutta saklar, her cihazdan açarsınız","Шексіз тақта, папка және есім тізімі":"Sınırsız tahta, klasör ve isim listesi",
"Барлық сабақ үлгілері мен стикерлер жинағы":"Tüm ders şablonları ve çıkartma seti","Өз фондарыңыз бен суреттеріңізді сақтайсыз":"Kendi arka planlarınızı ve resimlerinizi kaydedersiniz","Құралдардың барлық түс тақырыптары":"Araçların tüm renk temaları",
"Тақта жасаңыз":"Tahta oluşturun","Басты беттен үлгіні немесе «Бос тақта» таңдаңыз.":"Ana sayfadan bir şablon veya \"Boş tahta\"yı seçin.",
"Құрал қосыңыз":"Araç ekleyin","Төмендегі панельден құралды басыңыз немесе тақтаға сүйреп әкеліңіз. «Барлық құралдар» — толық тізім.":"Alttaki panelden bir araca tıklayın veya aracı tahtaya sürükleyin. \"Tüm araçlar\" tam listeyi gösterir.",
"Баптаңыз":"Ayarlayın","Құралды басып, «Баптау» батырмасынан түсін, дыбысын, мазмұнын өзгертіңіз.":"Araca tıklayın; \"Ayarlar\" düğmesinden rengini, sesini ve içeriğini değiştirin.",
"Өлшемін өзгертіңіз":"Boyutunu değiştirin","Бұрыштан тартсаңыз үлкейеді, жақтан тартсаңыз тек созылады. Жоғарғы домалақ батырма бұрады.":"Köşeden çekince büyür, kenardan çekince yalnızca uzar. Üstteki yuvarlak düğme döndürür.",
"Экран қосыңыз":"Ekran ekleyin","Төменгі оң жақтағы «+» — жаңа экран. Сабақ кезеңдерін бөлек экранға бөліңіз.":"Sağ alttaki \"+\" yeni ekran ekler. Dersin aşamalarını ayrı ekranlara bölün.",
"Сабақты көрсетіңіз":"Dersi gösterin","«Көрсету» батырмасы тақтаны толық экранға шығарады, ← → экран ауыстырады.":"\"Göster\" düğmesi tahtayı tam ekran açar, ← → ekranlar arasında geçer.",
"Бөлісіңіз":"Paylaşın","⋮ → «Бөлісу сілтемесін жасау» — әріптесіңізге көшірмесін жіберіңіз.":"⋮ → \"Paylaşım bağlantısı oluştur\": meslektaşınıza bir kopya gönderin.",
"Ашық тұрған тақтаны жою үшін алдымен басқа тақтаны ашыңыз":"Açık olan tahtayı silmek için önce başka bir tahta açın","Соңғы 30 күнде бірде-бір құрал жойылмаған":"Son 30 günde hiç araç silinmedi","Соңғы 30 күнде бірде-бір экран жойылмаған":"Son 30 günde hiç ekran silinmedi",
"Файл жасалмады":"Dosya oluşturulamadı","Оқушылар басып дауыс береді":"Öğrenciler dokunarak oy verir","Белгісіз қате":"Bilinmeyen hata","Белгі қою":"İşaret koy","Режимдер":"Modlar","Түссіз":"Renksiz","Түс қосу":"Renk ekle","Өз түсіңізді таңдау":"Kendi renginizi seçin",
"Сілтеме мекенжайы":"Bağlantı adresi","Жауап нұсқалары, әрқайсысы жаңа жолдан":"Cevap seçenekleri, her biri yeni satırda","Дауыс диаграммасы":"Oy grafiği","Дауыс саны":"Oy sayısı","PDF беті":"PDF sayfası","Алдыңғы бет":"Önceki sayfa","Келесі бет":"Sonraki sayfa",
"Қайтару":"Geri al","Қаріп":"Yazı tipi","Әріп стилі":"Metin stili","Индекс":"Alt/üst simge","Мәтін түсі":"Metin rengi","Мәтінді бояу":"Metni vurgula","Қалам":"Kalem","Шеңбер":"Daire","Түзу сызық":"Düz çizgi","Тіктөртбұрыш":"Dikdörtgen",
"Көлденең аудару":"Yatay çevir","Тігінен аудару":"Dikey çevir","Кішірейту":"Küçült","Тағы әрекеттер":"Diğer işlemler","Бекітілген":"Kilitli","Бұру (екі рет басса — түзу)":"Döndür (düzeltmek için çift tıklayın)","Бұру · екі рет басса — түзу":"Döndür · düzeltmek için çift tıklayın",
"Басқа түс":"Başka renk","Қалыңдығы":"Kalınlık","Дыбысты тыңдау":"Sesi dinle","Әр есімді жаңа жолдан жазыңыз…":"Her ismi yeni satıra yazın…","Есімдер тізімі":"İsim listesi","Тізім атауы, мысалы: 7 «А» сынып":"Liste adı, örneğin: 7-A sınıfı",
"Нұсқаны жою":"Seçeneği sil","Сезімталдық":"Hassasiyet","Санауыш мәні":"Sayaç değeri","Дабылды жою":"Alarmı sil","Оқиғаны жою":"Etkinliği sil","QR мәтіні":"QR metni","Топты азайту":"Takım çıkar","Түсін ауыстыру":"Rengini değiştir","Топ атауы":"Takım adı","Топты жою":"Takımı sil","Жоғары":"Yukarı","Төмен":"Aşağı",
"Мысалы: Үзіліс аяқталады":"Örneğin: Teneffüs bitiyor","Мысалы: Жаңа жыл, Емтихан, Каникул":"Örneğin: Yılbaşı, Sınav, Tatil","Мысалы: 5 «А» сыныбы":"Örneğin: 5-A sınıfı","Мысалы: Бөлшектерді салыстыру":"Örneğin: Kesirleri karşılaştırma",
"Жүктелген сурет":"Yüklenen resim","Папканы жою":"Klasörü sil","Әр критерийді жаңа жолдан жазыңыз":"Her ölçütü yeni satıra yazın","Әр сұрақ жаңа жолдан":"Her soru yeni satırda","Барлық құқық қорғалған":"Tüm hakları saklıdır",
"нұсқасы":"seçeneği","азайту":"azalt","қосу":"artır","Менің фоным":"Arka planım","біреуін басып ашыңыз":"açmak için birine tıklayın",
"Бұл оқушылар қайта таңдалмайды:":"Bu öğrenciler tekrar seçilmez:","Бұл оқушылар қайта таңдалмайды: әзірге ешкім":"Bu öğrenciler tekrar seçilmez: henüz kimse yok",
"Камера бұл терезеде бөгелген":"Kamera bu pencerede engellendi","Микрофон бұл терезеде бөгелген":"Mikrofon bu pencerede engellendi","Камераға рұқсат берілмеді":"Kamera izni verilmedi","Микрофонға рұқсат берілмеді":"Mikrofon izni verilmedi","Камера бос емес":"Kamera meşgul","Микрофон бос емес":"Mikrofon meşgul","Камера қосылмады":"Kamera açılamadı","Микрофон қосылмады":"Mikrofon açılamadı",
"# Жобаны қорғау: «Ақылды сынып»\nҮлгі слайдтар · өз мәтініңізбен ауыстырыңыз\n---\n# Мәселе\n- Сабақ уақыты ұйымдастыруға кетеді\n- Оқушылардың белсенділігі төмен\n- Қазақ тіліндегі цифрлық құралдар аз\n---\n# Шешім\n- Бір экранда таймер, сауалнама, топқа бөлу\n- Интерфейс толығымен қазақ тілінде\n- Балабақшадан университетке дейін\n---\n# Келесі қадам\n- Екі сыныпта пилоттық сынақ\n- Мұғалімдерден пікір жинау\n---\n# Назарларыңызға рахмет!\nСұрақтарыңызды күтемін":"# Proje sunumu: \"Akıllı sınıf\"\nÖrnek slaytlar · kendi metninizle değiştirin\n---\n# Sorun\n- Ders süresi düzenlemeye gidiyor\n- Öğrencilerin katılımı düşük\n- Kazakça dijital araçlar az\n---\n# Çözüm\n- Tek ekranda zamanlayıcı, anket, gruplara ayırma\n- Arayüz tamamen Kazakça\n- Anaokulundan üniversiteye kadar\n---\n# Sonraki adım\n- İki sınıfta pilot uygulama\n- Öğretmenlerden görüş toplama\n---\n# İlginiz için teşekkürler!\nSorularınızı bekliyorum"};
[["Камера","камераны","Камерады","Kamera","kameraya","Kamerayı"],["Микрофон","микрофонды","Микрофонды","Mikrofon","mikrofona","Mikrofonu"]].forEach(function(m){
 T["iТақта қазір басқа сайттың ішіндегі алдын ала қарау терезесінде ашылған, ол "+m[1]+" мүлдем бермейді. iTakta.kz сайтында браузер бірден рұқсат сұрайды: бір рет немесе әрдайым рұқсат беруді өзіңіз таңдайсыз."]="iTakta şu anda başka bir sitenin önizleme penceresinde açık ve bu pencere "+m[4]+" hiç izin vermiyor. iTakta.kz sitesinde tarayıcı hemen izin ister: bir kez mi yoksa her zaman mı izin vereceğinizi siz seçersiniz.";
 T["Мекенжай жолындағы 🔒 белгішесін басып, «"+m[0]+" → Рұқсат беру» таңдаңыз, сосын «Қайта көру» басыңыз."]="Adres çubuğundaki 🔒 simgesine tıklayın, \""+m[3]+" → İzin ver\"i seçin, ardından \"Tekrar dene\"ye tıklayın.";
 T[m[2]+" басқа бағдарлама (Zoom, Teams т.б.) қолданып тұр. Оны жауып, «Қайта көру» басыңыз."]=m[5]+" başka bir program (Zoom, Teams vb.) kullanıyor. O programı kapatıp \"Tekrar dene\"ye tıklayın."});
var HG="«Үй – Қонақ» түрі 2 топқа арналған. Топ қоссаңыз, «Ұпайлар» түріне ауысады.";
X[HG]=["Вид «Хозяева – Гости» рассчитан на 2 команды. Если добавить команду, он сменится на «Очки».","The \"Home – Away\" type is for 2 teams. If you add a team, it switches to \"Scores\".","\"Ev sahibi – Misafir\" türü 2 takım içindir. Takım eklerseniz \"Puanlar\" türüne geçer."];
/* Біріктіру: әр жазба [ru, en, tr] болады */
var D=window.ITK_DICT=window.ITK_DICT||{},TR=window.ITK_DICT_TR||{},k,e,t;
function br(s){return typeof s==='string'?s.split('iТақта').join('iTakta'):s}
for(k in D){e=D[k];if(!Array.isArray(e))continue;t=T[k]!=null?T[k]:TR[e[1]]!=null?TR[e[1]]:e[1];
 D[k]=[br(e[0]).replace(/Смотреть снова»/g,'Попробовать снова»'),br(e[1]).replace(/"Watch again"/g,'"Try again"').replace(/“Go Pro”/g,'"Upgrade to Pro"').replace(/"Present" makes/g,'"Show" makes'),br(t)];
 if(/^. әрпі$/.test(k))D[k][2]=k.charAt(0)+' harfi'}
for(k in X){e=X[k];D[k]=[e[0],e[1],e[2]||(D[k]&&D[k][2])||e[1]]}
/* Саны мен атауы бар сөйлемдер. ru(n,…) орысша жалғауды таңдайды. */
function ru(n,a,b,c){n=+n;var x=n%10,y=n%100;return n+' '+(x===1&&y!==11?a:x>=2&&x<=4&&(y<12||y>14)?b:c)}
function en(n,a,b){return n+' '+(+n===1?a:b||a+'s')}
var P=window.ITK_PAT=[];
function p(re,f){P.push([new RegExp('^'+re+'$'),f])}
p('([+−-]?)(\\d+) (минут|секунд)',function(m){var n=m[2],k=m[3]==='минут';return[m[1]+(k?ru(n,'минута','минуты','минут'):ru(n,'секунда','секунды','секунд')),m[1]+en(n,k?'minute':'second'),m[1]+n+(k?' dakika':' saniye')]});
p('(\\d+)-белгі',function(m){return['Круг '+m[1],'Lap '+m[1],'Tur '+m[1]]});
p('(\\d+)-топ',function(m){return['Группа '+m[1],'Group '+m[1],'Grup '+m[1]]});
p('(\\d+)-нұсқа',function(m){return['Вариант '+m[1],'Option '+m[1],'Seçenek '+m[1]]});
p('(\\d+)-слайд',function(m){return['Слайд '+m[1],'Slide '+m[1],'Slayt '+m[1]]});
p('(\\d+)-жауап',function(m){return['Ответ '+m[1],'Answer '+m[1],'Cevap '+m[1]]});
p('(\\d+)-экран',function(m){return['Экран '+m[1],'Screen '+m[1],'Ekran '+m[1]]});
p('([A-Z]) нұсқасы',function(m){return['Вариант '+m[1],'Option '+m[1],m[1]+' seçeneği']});
p('(.{1,40}) бейнесі',function(m){return['Видео '+m[1],m[1]+' video',m[1]+' videosu']});
p('((?:\\d+ есім )?· )(\\d+) қалды',function(m){var a=m[1].match(/\d+/);a=a&&+a[0];return[(a==null?'':ru(a,'имя','имени','имён')+' ')+'· осталось: '+m[2],(a==null?'':en(a,'name')+' ')+'· '+m[2]+' left',(a==null?'':a+' isim ')+'· '+m[2]+' kaldı']});
function wd(n,w,f){return w?ru(n,'рабочий день','рабочих дня','рабочих дней'):ru(n,'день','дня','дней')}
p('(\\d+) (жұмыс )?күн қалды',function(m){var n=m[1];return[(n%10===1&&n%100!==11?'Остался ':'Осталось ')+wd(n,m[2]),en(n,(m[2]?'working ':'')+'day')+' left',n+(m[2]?' iş günü':' gün')+' kaldı']});
p('(жұмыс )?күн қалды · (\\d+) (\\S+)',function(m,L){var a=L(m[3]);return[(m[1]?'рабочих дней':'дней')+' осталось · '+m[2]+' '+a,(m[1]?'working ':'')+'days left · '+m[2]+' '+a,(m[1]?'iş günü':'gün')+' kaldı · '+m[2]+' '+a]});
p('Әр топта шамамен (\\d+) адам болады\\.',function(m){return['В каждой группе примерно '+m[1]+' чел.','About '+en(m[1],'person','people')+' in each group.','Her grupta yaklaşık '+m[1]+' kişi olur.']});
p('(\\d+) / (\\d+) экран жасалуда…',function(m){return['Создаётся экран '+m[1]+' из '+m[2]+'…','Creating screen '+m[1]+' of '+m[2]+'…','Ekran oluşturuluyor: '+m[1]+' / '+m[2]+'…']});
p('(\\d+) / (\\d+) слайд өңделуде…',function(m){return['Обрабатывается слайд '+m[1]+' из '+m[2]+'…','Processing slide '+m[1]+' of '+m[2]+'…','Slayt işleniyor: '+m[1]+' / '+m[2]+'…']});
p('(\\d+) фон · әр (\\d+) (мин|сек) сайын ауысады',function(m){var s=m[3]==='сек';return[ru(m[1],'фон','фона','фонов')+' · смена каждые '+m[2]+' '+m[3],en(m[1],'background')+' · changes every '+m[2]+' '+(s?'sec':'min'),m[1]+' arka plan · her '+m[2]+' '+(s?'sn':'dk')+' değişir']});
p('Pro сынақ \\((\\d+) күн қалды\\)',function(m){return['Пробный Pro (осталось '+ru(m[1],'день','дня','дней')+')','Pro trial ('+en(m[1],'day')+' left)','Pro deneme ('+m[1]+' gün kaldı)']});
p('Pro сынақ · (\\d+) күн қалды',function(m){return['Пробный Pro · осталось '+ru(m[1],'день','дня','дней'),'Pro trial · '+en(m[1],'day')+' left','Pro deneme · '+m[1]+' gün kaldı']});
p('Тегін сынақ: (\\d+) күн қалды',function(m){return['Пробный период: осталось '+ru(m[1],'день','дня','дней'),'Free trial: '+en(m[1],'day')+' left','Ücretsiz deneme: '+m[1]+' gün kaldı']});
function dt(s,L){return s.replace(/[а-яәғқңөұүһі]+/g,function(x){return L(x)})}
p('Сынақ мерзімі (.+?) күні аяқталды\\. Қазір тегін нұсқаны қолданып жүрсіз\\.',function(m,L){var d=dt(m[1],L);return['Пробный период закончился '+d+'. Сейчас вы пользуетесь бесплатной версией.','The trial period ended on '+d+'. You are now using the free version.','Deneme süresi '+d+' tarihinde sona erdi. Şu anda ücretsiz sürümü kullanıyorsunuz.']});
p('Pro белсенді: (.+?) дейін',function(m,L){var d=dt(m[1],L);return['Pro активен до '+d,'Pro is active until '+d,'Pro etkin, bitiş: '+d]});
p('Сақтық көшірмеде (\\d+) тақта бар\\. Қазіргі деректердің орнына қоямыз ба\\?',function(m){return['В резервной копии '+ru(m[1],'доска','доски','досок')+'. Заменить текущие данные?','The backup contains '+en(m[1],'board')+'. Replace the current data?','Yedekte '+m[1]+' tahta var. Mevcut verilerin yerine konsun mu?']});
p('([\\s\\S]+) \\(көшірме\\)',function(m,L){var a=L(m[1]);return[a+' (копия)',a+' (copy)',a+' (kopya)']});
p('«([\\s\\S]+)» тақтасын жоямыз ба\\? Оны 30 күн ішінде «Жақында жойылғандар» бөлімінен қайтаруға болады\\.',function(m,L){var a=L(m[1]);return['Удалить доску «'+a+'»? В течение 30 дней её можно вернуть из раздела «Недавно удалённые».','Delete the board "'+a+'"? You can restore it from "Recently deleted" within 30 days.','"'+a+'" tahtası silinsin mi? 30 gün içinde "Son silinenler" bölümünden geri getirebilirsiniz.']});
p('«([\\s\\S]+)» папкасын жоямыз ба\\? Ішіндегі тақталар сақталады\\.',function(m){return['Удалить папку «'+m[1]+'»? Доски в ней сохранятся.','Delete the folder "'+m[1]+'"? Its boards will be kept.','"'+m[1]+'" klasörü silinsin mi? İçindeki tahtalar korunur.']});
p('«([\\s\\S]+)» тізімін жоямыз ба\\?',function(m){return['Удалить список «'+m[1]+'»?','Delete the list "'+m[1]+'"?','"'+m[1]+'" listesi silinsin mi?']});
p('«([\\s\\S]+)» тізімін жою',function(m){return['Удалить список «'+m[1]+'»','Delete the list "'+m[1]+'"','"'+m[1]+'" listesini sil']});
p('(\\d+)-экраннан · ([\\s\\S]+)',function(m,L,X){var d=X(m[2]);return['с экрана '+m[1]+' · '+d,'from screen '+m[1]+' · '+d,m[1]+'. ekrandan · '+d]});
p('Сілтеме ұзындығы (\\d+) КБ — кейбір мессенджерлер оны қысқартып жіберуі мүмкін\\. Файлмен бөлісуді ұсынамыз\\.',function(m){return['Длина ссылки '+m[1]+' КБ. Некоторые мессенджеры могут её обрезать, поэтому лучше поделиться файлом.','The link is '+m[1]+' KB long. Some messengers may cut it off, so we recommend sharing a file.','Bağlantının uzunluğu '+m[1]+' KB. Bazı mesajlaşma uygulamaları onu kısaltabilir, bu yüzden dosyayla paylaşmanızı öneririz.']});
p('Сілтеме дайын \\((\\d+) КБ\\)\\. Оны ашқан адам тақтаның көшірмесін алады, сіздің тақтаңыз өзгермейді\\.',function(m){return['Ссылка готова ('+m[1]+' КБ). Открывший её получит копию доски, ваша доска не изменится.','The link is ready ('+m[1]+' KB). Whoever opens it gets a copy of the board; your board will not change.','Bağlantı hazır ('+m[1]+' KB). Açan kişi tahtanın bir kopyasını alır, sizin tahtanız değişmez.']});
p('— (\\d+) экран\\. Қалай ашамыз\\?',function(m){return['— '+ru(m[1],'экран','экрана','экранов')+'. Как открыть?','— '+en(m[1],'screen')+'. How would you like to open it?','— '+m[1]+' ekran. Nasıl açılsın?']});
p('(\\d+) экран соңына қосылды',function(m){return[ru(m[1],'экран добавлен','экрана добавлено','экранов добавлено')+' в конец',en(m[1],'screen')+' added at the end',m[1]+' ekran sona eklendi']});
p('⏰ (\\d+:\\d+) · ([\\s\\S]*?) ?— (?:(\\d+) сағ )?(\\d+) мин (\\d+) сек',function(m,L){var a='⏰ '+m[1]+' · '+L(m[2])+' — ',h=m[3];return[a+(h?h+' ч ':'')+m[4]+' мин '+m[5]+' сек',a+(h?h+' h ':'')+m[4]+' min '+m[5]+' sec',a+(h?h+' sa ':'')+m[4]+' dk '+m[5]+' sn']});
[['тізімі сақталды','Список «$» сохранён','List "$" saved','"$" listesi kaydedildi'],['тізімі қойылды','Выбран список «$»','List "$" applied','"$" listesi uygulandı'],['папкасы жасалды','Папка «$» создана','Folder "$" created','"$" klasörü oluşturuldu'],['папкасы жасалды, тақта сонда сақталды','Папка «$» создана, доска сохранена в ней','Folder "$" created, the board is saved there','"$" klasörü oluşturuldu, tahta oraya kaydedildi'],['папкасы жойылды','Папка «$» удалена','Folder "$" deleted','"$" klasörü silindi'],['папкасына жылжытылды','Перемещено в папку «$»','Moved to the folder "$"','"$" klasörüne taşındı'],['көшірмесі жасалды','Создана копия «$»','Copy of "$" created','"$" kopyalandı'],['деңгейіне бейімделді','Применён уровень «$»','Level "$" applied','"$" seviyesi uygulandı'],['қосылды','Добавлено: «$»','"$" added','"$" eklendi'],['жойылды','Удалено: «$»','"$" deleted','"$" silindi'],['қалпына келтірілді','Восстановлено: «$»','"$" restored','"$" geri yüklendi']].forEach(function(q){p('«([\\s\\S]+)» '+q[0],function(m,L){var a=L(m[1]);return[1,2,3].map(function(i){return q[i].split('$').join(a)})})});
p('Барлық (\\d+) құрал',function(m){return['Все '+ru(m[1],'инструмент','инструмента','инструментов'),'All '+en(m[1],'tool'),m[1]+' aracın tümü']});
p('(\\d+) (мин|сағ|күн) бұрын',function(m){var n=m[1],k=m[2];return k==='күн'?[ru(n,'день','дня','дней')+' назад',en(n,'day')+' ago',n+' gün önce']:k==='сағ'?[n+' ч назад',n+' h ago',n+' saat önce']:[n+' мин назад',n+' min ago',n+' dk önce']});
p('(\\d+) слайд',function(m){return[ru(m[1],'слайд','слайда','слайдов'),en(m[1],'slide'),m[1]+' slayt']});
p('([+−-]?\\d+) ұпай',function(m){return[ru(m[1],'очко','очка','очков'),en(m[1],'point'),m[1]+' puan']});
})();
