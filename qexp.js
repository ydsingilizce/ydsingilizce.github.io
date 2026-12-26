/* Soru açıklamaları: her testin 15 satırı, soru sırasıyla. açıklama|cümlenin Türkçesi · {kısayol} QKUR'daki kurala, *yıldız* arası İngilizceye karşılık gelir. Soru değişirse satırı da değiştir. */
window.QKUR={
"bythepast":"*By the time* + V2, ana cümlede *had V3* ya da *had been V-ing* ister: o an geldiğinde öbür eylem çoktan olmuş ya da bir süredir sürüyordu.",
"bythefut":"*By the time* + geniş zaman geleceği anlatır. O ana kadar bitmiş olacak eylem *will have V3* ile kurulur.",
"byfut":"*By* + gelecekteki bir tarih, o ana kadar tamamlanmış olacak eylemi gösterir: *will have V3*.",
"since":"*Since* + geçmişteki bir an, eylemin o zamandan beri sürdüğünü anlatır. Ana cümlede *have/has V3* ya da *have/has been V-ing* gelir, V2 gelmez.",
"pastperf":"Geçmişteki iki olaydan önce olan *had V3*, sonra olan V2 ile verilir.",
"now":"Konuşma anında olan eylem *am/is/are V-ing* ile anlatılır.",
"gercek":"Bilimsel gerçekler ve değişmeyen durumlar geniş zamanla (V1/V1+s) anlatılır.",
"futcont":"Gelecekte belli bir anda sürüyor olacak eylem *will be V-ing* ile kurulur.",
"pastcont":"Geçmişte sürmekte olan eylem *was/were V-ing*, onu kesen kısa olay V2 ile anlatılır.",
"perf":"Ne zaman olduğu söylenmeyen, sonucu ya da etkisi bugüne ulaşan eylem *have/has V3* ile anlatılır.",
"hardly":"*Hardly / Scarcely ... when* ve *No sooner ... than* \"-r -mez\" demektir. Olumsuz sözcük başta olduğu için yardımcı fiil öznenin önüne geçer: *Hardly had* + özne + V3.",
"devrik":"Olumsuz ya da kısıtlayan bir ifade cümlenin başına gelince ana cümle devrik olur: yardımcı fiil + özne + fiil.",
"firsttime":"*It is the first time that ...* kalıbından sonra *have/has V3* gelir.",
"futpv":"Gelecekteki bir ana kadar ne kadar süredir sürüyor olacağını anlatan eylem *will have been V-ing* ile kurulur.",
"mustpast":"*must have V3* geçmişle ilgili güçlü çıkarımdır: ipucuna bakıp \"kesin öyle olmuştur\" deriz.",
"cantpast":"*can't have V3* geçmişle ilgili olumsuz çıkarımdır: \"yapmış olamaz\". Dayanağı cümlede verilir.",
"cantnow":"*can't* + V1 şu anla ilgili \"olamaz\" çıkarımıdır. Olumsuz çıkarımda *mustn't* kullanılmaz, o yasak bildirir.",
"should":"*should* öğüt ve beklenti bildirir.",
"shouldpast":"*should have V3* ve *ought to have V3*, yapılması gerekip de yapılmamış bir şeyi anlatır.",
"neednt":"*needn't have V3* yapılmış ama gerekmediği sonradan anlaşılmış bir işi anlatır: \"boşuna yapmışsın\".",
"mustnt":"*mustn't* yasak bildirir. *Needn't* ve *don't have to* ise \"gerek yok\" demektir, ikisi karıştırılmamalı.",
"noneed":"*needn't* ve *don't have to* \"gerek yok, zorunda değil\" demektir. *Mustn't* ise yasak bildirir, ikisi karıştırılmamalı.",
"hadto":"Geçmişteki zorunluluk *had to* ile anlatılır, *must* geçmiş için kullanılmaz.",
"could":"Geçmişte sahip olunan genel bir yetenek *could* + V1 ile anlatılır.",
"might":"*may, might* ve *could* + V1 olasılık bildirir: \"olabilir\".",
"maypast":"*may have V3* ve *might have V3* geçmişle ilgili kesin olmayan bir olasılıktır: \"yapmış olabilir\".",
"couldpast":"*could have V3* geçmişte mümkün olup da gerçekleşmemiş bir şeyi anlatır: \"yapabilirdi ama yapmadı\".",
"usedto":"*used to* + V1 geçmişte alışkanlık olan ya da uzun süre doğru olup artık sürmeyen durumu anlatır.",
"rather":"*would rather* + başka bir özne + V2, o kişinin ne yapmasını istediğimizi anlatır. Olay geçmişte kalmışsa *had V3* gelir.",
"aswell":"*might as well* + V1, daha iyi bir seçenek olmadığında \"... -sek de olur\" demektir.",
"subj":"*Essential, important, insist, recommend, demand* gibi sözcüklerden sonraki *that* cümlesinde fiil yalın kalır, özne tekil olsa da *-s* almaz.",
"requ":"*be required to* kural ya da yasa gereği zorunluluk bildirir.",
"hadbetter":"*had better* + V1 güçlü bir öğüttür: \"... -se iyi olur\".",
"edilgen":"Özne işi yapan değil, işten etkilenen şeydir. Bu yüzden fiil edilgen olur: *be* + V3.",
"saidto":"*be thought / believed / said / reported to* kalıbında, eylem önceden olmuşsa *to have V3* gelir. Edilgen anlamdaysa *to have been V3* olur.",
"itis":"*It is said / believed / expected that ...* \"... olduğu söyleniyor, bekleniyor\" demektir. Söyleyen kişi belirtilmez, bu yüzden fiil edilgendir.",
"yaptir":"*have* ya da *get* + nesne + V3, bir işi başkasına yaptırmak demektir.",
"beingv3":"*Like, hate, deny, object to* gibi *-ing* isteyen yapılardan sonra edilgen anlam *being V3* ile verilir.",
"if0":"Her zaman geçerli olan sonuçlarda iki bölümde de geniş zaman kullanılır (0. tip koşul).",
"if1":"Gerçekleşebilecek bir koşulda *if* bölümü geniş zaman, ana cümle *will* + V1 olur (1. tip). *If* bölümüne *will* gelmez.",
"if2":"Şu an için gerçek dışı ya da hayalî bir koşulda *if* bölümü V2, ana cümle *would* + V1 olur (2. tip).",
"if3":"Geçmişte gerçekleşmemiş bir koşulda *if* bölümü *had V3*, ana cümle *would have V3* olur (3. tip).",
"mixb":"Koşul geçmişte, sonuç bugündeyse karışık tip kullanılır: *if* bölümü *had V3*, ana cümle *would* + V1.",
"devrikif":"*If* düşünce yardımcı fiil öne geçer: *Had* + özne + V3, *Were* + özne, *Should* + özne + V1.",
"wish":"*I wish* ve *if only* gerçek dışı bir istek bildirir: bugün için V2, geçmiş için *had V3* gelir.",
"hightime":"*It's (high) time* + özne + V2 \"artık ... -menin zamanı geldi\" demektir. Biçim geçmiş, anlam şimdidir.",
"butfor":"*But for* ve *without* burada \"olmasaydı\" demektir ve *if* bölümünün yerini tutar.",
"kosulgz":"Koşul bildiren *unless, provided that, as long as, in case* gibi bağlaçlardan sonra gelecek anlamı geniş zamanla verilir, *will* gelmez.",
"whose":"*Whose* sahiplik bildirir (\"onun, -in\") ve hemen arkasından bir isim gelir. İnsan için de eşya için de kullanılır.",
"where":"Yer bildiren bir isimden sonra, boşluğun arkasındaki cümlecik tamsa *where* (= *in which*) gelir.",
"prepw":"Edattan sonra insan için *whom*, eşya ve kavram için *which* gelir. *That, who* ve *what* bu yerde kullanılmaz.",
"virgul":"Virgülle ayrılan ek bilgi cümleciğinde *that* kullanılmaz.",
"whichcum":"Virgülden sonra gelip önceki cümlenin tamamından söz eden zamir *which* olur: \"bu da ...\".",
"whoO":"Boşluktan sonra hemen fiil geliyorsa özne eksiktir. İnsan için özne yerinde *who* kullanılır, *whom* nesne yerine geçer.",
"quantof":"*All of, most of, many of, some of* gibi sözlerden sonra insan için *whom*, eşya için *which* gelir. *Them* gelseydi iki ayrı cümle olurdu ve virgül yetmezdi.",
"reason":"*Reason* sözcüğünden sonra *why* ya da aynı anlamdaki *for which* gelir.",
"nwhat":"*What* \"... şey\" demektir. Arkasındaki cümlede özne ya da nesne eksiktir ve *what* onun yerini tutar.",
"nthat":"*That* yalnız bağlar, arkasından eksiksiz bir cümle gelir: \"... -dığı, -mesi\". Ortada soru ya da belirsizlik yoktur.",
"nwhether":"*Whether* \"... olup olmadığı\" demektir ve belirsizlik bildirir. Aynı anlamdaki *if* cümle başında, edattan sonra ve *to V1* önünde kullanılmaz.",
"nappos":"*Fact, evidence, assumption, idea* gibi isimlerin ne olduğunu açıklayan cümlecik *that* ile başlar ve eksiksizdir.",
"althrule":"*Although* ve *even though* \"... -e rağmen\" demektir ve arkasından cümle gelir. Aynı anlamdaki *despite* ise isim ya da *V-ing* alır.",
"despite":"*Despite* ve *in spite of* \"... -e rağmen\" demektir, arkasından isim ya da *V-ing* gelir. Cümle gelseydi *although* gerekirdi.",
"whereas":"*Whereas* ve *while* iki durumu karşılaştırır: \"... iken, oysa\".",
"becauseof":"*Because of, due to* ve *owing to* neden bildirir ve arkasından isim gelir. Cümle gelseydi *because* gerekirdi.",
"sothat":"*So that* + özne + *can / could / will* amaç bildirir: \"... -sin diye\".",
"inorderto":"*In order to* ve *so as to* + V1 amaç bildirir: \"... -mek için\".",
"however":"*However, nevertheless, nonetheless* ve *even so* iki cümle arasında zıtlık kurar: \"yine de, ancak\".",
"therefore":"*Therefore, consequently* ve *as a result* ilk cümlenin sonucunu verir: \"bu yüzden\".",
"unless":"*Unless* \"... -mezse, -medikçe\" demektir ve olumsuz koşul bildirir.",
"incase":"*In case* \"... -ebilir diye, ne olur ne olmaz\" demektir ve önlem bildirir.",
"notonly":"*Not only* başa gelince cümle devrik olur, arkadan *but also* gelir: \"yalnızca ... değil, aynı zamanda\".",
"sosuch":"*So* + sıfat + *that* ile *such (a)* + sıfat + isim + *that* \"o kadar ... ki\" demektir.",
"vving":"*Avoid, enjoy, consider, suggest, deny, admit, mind, involve* gibi fiillerden sonra gelen fiil *V-ing* olur.",
"vto":"*Decide, hope, plan, promise, manage* gibi fiillerden sonra gelen fiil *to V1* olur.",
"kisito":"*Encourage, advise, require, ask* gibi fiillerde kalıp, fiil + kişi + *to V1* biçimindedir.",
"preping":"Edattan (*in, at, of, for, from, about*) sonra gelen fiil *V-ing* olur.",
"toprep":"*Look forward to, be used to, object to, be committed to* içindeki *to* bir edattır, bu yüzden arkasından *V-ing* gelir.",
"let":"*Let* ve *make* + kişi + yalın fiil kullanılır: \"izin vermek\" ve \"yaptırmak\". Araya *to* girmez.",
"stop":"*Stop V-ing* \"bir şeyi bırakmak\", *stop to V1* ise \"bir şey yapmak için durmak\" demektir.",
"remember":"*Remember V-ing* \"yaptığını hatırlamak\", *remember to V1* ise \"yapmayı unutmamak\" demektir.",
"nouse":"*It's no use, there is no point in, be worth* ve *can't help* kalıplarından sonra *V-ing* gelir.",
"thethe":"*The* + karşılaştırma ..., *the* + karşılaştırma ... \"ne kadar ... o kadar\" demektir. İki yanda da *the* ve karşılaştırma biçimi bulunur.",
"sayi":"*Many, few, a few, fewer* sayılabilen çoğul isimlerle; *much, little, a little, less* sayılamayan isimlerle kullanılır.",
"asas":"*As* + sıfat + *as* \"... kadar\" demektir ve arada sıfat yalın kalır.",
"super":"Bir grubun içindeki en üstün olan *the* + en üstünlük biçimiyle (*-est* ya da *most*) anlatılır.",
"compmuch":"Karşılaştırma biçimini *much, far, a lot* ve *considerably* güçlendirir. *Very* yalnız yalın sıfatın önüne gelir.",
"numberof":"*The number of* \"... sayısı\" demektir ve tekil fiil ister. *A number of* ise \"birkaç, çeşitli\" demektir ve çoğul fiil ister.",
"each":"*Each, every one of, neither of* ve *not a single one of* tekil sayılır ve tekil fiil ister.",
"hardlyany":"*Hardly* zaten olumsuz anlam taşır, bu yüzden arkasından *any* gelir: *hardly any* \"neredeyse hiç\".",
"thatthose":"Karşılaştırmada aynı ismi yinelememek için tekil isim yerine *that*, çoğul isim yerine *those* kullanılır."
};
window.QEXP={
"tenses-t1":`{bythepast} İki gündür süren bir bekleyiş olduğu için sürekli biçim seçilir.|Kurtarma ekibi vardığında hayatta kalanlar neredeyse iki gündür soğukta bekliyordu.
{since}|Bilim insanları 2000'lerin başından beri mikroplastiklerin insan sağlığı üzerindeki etkilerini inceliyor.
*In the 18th century* geçmişte kalmış bir zamandır, bu yüzden iki fiil de V2 olur. Aşılar geliştirilen şey olduğu için ilk fiil edilgendir: *were developed*.|18. yüzyılda ilk aşılar geliştirildiğinde birçok kişi onlara güvenmedi.
{byfut}|BM tahminlerine göre dünya nüfusu 2050 yılına kadar yaklaşık on milyara ulaşmış olacak.
{pastperf} Kazı, tapınak bulunana kadar yıllarca sürdüğü için *had been excavating* gelir.|Arkeologlar ana tapınağı nihayet bulmadan önce antik kenti yıllarca kazmıştı.
*Before* + V2 ile verilen olaydan önce olup biten durum *had V3* ile anlatılır. Taşınma geçmişte olduğu için *has lived* olmaz.|İstanbul'a taşınmadan önce on yıl Londra'da yaşamıştı.
{now} *Look!* sözcüğü olayın şu anda gözümüzün önünde olduğunu gösterir.|Bak! Şiddetli yağmur yüzünden nehir yükseliyor.
{gercek}|Su 0 santigrat derecede donar.
{futcont} *This time next week* bunun en sık görülen ipucudur.|Gelecek hafta bu saatlerde Antalya'da bir plajda uzanıyor olacağız.
{since} Değişim bugüne kadar sürdüğü için *has changed* gelir.|İnternetin icadından bu yana iletişim kurma biçimimiz çarpıcı biçimde değişti.
{pastcont} *While* genellikle süren eylemin başında durur.|Bilim insanları numuneleri incelerken elektrik aniden kesildi.
*In 1923* gibi belli bir geçmiş tarih V2 ister. Cümlenin ikinci yarısındaki *has welcomed* ise *since then* ile bugüne uzanır.|Müze 1923'te açıldı ve o zamandan beri milyonlarca ziyaretçiyi ağırladı.
{perf} *Three times* gibi bugüne kadarki sayı bildiren ifadeler de bu zamanı ister.|Bu kitabı üç kez okudum ve hâlâ büyüleyici buluyorum.
{byfut} *By the end of this year* de böyle bir sınırdır.|Şirket bu yılın sonuna kadar 500'den fazla yeni çalışan işe almış olacak.
{pastperf} Tren, ben istasyona varmadan önce kalkmış: *had already left*.|İstasyona vardığımda tren çoktan kalkmıştı, bu yüzden bir sonrakini bir saat beklemek zorunda kaldım.`,
"tenses-t2":`*Over the past few decades* bugüne kadar uzanan bir süredir, *have risen* ister. Bilim insanlarının bunu neye bağladığı ise genel bir durumdur: geniş zaman *attribute*.|Son birkaç on yılda ortalama küresel sıcaklıklar istikrarlı biçimde arttı; bilim insanlarının çoğu bu eğilimi insan faaliyetlerine bağlıyor.
*In 1492* geçmişte belli bir tarihtir, ilk fiil V2 olur. Yerlilerin oradaki yaşamı bundan önce başlayıp o ana kadar sürmüştür: *had been living*.|Kolomb 1492'de Amerika kıtasına ulaştığında yerli halklar binlerce yıldır orada yaşıyordu.
{bythefut}|Yeni düzenlemeler yürürlüğe girene kadar birçok küçük işletme çoktan kapanmış olacak.
*Last year* bulunma olayını geçmişe bağlar: *was discovered*. Manastırda saklanması ondan önceki yüzyılları kapsadığı için *had been kept* gelir. İki fiil de edilgendir.|Yüzyıllarca bir manastırda saklanmış olan eski el yazması geçen yıl bir tarihçi ekibi tarafından keşfedildi.
{since}|Salgın başladığından beri uzaktan çalışma, birçok sektörde geçici bir çözümden kalıcı bir özelliğe dönüştü.
Araştırma, para kesilene kadar sürüyordu. Kesilme V2 (*brought*), ondan önce süren eylem *had been examining* ile verilir.|Ani bir kaynak eksikliği projeyi durma noktasına getirene kadar araştırmacılar ilacın uzun vadeli etkilerini inceliyordu.
{firsttime} Türkçede geçmiş zamanla söylenmesi V2'yi düşündürür, tuzak budur.|Bu görevde bir kadın astronot ilk kez uzay yürüyüşü yaptı.
{hardly}|Deneye daha yeni başlamışlardı ki donanım arızalanmaya başladı.
{futpv} *In 2030* ile *for exactly fifty years* birlikte bu zamanı gösterir.|2030'da şirket bu pazarda tam elli yıldır faaliyet gösteriyor olacak.
*For the last ten years* bugüne kadar süren bir eylemi anlatır: *have/has been V-ing*. Eğilimin sürmesi beklendiği için eylem bitmemiştir, V2 olmaz.|Kentin nüfusu son on yıldır hızla artıyor ve uzmanlar bu eğilimin sürmesini bekliyor.
{hardly}|Sonuçları yayımlar yayımlamaz bilim insanları ciddi bir hata yaptıklarını fark ettiler.
*Are finding* olayın şu sıralar sürdüğünü gösterir. Onunla birlikte ilerleyen değişim de *is slowing down* ile anlatılır.|Ekonomi yavaşladıkça gittikçe daha çok insan geçinmekte zorlanıyor.
Matbaanın icadı geçmişteki sınırdır, ondan önce olan *had been copied* ile verilir. Kitaplar çoğaltılan şey olduğu için fiil edilgendir. Sonucu anlatan ikinci fiil V2'dir.|Matbaanın icadına kadar kitaplar elle çoğaltılıyordu, bu da onları son derece pahalı kılıyordu.
Patlama geçmişte olmuş (*erupted*), uyku hâli ondan önceki 300 yılı kapsıyor: *had been*.|300 yılı aşkın süredir uykuda olan yanardağ geçen ay aniden patladı.
{bythefut} Cümledeki *next year* geleceği gösterir.|Gelecek yıl emekli olduğunda Dr. Aksoy kırk yılı aşkın süredir üniversitede ders vermiş olacak.`,
"tenses-t3":`{since} Yönetimi devralma anı V2 (*took*), o günden beri olan değişiklikler *has undergone* ile verilir.|Yeni müdür yönetimi devraldığından beri şirket birkaç büyük değişiklik geçirdi.
{byfut} *Hope* geniş zamanda olsa da umut edilen şey gelecekte tamamlanacaktır.|Bilim insanları, bu on yılın sonuna kadar virüse karşı güvenilir bir aşı geliştirmiş olacaklarını umuyor.
{pastcont} Mühendisler inceleyen kişiler olduğu için fiil etkendir, *had been inspected* olmaz.|Mühendisler köprüyü incelerken temellerinde ciddi çatlaklar keşfettiler.
{since} Fabrikaların açıldığı an V2, bugüne kadar süren artış *has been growing* ile anlatılır.|Yeni fabrikalar açıldığından beri kentin nüfusu hızla artıyor.
{pastperf} *Long before* hangi olayın daha eski olduğunu söylüyor: önce mağarada yaşadılar, sonra çiftlikler ortaya çıktı.|Arkeologlar, bölgede ilk çiftlikler ortaya çıkmadan çok önce insanların mağarada yaşamış olduğuna inanıyor.
*Every year* tekrarlanan bir eylemi gösterir: *visit*. Kentin kuruluşu geçmişte kalmıştır ve kent kurulan şey olduğu için edilgendir: *was founded*.|Her yıl milyonlarca turist, MÖ 4. yüzyılda kurulan antik kenti ziyaret ediyor.
{pastperf} Kırk dakika süren bekleyiş için sürekli biçim *had been waiting* kullanılır.|Nihayet geldiğinde otobüsü neredeyse kırk dakikadır bekliyordum.
*Until next spring* ve *this summer* geleceği gösterir, bu yüzden iki bölüm de *will* ile kurulur.|Müze gelecek bahara kadar yenileme nedeniyle kapalı olacak, bu yüzden bu yaz onu ziyaret edemeyeceğiz.
*Over the last ten years* bugüne uzanan bir süredir ve *have/has V3* ister. Özne *the number* olduğu için fiil tekildir.|Son on yılda evden çalışan insanların sayısı önemli ölçüde arttı.
{hardly}|Evden çıkar çıkmaz kar yağmaya başladı.
*For three years* ve *still* işin sürdüğünü gösterir: *have been studying*. Sonuçlar da bugüne kadar çıkmamıştır: *haven't published*.|Araştırmacılar üç yıldır ilacın etkilerini inceliyor ve hâlâ nihai sonuçları yayımlamadılar.
{futcont} *This time tomorrow* bunun ipucudur.|Yarın bu saatlerde astronotlar uzay istasyonuna doğru yolculuk ediyor olacak.
{pastperf} Bileti evde unutma, istasyona varmadan önce olmuştur.|İstasyona vardığımda biletimi evde bıraktığımı fark ettim.
*Since 1900* bugüne uzanan değişimi *have risen* ile anlatır. Şu anda sürmekte olan hızlanma ise *is getting* ile verilir.|Küresel deniz seviyeleri 1900'den beri yaklaşık 20 santimetre yükseldi ve yükselme giderek hızlanıyor.
*Usually* alışkanlığı gösterir: geniş zaman. *But this year* ise sonucu bugünü etkileyen bir gelişmedir ve rapor ertelenen şeydir: *has been delayed*.|Şirket yıllık raporunu genellikle mart ayında yayımlar ama bu yıl rapor mayısa ertelendi.`,
"tenses-t4":`{devrik} *Not until* + zaman "ancak ...-de" demektir. Geçmiş olduğu için *did* + özne + V1 gelir.|Bilim insanları mikropların birçok hastalığa yol açtığını ancak 19. yüzyılda fark etti.
{pastperf} *In 1947* bulunma anını belirler, yüzyıllarca gizli kalmaları ondan öncedir. *Lie* fiilinin üçüncü hâli *lain*'dir.|Eski el yazmaları, 1947'de bir çiftçi onları bir mağarada bulmadan önce yüzyıllarca gizli kalmıştı.
{bythepast} Sağ kalanlar götürülen kişiler olduğu için fiil edilgendir: *had been taken*.|Kurtarma ekipleri vardığında sağ kalanların çoğu çoktan yakındaki köylere götürülmüştü.
{hardly} Yasa ilan edilen şey olduğu için edilgen biçim gerekir: *had the law been announced*.|Yeni yasa ilan edilir edilmez binlerce kişi protesto için sokaklara döküldü.
*For years* ve *so far* bugüne kadar uzanır. Süren tahmin *have been predicting*, bugünkü sonuç *have proved* ile verilir.|Ekonomistler yıllardır enflasyonun düşeceğini öngörüyor ama şimdiye kadar tahminleri yanlış çıktı.
{byfut} Bunun gelecekteki sonucu da *will put* ile verilir.|2050 yılına kadar dünya nüfusu yaklaşık on milyara ulaşmış olacak, bu da gıda kaynakları üzerinde çok büyük baskı oluşturacak.
{pastperf} *For decades* yangından önceki boş kalma süresini anlatır.|On yıllardır boş duran kale dün gece aniden alev aldı.
{pastperf} *I was sure* geçmişte, adamı görmek ondan da öncedir. Buradaki *before* "daha önce" demektir.|Adamı daha önce bir yerde gördüğümden emindim ama nerede olduğunu hatırlayamadım.
{since}|Sanayi çağının başlangıcından bu yana insanlar atmosfere çok büyük miktarda karbondioksit saldı.
Kaza geçmişteki andır. Sürüş ondan önce başlayıp o ana kadar on dört saatten fazla sürmüştür: *had been driving*.|Kaza sırasında sürücü on dört saatten fazla süredir ara vermeden araç kullanıyordu.
{hardly}|Uçak kalkar kalkmaz pilot teknik bir sorun bildirdi.
*Next month* gelecekte bir sınırdır ve o gün kırk yıl dolacaktır: *will have been*. Şu anda süren hazırlık *are organising* ile verilir.|Gelecek ay annemle babam kırk yıldır evli olacak, bu yüzden onlar için büyük bir parti düzenliyoruz.
{pastperf} Yaşadıkları milyonlarca yıl, yok olmalarından öncedir.|Adada milyonlarca yıl yaşamış olan birçok tür, insanlar geldikten kısa süre sonra yok oldu.
Geçen yıl hibeyi aldığında (*received*) araştırma zaten sürüyordu: *had been conducting*.|Profesör geçen yıl büyük bir hibe aldığında iklim tarihi üzerine araştırmasını zaten yürütüyordu.
{devrik} Başta *Only after ...* olduğu için ana cümle *did the scientists announce* olur. Kontrol daha önce bitmiştir ve edilgendir: *had been checked*.|Bilim insanları keşiflerini ancak sonuçlar dikkatle kontrol edildikten sonra açıkladı.`,
"tenses-t5":`*Long before* ile verilen olay V2 ve edilgendir (*was invented*), ondan da önce olan *had passed down* ile anlatılır.|Yazı icat edilmeden çok önce insanlar hikâyeleri sözlü gelenek yoluyla kuşaktan kuşağa aktarmıştı.
*Over the past century* bugüne uzanan bir süredir, bu yüzden iki fiil de *has V3* olur.|Son yüzyılda ortalama yaşam süresi çarpıcı biçimde arttı, bunun başlıca nedeni tıbbın çok büyük ilerleme kaydetmesidir.
{bythepast} Antlaşma imzalanan şey olduğu için ilk fiil edilgendir.|Antlaşma imzalandığında savaş beş milyondan fazla can almıştı.
*Had* + özne + V3, *if* düşürülmüş 3. tip koşuldur (*If the engineers had paid ...*). Ana cümle *would (not) have V3* olur.|Mühendisler erken uyarılara dikkat etmiş olsaydı baraj çökmezdi.
{firsttime}|Ülke, tarihinde ilk kez bir kadın başkan seçti.
{devrik} *Little did ... know* "hiç bilmiyorlardı" anlamındadır.|Araştırmacılar, küçük deneylerinin modern tıbbın gidişatını değiştireceğini hiç bilmiyordu.
{pastperf} Ortaya çıkış geçmişte (*emerged*), hükümetin bilmesi ondan önceki yılları kapsıyor. *Know* durum fiili olduğu için *-ing* almaz.|Belgeler nihayet kamuoyuna açıklandığında, hükümetin riskleri yıllardır bildiği ortaya çıktı.
{byfut} *By the end of the century* bu sınırdır.|Acil önlemler alınmazsa birçok kıyı kenti yüzyılın sonuna kadar sular altında kalmış olacak.
{since}|İlk akıllı telefonlar piyasaya çıktığından beri insanların iletişim kurma biçimi kökten değişti.
*In 1890* V2 ister, *since then* ise *has V3* ister. Köprü yapılan ve onarılan şey olduğu için iki fiil de edilgendir.|1890'da yapılan köprü o zamandan beri birkaç kez onarıldı ve bugün hâlâ kullanılıyor.
*Throughout the 1990s* ve *in 2001* geçmişte kapanmış zamanlardır, iki fiil de V2 olur.|Şirket 1990'lar boyunca istikrarlı biçimde büyüdü ama 2001'de kârı aniden çöktü.
{devrik} *At no time* "hiçbir zaman" demektir. İşçiler kendilerine söylenen kişiler olduğu için fiil edilgendir: *were the workers told*.|İşçilere projenin iptal edileceği hiçbir zaman söylenmedi.
*If* bölümü geniş zaman alır. *Within fifty years* gelecekte bir sınır çizdiği için ana cümlede *will have melted* gelir.|Araştırmacılar, bu eğilim sürerse buzulun elli yıl içinde tamamen erimiş olacağını ileri sürüyor.
*By the time* + geniş zaman geleceği anlatır. O güne kadar beş yıldır sürüyor olacak iş için *will have been working* gerekir.|Gelecek haziranda diplomasını aldığında hastanede beş yıldır gönüllü olarak çalışıyor olacak.
*Until recently* "yakın zamana kadar" demektir ve artık değişmiş bir varsayımı anlatır: *had assumed*.|Yakın zamana kadar bilim insanları evrenin sabit bir hızla genişlediğini varsayıyordu.`,
"modals-t1":`{mustpast} Buradaki ipucu ıslak zemindir. *Last night* geçmişi gösterir.|Zemin tamamen ıslak; dün gece şiddetli yağmur yağmış olmalı.
{neednt} Evde zaten ekmek varmış.|Bu kadar çok ekmek almana gerek yoktu; evde zaten bol bol vardı.
{cantpast} Şüpheli o sırada başka bir ülkedeymiş.|Şüpheli suçu işlemiş olamaz, çünkü o sırada başka bir ülkedeydi.
*may well* + V1 "pekâlâ -ebilir" demektir ve olasılığı güçlendirir. *Within the next decade* geleceği gösterdiği için *have V3* içeren şıklar olmaz.|Kaynak sağlanmaya devam ederse araştırmacılar önümüzdeki on yıl içinde hastalığa pekâlâ çare bulabilir.
{hadto} *In the past* bunun ipucudur.|Geçmişte insanlar, şimdi yalnızca birkaç saat uzaklıktaki kentlere ulaşmak için haftalarca yolculuk etmek zorundaydı.
{mustnt} *Strictly forbidden* yasağı açıkça söylüyor.|Burada sigara içemezsin; kesinlikle yasak.
{could}|Çocukken çok iyi yüzebiliyordum ama şimdi yüzemiyorum.
{should} Burada bitkin birine dinlenmesi öğütleniyor.|Bitkin görünüyorsun. Ara vermelisin.
{cantnow}|Şu anda evde olamaz; bir saat önce işe gitmek üzere çıktığını gördüm.
{noneed} *Optional* "isteğe bağlı" demektir.|Bu okulda öğrenciler üniforma giymek zorunda değil; isteğe bağlı.
*If* + *had V3* geçmişte gerçekleşmemiş bir koşuldur, ana cümle *would have V3* ister.|Benden isteseydin sana yardım ederdim.
*Shall I ...?* bir şey yapmayı önerirken kullanılır: "... -eyim mi?"|Pencereyi açayım mı? Burası çok sıcak.
{might} *At any moment* her an gerçekleşebilecek bir tehlikeyi gösteriyor.|Köprü her an çökebilir, bu yüzden kimsenin geçmesine izin verilmiyor.
{hadbetter} *Better* sözcüğünün önüne yalnız *had* gelir.|O öksürük için bir doktora görünsen iyi olur.
{usedto} Boşluktan sonra *to* olduğu için yalnız *used* uyar, öbürleri *to* almaz.|Gençken her hafta sonu futbol oynardı.`,
"modals-t2":`{mustpast} Dayanak, piramitlerin hassas yapısıdır.|Piramitlerin hassas yapısının gösterdiği gibi, eski Mısırlılar ileri matematik bilgisine sahip olmalıydı.
{shouldpast} Hasta götürülen kişi olduğu için fiil edilgendir.|Belirtilerin ciddiyeti göz önüne alındığında hasta hastaneye çok daha önce götürülmeliydi.
{maypast} Araştırmacılar başka nedenlere de baktığına göre kesinlik yoktur, *must* olmaz.|Deney arızalı bir sensör yüzünden başarısız olmuş olabilir ama araştırmacılar hâlâ başka nedenleri inceliyor.
*Without ...* burada "olmasaydı" anlamında gizli bir koşuldur. Geçmişte gerçekleşemeyecek olan şey *couldn't have V3* ile anlatılır.|Yerel gönüllülerin desteği olmasaydı kurtarma operasyonu bu kadar çabuk tamamlanamazdı.
{requ} *A strict rule* bu zorunluluğu gösteriyor.|Ziyaretçiler çantalarını girişte bırakmak zorundadır; bu, müzenin katı bir kuralıdır.
{neednt} Belgeler zaten çevrilmiş.|Belgeler zaten çevrilmiş olduğu için profesyonel bir çevirmen tutmamıza gerek yoktu.
*could well* + V1 "pekâlâ -ebilir" demektir, güçlü bir olasılık bildirir.|Deniz seviyesindeki yükselme, yüzyılın sonuna kadar milyonlarca insanı pekâlâ evini terk etmek zorunda bırakabilir.
Buradaki *or* "yoksa" demektir ve arkasından kötü bir sonuç gelir. Bu, güçlü bir zorunluluğu gösterir: *must*.|Adaylar formlarını son tarihten önce teslim etmelidir, yoksa başvuruları değerlendirilmeyecektir.
{mustpast} Bulunan ayak izleri güçlü bir kanıttır.|Kayıp yürüyüşçüler yanlış yola sapmış olmalı; kurtarma ekibi ayak izlerini nehrin yakınında buldu.
{should} Olumsuzu *shouldn't* "-memeli" demektir ve uzmanların görüşüne uyar.|Birçok uzman, küçük çocukların gözetimsiz akıllı telefon kullanmasına izin verilmemesi gerektiğini savunuyor.
*If* + *had V3* geçmişteki gerçek dışı koşuldur. Ana cümlede *would, could* ya da *might have V3* gelir; şıklarda yalnız *might have* vardır.|Şirket müşterilerini dinlemiş olsaydı iflastan kurtulabilirdi.
{aswell}|Trene binsek de olur; bu saatte otoyolda trafik berbat.
{rather} Toplantı zaten iptal edilmiş.|Keşke bana danışmadan toplantıyı iptal etmeseydin.
Boşluktan sonra *to be* geldiği için *to* alan bir fiil gerekir: *appear to* "gibi görünmek". *Must, should* ve *can* yalın fiil ister.|Yeni tedavi ilk denemelerde etkili görünüyor ama hâlâ daha geniş çalışmalara ihtiyaç var.
{usedto} *In medieval times* bunun ipucudur.|Orta Çağ'da birçok insan Dünya'nın evrenin merkezi olduğuna inanırdı.`,
"modals-t3":`{noneed} Hava güneşli olacağı için şemsiyeye gerek yok.|Şemsiyeni almana gerek yok; hava tahmini bütün gün güneşli olacağını söylüyor.
{mustpast} Işıkların kapalı olması ve kapıya bakılmaması bu ipucudur.|Işıklar kapalı ve kimse kapıya bakmıyor. Dışarı çıkmış olmalılar.
{mustnt} *Strictly forbidden* bunu doğruluyor.|Ziyaretçiler müzedeki tablolara dokunamaz; kesinlikle yasaktır.
{shouldpast} Gitmesi gerekiyormuş ama unutmuş.|Dün toplantıya gitmem gerekiyordu ama tamamen unuttum.
{could}|Dedem gençken nehri on dakikadan kısa sürede yüzerek geçebiliyordu.
{cantnow}|Şu anda evde olamaz; onu on dakika önce kütüphanede gördüm.
{noneed} Çoğu kendi isteğiyle giydiğine göre zorunluluk yoktur.|Bu okulda öğrenciler üniforma giymek zorunda değil ama çoğu giymeyi tercih ediyor.
{hadbetter} *Would rather* öğüt değil tercih bildirir.|Sürekli yorgun hissediyorsan bir doktora görünsen iyi olur.
{might} *I'm not sure* kesinlik olmadığını gösterir.|Anahtarların nerede olduğundan emin değilim. Arabada olabilirler.
{should} Burada beklenti anlamındadır: "hazır olması gerekir". Gecikme olasılığı kesin konuşulmadığını gösterir.|Test sonuçlarının cumaya kadar hazır olması gerekir ama bir gecikme olabilir.
{neednt} İstasyon beş dakikalık yürüme mesafesindeymiş.|Taksiye binmemize gerek yoktu; istasyon otele yalnızca beş dakikalık yürüme mesafesindeydi.
{mustnt} Sır olduğu için söylenmemesi isteniyor.|Bunu kimseye söylememelisin; bu bir sır.
{cantpast} Cevap yazmamış olması buna dayanak oluyor.|E-postayı almış olamaz, yoksa şimdiye kadar cevap yazardı.
{hadto} *In the past* bunun ipucudur.|Geçmişte insanlar yurt dışından bir mektubun gelmesi için haftalarca beklemek zorundaydı.
*would rather V1 than V1* "... -mektense ... -meyi tercih etmek" demektir. Cümledeki *than* bunun ipucudur.|O gürültülü partiye gitmektense bu gece evde kalmayı tercih ederim.`,
"modals-t4":`{mustpast} Kapı ya da pencerenin kırılmamış olması buna dayanak oluyor.|Hırsızların anahtarı olmalıydı, çünkü kırık kapı ya da pencere izi yoktu.
*If* bölümü geçmişte gerçekleşmemiş bir koşuldur. Önlenebilecekken önlenmemiş kaza *could have been V3* ile anlatılır.|Sürücü dikkat ediyor olsaydı kaza önlenebilirdi.
{noneed} Çevrimiçi de gönderilebildiğine göre elden vermek zorunlu değildir.|Adayların belgelerini elden teslim etmesi gerekmez; çevrimiçi de gönderebilirler.
*may well have been* "büyük olasılıkla öyleydi" demektir. Kurulun başkasını seçmiş olması konunun geçmişte kaldığını gösterir.|Deneyimi düşünülürse iş için en iyi aday büyük olasılıkla oydu ama kurul başka birini seçti.
{shouldpast} Önlem zamanında alınmamış ve kriz büyümüş.|Hükümet çok daha önce harekete geçmeliydi; şimdi kriz kontrolden çıktı.
*might have V3* bazen sitem bildirir: "söyleyebilirdin ama söylemedin".|Plan değişikliğini bana söyleyebilirdin; bütün öğleden sonrayı beklemekle geçirdim.
*must* + V1 şu anla ilgili güçlü çıkarımdır: "olmalı". Dayanak, mektuptaki addır.|Mektup Bay Smith'e yazılmış, yani senin için değil onun için olmalı.
{maypast} *Some scientists believe* kesin olmayan bir görüşü gösterir.|Bazı bilim insanları, gezegende sıvı su bulunduğu milyarlarca yıl önce Mars'ta yaşam var olmuş olabileceğine inanıyor.
*No matter how hard* "ne kadar ... -se de" demektir. Geçmişte bir şeyi başaramamak *couldn't* + V1 ile anlatılır.|Ne kadar uğraştıysam da onu fikrini değiştirmeye ikna edemedim.
{neednt} Sınav kolay çıkmış.|Bu kadar endişelenmene gerek yoktu; sınav oldukça kolay çıktı.
{requ} *A legal requirement* yasal zorunluluk demektir.|Çalışanlar yangın tatbikatı sırasında binayı terk etmek zorundadır; bu yasal bir zorunluluktur.
{rather} Burada genel bir istek olduğu için V2 yeterlidir.|Ders sırasında telefonunu kullanmamanı tercih ederim.
{mustpast} Belgeler silinen şey olduğu için edilgendir: *must have been deleted*.|Belgeler yanlışlıkla silinmiş olmalı; kimse onları bilerek silmezdi.
{aswell}|Taksiye binsen de olur; son otobüs bir saat önce kalktı.
{cantpast} Rapora daha bir saat önce başlamış.|Raporu şimdiden bitirmiş olamaz; daha bir saat önce başladı.`,
"modals-t5":`{couldpast} *If* bölümündeki *had waited* de bunu gösterir.|Kâşifler suyun alçalmasını bekleselerdi nehri güvenle geçebilirlerdi.
{mustpast} Hasarın büyüklüğü dayanaktır. Yangın saatlerce sürdüğü için *must have been burning* olur.|Hasarın boyutuna bakılırsa yangın, biri fark edene kadar saatlerce yanıyor olmalıydı.
{cantpast} Yapı inşa edilen şey olduğu için fiil edilgendir.|Böylesine karmaşık bir yapı tek bir kişi tarafından inşa edilmiş olamaz; bunun büyük bir ekibin işi olduğu belliydi.
{maypast} *Not conclusive* kanıtın kesin olmadığını söylüyor.|Kanıtlar kesin olmasa da hastalık kirli su yoluyla yayılmış olabilir.
{shouldpast} Cümlenin sonu riskleri değerlendirmediğini gösteriyor.|Şirket bu kadar büyük bir yatırım yapmadan önce riskleri değerlendirmeliydi; bunun yerine neredeyse her şeyini kaybetti.
{subj}|Deney başlamadan önce her katılımcının güvenlik talimatlarını okuması çok önemlidir.
*Had it not been for ...* "olmasaydı" demektir ve 3. tip koşuldur. Hastane kapatılmaya zorlanan yer olduğu için *would have been forced* gelir.|Cömert bağışlar olmasaydı hastane kapanmak zorunda kalırdı.
{mustpast} Bütün gece süren bir iş olduğu için *must have been V-ing* kullanılır.|Ne kadar yorgun göründüğüne bakılırsa bütün gece çalışıyor olmalıydı.
{neednt} Restoranda çok boş masa varmış.|Önceden yer ayırtmana gerek yoktu; bir sürü boş masa vardı.
{shouldpast} Uyarı geç kalmış.|Nedeni ne olursa olsun, yetkililer bölge sakinlerini tehlike konusunda çok daha önce uyarmalıydı.
{maypast} Bazı tarihçilerin başka düşünmesi kesinlik olmadığını gösterir. Kent yıkılan şey olduğu için fiil edilgendir.|Antik kent bir depremle yıkılmış olabilir ama bazı tarihçiler onu bir savaşın yok ettiğine inanıyor.
{subj} Rapor yayımlanan şey olduğu için *be published* gelir.|Bakan, raporun derhal yayımlanmasında ısrar etti.
*might as well have V3* geçmişteki öbür seçeneğin en az o kadar iyi olacağını anlatır: "yürüsek de olurmuş".|Yürüsek de olurmuş; otobüsü beklemekten daha çabuk olurdu.
*Without ...* "olmasaydı" anlamında gizli bir koşuldur, geçmişteki sonucu *wouldn't have V3* ile verilir.|Yerel gönüllülerin desteği olmasaydı proje bu kadar başarılı olmazdı.
{couldpast} Sonunda evde kalmayı seçmiş.|Partiye gidebilirdi ama sonunda evde kalıp ders çalışmaya karar verdi.`,
"passive-t1":`{edilgen} *Over many centuries* geçmişte kalan yapım sürecini anlatır: *was built*.|Çin Seddi, farklı hanedanlar tarafından yüzyıllar boyunca inşa edildi.
{edilgen} *Every year* geniş zaman ister: *are discovered*.|Her yıl binlerce yeni tür keşfediliyor ama çok daha fazlası hâlâ bilinmiyor.
{edilgen} *Before ... next month* gelecekte bir sınırdır, o ana kadar bitmiş olacak iş *will have been V3* ile verilir.|Makale gelecek ay yayımlanmadan önce deneyin sonuçları kontrol edilmiş olacak.
{edilgen} *At the moment* işin şu anda sürdüğünü gösterir: *is being V3*.|Şu anda onarılmakta olan köprü baharda yeniden trafiğe açılacak.
{itis} Araştırmaların bugüne kadarki sonucu söz konusu olduğu için *has been shown* gelir.|Düzenli egzersizin kalp hastalığı riskini azalttığı gösterilmiştir.
{edilgen} Genel bir durum anlatıldığı için geniş zaman kullanılır.|İngilizce dünyada birçok ülkede konuşulur.
{edilgen} *Next year* gelecek zaman ister: *will be opened*. İşi yapan *by the minister* ile ayrıca söylenmiş.|Yeni hastane gelecek yıl bakan tarafından açılacak.
{pastperf} Mektup gönderilen şey olduğu için fiil edilgendir: *had been sent*.|Mektup ben gelmeden önce gönderilmişti.
{edilgen} *Last year* geçmiş zaman ister: *were destroyed*.|Geçen yılki depremde birçok eski bina yıkıldı.
{edilgen} *Yesterday* geçmiş zaman ister: *was caught*.|Hırsız dün polis tarafından yakalandı.
{edilgen} *At the moment* işin sürdüğünü gösterir: *is being tested*.|Yeni bir aşı şu anda bilim insanları tarafından test ediliyor.
*Must, can, should* gibi kiplerden sonra edilgen biçim *be V3* olur. Belgeler imzalanan şeydir.|Belgelerin cumaya kadar imzalanması gerekiyor.
{saidto} Tablo yüzyıllar önce yapılmış olduğu için *to have been painted* gelir.|Mona Lisa'nın 1503 ile 1519 arasında yapıldığına inanılıyor.
{yaptir} Araba tamir edilen şey olduğu için *repaired* gelir.|Dün arabamı tamir ettirdim.
{edilgen} *So far* bugüne uzanır ve *have been V3* ister.|Şimdiye kadar projeye 200'den fazla kişi katıldı.`,
"passive-t2":`{edilgen} Üreten canlılar *by* ile ayrıca verilmiş. Genel bir gerçek olduğu için geniş zaman gelir.|Dünyadaki oksijenin yarısından fazlası, fitoplankton denen minik deniz canlıları tarafından üretilir.
{saidto} Kaçış, polis gelmeden önce olmuş.|Şüphelilerin polis gelmeden önce ülkeden ayrıldığı düşünülüyor.
{edilgen} Karar verilen şeydir. İncelemenin bitmesi gelecekte olacağı için *won't be made* gelir.|Bütün kanıtlar dikkatle incelenene kadar karar verilmeyecek.
{edilgen} *Over the years* bugüne uzanan bir süredir: *have been donated*.|Sergideki tabloların birçoğu yıllar içinde özel koleksiyoncular tarafından müzeye bağışlandı.
{subj} *Require* de bu gruptandır. Ürünler etiketlenen şey olduğu için *be labelled* olur.|Yeni yasa, bütün gıda ürünlerinin üzerinde içindekilerin açıkça yazmasını zorunlu kılıyor.
{itis} *Widely* "yaygın olarak" demektir.|Antik kentin çok büyük bir depremle yıkıldığına yaygın olarak inanılıyor.
{edilgen} Deprem olduğunda yapım sürüyordu: *was being built*.|Deprem vurduğunda köprü hâlâ inşa ediliyordu, bu yüzden kolayca çöktü.
{edilgen} Öğrenciler izin veren değil, kendilerine izin verilen kişilerdir: *be allowed to*.|Öğrencilerin sınav sırasında sözlük kullanmasına izin verilmiyor.
{since} Durum izlenen şey olduğu için fiil edilgendir: *has been monitored*.|Hastanın durumu ameliyattan beri yakından izleniyor.
*If* + *had V3* geçmişteki gerçek dışı koşuldur, ana cümlede *would have V3* gelir. Kalıntılar keşfedilen şey olduğu için edilgen olur: *would never have been discovered*.|Yerel çiftçiler haber vermeseydi bu kalıntılar arkeologlar tarafından asla keşfedilmezdi.
{beingv3}|Ağabeyinin ona ne yapacağını söylemesinden nefret ediyor.
*be expected to* kalıbından sonra bulgular yayımlanan şey olduğu için *to be published* gelir. *Next month* geleceği gösterdiğinden *to have been* gerekmez.|Araştırma bulgularının gelecek ay önde gelen bir dergide yayımlanması bekleniyor.
{yaptir} Hesaplar denetlenen şey olduğu için *audited* gelir.|Şirket hesaplarını bağımsız bir firmaya denetletti.
{edilgen} *So far* nedeniyle *has been spent* gelir. *Money* sayılamayan bir isimdir, fiil tekil olur.|Projeye şimdiye kadar çok para harcandı ama sonuçlar hayal kırıklığı yaratıyor.
{edilgen} Açılış mayısta olacağına göre dönüşüm şu anda sürüyor: *is being converted*.|Modern bir sanat galerisine dönüştürülmekte olan eski fabrika mayısta halka açılacak.`,
"passive-t3":`{byfut} Köprü tamamlanan şey olduğu için edilgen biçim gelir: *will have been completed*.|Yeni köprü gelecek yılın sonuna kadar tamamlanmış olacak.
{edilgen} Genel bir durum anlatıldığı için geniş zaman kullanılır.|İngilizce elliden fazla ülkede resmî dil olarak kullanılıyor.
{edilgen} *At the moment* işin sürdüğünü gösterir: *are being moved*.|Depremzedeler şu anda geçici barınaklara taşınıyor.
{edilgen} *When she arrived* geçmişi gösterir: *was welcomed*.|Ünlü şarkıcı havaalanına vardığında binlerce hayranı tarafından karşılandı.
{edilgen} Zamanı söylenmeyen, sonucu bugünü ilgilendiren bir haber olduğu için *has been passed* gelir.|Bütün kamusal alanlarda sigarayı yasaklayacak yeni bir yasa çıkarıldı.
{edilgen} *Next week* gelecek zaman ister: *will be announced*.|Anketin sonuçları gelecek hafta açıklanacak.
{saidto} Kale yüzyıllar önce yapılmış: *to have been built*.|Bu kalenin 12. yüzyılda inşa edildiğine inanılıyor.
{edilgen} Elektrik kesildiğinde ameliyat sürüyordu: *was being V3*. *Operate on* fiilindeki *on* edilgende de kalır.|Elektrik kesildiğinde hasta bir uzman ekibi tarafından ameliyat ediliyordu.
*Must, can, should* gibi kiplerden sonra edilgen biçim *be V3* olur. Telefonlar kapatılan şeydir.|Cep telefonları sınav başlamadan önce kapatılmalıdır.
{edilgen} *Every year* alışkanlık bildirir, geniş zaman gelir.|Arabamızın bakımı her yıl yakındaki bir tamirhanede yapılıyor.
{edilgen} *Call off* "iptal etmek" demektir ve konser iptal edilen şeydir.|Konser şiddetli yağmur yüzünden iptal edildi.
{itis}|Şirketin bu yıl rekor kâr açıklaması bekleniyor.
{yaptir} Mutfak boyanan şey olduğu için *painted* gelir.|Gelecek hafta mutfağımızı boyatacağız.
{pastperf} Odalar temizlenen şey olduğu için edilgen biçim gelir: *had been cleaned*.|Konuklar otele varmadan önce odalar çoktan temizlenmişti.
{edilgen} *Over the past five years* bugüne uzanır: *have been created*.|Son beş yılda bölgede binlerce yeni iş yaratıldı.`,
"passive-t4":`{pastperf} Çalınma 1990'da, bulunma geçen ay olmuş. Tablo iki işten de etkilenen şey olduğu için iki fiil de edilgendir.|1990'da çalınmış olan tablo geçen ay özel bir koleksiyonda bulundu.
{saidto} Kaçış soygundan kısa süre sonra olmuş, yani geçmişte kalmış.|Şüphelilerin soygundan kısa süre sonra ülkeden ayrıldığı düşünülüyor.
{bythepast} Bina yok edilen şey olduğu için edilgen biçim gelir: *had been destroyed*.|İtfaiyeciler vardığında binanın çoğu yok olmuştu.
{edilgen} Onaydan önce yapılması gerekecek iş *will have to be tested* ile anlatılır.|Yeni aşının onaylanmadan önce binlerce gönüllü üzerinde test edilmesi gerekecek.
{edilgen} *Are still* işin sürdüğünü gösterir, metinler de incelenen şeydir: *are being studied*.|Eski metinler hâlâ uzmanlar tarafından inceleniyor, bu yüzden anlamları henüz tam olarak anlaşılmış değil.
{beingv3} Rüşvet iddiası geçmişle ilgili olduğu için *having been bribed* kullanılır.|Bakan, petrol şirketinden rüşvet aldığını reddetti.
{itis}|İlk Olimpiyat Oyunları'nın MÖ 776'da düzenlendiği genel olarak kabul edilir.
*be to* + V1 planlanmış bir işi anlatır. Öneri görüşülen şey olduğu için *is to be discussed* olur.|Öneri bir sonraki toplantıda görüşülecek ama henüz bir karar verilmedi.
*Collapse* "çökmek" demektir, nesne almaz ve bu yüzden edilgen yapılmaz. Geçmişteki gerçek dışı koşulun sonucu *would have V3* ile verilir.|Mühendisler çatlakları zamanında fark etmeseydi köprü çökerdi.
{beingv3}|Kimse herkesin içinde eleştirilmekten hoşlanmaz.
{since} Kurallar değiştirilen şey olduğu için edilgen biçim gelir: *have been changed*.|Yarışma başladığından beri kurallar birkaç kez değiştirildi.
{yaptir} Araba tamir edilen şey olduğu için *repaired* gelir.|Kazadan sonra arabasını tamir ettirdi.
*be said to* "... olduğu söylenir" demektir. *When it was completed* geçmişi gösterdiği için *was said* gelir.|Kulenin tamamlandığında Avrupa'nın en yüksek binası olduğu söyleniyordu.
*Pay attention to* kalıbında *attention* öne alınınca fiil edilgen olur, *should* sözcüğünden sonra da *be paid* gelir.|Yaşlı insanların ihtiyaçlarına daha fazla dikkat edilmelidir.
{edilgen} *Unless* gelecekteki bir koşulu anlatır, ana cümle *will be V3* olur.|Daha fazla kaynak bulunmazsa proje rafa kaldırılacak.`,
"passive-t5":`Kuram kabul edilen ve sorgulanan şey olduğu için iki fiil de edilgendir. Kabul geçmişte kaldığı için *had been accepted*, sorgulanması *now* ile bugüne bağlı olduğu için *has been challenged* gelir.|On yıllardır yaygın olarak kabul edilen kuram, artık uzay teleskobundan gelen yeni kanıtlarla sorgulanıyor.
{saidto} Belgeler saklanan şeydir: *to have been hidden*.|Belgelerin, sonunda arşivde bulunmadan önce yıllarca saklandığına inanılıyor.
Geçmişle ilgili "yapılamazdı" anlamı *could not have V3* ile verilir. Yatırım yapılan şey olduğu için *could not have been made* olur.|Böylesine büyük bir yatırım yönetim kurulunun onayı olmadan yapılamazdı.
{saidto} *Prove effective* burada "etkili çıkmak" anlamında etken bir fiildir, bu yüzden *to have proved* yeterlidir.|Aşının vakaların yüzde 90'ından fazlasında etkili olduğu bildiriliyor.
{devrik} Veriler doğrulanan şeydir ve bu iş yayımdan önce bitmiş olmalıdır: *have been verified*.|Sonuçlar ancak veriler bağımsız uzmanlarca doğrulandıktan sonra yayımlanacak.
*Were it not for ...* "olmasa" anlamında devrik bir koşuldur. Olay geçmişte kaldığı ve el yazmaları kaybedilen şey olduğu için *would have been lost* gelir.|Orta Çağ keşişlerinin çabaları olmasa eski el yazmalarının birçoğu kaybolup giderdi.
{subj} Köprü kapatılan şey olduğu için *be closed* gelir.|Mühendisler, güvenlik kontrolleri için köprünün derhal kapatılmasını önerdi.
{edilgen} *Little* burada "çok az şey" anlamında öznedir. *At that time* geçmişi gösterdiği için *was known* gelir.|O dönemde yeni ilacın uzun vadeli etkileri hakkında çok az şey biliniyordu.
*Having been V3*, daha önce olmuş edilgen bir eylemi kısaca anlatır. Kent yangınla yok edilen şeydir.|Üç kez yangınla yok olan kent, her seferinde halkı tarafından yeniden kuruldu.
*be expected to* kalıbında, belirtilen ana kadar bitmiş olacak iş *to have been V3* ile verilir. *By the end of the week* bunun ipucudur.|Görüşmelerin hafta sonuna kadar tamamlanmış olması bekleniyor.
*It was not until ... that* "ancak ...-de" demektir ve *that* sözcüğünden sonra düz sıra gelir. DNA'nın yapısı keşfedilen şeydir: *was discovered*.|DNA'nın yapısı ancak 1950'lerde keşfedildi.
{beingv3} *Object to* içindeki *to* bir edattır, arkasından *-ing* gelir.|Şüpheli, avukatı yanında olmadan sorgulanmaya itiraz etti.
*could have V3* geçmişte yapılabilecekken yapılmamış işi anlatır. *Far more* yapılan şey olduğu için *could have been done* olur.|Hükümet daha erken harekete geçseydi hava kirliliğini azaltmak için çok daha fazlası yapılabilirdi.
*be due to* + V1 planlanmış bir zamanı bildirir. Sonuçlar yayımlanan şey olduğu için *to be published* gelir.|Sonuçları gelecek ay yayımlanacak olan araştırma, uyku ve bellek üzerine odaklanıyor.
{edilgen} *By 2030* geleceği gösterir, *by electricity* ise gücü neyin sağladığını söyler: *will be powered*.|2030'a kadar Avrupa yollarındaki otomobillerin çoğu elektrikle çalışacak.`,
"if-t1":`{mixb} *Decades ago* ile *today* bunu gösteriyor.|Hükümetler on yıllar önce yenilenebilir enerjiye daha fazla yatırım yapmış olsaydı bugün bu kadar ciddi bir iklim kriziyle karşı karşıya olmazdık.
{if0} Su ısıtılan şey olduğu için fiil edilgendir: *is heated*.|Su deniz seviyesinde 100 santigrat dereceye kadar ısıtılırsa kaynar.
*Unless* "... -mezse" demektir. Gelecek anlamı için arkasından geniş zaman gelir (*improves*), ana cümle *will* + V1 olur.|Kent toplu taşıma sistemini geliştirmezse trafik sorunları daha da kötüleşecek.
{if2} *If I were you* "yerinde olsam" kalıbıdır, bu koşulda her özneyle *were* kullanılır.|Yerinde olsam bursa son tarihten önce başvururdum.
{if3} Proje tamamlanan şey olduğu için edilgendir: *would have been completed*.|Ekip gerekli kaynağı almış olsaydı proje zamanında tamamlanırdı.
{if1}|Yarın yağmur yağarsa pikniği iptal edeceğiz.
{if2}|Daha çok boş vaktim olsaydı yeni bir dil öğrenirdim.
{if3}|Daha çok çalışmış olsaydı sınavı geçerdi.
{devrikif} Boşluktan sonra yalın fiil (*need*) geldiği için yalnız *Should* uyar.|Yardıma ihtiyacın olursa lütfen beni ara.
*Had I known*, *If I had known* demektir. Geçmişte gerçekleşmemiş koşulun sonucu *would have V3* ile verilir.|Toplantıdan haberim olsaydı katılırdım.
{kosulgz}|Hava iyi olduğu sürece uçak zamanında kalkacak.
{wish} Bugünkü bir istek olduğu için *had* gelir.|Keşke dünyayı gezmek için daha çok param olsa.
{if0}|Maviyle sarıyı karıştırırsan yeşil elde edersin.
*Were I ...*, *If I were ...* demektir. Şu an için gerçek dışı koşulun sonucu *would* + V1 ile verilir.|Senin yerinde olsam iş teklifini kabul ederdim.
{if3}|Daha erken çıkmış olsaydı otobüsü kaçırmazdı.`,
"if-t2":`*Had the government acted*, *If the government had acted* demektir. Kriz geçmişte kaldığı için sonuç *would not have been* olur.|Hükümet daha erken harekete geçseydi 2008 ekonomik krizi bu kadar ağır olmazdı.
{if3}|Bilim insanları bu kadar hızlı bir aşı geliştirmemiş olsaydı milyonlarca insan daha ölürdü.
*Should* + özne + V1, *if* yerine geçen devrik bir koşuldur: "... -ecek olursa". Özne tekil olsa da fiil yalın kalır.|Hava daha da kötüleşecek olursa keşif gezisi ertelenecek.
{kosulgz} Kaynak sağlanan şey olduğu için fiil edilgendir: *is provided*.|Daha fazla kaynak sağlanmazsa araştırma programı iptal edilmek zorunda kalacak.
{mixb} *When I was younger* ile *now* bunu gösteriyor. İlk *had* yardımcı fiil, ikincisi *have* fiilinin üçüncü hâlidir.|Daha gençken yurt dışında okuma fırsatım olmuş olsaydı İngilizcem şimdi çok daha iyi olurdu.
{butfor} Doktorun müdahalesi geçmişte kaldığı için *would have died* gelir.|Doktorun hızlı tepkisi olmasaydı hasta ölürdü.
*Supposing* "diyelim ki" demektir ve *if* gibi çalışır. Ana cümledeki *would* hayalî bir durumu gösterdiği için V2 gelir.|Diyelim ki piyangoyu kazandın, parayla ne yapardın?
{wish} Pasaportu evde bırakma geçmişte kalmıştır.|Keşke pasaportumu evde bırakmasaydım; şimdi uçağa binemiyorum.
{kosulgz}|Talimatlara dikkatle uyduğun sürece makineyi kullanmak tamamen güvenlidir.
*Were it not for ...* "olmasa" demektir. Şu anla ilgili gerçek dışı bir koşul olduğu için ana cümle *could* + V1 olur.|İnternet olmasa birçok küçük işletme başka ülkelerdeki müşterilere ulaşamazdı.
{if1}|Hasta tedaviye yanıt vermezse doktorlar farklı bir ilaç deneyecek.
{hightime}|İklim değişikliğine karşı ciddi adım atmamızın zamanı geldi.
{if1} *By 2100* sonucun gelecekte olduğunu gösteriyor.|Buzullar şu anki hızla erimeye devam ederse birçok kıyı kenti 2100'e kadar sular altında kalacak.
{if3} Konuşmacılar kendilerine süre verilen kişiler olduğu için fiil edilgendir: *had been given*.|Konuşmacılara hazırlanmaları için daha çok zaman verilmiş olsaydı toplantı başarılı olurdu.
{rather} *From the beginning* geçmişte kalan bir olaydan söz edildiğini gösterir.|Keşke bana gerçeği en baştan söyleseydin.`,
"if-t3":`{if0}|Buzu ısıtırsan erir.
{if2} Ana cümledeki *would be* bunun ipucudur.|Hükümet toplu taşımaya daha fazla yatırım yapsa yollarda daha az araba olurdu.
{if2}|Daha çok zamanım olsa bir dil daha öğrenirdim.
{if3} Süren bir eylem olduğu için *if* bölümü burada *had been using* ile kurulmuş.|Sürücü telefonunu kullanıyor olmasaydı kaza olmazdı.
*Unless* "... -mezse" demektir. Olumsuzluk zaten içinde olduğu için *don't* ile kullanılmaz, gelecek anlamı için de geniş zaman gelir.|Şimdi çıkmazsan treni kaçıracaksın.
{if2} Gerçek dışı koşulda her özneyle *were* kullanılabilir.|Zengin olsam deniz kenarında bir ev alırdım.
{if3}|Talimatları okumuş olsaydı makineyi bozmazdı.
{kosulgz}|Altıya kadar geri getirdiğin sürece arabamı ödünç alabilirsin.
{if2} *If I were you* "yerinde olsam" kalıbıdır.|Yerinde olsam o iş teklifini kabul ederdim.
{if2} Ana cümledeki *would be* bunun ipucudur.|İnsanlar daha az et yese çevre üzerindeki baskı daha az olurdu.
{if1} Ana cümle emir de olabilir: *call me*.|Herhangi bir sorun yaşarsan beni hemen ara.
{wish} Bugünkü bir istek olduğu için *knew* gelir.|Keşke piyano çalmayı bilsem.
{mixb} *Now* sonucun bugünde olduğunu gösterir.|Uçağı kaçırmamış olsalardı şimdi Paris'te olurlardı.
{kosulgz}|Hava iyi olursa maç cumartesi günü yapılacak.
{if2}|Sokakta bir cüzdan bulsan ne yapardın?`,
"if-t4":`*Had I known*, *If I had known* demektir. Geçmişte gerçekleşmemiş koşulun sonucu *would have V3* ile verilir.|Trafikten haberim olsaydı daha erken çıkardım.
{if3} *By now* "şimdiye kadar" demektir ve olup bitmiş bir sonucu gösterir.|Şirket yeni teknolojiye yatırım yapmamış olsaydı şimdiye kadar batmış olurdu.
*Should you need ...* "ihtiyacınız olursa" anlamında devrik bir koşuldur. *Please* sözcüğünden sonra emir biçimi gelir: *do not hesitate*.|Daha fazla bilgiye ihtiyacınız olursa bizimle iletişime geçmekten çekinmeyin.
*Were* + özne + *to V1*, gerçekleşmesi pek beklenmeyen bir koşuldur: "... -ecek olsa". Ana cümle *would* + V1 olur.|Hükümet vergileri yeniden artıracak olsa birçok küçük işletme kapanırdı.
{butfor} *Last week* geçmişi gösterdiği için *would have made* gelir.|Geçen haftaki tavsiyen olmasaydı yanlış kararı verirdim.
{wish} *When I was younger* geçmişi gösterir.|Keşke gençken annemle babamın öğüdünü dinleseydim!
*Supposing* "diyelim ki" demektir ve *if* gibi çalışır. Ana cümledeki *would* hayalî bir durumu gösterdiği için V2 gelir.|Diyelim ki görüşmeler yine başarısız oldu, iki taraf bundan sonra ne yapardı?
{if2}|Daha dikkatli olsa raporlarında bu kadar çok hata yapmazdı.
*Even if* "... -se bile" demektir. Ana cümledeki *won't* gerçek bir olasılığı gösterdiği için bu bölüme geniş zaman gelir.|Şimdi çıksan bile filmin başına yetişemezsin.
{if3}|Eski Romalılar bu kadar iyi yollar yapmamış olsaydı imparatorlukları bu kadar büyüyemezdi.
{rather} Burada henüz olmamış bir şey istendiği için V2 yeterlidir.|Planlarımızdan henüz kimseye söz etmemeni tercih ederim.
{hightime}|Sigarayı bırakmanın zamanı geldi de geçiyor; sağlığın kötüleşiyor.
*Otherwise* "yoksa" demektir ve "sulamazsan" koşulunun yerine geçer. Gerçek bir olasılık olduğu için *will* + V1 gelir.|Yoksa bitkiler bu sıcakta ölür. Onları düzenli sula.
{mixb} *Last year* ile *now* bunu gösteriyor.|Geçen yıl daha çok çalışmış olsaydı şimdi üniversitede olurdu.
*In case* "... -ebilir diye, ne olur ne olmaz" demektir. Gelecek anlamı taşısa da arkasından geniş zaman gelir.|Dükkân kapalı olabilir diye pazardan biraz ekmek al.`,
"if-t5":`*Had it not been for ...* "olmasaydı" demektir. Olay geçmişte kaldığı için ana cümle *would not have V3* olur.|Matbaa icat edilmemiş olsaydı bilgi Avrupa'da bu kadar hızlı yayılmazdı.
*Were it not for ...* "olmasa" demektir ve bugünle ilgilidir, bu yüzden ana cümle *would* + V1 olur.|Uluslararası bağışçıların desteği olmasa hastane çalışamazdı.
{mixb} *Today* sonucun bugünde olduğunu gösterir, süren durum *would be V-ing* ile verilir.|Ozon tabakası uluslararası anlaşmalarla korunmamış olsaydı bugün milyonlarca insan daha cilt kanserinden muzdarip olurdu.
*Should* + özne + V1, "... -ecek olursa" anlamında devrik bir koşuldur. *Next month* geleceği gösterir: *will go*.|Görüşmeler başarısız olursa işçiler gelecek ay greve gidecek.
Koşul genel bir durumdur (deneyimli biri değil: *were*), sonuç ise geçmişte kalmıştır (*last year*). Bu yüzden *if* bölümü V2, ana cümle *would have V3* olur.|Daha deneyimli bir yönetici olsa geçen yıl bu kadar pahalıya mal olan bir hata yapmazdı.
{devrik} *Only if* başa gelince ana cümle *will he be allowed* olur.|Hastanın eve gitmesine ancak tedaviye iyi yanıt verirse izin verilecek.
*Whether or not* "... -se de -mese de" demektir ve gelecek anlamı için geniş zaman alır. Öneri kabul edilen şey olduğu için fiil edilgendir.|Öneri kabul edilse de edilmese de kurul haziranda yeniden toplanacak.
{butfor} *Today* bugünü gösterdiği için *would be* gelir.|Antibiyotikler bulunmamış olsaydı birçok yaygın enfeksiyon bugün hâlâ ölümcül olurdu.
{wish} *In the past* geçmişi gösterir.|Keşke hükümet geçmişte toplu taşımaya daha fazla para yatırmış olsaydı.
*Had* + özne + V3, *if* düşürülmüş 3. tip koşuldur. Hayatlar kurtarılan şey olduğu için *could have been saved* gelir.|Uyarı ciddiye alınmış olsaydı binlerce hayat kurtarılabilirdi.
{byfut} *If* bölümü geniş zamandadır, sonuç 2100 yılına kadar tamamlanmış olacaktır.|İklim değişikliği şu anki hızıyla sürerse birçok tür 2100'e kadar yok olmuş olacak.
*Assuming that* "varsayarsak" demektir. Rakamların doğruluğu bugünkü bir durum olduğu için geniş zaman gelir.|Rakamların doğru olduğunu varsayarsak şirket geçen yıl kâr etti.
{kosulgz} Koşullar karşılanan şey olduğu için fiil edilgendir: *are met*.|Bütün koşullar karşılanırsa kredi bir hafta içinde onaylanacak.
*If it hadn't been for ...* "olmasaydı" demektir. Ana cümledeki *would never have taken place* olayın geçmişte kaldığını gösterir.|Gönüllüler olmasaydı festival asla gerçekleşmezdi.
*As if* + V2 gerçek olmayan bir benzetme kurar: "biliyormuş gibi". Cümlenin sonu cevabı bilmediğini söylüyor.|Bilim insanı cevabı biliyormuş gibi davrandı ama aslında yalnızca tahmin ediyordu.`,
"relative-t1":`{whose} Burada "onun araştırması" anlamı var.|Radyoaktivite üzerine araştırması bilimi değiştiren Marie Curie, Nobel Ödülü kazanan ilk kadındı.
{where} *I grew up* tam bir cümledir.|Büyüdüğüm şehir tanınmayacak kadar değişti.
{virgul} Aşı eşya olduğu ve cümleciğin öznesi yerinde durduğu için *which* gelir.|Bir yıldan kısa sürede geliştirilen aşı milyonlarca hayat kurtardı.
Fiilin kalıbı *award sth to sb* olduğu için "bilim insanlarına" anlamı *to whom* ile verilir. Edattan sonra insan için *whom* gelir.|Kurulun ödülü verdiği bilim insanları on yıllardır birlikte çalışıyor.
{prepw} Edattan sonra *when* ve *where* da gelmez.|Piramitlerin yapıldığı dönem hâlâ bir araştırma konusudur.
Kitap eşya olduğu ve *lent* fiilinin nesnesi yerinde durduğu için *which* (ya da *that*) gelir.|Bana ödünç verdiğin kitap çok ilginçti.
{whoO}|Yan evde oturan kadın ünlü bir yazar.
{where} *I was born* tam bir cümledir.|Burası doğduğum ev.
Zaman bildiren bir isimden sonra, cümlecik tamsa *when* (= *on which*) gelir. *We first met* tam bir cümledir.|İlk tanıştığımız günü hatırlıyor musun?
{quantof}|Hepsi sınavı geçen öğrenciler birlikte kutlama yaptı.
{reason}|Şirketten ayrılma nedeni hâlâ bilinmiyor.
{prepw}|Telefonda konuştuğum adam çok yardımcı oldu.
{whichcum}|Bütün sınavlarını geçti, bu da herkesi şaşırttı.
{whose} Burada "şirketin ürünleri" anlamı var.|Ürünleri dünya çapında satılan şirket 1990'da kuruldu.
{whoO} *Anyone* da insan bildirir.|Geziye katılmak isteyen herkes cumaya kadar kaydolmalı.`,
"relative-t2":`{whose} Burada "kentin kalıntıları" anlamı var.|Kalıntıları 19. yüzyılda keşfedilen antik Truva kenti bugün bir UNESCO Dünya Mirası Alanı'dır.
*Take part in* "-e katılmak" demektir. Fiilin edatı olan *in* öne alınır ve eşya için *which* gelir: *in which*.|40.000'den fazla gönüllünün katıldığı aşı denemesi tarihin en büyüğüydü.
{whose} Burada "ilaçların etkisi" anlamı var.|Antibiyotikler, aşırı kullanım yüzünden etkisi azalan ilaçlardır.
{quantof}|Çoğu alanında uzman olan kurul üyeleri öneriyi onayladı.
{whose} Burada "sorunun çözümü" anlamı var.|Küresel ısınma, çözümü uluslararası iş birliği gerektiren bir sorundur.
{whose} Burada "profesörün kitabı" anlamı var.|Kitabını okuduğum profesör yarın ders veriyor.
"O dönemde" anlamı *during which* (= *when*) ile verilir. Boşluktan sonraki cümlecik tam olduğu için tek başına *which* ya da *that* olmaz.|Sanayi Devrimi'nin gerçekleştiği dönem çok büyük toplumsal değişimlere tanık oldu.
*The extent to which* "ne ölçüde" demektir ve kalıp olarak öğrenilmelidir. Edattan sonra *that* ve *what* gelmez.|İklim değişikliğinin tarımı ne ölçüde etkileyeceğini çok az insan anlıyor.
{prepw} Burada "raporun başlıca bulguları" anlamı var.|Başlıca bulguları dün yayımlanan rapor tartışmaya yol açtı.
{whoO}|En zor problemi çözen tek öğrenci oydu.
{prepw}|Burası penisilinin ilk kez keşfedildiği laboratuvar.
{whose} Burada "ülkelerin ekonomileri" anlamı var.|Ekonomileri büyük ölçüde turizme bağlı olan ülkeler salgında en çok zarar gördü.
{whose} Burada "onun buluşları" anlamı var.|Buluşları modern bilimi değiştiren Marie Curie, radyasyonun etkileri yüzünden öldü.
{prepw} *The speed at which* "ne hızla" demektir.|Virüsün yayılma hızı uzmanları bile şaşırttı.
{reason}|İnsanların yabancı dil öğrenmeyi seçmesinin birçok nedeni var.`,
"relative-t3":`{prepw}|Başvurumu gönderdiğim profesör aynı gün yanıt verdi.
{where} Köy, çocukluğun geçtiği yerdir.|Büyükannemle büyükbabamın çocukluğunu geçirdiği köyü ziyaret ettik.
{whose} Burada "adamın arabası" anlamı var.|Arabası çalınan adam polisi aradı.
Zaman bildiren bir isimden sonra, cümlecik tamsa *when* (= *on which*) gelir. *We first met* tam bir cümledir.|İlk tanıştığımız günü asla unutmayacağım.
Kitap eşya olduğu ve *lent* fiilinin nesnesi yerinde durduğu için *that* (ya da *which*) gelir. Virgül olmadığından *that* kullanılabilir.|Bana ödünç verdiğin kitap gerçekten ilginçti.
{virgul} Paris burada *is* fiilinin öznesidir, bu yüzden *where* de olmaz.|Fransa'nın başkenti olan Paris milyonlarca turist çekiyor.
{quantof}|Şirket, birçoğu evden çalışan 200 mühendis istihdam ediyor.
{reason}|Yüksek kiralar, birçok gencin şehir merkezinden ayrılmasının başlıca nedenidir.
{whoO}|Yeni türü keşfeden bilim insanı yalnızca 25 yaşındaydı.
{whichcum}|Bana bir hediye verdi, bu çok nazik bir davranıştı.
Cümleciğin sonunda *at* edatı kaldığı için "orada" anlamını o verir ve *which* gelir. *Where* gelseydi *at* olmazdı.|Kaldığımız otel çok rahattı.
{whoO}|Ahmet'le konuşan kızı tanıyor musun?
{whose} Burada "şirketin genel merkezi" anlamı var.|Genel merkezi İstanbul'da olan şirket 3.000 kişi çalıştırıyor.
*The best, the only, the first* gibi sözlerden sonra eşya için *that* kullanılır. *What* kendinden önce isim almaz.|Bu şimdiye kadar izlediğim en iyi film.
Yer için "orada" anlamı *in which* (= *where*) ile verilir. *I grew up* tam bir cümle olduğundan tek başına *which* olmaz.|Büyüdüğüm kasaba çok değişti.`,
"relative-t4":`{prepw} "Kentin kalıntıları" anlamı *whose ruins* ile de, *the ruins of which* ile de verilir.|Kalıntıları 1920'de keşfedilen antik kent her yıl binlerce ziyaretçi çekiyor.
Gen eşya olduğu ve cümleciğin öznesi yerinde durduğu için *that* (ya da *which*) gelir. *What* kendinden önce isim almaz.|Bilim insanları, insanları kalp hastalığından koruyabilecek bir gen buldu.
{whose} Burada "profesörün araştırması" anlamı var.|Araştırması iklim değişikliğine odaklanan profesöre bir ödül verildi.
{prepw} Edattan sonra *when* ve *where* da gelmez.|Piramitlerin yapıldığı dönem Eski Krallık olarak bilinir.
{quantof}|Çoğu üniversite öğrencisi olan gönüllülerin birçoğu ücretsiz çalıştı.
*The extent to which* "ne ölçüde" demektir. *To* bu kalıbın parçasıdır, tek başına *which* ya da *that* yetmez.|İklimin ne ölçüde değiştiği kaygı verici.
{prepw} *The rate at which* "ne hızla" demektir.|Türlerin yok olma hızı biyologları kaygılandırıyor.
{whoO} *Anyone* da insan bildirir.|Konferansa katılmak isteyen herkes önceden kaydolmalıdır.
{whichcum}|Direksiyon sınavında kaldı, bu da kimseyi şaşırtmadı.
{where} *The earthquake struck* tam bir cümledir.|Depremin vurduğu köy hâlâ yeniden inşa ediliyor.
Fiilin kalıbı *give sth to sb* olduğu için "hastalara" anlamı *to whom* ile verilir. Hastalar insan olduğu için *to which* olmaz.|Yeni ilacın verildiği hastalar daha hızlı iyileşti.
Kurul adayı seçmiş, yani aday *chose* fiilinin nesnesidir. İnsan için nesne yerinde *whom* kullanılır.|Kurulun sonunda seçtiği adayın çok az deneyimi vardı.
"O yöntemle" anlamı *by which* ile verilir. *He solved the problem* tam bir cümle olduğu için tek başına *which* olmaz.|Problemi çözme yöntemi çok yaratıcıydı.
{reason}|Birçok insanın küçük kasabalarda yaşamayı tercih etmesinin nedenleri bunlar.
{prepw} Burada "çalışmanın sonuçları" anlamı var.|Sonuçları geçen hafta yayımlanan çalışma, önceki kuramlara karşı çıkıyor.`,
"relative-t5":`*Spend time on sth* "bir şeye zaman harcamak" demektir. Fiilin edatı *on* öne alınır: *on which*.|Yazarın üzerinde on yıldan fazla çalıştığı roman nihayet 1925'te yayımlandı.
"Devrimin etkileri" anlamı *the effects of which* ile verilir. *Its effects* gelseydi iki ayrı cümle olurdu ve virgül yetmezdi.|Etkileri dünya ekonomisini değiştiren Sanayi Devrimi İngiltere'de başladı.
*The extent to which* "ne ölçüde" demektir ve kalıp olarak öğrenilmelidir. Edattan sonra *that* ve *what* gelmez.|İnsanların çevreyi ne ölçüde değiştirdiği daha önce görülmemiş düzeyde.
{quantof}|Birçoğu dünyanın başka hiçbir yerinde bulunmayan çeşitli türler adada yaşıyor.
{quantof}|Araştırmacılar 500 gençle görüştü; bunların yaklaşık yarısı günde beş saatten fazlasını internette geçirdiğini söyledi.
Kuram eşya olduğu ve *accept* fiilinin nesnesi yerinde durduğu için *that* (ya da *which*) gelir. *What* kendinden önce isim almaz.|Bugün bilim insanlarının çoğunun kabul ettiği kuram, ilk ortaya atıldığında reddedilmişti.
{prepw} *The ease with which* "ne kadar kolay" demektir.|Çocukların dilleri ne kadar kolay öğrendiği dilbilimcileri uzun zamandır büyülüyor.
{whose} *Who's* ise *who is* demektir, karıştırılmamalı.|Evrim kuramı biyolojiyi dönüştüren Darwin dünyayı dolaştı.
{prepw} *Under ... circumstances* "... koşullarda" demektir, buradaki *under* o kalıptan gelir.|Anlaşmanın hangi koşullarda imzalandığı belirsizliğini koruyor.
Etkenler eşya olduğu ve cümleciğin öznesi yerinde durduğu için *that* (ya da *which*) gelir. *What* kendinden önce isim almaz.|Bir kişinin sağlığını belirleyen birçok etken vardır, genetik bunlardan yalnızca biridir.
{prepw} *At the age of* kalıbındaki *at* burada öne alınmış.|Çocukların okula başlama yaşı ülkeden ülkeye değişir.
{quantof}|Bir kısmı on yıllarca gizlenmiş olan belgeler savaşla ilgili gerçeği ortaya çıkardı.
Yer için "orada" anlamı *in which* (= *where*) ile verilir. Cümlecik tam olduğu için tek başına *which* ya da *that* olmaz.|Virüsün ortaya çıktığına inanılan bölge burası.
Etken anlamlı cümlecik *V-ing* ile kısaltılır: *which illustrate* yerine *illustrating*. *Which* sözcüğünden sonra ise çekimli fiil gerekir.|Müze, eski Mısır'daki günlük yaşamı gösteren nesneler sergiliyor.
*The first, the last, the only* gibi sözlerden sonra cümlecik *to V1* ile kısaltılır: "... -en ilk kişi".|Everest'in zirvesine oksijensiz ulaşan ilk kişi Reinhold Messner'di.`,
"noun-t1":`Boşluktan sonraki cümle tam olduğu için *what* ve *which* olmaz. Belirsiz olan şey yok oluşun nedenidir: *why*.|Dinozorların neden bu kadar aniden yok olduğu hâlâ belirsiz.
{nthat} Cümlecik burada *was suggested* fiilinin öznesidir.|Evrenin genişlediği ilk kez Edwin Hubble'ın gözlemleriyle ileri sürüldü.
{nwhether} *Find out* cevabı henüz bilinmeyen bir soruyu gösterir.|Araştırmacılar yeni ilacın ciddi yan etkileri olup olmadığını bulmaya çalışıyor.
{nwhat} Burada *know* fiilinin nesnesi eksiktir.|Eski Mısır hakkında bildiklerimiz büyük ölçüde yazılı kayıtlardan ve mezarlardan gelir.
{nappos}|Birçok gencin ev almaya gücünün yetmemesi ekonomistleri kaygılandırıyor.
{nwhether} Cümledeki *or not* bunun en açık ipucudur.|Partiye gelip gelmeyeceğini bilmiyorum.
Sorulan şey bir yerdir: *where*. Dolaylı soruda düz sıra kullanılır: *the nearest bank is*.|Bana en yakın bankanın nerede olduğunu söyleyebilir misiniz?
{nwhat} Burada *said* fiilinin nesnesi eksiktir.|Söylediği şey odadaki herkesi şaşırttı.
{nthat} *It is important that ...* "... -mesi önemlidir" kalıbıdır.|Herkesin zamanında gelmesi önemli.
{nwhat} Burada *caused* fiilinin öznesi eksiktir.|Polis yangına neyin yol açtığını araştırıyor.
*I wonder* "acaba" demektir ve evet/hayır sorusu ister: *if* ya da *whether*. Boşluktan sonraki cümle tam olduğu için *what* olmaz.|Müzenin pazar günleri açılıp açılmadığını merak ediyorum.
Sıfatın önünde dereceyi *how* sorar: *how old* "ne kadar eski".|Kalenin tam olarak ne kadar eski olduğunu kimse bilmiyor.
Evet/hayır sorusu dolaylı anlatımda *whether* ya da *if* ile aktarılır. Sorulan söz şuydu: *Have you finished your homework?*|Bana ödevimi bitirip bitirmediğimi sordu.
{nwhether}|Projenin başarılı olup olmayacağı kaynağa bağlı.
{nwhether} *The question is* de ortada cevaplanmamış bir soru olduğunu gösterir.|Sorun, zamanında yeterli gönüllü bulup bulamayacağımız.`,
"noun-t2":`Tartışılan bir soru olduğu için soru sözcüğü gerekir. Boşluktan sonraki cümle tam olduğundan *which* olmaz, *why* gelir. *That* ise ortada soru olmadığını söylerdi.|Dinozorların neden yok olduğu, bilimde en çok tartışılan sorulardan biri olmayı sürdürüyor.
*As to* bir edattır ve edattan sonra *if* kullanılmaz. "Olup olmadığı" anlamı *whether* ile verilir.|Bilim insanları başka gezegenlerde yaşam olup olmadığından hâlâ emin değil.
{nthat} *It is said that ...* "... olduğu söylenir" kalıbıdır.|Tarihin tekerrür ettiği sık sık söylenir.
{nwhat} Burada ilk *is* fiilinin öznesi eksiktir.|Açık olan şu ki, mevcut sistem büyük reformlar yapılmadan sürdürülemez.
Boşluktan sonraki cümle tam olduğu için *what* olmaz. Açıklanamayan şey iyileşmenin nasıl olduğudur: *how*.|Araştırmacılar hastaların nasıl bu kadar çabuk iyileştiğini açıklayamadı.
{nappos}|Düzenli egzersizin yaşlanmanın etkilerini geciktirebileceğine dair kanıtlar artıyor.
*Built* fiilinin öznesi eksiktir ve sorulan bir kişidir: *who*. *Whom* yalnız nesne yerine geçer.|Gizemli taş çemberleri kimin yaptığını kimse kesin olarak bilmiyor.
Cümlenin öznesi *Whether ... successful* cümleciğinin tamamıdır. Özne bir cümlecik olduğunda fiil tekil olur: *depends*.|Yeni politikanın başarılı olup olmayacağı halkın desteğine bağlı.
{nwhether} Burada arkada *to raise* olduğu için *if* uymaz.|Hükümet vergileri mi artıracağına yoksa harcamaları mı kısacağına henüz karar vermedi.
{nthat} Cümlecik *is a major concern* bölümünün öznesidir.|Dünya nüfusunun artmayı sürdürmesi gıda güvenliği açısından büyük bir kaygı konusudur.
*About* bir edattır, arkasından *that* ve *if* gelmez. Tartışılan şey çöküşün nedenidir: *why*.|Tarihçiler eski uygarlığın neden bu kadar aniden çöktüğü konusunda anlaşamıyor.
{subj}|Her vatandaşın temiz içme suyuna erişiminin olması çok önemlidir.
*Should pay* fiilinin öznesi eksiktir. Bu yüzden *of* edatından sonra bile *whom* değil *who* gelir.|Çevreye verilen zararın bedelini kimin ödemesi gerektiği sorusu hâlâ tartışmalı.
{nwhat} Burada *surprised* fiilinin öznesi eksiktir.|Araştırmacıları en çok şaşırtan şey iyileşmenin hızıydı.
{nthat} Araya *unless* bölümü girmiştir, asıl cümle *many coral reefs will disappear* bölümüdür.|Uzmanlar, önlem alınmazsa birçok mercan resifinin yok olacağı konusunda uyarıyor.`,
"noun-t3":`Sorulan şey yerdir: *where*. Dolaylı soruda *does* kullanılmaz, düz sıra gelir: *he lives*.|Nerede yaşadığını bilmiyorum.
{nwhat} Burada *need* fiilinin nesnesi eksiktir.|Şu anda ihtiyacım olan şey birkaç gün tam dinlenmek.
Sorulan şey zamandır: *when*. Dolaylı soruda düz sıra gelir: *the train leaves*.|Bana trenin ne zaman kalktığını söyleyebilir misiniz?
{nthat}|Planlarımızı değiştirmemiz gerektiği açık.
*I wonder* "acaba" demektir ve evet/hayır sorusu ister: *whether* ya da *if*.|İş teklifini kabul edip etmeyeceğini merak ediyorum.
Boşluktan sonraki cümle tam olduğu için *what* ve *which* olmaz. Bilinmeyen şey nedendir: *why*.|Antik kentin neden yok olduğunu kimse bilmiyor.
{nthat} Cümlecik *is obvious* bölümünün öznesidir.|Yetenekli bir müzisyen olduğu herkes için açık.
Evet/hayır sorusu dolaylı anlatımda *if* ya da *whether* ile aktarılır: "alerjin var mı?" diye sormuş.|Doktor bana herhangi bir ilaca alerjim olup olmadığını sordu.
*Put* fiili "nereye" sorusunun cevabını ister: *where*.|Anahtarları nereye koyduğunu hatırlıyor musun?
{nwhether}|Sorun, yeni bir araba almaya gücümüzün yetip yetmediği.
{nwhat} Burada *happened* fiilinin öznesi eksiktir.|Dün olanlara inanamıyorum.
Boşluktan sonraki cümle tam olduğu için *what* olmaz. Açıklanan şey çalışma biçimidir: *how*.|Makinenin nasıl çalıştığını açıkladı.
*It doesn't matter* "fark etmez" demektir ve arkasından soru sözcüğü gelir. *Arrive* ile uyan şey saattir: *what time*.|Beni aradığın sürece saat kaçta geldiğin fark etmez.
*How many people* "ne kadar çok kişi" demektir. *Many* sözcüğünün önüne *how* gelir.|Toplantıya ne kadar çok kişinin geldiğine şaşırdık.
*Whoever* "kim ... -ırsa" demektir. *Wins* fiilinin öznesi bir insan olduğu için *whatever* olmaz.|Yarışmayı kim kazanırsa bir burs alacak.`,
"noun-t4":`{nwhether} Burada boşluk cümle başındadır.|Evrenin sonsuza dek genişlemeyi sürdürüp sürdürmeyeceği fizikçiler arasında hâlâ tartışılıyor.
{nwhat} Burada *caused* fiilinin öznesi eksiktir.|Bilim insanları dinozorların yok olmasına neyin yol açtığından hâlâ emin değil.
{nappos}|Deneyin başarısız olması kuramın yanlış olduğu anlamına gelmez.
{nwhat} Burada *worries* fiilinin öznesi eksiktir.|Doktorları en çok kaygılandıran şey enfeksiyonun ne kadar hızlı yayıldığı.
Boşluktan sonraki cümle tam olduğu için *what* olmaz. Belirsiz olan şey uygulama biçimidir: *how*.|Yeni yasanın nasıl uygulanacağı belirsizliğini koruyor.
Miktar sorulurken *much* sözcüğünün önüne *how* gelir: *how much water*.|Birçok insan her gün ne kadar çok su israf ettiğinin farkında değil.
{nwhether} Burada arkada *to accept* olduğu için *if* uymaz.|Kurul öneriyi kabul edip etmemeye henüz karar vermedi.
*Whichever* "hangisini ... -irsen" demektir ve belli seçeneklerden seçimi anlatır. Cümledeki *it* bir eşyayı gösterdiği için *whoever* olmaz.|Hangisini seçersen seç, ihtiyaçlarına uygun olduğundan emin ol.
{nthat}|Rapor, düzenli kitap okuyan çocukların okulda daha başarılı olduğunu gösteriyor.
*As to* bir edattır ve edattan sonra *if* ya da *that* kullanılmaz. "Olup olmadığı" anlamı *whether* ile verilir.|Tablonun gerçek olup olmadığı konusunda biraz şüphe var.
*What to do* "ne yapacağı" demektir. *Do* fiilinin nesnesi eksiktir ve *what* onun yerini tutar.|Bu durumda ne yapacağım hakkında hiçbir fikrim yok.
Tartışılan bir soru olduğu için soru sözcüğü gerekir. Boşluktan sonraki cümle tam olduğundan *what* olmaz, *when* gelir.|İnsanların Amerika kıtasına ilk ne zaman geldiği tartışma konusudur.
{nthat} *Insist that* kalıbında fiil yalın kalır: *everyone attend*.|Müdür herkesin toplantıya katılmasında ısrar etti.
Boşluktan sonraki cümle tam olduğu için *what* olmaz. Anlaşılması gereken şey işleyiş biçimidir: *how*.|Beynin bilgiyi nasıl işlediğini anlamak önemlidir.
{nwhether} *Depends on* da sonucun belirsiz olduğunu gösterir.|Şirketin krizi atlatıp atlatamayacağı yeni yatırıma bağlı.`,
"noun-t5":`Boşluktan sonraki cümle tam olduğu için *what* olmaz. Gizemli olan şey işin yapılış biçimidir: *how*.|Eski Mısırlıların bu kadar büyük taşları nasıl taşıyabildiği tarihin gizemlerinden biri olmayı sürdürüyor.
{nappos}|Kuram, bütün insanların ortak bir atası olduğu varsayımına dayanıyor.
{nwhat} Burada *has been discovered* fiilinin öznesi eksiktir.|Şimdiye kadar bulunanlar, alanın bir zamanlar büyük bir ticaret merkezi olduğunu gösteriyor.
*Last* burada "sürmek" demektir ve "ne kadar" sorusunu ister: *how long*.|Uzmanlar ekonomik toparlanmanın ne kadar süreceği konusunda anlaşamıyor.
{nthat} *Is not in question* yan etkilerin varlığının kesin olduğunu söylüyor, bu yüzden *whether* anlama uymaz.|İlacın yan etkileri olduğu tartışılmıyor; asıl mesele bunların ne kadar ciddi olduğu.
{nwhether} Burada boşluk *on* edatından sonradır.|Birçok şey hükümetlerin iş birliği yapmaya istekli olup olmadığına bağlı.
{nwhat} Burada *were spent on* bölümündeki edatın nesnesi eksiktir.|Rapor, paranın neye harcandığını açıklamıyor.
*Of the two candidates* belli seçenekler verdiği için "hangisi" anlamındaki *which* gelir.|İki adaydan hangisinin seçileceği belli değildi.
*Whatever* "ne ... -irse" demektir. *Think* fiilinin nesnesi bir insan değil düşünce olduğu için *whoever* olmaz.|Kim ne düşünürse düşünsün, proje büyük bir başarıydı.
*Should pay* fiilinin öznesi eksiktir. Bu yüzden *of* edatından sonra bile *who* gelir.|Zararı kimin ödemesi gerektiği sorusu çözüme kavuşmadı.
Sıfatın önünde dereceyi *how* bildirir: *how similar* "ne kadar benzer".|Araştırmacılar iki dilin ne kadar benzer olduğundan etkilendi.
{nthat} Kanıtlanmış bir gerçek olduğu için *whether* anlama uymaz.|Dünyanın yuvarlak olduğu uzay çağından çok önce kanıtlanmıştı.
Boşluktan sonraki cümle tam olduğu için *what* olmaz. Tartışılan şey çöküşün nedenidir: *why*.|Tarihçiler imparatorluğun neden bu kadar aniden çöktüğünü uzun zamandır tartışıyor.
*Produces* fiilinin öznesi eksiktir ve üreten bir insandır: *whoever*. *Whomever* nesne yerine geçtiği için *to* edatından sonra bile uymaz.|Ödül, en özgün tasarımı kim yaparsa ona verilecek.
{nwhether} Burada *of* edatı ve *or* birlikte bunu gösteriyor.|Çalışma, zekâyı genlerin mi yoksa çevrenin mi belirlediği sorusunu gündeme getiriyor.`,
"conj-t1":`{althrule} Ekonominin büyümesi ile işsizliğin yüksek kalması birbirine zıttır.|Ekonomi hızla büyümüş olsa da birçok bölgede işsizlik yüksek kalmayı sürdürüyor.
{becauseof} Kar fırtınası iptalin nedeni olduğu için *despite* anlama uymaz.|Uçuş, şiddetli kar fırtınası yüzünden iptal edildi.
{inorderto} Boşluktan sonra yalın fiil (*save*) geldiği için *so that* olmaz.|Bazı hayvanlar, yiyecek azaldığında enerji tasarrufu yapmak için kışın uyur.
{however} Hükümet eleştirilere karşın kararından dönmüyor.|Yeni yasa çevreci grupların eleştirisine uğradı; yine de hükümet onu gelecek yıl yürürlüğe koymayı planlıyor.
{notonly}|Şirket hedeflerine ulaşamamakla kalmadı, birkaç önemli müşterisini de kaybetti.
{however} Yorgun olması ile çalışmayı sürdürmesi zıttır.|Yorgundu; yine de gece yarısına kadar çalışmayı sürdürdü.
{althrule} *Because of* ve *due to* da isim ister.|Yağmur yağmasına rağmen yürüyüşe çıkmaya karar verdik.
{incase}|Yağmur yağabilir diye bir şemsiye al.
{despite} *The bad weather* bir isimdir.|Kötü havaya rağmen maç planlandığı gibi oynandı.
{whereas}|Bazı insanlar çayı tercih ederken bazıları kahveyi tercih eder.
{therefore} Fabrikaların kapanması zarar etmenin sonucudur.|Şirket para kaybetti; bunun sonucunda iki fabrikayı kapatmak zorunda kaldı.
{unless}|Düzenli çalışmazsan sınavı geçemezsin.
*Both ... and* "hem ... hem de" demektir. Öbür çiftlerin doğrusu *either ... or* ve *neither ... nor* olur, şıklarda yanlış eşleştirilmişler.|Hem İngilizceyi hem Fransızcayı akıcı konuşur.
*As soon as* "... -r -mez" demektir ve iki olayın hemen art arda olduğunu gösterir.|Eve varır varmaz annesini aradı.
{therefore} Müze kapalı olduğu için başka bir yere gitmişler.|Müze kapalıydı; bu yüzden onun yerine parkı gezdik.`,
"conj-t2":`*Since* burada "... -diği için" demektir ve neden bildirir. Hastaların gücünün yetmemesi, tedavinin pahalı olmasının sonucudur.|Tedavi pahalı olduğu için birçok hastanın buna gücü yetmiyor.
{despite} *Numerous technical difficulties* bir isimdir.|Proje, çok sayıda teknik güçlüğe rağmen zamanında tamamlandı.
{whereas}|Bazı türler çevresel değişimlere hızla uyum sağlarken bazıları yok olur.
*Otherwise* "yoksa, aksi hâlde" demektir ve söylenen yapılmazsa ne olacağını bildirir.|Aşı düşük sıcaklıkta saklanmalıdır; yoksa etkisini yitirir.
*As* burada "... -dikçe" anlamındadır ve birlikte ilerleyen iki değişimi bağlar.|Nüfus arttıkça gıda ve suya olan talep de artar.
{sothat} Boşluktan sonra özne (*it*) geldiği için *in order to* olmaz.|Müze, daha fazla sanat eseri sergileyebilsin diye yenilendi.
{notonly}|Yeni politika kirliliği azaltmakla kalmadı, binlerce iş de yarattı.
{althrule} Her adımın dikkatle izlenmesi ile başarısızlık birbirine zıttır.|Araştırmacılar her adımı dikkatle izlemiş olmasına rağmen deney başarısız oldu.
{despite} *His lack of experience* bir isimdir.|Deneyim eksikliğine rağmen ekibi yönetmek üzere seçildi.
{inorderto} Boşluktan sonra yalın fiil (*protect*) geldiği için *so that* olmaz.|İnsanları pasif içicilikten korumak için kamusal alanlarda sigara yasaktır.
{therefore}|Şirketin kârı sert biçimde düştü; bu yüzden çalışan sayısını azaltmaya karar verdi.
*Whether ... or* burada "ister ... ister" demektir ve iki durumda da sonucun değişmediğini anlatır.|İster acemi ister uzman ol, bu kurs becerilerini geliştirecek.
*Regardless of* "... -e bakmaksızın, -e rağmen" demektir ve isim alır. *The lack of funding* isim olduğu için *even though* olmaz.|Bilim insanları kaynak eksikliğine rağmen araştırmalarını sürdürdü.
{becauseof}|Uçuş, motordaki teknik bir sorun yüzünden gecikti.
{unless}|Ekonomi düzelmedikçe işsizliğin düşmesi pek olası değil.`,
"conj-t3":`{althrule} Yağmur ile yürüyüşe çıkmak birbirine zıttır.|Yağmur yağmasına rağmen yürüyüşe çıktık.
*Because* + cümle neden bildirir. Evde kalmasının nedeni hasta olmasıdır.|Kendini hasta hissettiği için evde kaldı.
{despite} *His age* bir isimdir.|Yaşına rağmen dedem hâlâ her sabah denizde yüzüyor.
{unless}|Kimlik göstermedikçe kimse binaya giremez.
{sothat} Para biriktirmesinin amacı söyleniyor.|Yeni bir bilgisayar alabilmek için para biriktirdi.
{whereas}|Erkek kardeşim futbolu sever, oysa ben basketbolu tercih ederim.
{sosuch} Burada yalnız sıfat (*boring*) olduğu için *so* gelir.|Film o kadar sıkıcıydı ki uyuyakaldım.
{sosuch} Burada isim de (*a beautiful day*) olduğu için *such* gelir.|O kadar güzel bir gündü ki sahile gittik.
{althrule} Yorgun olması ile çalışmayı sürdürmesi zıttır.|Yorgun olmasına rağmen çalışmayı sürdürdü.
*As soon as* "... -r -mez" demektir. Gelecek anlamı için arkasından geniş zaman gelir: *I arrive*.|Londra'ya varır varmaz seni ararım.
{incase}|Restoran kart kabul etmeyebilir diye yanına biraz nakit al.
*Both ... and* "hem ... hem de" demektir. *Either ... or* ve *neither ... nor* çiftleri şıklarda yanlış eşleştirilmiş.|Dedem daha dört yaşındayken hem okuyabiliyor hem yazabiliyordu.
*Whether ... or* burada "ister ... ister" demektir ve iki durumda da sonucun değişmediğini anlatır.|İster beni ara ister e-posta gönder, mesajını alırım.
{therefore} Yürümek zorunda kalmaları otobüsü kaçırmanın sonucudur.|Son otobüs çoktan kalkmıştı. Bu yüzden eve yürümek zorunda kaldık.
{however} Pahalı olması ile etkili olması zıttır.|Plan pahalıydı. Yine de çok etkiliydi.`,
"conj-t4":`{despite} *The government's efforts* bir isimdir.|Hükümetin çabalarına rağmen işsizlik artmaya devam etti.
{however} Öbür şıkların dördü de sonuç bildirir.|Yeni ilaç etkili; ancak ciddi yan etkileri var.
*As* burada "... -dikçe" anlamındadır ve birlikte ilerleyen iki değişimi bağlar.|Çocuklar büyüdükçe ebeveynlerinden daha bağımsız hâle gelir.
*Not only* başa gelince yardımcı fiil öznenin önüne geçer. Boşluktan sonra V3 (*risen*) geldiği ve özne tekil olduğu için *has* gelir.|Yalnızca yiyecek fiyatı yükselmekle kalmadı, enerji maliyetleri de arttı.
{whereas}|Bazı insanlar büyük kentlerde yaşamaktan hoşlanırken bazıları kırsalı tercih eder.
{sothat} *That* zaten verildiği için boşluğa yalnız *so* gelir.|Köprü, onarım yapılabilsin diye kapatıldı.
*Neither ... nor* "ne ... ne de" demektir. *Or* ise *either* ile kullanılır.|Ne müdürün ne de çalışanların karardan haberi vardı.
{despite} *The pain* bir isimdir.|Bacağındaki ağrıya rağmen gülümsemeyi sürdürdü.
{however} Özür dilemesi ile affedilmemesi zıttır.|Özür diledi; yine de kadın onu affetmeyi reddetti.
Sıfat + *as* + özne + fiil "her ne kadar ... olsa da" demektir. *Although* gelseydi düz sıra gerekirdi: *Although the study was detailed*.|Çalışma ne kadar ayrıntılı olsa da bazı önemli eksikleri vardı.
{therefore}|Şirket giderlerini azalttı; bunun sonucunda kârı arttı.
{althrule} Ucuz olması ile gelişmiş özellikleri olması zıttır.|Ucuz olmasına rağmen bu telefonun birçok gelişmiş özelliği var.
*As long as* "... -dığı sürece" demektir ve koşul bildirir.|Gürültü yapmadığın sürece burada kalabilirsin.
{despite} Burada boşluktan sonra *V-ing* (*having*) gelmiş.|Mühendislik diploması olmasına rağmen aşçı olarak çalışıyor.
*In that* "... olması bakımından" demektir ve neden önemli olduğunu açıklar. *So that* ise amaç bildirir.|Araştırma, yeni tedavilere yol açabilmesi bakımından önemli.`,
"conj-t5":`{althrule} Toparlanma ile yüksek işsizlik birbirine zıttır.|Ekonomi bir ölçüde toparlanmış olsa da işsizlik inatla yüksek kalmayı sürdürüyor.
{however} Öbür şıkların dördü de sonuç bildirir.|Çalışma küçüktü; yine de bulguları sonraki araştırmalarla doğrulandı.
*Notwithstanding* "... -e rağmen" demektir ve *despite* gibi isim alır. *The risks* isim olduğu için *although* olmaz.|İçerdiği risklere rağmen birçok yatırımcı projeye para yatırmayı sürdürüyor.
{whereas}|İnsanlar dil yeteneğine sahipken öbür hayvanlar daha basit işaretlerle iletişim kurar.
*Otherwise* "yoksa, aksi hâlde" demektir ve söylenen yapılmazsa ne olacağını bildirir.|Hükümet hızla harekete geçmeli, yoksa kriz daha da kötüleşecek.
*Once* + cümle "... -ince, -ir -mez" demektir. Dava, kanıt çıktığı için yeniden açılmıştır, ortada zıtlık yoktur.|Yeni kanıt ortaya çıkınca dava yeniden açıldı.
*However* + sıfat + özne + *may be* "ne kadar ... olursa olsun" demektir. *Whatever* ise sıfatla değil isimle kullanılır.|Ne kadar zengin ve güçlü olursa olsun mutluluğu satın alamaz.
*Not because ... but because* "... -dığı için değil, ... -dığı için" demektir. *Not* karşısında *but* ister.|Deney, kuram yanlış olduğu için değil, donanım arızalı olduğu için başarısız oldu.
{althrule} Havanın düzelmesi ile hastalığın sürmesi zıttır.|Kentin hava kalitesi iyileşmiş olsa da birçok kent sakini hâlâ astımdan muzdarip.
*Despite* isim ister. *The fact that* bir isimle başladığı için, arkasında cümle olsa da önüne *although* değil *despite* gelir.|İlaç pahalı olmasına rağmen yaygın olarak kullanıldı.
*In that* "... olması bakımından" demektir ve hangi yönden benzediklerini açıklar.|İki dil, birçok ortak sözcüğü olması bakımından benzer ama dil bilgileri çok farklı.
*Moreover* "üstelik, ayrıca" demektir ve aynı yönde yeni bir bilgi ekler. Ortada zıtlık olmadığı için *however* olmaz.|Eski Yunanlar matematikte büyük ilerleme kaydetti; ayrıca astronomiyle ilgili ilk kuramları geliştirdi.
{bythepast} Burada ana cümledeki *had been evacuated* ipucudur.|Yanardağ patladığında köylüler çoktan tahliye edilmişti.
{however} İddialı olması ile imkânsız olmaması zıttır.|Plan iddialı; yine de imkânsız değil.
*Contrary to* "... -in aksine" demektir. Piyasa beklenenin tersine büyümüş, öbür şıklar ise neden bildirir.|Çoğu ekonomistin beklentisinin aksine piyasa geçen yıl hızla büyüdü.`,
"gerund-t1":`{vving}|Birçok insan yorgunken önemli kararlar almaktan kaçınır.
{vto}|Hükümet şekerli içeceklere yeni vergiler getirmeye karar verdi.
{kisito} Cümle edilgen (*are encouraged*) olsa da *to V1* yerinde kalır.|Çocuklar derste soru sormaya sık sık teşvik edilir.
{nouse}|Antik tarihle ilgileniyorsan müze görülmeye değer.
*Regret V-ing* "yaptığına pişman olmak" demektir. Pişmanlık geçmişle ilgili olduğu için *having studied* gelir, olumsuzu *not* ile yapılır.|Geçen yıl sınava daha çok çalışmadığına pişman.
{vving}|Boş zamanlarımda roman okumaktan hoşlanırım.
{vto}|Ödevime yardım edeceğine söz verdi.
{toprep} *Be used to V-ing* "-e alışkın olmak" demektir.|Sabah erken kalkmaya alışkındır.
{stop} Kahve içmek burada durmalarının amacıdır.|İşe giderken bir kahve içmek için durduk.
{nouse}|Geçmiş için üzülmenin bir yararı yok.
{let}|Annemle babam hafta sonları arabayı kullanmama izin verir.
{toprep} *Look forward to* "-i dört gözle beklemek" demektir.|Gelecek hafta seni görmeyi dört gözle bekliyorum.
{let}|Öğretmen öğrencilere kompozisyonu yeniden yazdırdı.
{vto} *Manage to* "-meyi başarmak" demektir.|Problemi hiç yardım almadan çözmeyi başardı.
{vving} *Would you mind ...?* kibar bir rica kalıbıdır.|Kapıyı kapatır mısınız lütfen?`,
"gerund-t2":`{vving}|Kurul, daha fazla bilgi gelene kadar toplantıyı ertelemeyi düşündü.
{preping} *Interested in* "-le ilgilenen" demektir.|Araştırmacılar uykunun belleği nasıl etkilediğini bulmakla ilgileniyor.
*Have difficulty (in) V-ing* "-mekte zorlanmak" demektir. *In* söylenmese de fiil *V-ing* kalır.|Birçok insan yeni teknolojilere uyum sağlamakta zorlanıyor.
{vving} İlaç testten önce alındığı için *having taken* gelir.|Hasta testten önce ilacı aldığını reddetti.
{nouse} *It is worth noting that* "belirtmek gerekir ki" demektir.|Çalışmaya yalnızca az sayıda katılımcının dâhil olduğunu belirtmek gerekir.
{vto}|Hükümet yenilenebilir enerjiye daha fazla para yatırmayı planlıyor.
{preping} *Instead of* "-mek yerine" demektir.|Şirket sorunu çözmek yerine onu gizlemeye çalıştı.
{preping} *Prevent sb from V-ing* "birinin ... -mesini önlemek" demektir.|Yeni politika gençlerin sigaraya başlamasını önlemeyi amaçlıyor.
{remember} Belgesel çocukken izlenmiş ve bu hatırlanıyor.|Çocukken bu belgeseli izlediğimi çok iyi hatırlıyorum.
{remember} Burada yapılacak bir iş hatırlatılıyor.|Laboratuvardan çıkmadan önce ışıkları kapatmayı lütfen unutma.
{saidto} *Last year* işin geçmişte kaldığını gösterir.|Bilim insanlarının geçen yıl kanser araştırmalarında çığır açan bir buluş yaptığı söyleniyor.
{preping} *Despite* de edat gibi çalışır.|Birkaç kez başarısız olmasına rağmen pes etmeyi reddetti.
{nouse}|Değiştiremeyeceğin şeyler için endişelenmenin anlamı yok.
*Have* + kişi + yalın fiil "birine bir iş yaptırmak" demektir. Nesne eşya olsaydı V3 gelirdi.|Öğretmen öğrencilere deneyi ikişerli gruplar hâlinde yaptırdı.
{vving} *Involve* "gerektirmek, içermek" demektir.|Doktor olmak, büyük baskı altında uzun saatler çalışmayı gerektirir.`,
"gerund-t3":`{vving}|Pazar sabahları parkta yürümekten hoşlanırım.
{vto}|Yeni bir dil öğrenmeye karar verdi.
{vving}|Soruyu yanıtlamaktan kaçındı.
{vto}|Yakında seni yeniden görmeyi umuyoruz.
{toprep}|Senden haber almayı dört gözle bekliyorum.
{vving}|Taksiye binmeyi önerdiler.
{preping} *Good at* "-de iyi" demektir.|Problem çözmekte iyidir.
{vto}|Ödevime yardım edeceğine söz verdi.
{vving} *I don't mind V-ing* "benim için sorun değil" demektir.|Gerekirse geç saate kadar çalışmak benim için sorun olmaz.
{stop} Sağlığına zarar verdiği için sigarayı bırakmış.|Sağlığına zararlı olduğu için sigarayı bıraktı.
{stop} Dinlenmek burada durmalarının amacıdır.|Beş saattir araba kullanıyorduk, bu yüzden biraz dinlenmek için durduk.
{nouse}|Otobüsü beklemenin anlamı yok; sonuncusu bir saat önce kalktı.
{remember} Bisiklet geçmişte alınmış ve o gün hatırlanıyor.|İlk bisikletini aldığını hatırlıyor musun? O gün çok mutluydun.
{remember} Burada yapılacak bir iş hatırlatılıyor.|Bu akşam dışarı çıkarken kapıyı kilitlemeyi lütfen unutma.
{let}|Annemle babam hafta sonları geç saate kadar dışarıda kalmama izin verir.`,
"gerund-t4":`{vving}|Şirket Ankara'da yeni bir şube açmayı düşünüyor.
*Find it* + sıfat + *to V1* kalıbında *it*, arkadaki *to V1* bölümünün yerini tutar.|Birçok insan stresle başa çıkmayı zor buluyor.
{vving} Çalma işi daha önce olduğu için *having stolen* gelir.|Parayı çaldığını itiraf etti.
{kisito}|Yeni yasa bütün sürücülerin emniyet kemeri takmasını zorunlu kılıyor.
{toprep} *Be used to V-ing* "-e alışkın olmak" demektir.|Hemşireler gece çalışmaya alışkındır, bu yüzden bundan nadiren şikâyet ederler.
*Regret to inform you* kötü bir haber verirken kullanılır: "üzülerek bildiririm". Geçmişteki bir işe pişmanlık anlatılsaydı *V-ing* gelirdi.|Başvurunuzun reddedildiğini üzülerek bildiririm.
*Regret V-ing* "yaptığına pişman olmak" demektir, olumsuzu *not V-ing* olur. *Last year* geçmişi gösterir.|Geçen yıl iş teklifini kabul etmediğine pişman.
*Make sb do* etken cümlede *to* almaz, ama edilgen olunca *to* geri gelir: *be made to do*.|Çocuklara dışarı çıkmadan önce odaları toplatıldı.
{preping} *Instead of* "-mek yerine" demektir.|Hükümet sorunu ele almak yerine görmezden geldi.
{nouse}|Belgesel, özellikle doğayı seviyorsan, izlenmeye kesinlikle değer.
*Try to V1* "çaba göstermek", *try V-ing* ise "bir de şöyle denemek" demektir. Pencere sıkıştığı için çabası sonuç vermemiş.|Pencereyi açmaya çalıştı ama sıkışmıştı.
*Would like* "istemek" demektir ve *to V1* alır. *Like V-ing* ise hoşlanmayı anlatır.|Müdürle konuşmak istiyorum, lütfen.
{kisito}|Doktor ona daha az tuz yemesini öğütledi.
{vving}|Pencereyi kırdığını inkâr etti.
{nouse} *Can't help V-ing* "kendini tutamamak" demektir.|Hüzünlü filmler izlerken kendini ağlamaktan alamıyor.`,
"gerund-t5":`{saidto} Tablo çalınan şeydir: *to have been stolen*.|Tablonun savaş sırasında müzeden çalındığına inanılıyor.
*Having V3* "... -dıktan sonra" demektir ve ana cümleden önce bitmiş bir işi anlatır. *Read* fiilinin üçüncü hâli yine *read* olur.|Raporu okuduktan sonra müdür acil bir toplantı düzenledi.
{vving} Olay daha önce olduğu için *having been* gelir.|Şüpheli, suç yerinde bulunduğunu reddetti.
{beingv3} *Resent* "-e içerlemek" demektir ve o da *V-ing* ister.|Kendisinden ücretsiz fazla mesai yapmasının istenmesine içerledi.
{toprep}|Hükümet 2030 yılına kadar yoksulluğu azaltmaya kararlı.
*Appear to* "gibi görünmek" demektir. Eylem şu anda sürdüğü için *to be V-ing* gelir.|Hasta yeni tedaviye iyi yanıt veriyor gibi görünüyor.
{nouse}|Kararı şimdi sorgulamanın anlamı yok; zaten verildi.
{beingv3}|Kendisine çocuk gibi davranılmasına karşı çıktı.
*Not knowing*, *because she did not know* yerine geçen bir kısaltmadır. Etken anlam olduğu için *V-ing* gelir.|Ne diyeceğini bilmediği için sessiz kaldı.
{preping} *Accuse sb of V-ing* "birini -mekle suçlamak" demektir.|Şirket çevre düzenlemelerini ihlal etmekle suçlandı.
Özne eşya olduğunda *need V-ing* edilgen anlam verir: "-ilmesi gerekir". Aynı anlam *need to be V3* ile de verilir.|Sonuçları doğrulamak için deneyin birkaç kez tekrarlanması gerekiyor.
*Go on V-ing* "aynı işi sürdürmek", *go on to V1* ise "bir işten ötekine geçmek" demektir. *For another decade* aynı işin sürdüğünü gösterir.|Araştırmacılar uykunun bellek üzerindeki etkilerini incelemeyi on yıl daha sürdürdü.
*Go on to V1* "bir işten ötekine geçmek", *go on V-ing* ise "aynı işi sürdürmek" demektir. Bütçeden sonra yeni bir konuya geçilmiş.|Bütçeyi görüştükten sonra kurul yeni bina projesini görüşmeye geçti.
{saidto} Kent yok edilen şeydir: *to have been destroyed*.|Antik kentin bir yanardağ patlamasıyla yok olduğuna inanılıyor.
*Would rather V1 than V1* "... -mektense ... -meyi yeğlemek" demektir ve iki yanında da yalın fiil gelir.|Bu havada dışarı çıkmaktansa evde kalmayı yeğler.`,
"prep-t1":`*Depend on* "-e bağlı olmak" demektir. Araya *largely* girse de edat değişmez. Sıfatı *dependent on* olur.|Projenin başarısı büyük ölçüde yerel toplulukların desteğine bağlı.
*At risk of* "... tehlikesiyle karşı karşıya" demektir, arkasından isim ya da *V-ing* gelir.|Yaşam alanı kaybı yüzünden birçok tür yok olma tehlikesiyle karşı karşıya.
*Carry out* "yürütmek, gerçekleştirmek" demektir ve *research, experiment, survey* ile sık kullanılır. *Carry on* ise "sürdürmek" anlamındadır.|Araştırmacılar kuramlarını sınamak için bir dizi deney yaptı.
*In contrast to* "-in aksine" demektir. Karşılaştırma bildiren *contrary to* ve *similar to* da *to* alır.|Önceki çalışmaların aksine yeni araştırma iki hastalık arasında bir bağ bulmadı.
*Put off* "ertelemek" demektir (*postpone*). *Put out* "söndürmek", *put up with* "katlanmak" anlamındadır.|Müdür hasta olduğu için toplantı gelecek haftaya ertelendi.
*Good at* "-de iyi" demektir. Beceri bildiren *bad at* ve *skilled at* de aynı edatı alır.|Matematikte çok iyidir.
*Be based on* "-e dayanmak" demektir. Aynı kökten *on the basis of* "-e dayanarak" anlamındadır.|Karar, anketin sonuçlarına dayanıyordu.
*Suffer from* "-den muzdarip olmak" demektir ve hastalık adlarıyla kullanılır.|İlkbaharda birçok insan alerjiden muzdarip olur.
*Run out of* "-i bitmek, tükenmek" demektir. *Run off* ise "kaçmak" anlamındadır.|Sütümüz bitti, ben de dükkâna gittim.
*Give up* "bırakmak, vazgeçmek" demektir ve *V-ing* alır. *Give in* ise "boyun eğmek" anlamındadır.|Yirmi yıl sonra nihayet sigarayı bıraktı.
*Be due to* "-den kaynaklanmak" demektir. Buradaki *to* bir edattır, arkasından isim gelir.|Şirketin başarısı çalışkan personelinden kaynaklanıyor.
*Look after* "bakmak, göz kulak olmak" demektir. *Look for* "aramak", *look into* "araştırmak" anlamındadır.|Ben dükkândayken lütfen çocuklara bak.
*Look into* "araştırmak, soruşturmak" demektir (*investigate*). *Look after* ise "bakmak, göz kulak olmak" anlamındadır.|Polis kazanın nedenini araştırıyor.
*Responsible for* "-den sorumlu" demektir, arkasından isim ya da *V-ing* gelir.|Yeni çalışanların eğitiminden o sorumlu.
*Come across* "-e rastlamak" demektir. *Come up with* "bir çözüm bulmak", *come out* "ortaya çıkmak" anlamındadır.|Tavan arasını temizlerken eski bir fotoğrafa rastladım.`,
"prep-t2":`*Attribute sth to sth* "bir şeyi bir nedene bağlamak" demektir. Edilgende de edat değişmez: *be attributed to*.|Obezitedeki artış, beslenme ve yaşam biçimindeki değişikliklere bağlandı.
*Dependent on* "-e bağımlı" demektir. Karşıtı *independent* ise *of* alır.|Gelişmekte olan birçok ülke dış yardıma büyük ölçüde bağımlı.
*Come into effect* "yürürlüğe girmek" demektir. *Come into force* da aynı anlamdadır.|Yeni düzenlemeler gelecek ocak ayında yürürlüğe girecek.
*Confident of* "-den emin" demektir. Aynı anlamdaki *sure of* ve *certain of* da *of* alır.|Bilim insanları sonuçlarının doğruluğundan emin.
*Call off* "iptal etmek" demektir (*cancel*). *Call up* ise "telefon etmek, askere çağırmak" anlamındadır.|Müdür hasta olduğu için toplantı iptal edildi.
*Cut down on* "-i azaltmak" demektir. *Cut off* "kesmek, bağlantısını kesmek", *cut out* "çıkarmak" anlamındadır.|Şirket enerji tüketimini azaltmaya çalışıyor.
*In addition to* "-in yanı sıra" demektir, arkasından isim ya da *V-ing* gelir.|Turizm, ekonomik yararlarının yanı sıra kültürel alışverişi de teşvik edebilir.
*Come up with* "bir fikir ya da çözüm bulmak" demektir. *Come across* ise "rastlamak" anlamındadır.|Araştırma ekibi soruna yenilikçi bir çözüm buldu.
*Deal with* "ele almak, başa çıkmak" demektir. Yakın anlamlı *cope with* de aynı edatı alır.|Hükümet konut krizini ele alma baskısı altında.
*Break down* görüşmeler için "sonuçsuz kalmak, çökmek" demektir. *Break out* "patlak vermek", *break up* "dağılmak, ayrılmak" anlamındadır.|İki taraf anlaşmaya varamayınca görüşmeler çöktü.
*A threat to* "-e yönelik tehdit" demektir. *Danger to* ve *risk to* da aynı edatı alır.|Hava kirliliği halk sağlığına ciddi bir tehdit oluşturuyor.
*Put into practice* "uygulamaya koymak" demektir. *Put into effect* de yakın anlamdadır.|Politika, yıllar süren tartışmalardan sonra uygulamaya kondu.
*An increase in* "-de artış" demektir. Neyin arttığı *in* ile, ne kadar arttığı *of* ile verilir: *an increase of 10 percent*.|Yurt dışına başvuran öğrenci sayısında keskin bir artış oldu.
*Warn sb about sth* "birini bir konuda uyarmak" demektir. Aynı anlamda *warn sb of sth* de kullanılır.|Çocuklar nehirde yüzmenin tehlikeleri konusunda uyarıldı.
*Fall through* plan ve anlaşmalar için "suya düşmek" demektir. *Fall out* ise "arası bozulmak" anlamındadır.|Proje, kaynak eksikliği yüzünden suya düştü.`,
"prep-t3":`Gün adı geçince *on* kullanılır: *on Monday morning*. Gün adı yoksa *in the morning* denir.|Toplantı pazartesi sabahı yapılacak.
*Famous for* "-le ünlü" demektir. *Known for* da aynı edatı alır.|Yeni müze antik para koleksiyonuyla ünlü.
*Interested in* "-le ilgilenen" demektir, arkasından isim ya da *V-ing* gelir.|Başka kültürleri öğrenmekle ilgileniyorum.
*Depend on sb for sth* "bir şey için birine bağlı olmak" demektir. Cümlede kalıbın iki edatı da görülüyor: *on* ve *for*.|Para konusunda annesiyle babasına bağlı.
*Arrive at* havaalanı ve istasyon gibi noktalarla, *arrive in* kent ve ülkelerle kullanılır. *Arrive* fiili *to* almaz.|Havaalanına iki saat erken vardılar.
*Apologise for V-ing* "-dığı için özür dilemek" demektir. Kimden özür dilendiği ise *to* ile verilir.|Geç kaldığı için özür diledi.
*Bad for* "-e zararlı", *good for* "-e yararlı" demektir.|Sigara içmek sağlığına zararlıdır.
*Be based on* "-e dayanmak" demektir ve *a true story* ile çok sık birlikte görülür.|Film gerçek bir öyküye dayanıyor.
*Afraid of* "-den korkan" demektir. *Scared of* ve *terrified of* da aynı edatı alır.|Örümceklerden korkarım.
Yıl, ay ve mevsimlerle *in* kullanılır. *On* gün ve tarihlerle, *at* saatlerle gelir.|1995'te doğdu.
*Turn off* "kapatmak" demektir. *Turn down* "kısmak, reddetmek", *turn up* "sesini açmak, çıkagelmek" anlamındadır.|Odadan çıkarken lütfen ışıkları kapat.
*Look for* "aramak" demektir. *Look after* "bakmak", *look into* "araştırmak" anlamındadır.|Anahtarlarımı arıyorum; onları gördün mü?
*Call off* "iptal etmek" demektir. *Call for* "gerektirmek, talep etmek" anlamındadır.|Uçuş fırtına yüzünden iptal edildi.
*Come up with* "bir fikir ya da çözüm bulmak" demektir. *Come out* ise "ortaya çıkmak, yayımlanmak" anlamındadır.|Bilim insanları soruna daha ucuz bir çözüm buldu.
*Take after* "aileden birine benzemek" demektir. *Take over* "devralmak", *take up* "bir uğraşa başlamak" anlamındadır.|Annesine çekmiş; birbirlerine çok benziyorlar.`,
"prep-t4":`*Depend on* "-e bağlı olmak" demektir. Araya *largely* girse de edat değişmez.|Ne kadar çabuk iyileşeceğin büyük ölçüde yaşına ve genel sağlığına bağlı.
*Be opposed to* "-e karşı olmak" demektir. *Oppose* fiili ise edat almaz: *oppose the tax*.|Birçok insan yeni vergiye karşı.
*Rich in* "... bakımından zengin" demektir. Karşıtı *poor in* da aynı edatı alır.|Bölge doğal kaynaklar bakımından zengin.
*An increase in* "-de artış" demektir. Neyin arttığı *in* ile, ne kadar arttığı *of* ile verilir.|Fiyatlardaki artış en çok yoksul aileleri etkiledi.
*A breakthrough in* "-de çığır açan gelişme" demektir. *Progress in* ve *advance in* de aynı edatı alır.|Bilim insanları hastalığın tedavisinde çığır açan bir gelişme kaydetti.
*Come in for* eleştiri ve suçlama bildiren sözlerle "-e uğramak" demektir. *Come up with* ise "bir çözüm bulmak" anlamındadır.|Hükümet kararı yüzünden çok eleştiriye uğradı.
*Come up with* "bir fikir ya da çözüm bulmak" demektir ve *solution, idea, plan* ile sık kullanılır.|En kısa zamanda bir çözüm bulmamız gerekiyor.
*Put into effect* "yürürlüğe koymak" demektir. Yürürlüğe girmek ise *come into effect* ile verilir.|Yeni kurallar gelecek ay yürürlüğe konacak.
*Put off* "ertelemek" demektir (*postpone*). *Put out* "söndürmek", *put on* "giymek" anlamındadır.|Düğün ilkbahara ertelendi.
*A talent for* "-e yetenek" demektir. *A gift for* da aynı edatı alır, *good* ise *at* ister.|Müziğe yeteneği var.
*A decline in* "-de düşüş" demektir. Artma ve azalma bildiren *rise, increase, fall* ve *decrease* de *in* alır.|Arı sayısındaki düşüş çiftçileri kaygılandırıyor.
*Responsible for* "-den sorumlu" demektir. Aynı kökten *responsibility for* da aynı edatı alır.|İşçilerin güvenliğinden o sorumlu.
*Protect sb from sth* "birini bir şeyden korumak" demektir. *Protect against* de olur ama arkasına *to* almaz.|Çocuklar internetteki zararlı içerikten korunmalıdır.
*Shut down* fabrika, makine ve işletmeler için "kapatmak" demektir. *Shut up* ise "susmak" anlamındadır.|Fabrika kazadan sonra kapatıldı.
*Hand down* "kuşaktan kuşağa aktarmak" demektir. *Hand in* "teslim etmek", *hand out* "dağıtmak" anlamındadır.|Gelenekler bir kuşaktan ötekine aktarılır.`,
"prep-t5":`*Consistent with* "ile tutarlı" demektir. *Compatible with* ve *in line with* de aynı edatı alır.|Bulgular konuyla ilgili önceki çalışmalarla tutarlı.
*Dependent on* "-e bağımlı" demektir. Karşıtı *independent* ise *of* alır.|Ülke ithal enerjiye büyük ölçüde bağımlı.
*Attributable to* "-den kaynaklanan" demektir. Aynı kökten *attribute sth to sth* de *to* alır.|Hastalığın kötü hijyenden kaynaklandığı düşünülüyor.
*Be aimed at* "-i hedeflemek" demektir, arkasından isim ya da *V-ing* gelir. Etken *aim* ise *to V1* de alır: *aim to reduce*.|Yeni politika genç işsizliğini azaltmayı hedefliyor.
*Owing to* "yüzünden" demektir ve isim alır. Kaynak eksikliği projenin bırakılma nedenidir, *in spite of* ve *instead of* anlama uymaz.|Proje, kaynak eksikliği yüzünden yarıda bırakıldı.
*Account for* "açıklamak" demektir (*explain*). Cümledeki *have yet to* ise "henüz ... -medi" anlamındadır.|Araştırmacılar sıcaklıklardaki ani artışı henüz açıklayabilmiş değil.
*Lay off* "işten çıkarmak" demektir. *Lay out* ise "sermek, düzenlemek" anlamındadır.|Şirket yüzlerce işçiyi işten çıkarmak zorunda kaldı.
*Put forward* "ortaya atmak, ileri sürmek" demektir ve *theory, idea, proposal* ile kullanılır. *Put off* ise "ertelemek" anlamındadır.|Olguyu açıklamak için birkaç kuram ortaya atıldı.
*Break down* araç ve makineler için "bozulmak" demektir. *Break out* "patlak vermek", *break in* "zorla girmek" anlamındadır.|Arabamız otoyolda bozuldu ve yardım için iki saat beklemek zorunda kaldık.
*Credit sb with sth* "bir başarıyı birine mal etmek" demektir. Sıra değişince edat da değişir: *credit sth to sb*.|Yeni bir elementin keşfi bu bilim insanına mal edildi.
*In need of* "-e ihtiyacı olan" demektir. *Need* tek başına isim olduğunda *for* alır: *a need for repair*.|Müzenin acilen onarıma ihtiyacı var.
*Carry out* "yürütmek, uygulamak" demektir. *Carry on* "sürdürmek" anlamındadır.|Plan, güçlü muhalefete rağmen uygulandı.
*Wipe out* "kökünü kazımak, yok etmek" demektir (*eradicate*). *Wipe off* ve *wipe away* "silmek" anlamındadır.|Hastalığın dünyanın çoğu yerinde kökü kazındı.
*Contrary to popular belief* "yaygın inanışın aksine" demektir ve kalıp olarak öğrenilmelidir.|Yaygın inanışın aksine yarasalar kör değildir.
*Tally with* "ile örtüşmek" demektir (*correspond with, agree with*).|Rakamlar resmî istatistiklerle örtüşmüyor.`,
"quant-t1":`{thethe}|Bir dili ne kadar çok uygularsan o kadar akıcı olursun.
*Evidence* sayılamayan bir isimdir, *few* ve *many* almaz. *Little* "yok denecek kadar az" demektir ve daha fazla araştırma gereğine uyar.|İlacın etkili olduğuna dair çok az kanıt var, bu yüzden daha fazla araştırma gerekiyor.
{super} *By far* "açık ara" demektir ve bu biçimi güçlendirir.|Bu yılın sonuçları, şirketin şimdiye kadar elde ettiklerinin açık ara en iyisi.
İki kişiden "hiçbiri" *neither*, üç ve daha fazlasından "hiçbiri" *none* ile verilir. *Two* bunun ipucudur.|İki adaydan hiçbiri pozisyon için yeterli değildi, bu yüzden şirket yeniden ilan verdi.
*More and more* + sıfat "gittikçe daha" demektir. Kısa sıfatlarda *-er and -er* olur: *bigger and bigger*.|Pil teknolojisi geliştikçe elektrikli arabalar gittikçe daha yaygın hâle geliyor.
{sayi} *Students* çoğuldur ve *only a few* "yalnızca birkaç" demektir.|Sınıfta yalnızca birkaç öğrenci var, derse başlayabiliriz.
{sayi} *Money* sayılamayan bir isim olduğu için *how much* gelir.|Gezi için ne kadar paraya ihtiyacın var?
*Than* karşılaştırma biçimi ister. *Easy* gibi *-y* ile biten iki heceli sıfatlar *-ier* alır, ayrıca *more* gelmez.|Bu sınav öncekinden daha kolaydı.
*Every* tekil isim ve tekil fiil ister. *All, few* ve *many* sözcüklerinden sonra ise çoğul isim gelirdi.|Sınıftaki her öğrencinin bir dizüstü bilgisayarı var.
{asas} Olumsuz cümlede "... kadar değil" anlamı verir.|Erkek kardeşi kadar uzun değil.
*None of the* "-in hiçbiri" demektir ve bir gruptan söz edildiği için arkasından çoğul isim gelir.|Öğrencilerin hiçbiri soruyu yanıtlayamadı.
{compmuch} *Worse* zaten karşılaştırma biçimi olduğu için önüne *more* gelmez.|Bugün hava dünden çok daha kötü.
Olumsuz cümlede *any* kullanılır. *Sugar* sayılamayan bir isim olduğu için *many* ve *few* olmaz.|Kavanozda hiç şeker kalmadı.
{super} *I have ever read* bunun en sık görülen ipucudur.|Bu şimdiye kadar okuduğum en ilginç kitap.
*Time* sayılamayan bir isimdir. *Little* "çok az" demektir ve acele etme gereğine uyar, *a little* ise "biraz var" anlamı verirdi.|Çok az zamanımız var, acele etmeliyiz.`,
"quant-t2":`{thethe} *Warm* kısa bir sıfat olduğu için *-er* alır.|Ne kadar çok fosil yakıt yakarsak gezegen o kadar ısınacak.
{sayi} *People* çoğul sayılır ve *very few* "çok az" demektir.|Okyanuslara ne kadar çok plastik karıştığının çok az insan farkında.
{compmuch} Cümlenin sonu farkın büyük olduğunu gösteriyor.|Yeni model eskisinden önemli ölçüde daha verimli ve yarısı kadar yakıt kullanıyor.
{each}|İki kuramın hiçbiri deneyin tuhaf sonuçlarını açıklamıyor.
{numberof} *Over the last decade* de *has V3* ister.|Kenti ziyaret eden turist sayısı son on yılda iki katına çıktı.
*So many* + çoğul isim + *that* "o kadar çok ... ki" demektir. *Many* sözcüğünün önüne *such* gelmez.|O kadar çok başvuran vardı ki görüşmeler birkaç hafta sürdü.
{sosuch} Burada isim de (*a difficult exam*) olduğu için *such* gelir.|O kadar zor bir sınavdı ki öğrencilerin yalnızca yüzde onu geçti.
{asas} Sıfattan sonra gelen ikinci *as* bunun ipucudur.|Sorun göründüğü kadar basit değil.
*A small proportion of* "küçük bir bölümü" demektir. *Population* topluca düşünülen bir isim olduğu için *number of* ile kullanılmaz.|Bazı bölgelerde nüfusun yalnızca küçük bir bölümü temiz suya erişebiliyor.
*Too* + sıfat + *to V1* "-emeyecek kadar" demektir ve olumsuz bir sonuç bildirir.|Kutu tek kişinin taşıyamayacağı kadar ağırdı.
{each} Katılımcılar kendilerine anket verilen kişiler olduğu için fiil edilgendir.|Deneyden önce katılımcıların her birine bir anket verildi.
{asas} *By no means* "hiçbir şekilde" demektir.|Bu yöntem hiçbir şekilde geleneksel olan kadar etkili değil.
{thethe} *Mistakes* sayılabilen çoğul bir isim olduğu için *less* değil *fewer* gelir.|Talimatları ne kadar dikkatli okursan o kadar az hata yaparsın.
*Research* sayılamayan bir isimdir ve tekil fiil ister. *A large amount of* da sayılamayan isimlerle kullanılır.|Bu konuda çok fazla araştırma yapıldı.
{hardlyany}|Dersten önce öğrencilerin neredeyse hiçbiri kitabı okumamıştı.`,
"quant-t3":`{sayi} *Milk* sayılamayan bir isimdir.|Buzdolabında fazla süt kalmadı.
{sayi} *People* çoğul sayılır, bu yüzden *how many* gelir.|Partiye kaç kişi geldi?
*A lot of* hem sayılabilen hem sayılamayan isimlerle kullanılır. *Friends* çoğul olduğu için *much* ve *little* olmaz.|Bu kentte çok arkadaşım var, bu yüzden hiç yalnız kalmıyorum.
{sayi} *Apples* sayılabilen çoğul bir isimdir.|Masada birkaç elma var; bir tane alabilirsin.
Dil adları sayılamayan isimdir. *A little* "biraz" demektir ve iletişim kurmaya yetmesine uyar.|Biraz İngilizce konuşuyor ama iletişim kurmaya yetiyor.
*Than* karşılaştırma biçimi ister. *Interesting* uzun bir sıfat olduğu için *-er* değil *more* alır.|Bu kitap geçen hafta okuduğumdan daha ilginç.
{super} *High* kısa bir sıfattır: *the highest*.|Everest dünyanın en yüksek dağıdır.
{asas} Olumsuz cümlede "... kadar değil" anlamı verir.|Arabam seninki kadar hızlı değil.
{thethe}|Ne kadar çok alıştırma yaparsan o kadar iyi olursun.
{super} *Hot* kısa bir sıfattır ve son harfi ikizleşir: *hottest*.|Bugün yılın şimdiye kadarki en sıcak günü.
{sayi} *Than* karşılaştırma istediği için *few* değil *fewer* gelir.|Konserde beklediğimizden daha az kişi vardı.
{sayi} *Money* sayılamayan bir isimdir, *than* da karşılaştırma ister: *less*.|Erkek kardeşinden daha az parası var.
*Both of* "ikisi de" demektir ve çoğul fiil ister.|Kız kardeşlerimin ikisi de Ankara'da yaşıyor.
{each}|İki cevap da doğru değil.
{each} *Each* sözcüğünden sonra isim de tekil gelir.|Her öğrencinin farklı bir konusu var.`,
"quant-t4":`{numberof}|Sınıftaki öğrenci sayısı arttı.
{numberof}|Çeşitli sorunlar bildirildi.
{sayi} *Only a few* "yalnızca birkaç" demektir.|İstifasının gerçek nedenini yalnızca birkaç kişi biliyor.
*Evidence* sayılamayan bir isimdir. *Little* "yok denecek kadar az" demektir ve kuramın reddedilmesine uyar, *a little* ise "biraz var" anlamı verirdi.|Kuramı destekleyen çok az kanıt var, bu yüzden bilim insanlarının çoğu onu reddediyor.
{compmuch}|Yeni telefon eski modelden çok daha pahalı.
{super} *By far* "açık ara" demektir ve bu biçimi güçlendirir.|Bu, bu yıl girdiğimiz açık ara en zor sınav.
{asas} *Almost* bu kalıbın önüne gelebilir.|Hindistan'ın nüfusu neredeyse Çin'inki kadar büyük.
{thethe}|Yaşlandıkça daha bilge oluruz.
*Information* sayılamayan bir isimdir ve hep tekil fiil ister.|Bilgilerin hiçbiri işe yaramadı.
*Most of* arkasındaki isim çoğulsa fiil de çoğul olur. Bu yüzden *has, passes* ve *was* uymaz.|Öğrencilerin çoğu sınavı geçti.
*Twice as many* + çoğul isim + *as* "iki katı kadar" demektir. *People* çoğul olduğu için *much* olmaz.|Müzeyi bu yıl geçen yılın iki katı kadar kişi ziyaret etti.
*Too* + sıfat + *to V1* "-meyecek kadar" demektir.|Böyle bir hata yapmayacak kadar zeki.
Sıfat + *enough* + *to V1* "-ecek kadar" demektir. *Enough* sıfatın önüne değil arkasına gelir.|Araba kullanacak yaşta değil.
*All of* arkasındaki isim sayılamayansa (*water*) fiil tekil olur.|Dünyadaki suyun neredeyse tamamı tuzludur.
{hardlyany}|Gece yarısından sonra konukların neredeyse hiçbiri kalmadı.`,
"quant-t5":`{thatthose} Burada yinelenmeyen söz *the cost of living* olduğu için tekil gelir.|Başkentteki yaşam maliyeti diğer kentlerdekinden önemli ölçüde yüksek.
{thatthose} Burada *temperatures* çoğuldur.|Bu yazki sıcaklıklar önceki bütün yıllarda kaydedilenlerden yüksekti.
{each} Öneriler kabul edilen şey olduğu için fiil edilgendir.|Kurul önerilerin tek birini bile kabul etmedi.
{thethe} *Clear* kısa bir sıfat olduğu için *-er* alır.|Ne kadar çok araştırma yapılırsa tablo o kadar netleşir.
*Fewer and fewer* "gittikçe daha az" demektir. Özne *young people* çoğul olduğu için fiil *choose* olur.|Gittikçe daha az genç kırsal bölgelerde yaşamayı seçiyor.
*Neither ... nor* ile fiil kendisine yakın olan özneye uyar. Yakın özne *his advisers* çoğul olduğu için *were* gelir.|Ne bakan ne de danışmanları sorunun farkındaydı.
*The amount of* tekil fiil ister. *In recent decades* bugüne uzandığı için *has increased* gelir.|Okyanuslardaki plastik miktarı son on yıllarda çarpıcı biçimde arttı.
*Half as much ... as* "yarısı kadar" demektir. *Energy* sayılamayan bir isim olduğu için *many* olmaz.|Yeni model eskisinin yaklaşık yarısı kadar enerji tüketiyor.
{super} *Of all the planets* karşılaştırmanın bütün grup içinde yapıldığını gösterir.|Güneş sistemimizdeki bütün gezegenler arasında en büyüğü Jüpiter'dir.
{each} Sertifika onlara verildiği için fiil edilgendir.|Katılımcıların her birine bir sertifika verildi.
{compmuch} *Far worse* "çok daha kötü" demektir.|Sonuçlar beklenenden çok daha kötüydü.
*Many a* + tekil isim "nice, pek çok" demektir. Anlamı çoğul olsa da fiil tekil olur: *has tried*.|Nice bilim insanı bu sorunu çözmeye çalıştı.
*The population* burada tek bir bütün sayılır ve tekil fiil alır. *Be in favour of* bir durum bildirdiği için *are being* de olmaz.|Nüfusun büyük çoğunluğu reformdan yana.
{thatthose} Burada *profits* çoğuldur. *Nowhere near* "yanına bile yaklaşmamak" demektir.|Bu yılın kârı geçen yılınkinin yanına bile yaklaşamadı.
*Little* burada "çok az şey" anlamında öznedir ve tekil fiil alır.|Yazarın özel hayatı hakkında çok az şey biliniyor.`,
"vocab-a1":`*Pivotal* "dönüm noktası olan, çok önemli" demektir. *Saving countless lives* anın önemini gösterir, *trivial* (önemsiz) ters anlam verir.|Penisilinin keşfi tıp tarihinde bir dönüm noktasıydı ve sayısız hayat kurtardı.
*Considerably* "önemli ölçüde" demektir ve artış bildiren *increase, grow, rise* ile çok kullanılır.|Şirketin kârı, yurt dışındaki güçlü satışlar sayesinde bu yıl önemli ölçüde arttı.
*Compelling evidence* "ikna edici, güçlü kanıt" demektir. *Despite* zıtlık kurar: kanıt güçlü olduğu hâlde adam suçsuz bulunmuş.|Aleyhindeki güçlü kanıtlara rağmen jüri adamı suçsuz buldu.
*Detrimental* "zararlı" demektir ve *have a detrimental effect on* kalıbında çok görülür. *Beneficial* (yararlı) anlamın tersidir.|Ormansızlaşma bölgenin yaban hayatı üzerinde zararlı bir etki yarattı.
*Rapidly* "hızla" demektir ve *spread* ile sık kullanılır. Önlem alınmazsa ne olacağına dair uyarıya yalnız bu sözcük uyar.|Uzmanlar, önlem alınmazsa hastalığın hızla yayılabileceği konusunda uyarıyor.
*Launch a plan* "bir planı başlatmak" demektir. *Prevent* (önlemek), *deny* (reddetmek) ve *ignore* (görmezden gelmek) amaca ters düşer.|Hükümet gençler arasındaki işsizliği azaltmak için yeni bir plan başlattı.
*Support a theory* "bir kuramı desteklemek" demektir. Kanıt ile kuram arasında kurulabilecek ilişki budur, *prevent, reduce* ve *delay* kuramla kullanılmaz.|Yeni kanıtlar, kentin bir depremle yıkıldığı kuramını destekliyor.
*Pressing* "acil, ivedi" demektir ve *problem, challenge, issue* ile kullanılır.|Birçok uzman iklim değişikliğinin çağımızın en acil sorunu olduğuna inanıyor.
*Abandon* "vazgeçmek, terk etmek" demektir. Kaynak eksikliği olumsuz bir nedendir, *enhance* (geliştirmek) ve *accelerate* (hızlandırmak) uymaz.|Şirket kaynak eksikliği yüzünden planlarından vazgeçmek zorunda kaldı.
*Far-reaching* "geniş kapsamlı, etkisi büyük" demektir ve *implications, consequences, effects* ile kullanılır.|Keşfin kanser tedavisi açısından geniş kapsamlı sonuçları var.
*Confirm* "doğrulamak" demektir. İlacın yakında eczanelere gelecek olması güvenli bulunduğunu gösterir, öbür fiiller kuşku ya da ret bildirir.|Yıllar süren denemelerden sonra bilim insanları ilacın çocuklar için güvenli olduğunu doğruladı, bu yüzden yakında eczanelerde bulunacak.
*Extensive damage* "büyük çaplı hasar" demektir. *Across the region* sözü de zararın geniş bir alana yayıldığını gösterir.|Şiddetli yağmur bölge genelinde ekinlerde büyük çaplı hasara yol açtı.
*Be expected to* "-mesi beklenmek" demektir ve *to V1* alır. *Avoid, deny* ve *postpone* ise *to V1* almaz.|Yeni yasanın trafik kazalarını önemli ölçüde azaltması bekleniyor.
*Emphasise the importance of* "-in önemini vurgulamak" demektir ve çok sık görülen bir kalıptır.|Konuşmacı, yoksulluğu azaltmada eğitimin önemini vurguladı.
*Overwhelming demand* "çok yoğun talep" demektir. Konserin yinelenmesi ilginin büyük olduğunu gösterir, *negligible* (yok denecek kadar az) uymaz.|Yoğun talep üzerine konser gelecek hafta yinelenecek.`,
"vocab-a2":`*Abandon* "vazgeçmek, terk etmek" demektir. Ekonomik kriz gibi olumsuz bir neden planların bırakıldığını düşündürür.|Şirket ekonomik kriz yüzünden planlarından vazgeçmek zorunda kaldı.
*Identify a link between* "arasında bir bağ saptamak" demektir. Araştırma cümlelerinde sık geçen bir kalıptır.|Araştırmacılar kötü uyku ile kalp hastalığı arasında bir bağ saptadı.
*Effective in V-ing* "-mekte etkili" demektir ve ilaç, yöntem, önlem gibi sözlerle kullanılır.|Yeni ilacın enfeksiyonu tedavi etmede son derece etkili olduğu görüldü.
*Impose a tax on* "-e vergi koymak" demektir. *Impose* ceza ve yasak için de kullanılır: *impose a fine, impose a ban*.|Hükümet lüks mallara vergi koymayı planlıyor.
*Vital* "hayati, çok önemli" demektir. *A vital source of income* "çok önemli bir gelir kaynağı" anlamındadır.|Turizm birçok kıyı kasabası için hayati bir gelir kaynağı.
*Erupt* yanardağ için "patlamak" demektir. Yazımı benzeyen *emerge* "ortaya çıkmak", *evolve* "gelişmek" anlamındadır.|Yanardağ her an patlayabilirdi, bu yüzden bölge boşaltıldı.
*Contradictory* "birbiriyle çelişen" demektir. Okurların kafasının karışması sonuçların uyuşmadığını gösterir, *identical* (aynı) uymaz.|İki çalışma çelişkili sonuçlara ulaştı, bu da birçok okurun kafasını karıştırdı.
*Vulnerable to* "-e karşı savunmasız" demektir. *Immune to* (bağışık) ve *resistant to* (dayanıklı) bunun tersidir.|Birçok tür yaşam alanı kaybı yüzünden yok olmaya karşı savunmasız.
*Emphasize the importance of* "-in önemini vurgulamak" demektir. *Neglect* (ihmal etmek) ve *conceal* (gizlemek) konuşmadaki amaca uymaz.|Müdür konuşmasında ekip çalışmasının önemini vurguladı.
*Obstacle* "engel" demektir. *Despite* zıtlık kurduğu için olumsuz bir sözcük gerekir, öbür şıkların dördü de olumludur.|Birçok engele rağmen ekip projeyi zamanında bitirmeyi başardı.
*Implementation* "uygulama, yürürlüğe koyma" demektir ve *law, policy, plan* ile kullanılır. *Extinction* "yok olma", *imitation* "taklit" anlamındadır.|Yeni yasanın uygulanması birkaç ay sürecek.
*Imitate* "taklit etmek" demektir. *Without realising it* (farkında olmadan) sözü de buna uyar.|Çocuklar farkında olmadan ebeveynlerinin alışkanlıklarını taklit eder.
*Confirm* "doğrulamak" demektir. Yazımı benzeyen *confine* "sınırlamak", *confer* "danışmak", *concede* "kabullenmek" anlamındadır.|Bilim insanının kuramı yeni deney verileriyle doğrulandı.
*A threat to* "-e yönelik tehdit" demektir. *Shortage* (kıtlık) olumsuz bir durum olduğu için *benefit* (yarar) ve *reward* (ödül) uymaz.|Temiz su kıtlığı bölgedeki milyonlarca insan için ciddi bir tehdit.
*A considerable number of* "çok sayıda" demektir. *Attract* olumlu bir çoğunluk ister, *negligible* (önemsenmeyecek kadar az) tersidir.|Müze her yıl çok sayıda ziyaretçi çekiyor.`,
"vocab-a3":`*Bring about* "yol açmak, sağlamak" demektir ve *change, growth* gibi sözlerle kullanılır. *Put off* "ertelemek", *turn down* "reddetmek" anlamındadır.|Ekonomik reformlar beklenen büyümeyi sağlayamadı.
*Pave the way for* "-in yolunu açmak" demektir ve kalıp olarak öğrenilmelidir.|Penisilinin keşfi modern antibiyotiklerin yolunu açtı.
*Suspend* "askıya almak" demektir. İki tarafın da uzlaşmayı reddetmesi görüşmelerin durduğunu gösterir, *sustain* ise "sürdürmek" anlamındadır.|İki taraf da uzlaşmayı reddedince görüşmeler askıya alındı.
*With caution* "ihtiyatla" demektir. Örneklemin küçük olması sonuçlara temkinli yaklaşmayı gerektirir.|Örneklem küçük olduğu için anketin sonuçları ihtiyatla yorumlanmalıdır.
*Decipher* "çözmek, okuyup anlamak" demektir ve eski yazı ya da şifre için kullanılır. *Deplete* "tüketmek", *deter* "caydırmak" anlamındadır.|Birçok sözcüğü artık kullanılmadığı için eski metni çözmek son derece zor.
*Sluggish* "ağır, yavaş işleyen" demektir. *Criticised for* olumsuz bir özellik ister, öbür şıkların dördü de olumludur.|Hükümet krize ağır tepki vermesi yüzünden eleştirildi.
*Jeopardise* "tehlikeye atmak" demektir. Yükselen deniz olumsuz bir etkendir, *alleviate* (hafifletmek) ve *facilitate* (kolaylaştırmak) uymaz.|Yükselen deniz seviyesi kıyı bölgelerinde yaşayan milyonlarca insanı tehlikeye atıyor.
*Engaging* "ilgi çekici, sürükleyici" demektir. Öğrencilerin dersi nadiren kaçırması olumlu bir sıfat ister, *tedious* ve *monotonous* "sıkıcı, tekdüze" anlamındadır.|Profesörün dersleri o kadar ilgi çekiciydi ki öğrenciler nadiren kaçırırdı.
*It is imperative that* "... -mesi şarttır" demektir. *Negligible* "önemsiz", *optional* "isteğe bağlı" anlamındadır.|Sağlıklı gelişim için küçük çocukların yeterince uyuması şarttır.
*Soar* "fırlamak, hızla yükselmek" demektir. Başarılı bir ürün kârı artırır, *plummet* (çakılmak) ve *dwindle* (azalmak) tersidir.|Şirket başarılı yeni bir ürün çıkardıktan sonra kârı hızla yükseldi.
*Condemn* "kınamak, sert biçimde eleştirmek" demektir. Konunun gerçekçi olmaması olumsuzdur, övgü bildiren *commend, applaud, praise* uymaz.|Eleştirmenler filmi gerçekçi olmayan konusu yüzünden sert biçimde eleştirdi.
*Hibernate* "kış uykusuna yatmak" demektir. *Migrate to* "göç etmek" anlamındadır ama arkasından bir yer adı ister.|Bazı hayvanlar enerji tasarrufu için kış aylarında uykuya yatar.
*Rapidly* "hızla" demektir ve *spread* ile sık kullanılır. Kampların kalabalık olması da hızlı yayılmayı açıklar.|Hastalık kalabalık mülteci kamplarında hızla yayıldı.
*Compelling evidence* "ikna edici kanıt" demektir. *Flimsy* "zayıf", *dubious* "kuşkulu" anlamındadır ve kesin bir bilgi veren bu cümleye uymaz.|Düzenli egzersizin ruh sağlığını iyileştirdiğine dair ikna edici kanıtlar var.
*Narrow the gap between* "arasındaki farkı daraltmak" demektir. *Aim to* olumlu bir hedef bildirir, *widen, deepen* ve *enlarge* farkı büyütmek anlamına gelir.|Yeni politika zenginle yoksul arasındaki farkı daraltmayı amaçlıyor.`,
"cloze-a1":`İki cümle zıttır: uyku gerekli ama yeterince uyunmuyor. *Yet* "ancak" demektir, *so* ve *because* neden-sonuç kurardı.|Uyku sağlık için gereklidir, ancak birçok insan yeterince uyumuyor.
*Be likely* arkasından *to V1* gelir: "... -mesi olası". *Suffer from* "-den muzdarip olmak" demektir.|Bilim insanları, gecede altı saatten az uyuyan yetişkinlerin kalp hastalığı ve obeziteden muzdarip olma olasılığının daha yüksek olduğunu buldu.
*During* + isim "sırasında" demektir. *While* aynı anlamdadır ama arkasından cümle ister.|Bunun bir nedeni, bedenin derin uyku sırasında kendini onarmasıdır.
Virgülden sonra sonucu ekleyen kısaltma *V-ing* ile kurulur: *which makes* yerine *making*.|Uykusuzluk beyni de etkiler, odaklanmayı ve bilgileri hatırlamayı zorlaştırır.
*Recommend* arkasından *V-ing* alır: *recommend keeping*. *To V1* gelmesi için araya kişi girmesi gerekirdi.|Uzmanlar bu yüzden hafta sonları bile düzenli bir uyku saatine uymayı öneriyor.
*Stretch for* + uzaklık "... boyunca uzanmak" demektir. Uzaklık da süre gibi *for* ile verilir.|Avustralya kıyısı boyunca 2.300 kilometreden uzun bir alana yayılır.
Boşluktan sonraki cümlecik tam olduğu için tek başına *which* olmaz. "Bu olayda" anlamı *in which* ile verilir.|Ancak son yıllarda yükselen deniz sıcaklıkları yaygın mercan ağarmasına yol açtı; bu olayda mercanlar rengini yitirir ve çoğu zaman ölür.
*Unless* "... -mezse" demektir. Resifin yok olması, önlem alınmaması koşuluna bağlıdır.|Bilim insanları, sera gazı salımını azaltmak için acil önlem alınmazsa resifin büyük bölümünün on yıllar içinde yok olabileceği konusunda uyarıyor.
*Effort* arkasından *to V1* gelir: *efforts to protect* "koruma çabaları".|Resifi koruma çabaları arasında kirliliği azaltmak ve mercanla beslenen türleri denetim altına almak yer alıyor.
*Depend on* "-e bağlı olmak" demektir ve başka edat almaz.|Yine de birçok uzman resifin geleceğinin küresel iş birliğine bağlı olduğuna inanıyor.
*Be able* arkasından *to V1* gelir: "-ebilmek".|Küçük çocuklar yeni sesleri yetişkinlerden daha kolay taklit edebilir.
Virgülden sonra önceki cümlenin tamamından söz eden zamir *which* olur: "bu da ...". *That* virgülden sonra gelmez.|Bu da ana dili konuşurununkine yakın bir aksan geliştirmelerine yardımcı olur.
Önce çocukken öğrenmenin, sonra ilerleyen yaşta öğrenmenin yararı anlatılıyor. Bu dönüşü zıtlık kuran *However* sağlar.|Ancak bir dili ilerleyen yaşta öğrenmek de çok yararlıdır.
Boşluktan sonra hemen fiil (*study*) geldiği için özne eksiktir. İnsan için özne yerinde *who* kullanılır.|Yabancı dil öğrenen yetişkinler, yaşlılıkta bellek sorunlarının başlamasını geciktirebilir.
*Never too late to V1* "... -mek için asla geç değil" demektir. *Too* + sıfat arkasından *to V1* gelir.|Kısacası, yeni bir dil öğrenmek için asla geç değildir.`,
"cloze-a2":`*Play a role in* "-de rol oynamak" demektir ve hep *in* alır.|Bal arıları tarımda çok önemli bir rol oynar.
*Depend on* "-e bağlı olmak" demektir ve başka edat almaz.|Yediğimiz besinlerin yaklaşık üçte biri arıların ve öbür böceklerin tozlaştırmasına bağlıdır.
Virgülden sonra önceki cümlenin tamamından söz eden zamir *which* olur: "bu da ...". *That* virgülden sonra gelmez.|Ancak son yıllarda arı sayısı keskin biçimde azaldı, bu da hem çiftçileri hem bilim insanlarını kaygılandırıyor.
Özne *several factors* çoğuldur ve asıl fiil eksiktir: *contribute*. Araya giren *such as ...* bölümü özneyi değiştirmez.|Araştırmacılar böcek ilaçları, hastalık ve yaşam alanı kaybı gibi çeşitli etkenlerin bu azalmaya katkıda bulunduğuna inanıyor.
*Unless* "... -mezse" demektir. Sonuçların ağır olması, önlem alınmaması koşuluna bağlıdır.|Acil önlem alınmazsa küresel gıda üretimi açısından sonuçlar ağır olabilir.
*Not ... but ...* "... değil, ..." demektir. *Not a single road* karşısında *but a network* gelir.|İpek Yolu tek bir yol değil, Doğu ile Batı'yı birbirine bağlayan bir ticaret yolları ağıydı.
*For centuries* burada geçmişte kapanmış bir dönemi anlatır, bu yüzden V2 gelir. *Have transported* işin bugün de sürdüğünü söylerdi.|Tüccarlar yüzyıllar boyunca bu yollarda ipek, baharat ve değerli taş taşıdı.
Anlatım geçmiş zamandadır, düşünceler de yayılan şeydir: *were spread*. Özne çoğul olduğu için *was* olmaz.|Ancak yolculuk eden yalnızca mallar değildi; düşünceler, dinler ve teknolojiler de yayıldı.
*As* burada "çünkü" anlamında neden bildirir: deniz ticareti ucuzlayınca yollar önemini yitirmiş. *Despite* arkasından cümle almaz.|Deniz ticareti daha ucuz ve güvenli hâle geldiği için yollar 15. yüzyıldan sonra önemini yitirdi.
*Regard sth as* "bir şeyi ... olarak görmek" demektir ve hep *as* ile kurulur.|Bugün tarihçiler İpek Yolu'nu küreselleşmenin ilk örneklerinden biri olarak görüyor.
*Better at* "-de daha iyi" demektir, *good at* kalıbının karşılaştırma biçimidir.|Çalışmalar, iki dilli insanların sorun çözmede ve işler arasında geçiş yapmada çoğu zaman daha iyi olduğunu gösteriyor.
Yeni cümle aynı yönde bir yarar daha ekliyor: *Moreover* "ayrıca". *However* zıtlık kurardı.|Ayrıca bir dil öğrenmek yaşlılıkta bellek sorunlarının başlamasını geciktirebilir.
*Other* + çoğul isim "başka" demektir. *Another* tekil isimle kullanılır, *others* ise arkasına isim almaz.|İki dille büyüyen çocuklar ilerleyen yaşlarda başka dilleri daha kolay öğrenme eğilimindedir.
*Adults* sözcüğünü niteleyen bir cümlecik gerekir: *who* + çekimli fiil. *Adults* çoğul olduğu için *who decides* uymaz.|Yine de başlamak için hiçbir zaman geç değildir; yeni bir dil öğrenmeye karar veren yetişkinler de bu yararları görebilir.
*Provided that* "... şartıyla" demektir ve yararların hangi koşulda görüleceğini söyler. *So that* amaç bildirirdi.|Düzenli alıştırma yapmaları şartıyla yetişkinler de bu yararları görebilir.`,
"cloze-a3":`Etiyopya bir yerdir ve boşluktan sonraki cümlecik tamdır: *where*. Araya giren *according to legend* bunu değiştirmez.|Kahve ilk kez Etiyopya'da bulundu; efsaneye göre orada bir keçi çobanı, hayvanlarının bazı meyveleri yedikten sonra canlandığını fark etti.
Yemen ve Arap dünyası yer bildirir, boşluktan sonraki cümlecik de tamdır: *where*. *Which* için özne ya da nesne eksik olmalıydı.|Kahve oradan Yemen'e ve Arap dünyasının geri kalanına yayıldı; ilk kahvehaneler 15. yüzyılda burada açıldı.
"Orada" anlamı *in which* (= *where*) ile verilir. Cümlecik tam olduğu için tek başına *which* olmaz.|Bu kahvehaneler kısa sürede insanların konuşmak, müzik dinlemek ve oyun oynamak için buluştuğu önemli toplumsal merkezlere dönüştü.
*By* + geçmiş bir tarih, o ana kadar tamamlanmış eylemi gösterir: *had reached*. *Has reached* bugüne bağlanırdı.|17. yüzyıla gelindiğinde kahve Avrupa'ya ulaşmıştı ve orada hızla yaygınlaştı.
Edilgen anlamlı cümlecik V3 ile kısaltılır: *which is produced* yerine *produced*. Kahve üretilen şeydir.|Bugün milyonlarca çiftçinin ürettiği kahve, dünyada en çok ticareti yapılan ürünlerden biridir.
*Essential for* "için gerekli" demektir. Aynı anlamda *essential to* da kullanılır, *from* ve *with* kullanılmaz.|Uyku sağlık için gereklidir.
*Be more likely to V1* "olasılığı daha yüksek olmak" demektir ve sözcük sırası hep böyledir: *are more likely to have*.|Yeterince uyumayan insanların dikkat ve ruh hâli sorunları yaşama olasılığı daha yüksektir.
Daha çok uykuya ihtiyaç duymaları ile geç saate kadar uyanık kalmaları zıttır: *yet* "ancak, oysa".|Özellikle gençler yetişkinlerden daha çok uykuya ihtiyaç duyar, ancak birçoğu telefonunu kullanarak geç saatlere kadar uyanık kalır.
*As* burada "çünkü" anlamında neden bildirir: ışık uykuya dalmayı zorlaştırır. *Although* zıtlık kurardı.|Cihazların ışığı uykuya dalmayı zorlaştırabildiği için uzmanlar ekranları yatmadan en az bir saat önce kapatmayı öneriyor.
*Make a difference* "fark yaratmak" demektir. *Do* ve *take* bu kalıpta kullanılmaz.|Günlük alışkanlıklardaki küçük değişiklikler büyük fark yaratabilir.
*Contrary to popular belief* "yaygın inanışın aksine" demektir. Cümle yaygın bir yanlışı düzelttiği için *according to* anlama uymaz.|Yaygın inanışın aksine uzaydan çıplak gözle görülemez.
*In order to* + V1 amaç bildirir. *So that* ise arkasından özne ve fiil isterdi.|Duvar, Çin devletlerini istilalardan korumak için yüzyıllar boyunca inşa edildi.
*Because of* + isim neden bildirir: ağır koşullar ölümlere yol açmış. *In spite of* zıtlık kurardı.|Yapımında milyonlarca işçi çalıştı ve birçoğu ağır koşullar yüzünden öldü.
*Have* arkasından V3 gelir. *Collapse* nesne almayan bir fiil olduğu için edilgen (*been*) yapılmaz.|Duvarın büyük bölümleri çökmüş olsa da her yıl hâlâ milyonlarca turist çekiyor.
Virgülden sonra önceki cümlenin tamamından söz eden zamir *which* olur: "bu da ...". *That* virgülden sonra gelmez.|Bu da onu önemli bir gelir kaynağı yapıyor.`,
"complete-a1":`*Although* zıtlık ister: umut veren başlangıca ters düşen bir sonuç gerekir. Öbür şıklar olumlu başlangıçla aynı yöndedir.|Yeni tedavi ilk denemelerde umut verici görünse de sonraki çalışmalar birkaç ciddi yan etki ortaya çıkardı.
*As long as* koşul bildirir ve ana cümle *will* + V1 ister. Fosil yakıt yakmayı sürdürmenin sonucu ısınmadır.|İnsanlar fosil yakıtları şu anki hızla yakmayı sürdürdükçe küresel sıcaklıklar yükselmeye devam edecek.
Müzenin ziyaretçi çekmesinin nedeni aranıyor: *thanks to* "sayesinde" demektir. *Whereas it was rarely visited* bu sonuçla çelişir.|Eşsiz antik sanat koleksiyonu sayesinde müze her yıl binlerce ziyaretçi çekiyor.
*The more ...* ile başlayan cümlenin ikinci bölümü de *the* + karşılaştırma ister. Bunu yalnız *the healthier and happier* sağlıyor.|Çocuklar açık havada ne kadar çok zaman geçirirse o kadar sağlıklı ve mutlu olma eğilimindedir.
*Unlike* "-in aksine" demektir. Doğuran memelilere ters düşen bir örnek gerekir, bu da yumurtlayan ornitorenktir.|Yavrularını doğuran memelilerin çoğunun aksine ornitorenk yumurtlar.
*Since* burada "... -diği için" demektir. Deneyin yinelenmesinin nedeni ilk sonuçların kesin olmamasıdır (*inconclusive*).|İlk sonuçlar kesin olmadığı için araştırmacılar deneyi daha büyük bir grupla yinelemeye karar verdi.
*Some scientists* karşısında *others* gelir ve *while* iki karşıt görüşü bağlar.|Bazı bilim insanları yapay zekânın yok ettiğinden daha çok iş yaratacağını savunurken bazıları kitlesel işsizliğe yol açacağından korkuyor.
*If ... were to V1* gerçekleşmesi zayıf bir koşuldur ve ana cümlede *would* + V1 ister. Zamanı uyan tek şık budur.|Grönland'daki buzlar tamamen eriyecek olsa küresel deniz seviyesi birkaç metre yükselirdi.
*Only in the nineteenth century* geç kalmış bir yeniden keşfi anlatır. Eski ünü bununla zıttır, bu yüzden *although* gerekir.|Antik çağda ünlü olmasına rağmen kent ancak on dokuzuncu yüzyılda yeniden keşfedildi.
*Not until* başa gelince ana cümle devrik olur. Geçmiş için doğru sıra *did the doctors allow* biçimindedir.|Doktorlar ziyaretçilere ancak hastanın durumu düzelince izin verdi.
*Even though* zıtlık ister: yatırım yapılmış ama sorun sürüyor. Öbür şıklar yatırımın beklenen sonuçlarıdır.|Kent toplu taşımaya çok para yatırmış olsa da trafik sıkışıklığı ciddi bir sorun olmayı sürdürüyor.
Hastalanma olasılığının düşük olmasının nedeni aranıyor: *as* burada "... -diği için" demektir. *They* sözcüğü de meyve ve sebze yiyenleri gösterir.|Bol meyve ve sebze yiyen insanlar temel vitaminleri aldığı için bazı hastalıklara yakalanma olasılıkları daha düşüktür.
İki virgül arasındaki ek bilgi *which* ile verilir ve köprüyü anlatır. *That* virgülden sonra gelmez, *where* ve *whose* anlama uymaz.|Gelecek yıl açılması beklenen yeni köprü iki kent arasındaki yolculuk süresini yarıya indirecek.
*So many* + isim + *that* "o kadar çok ... ki" demektir. Kalıbı tamamlayan tek şık *that* ile başlayandır.|İşe o kadar çok kişi başvurdu ki şirket ek görüşmeler yapmak zorunda kaldı.
*Whereas* iki durumu karşılaştırır. Yalnızca yetişkinleri inceleyen çalışmaların karşısına çocukları da kapsayan araştırma gelir.|Önceki çalışmalar yalnızca yetişkinlere odaklanırken yeni araştırma çocukları ve gençleri de kapsıyor.`,
"complete-a2":`*Although* zıtlık ister: çok pahalı olmasına karşın çok satılması beklenmedik bir sonuçtur.|Yeni akıllı telefon çok pahalı olmasına rağmen dünya çapında milyonlarca adet sattı.
*If* + *had V3* koşulunun sonucu bugünü anlatıyorsa *would* + V1 gelir. *Today* bunun ipucudur.|Hükümet eğitime daha fazla yatırım yapmış olsaydı ülke ekonomisi bugün daha güçlü olurdu.
*Since* burada "... -diği için" demektir. Çalışmanın uzatılmasının nedeni ilk sonuçların umut verici olmasıdır.|İlk sonuçlar umut verici olduğu için araştırma ekibi çalışmayı bir yıl daha uzatmaya karar verdi.
*Not only* karşılığında *but also* ister. Bu çifti tamamlayan tek şık budur.|Fırtına yüzlerce eve zarar vermekle kalmadı, binlerce kişiyi de elektriksiz bıraktı.
İki virgül arasındaki ek bilgi *which* ile verilir. *That* virgülden sonra kullanılmaz, *where* ve *whose* arkalarındaki fiille uyuşmaz.|1850'de açılan müze dünyanın her yerinden ziyaretçi çekiyor.
*Despite* + *V-ing* "... -mesine rağmen" demektir. Diplomasının olması ile iş bulamaması zıttır, öbür şıklar neden ya da amaç bildirir.|Mühendislik diploması olmasına rağmen kendi alanında iş bulamadı.
*The more ...* ile başlayan cümlenin ikinci bölümü de *the* + karşılaştırma + özne + fiil sırasıyla kurulur.|Ne kadar çok okursan o kadar çok sözcük öğrenirsin.
*Unless* gelecekteki olumsuz bir koşuldur, ana cümle *will* + V1 olur. Zamanı ve anlamı uyan tek şık budur.|Bilim insanları, karbon salımı azaltılmazsa küresel sıcaklıkların yükselmeye devam edeceği konusunda uyarıyor.
*Still prefer* beklenenin tersini gösterir, bu yüzden *even though* gerekir: e-kitaplar daha ucuz ama insanlar basılıyı seçiyor.|E-kitaplar daha ucuz ve taşıması kolay olsa da birçok insan hâlâ basılı kitap almayı tercih ediyor.
*Because* neden bildirir: çocukların daha kolay öğrenmesi beyinlerinin daha esnek olmasındandır. *Although* zıtlık kurardı.|Çocuklar dilleri yetişkinlerden daha kolay öğrenir, çünkü beyinleri daha esnektir.
{bythepast}|Polis geldiğinde hırsızlar çoktan kaçmıştı.
*Thanks to* "sayesinde" demektir ve başarının nedenini verir. *In spite of* ve *although* ise zıtlık kurardı.|Proje, bütün gönüllülerin sıkı çalışması sayesinde başarılı oldu.
*It is essential that* kalıbından sonra fiil yalın kalır: *every employee follow*. Öbür şıklar çekimli fiil ya da *to V1* kullanıyor.|Her çalışanın güvenlik kurallarına uyması çok önemlidir.
Ana cümledeki *will come* gerçek bir koşul ister: *if* + geniş zaman. Yasa onaylanan şey olduğu için *is approved* gelir.|Meclis onaylarsa yeni yasa gelecek ocak ayında yürürlüğe girecek.
*Whereas* iki bölgeyi karşılaştırır. Soğuk ve yağışlı kuzeyin karşısına sıcak ve kurak güney gelir.|Ülkenin kuzeyi soğuk ve yağışlıyken güneyi sıcak ve kurak bir iklime sahiptir.`,
"complete-a3":`*Had ... been noticed*, *if* düşürülmüş 3. tip koşuldur. Ana cümlede *could have been V3* gerekir.|Uyarı işaretleri daha önce fark edilmiş olsaydı felaket önlenebilirdi.
*In order to* amaç bildirir: fabrikayı taşımanın amacı giderleri düşürmektir.|Üretim giderlerini azaltmak için şirket fabrikasını yurt dışına taşımaya karar verdi.
*Some experts* karşısında *others* gelir ve *while* iki karşıt görüşü bağlar.|Bazı uzmanlar ekonominin yakında toparlanacağına inanırken bazıları krizin yıllarca sürebileceği konusunda uyarıyor.
*So* + sıfat + *that* "o kadar ... ki" demektir ve arkasından doğal bir sonuç gelir. Çok kırılgan bir şey ancak özenle tutulur.|Eski el yazması o kadar kırılgandı ki ancak özel eldivenlerle tutulabiliyordu.
*No sooner* karşılığında *than* ister. *When* ise *hardly* ve *scarcely* ile kullanılır.|Konser başlar başlamaz elektrik kesildi.
*Still do not fully understand* onlarca yıllık çabayla zıttır: *despite*. Öbür şıkların dördü de neden bildirir.|On yıllardır süren araştırmalara rağmen araştırmacılar belleğin nasıl çalıştığını hâlâ tam olarak anlamıyor.
*The fact that ...* bölümünün tamamı öznedir ve cümlenin asıl fiili eksiktir. Çekimli fiille başlayan uygun şık *makes* ile kurulandır.|İlacın az yan etkisinin olması onu uzun süreli kullanıma uygun kılıyor.
*Only when ...* başa gelince ana cümle devrik olur: *did the scientists publish*.|Bilim insanları bulgularını ancak veriler incelendikten sonra yayımladı.
Bitkin olmaları ile aramayı sürdürmeleri zıttır, bu yüzden *although* gerekir. *Because* ve *as* neden bildirirdi.|Bitkin olmalarına rağmen gönüllüler sağ kalanları aramayı sürdürdü.
*So rapidly* karşılığında *that* ister: "o kadar hızlı ... ki".|Kentin nüfusu o kadar hızlı arttı ki konut ciddi bir soruna dönüştü.
Virgülden sonra önceki cümlenin tamamından söz eden zamir *which* olur: "bu da ...". *That* ve *what* bu yerde kullanılmaz.|Bugünlerde birçok insan evden çalışıyor, bu da kent merkezlerindeki trafiği azalttı.
*Unlike* "-in aksine" demektir. Çok girişken kardeşin karşısına yalnızlığı seven biri gelir, virgülden sonraki özne de Ali olmalıdır.|Çok girişken olan erkek kardeşinin aksine Ali yalnız vakit geçirmeyi tercih eder.
*Were* + özne + *to V1*, "... -ecek olsa" anlamında devrik bir koşuldur ve ana cümlede *would* + V1 ister.|Hükümet daha sıkı yasalar çıkaracak olsa kirlilik düzeyi önemli ölçüde düşerdi.
*Still managed to* beklenmedik bir başarıyı gösterir. En iyi oyuncunun sakatlığı ile bu zıtlığı *even though* kurar.|En iyi oyuncusu sakat olmasına rağmen takım yine de şampiyonluğu kazanmayı başardı.
*Most of* sözünden sonra insan için *whom* gelir. *Most of them* gelseydi iki ayrı cümle olurdu ve virgül yetmezdi.|Araştırmacılar 2.000'den fazla yetişkinle görüştü; çoğu işte stresli hissettiğini bildirdi.`,
"en-tr-a1":`*Although* "... olsa da", *remain a mystery* "gizem olarak kalmak" demektir. Öbür çeviriler ilerlemeyi yok sayıyor ya da gizemi çözülmüş gösteriyor.
*Lead to* "yol açmak" demektir: neden büyüme, sonuç çevre sorunlarıdır. Neden ile sonucun yerini değiştiren çeviriler yanlıştır.
*Only after ... did* "ancak ... -dıktan sonra" demektir. Önce deney yinelenmiş, sonra bulgular yayımlanmıştır; sırayı ters veren çeviriler yanlıştır.
*Suggest* burada "ileri sürmek" demektir, *prove* (kanıtlamak) kadar kesin değildir. *Be more likely to* "olasılığı daha yüksek olmak" anlamındadır.
*Despite the fact that* "... -mesine rağmen", *has not yet introduced* "henüz getirmedi" demektir. Öbür çeviriler neden ilişkisi kuruyor.
*It is estimated that* "... olduğu tahmin edilmektedir", *at risk of extinction* "yok olma tehlikesiyle karşı karşıya" demektir. Türler henüz yok olmamıştır.
*The more ..., the less ...* "ne kadar çok ... o kadar az" demektir. Toplu taşıma arttıkça sıkışıklık azalır, ikisini birlikte artıran çeviri tuzaktır.
*Not only ... but also* "yalnızca ... değil, aynı zamanda" demektir. *Fewer side effects than older treatments* yeni ilacın yararına bir karşılaştırmadır.
*Rather than* "-den çok" demektir. Çöküşün asıl nedeni askerî yenilgiler değil, ekonomik sorunlardır.
*Had ... been noticed* "fark edilmiş olsaydı", *might not have collapsed* "çökmeyebilirdi" demektir. Yani işaretler fark edilmemiş ve köprü çökmüştür.
*Account for* burada "-i oluşturmak" demektir. *Although* zıtlık kurar: yenilenebilir enerji ucuzluyor ama fosil yakıtlar hâlâ önde.
*Are read to* edilgendir: çocuklar okuyan değil, kendilerine kitap okunan kişilerdir. *Tend to* "eğiliminde olmak" demektir.
*Consist of* "-den oluşmak", *spend three years studying* "incelemek için üç yıl harcamak" demektir. Beş ülke, kuraklığın değil bilim insanlarının geldiği yerdir.
*It was not until ... that* "ancak ...-de" demektir ve olumlu çevrilir: oy hakkı yirminci yüzyılda verilmiştir.
*If no measures are taken* "önlem alınmazsa", *could become* "hâline gelebilir" demektir. Su kıtlığı neden, çatışma ise olası sonuçtur.`,
"en-tr-a2":`*Replace* "-in yerini almak" demektir: yenilenebilir enerji fosil yakıtların yerini alacak. İkisinin yerini ters veren çeviri tuzaktır. *Decade* "on yıl" demektir.
*Was closed for renovation* geçmişte olmuş, *will reopen* gelecekte olacaktır. Zamanları karıştıran çeviriler yanlıştır.
*Unless* "... -mezse" demektir: önlem alınmazsa türler yok olacak. "Alınsa bile" anlamı için *even if* gerekirdi.
*Not only ... but also* "yalnızca ... değil, aynı zamanda" demektir. *Not only* başa gelince cümle devrik olur ama anlam değişmez.
*Children who read regularly* "düzenli okuyan çocuklar", *a larger vocabulary* "daha geniş kelime dağarcığı" demektir. Neden ile sonucu ters veren çeviri tuzaktır.
*Despite its small size* "küçük olmasına rağmen", *one of the strongest economies* "en güçlü ekonomilerden biri" demektir.
*It is estimated that* "... olduğu tahmin edilmektedir", *will cost more than* "-den fazlaya mal olacak" demektir. Bedel gelecekle ilgilidir, geçmiş zamanla çevrilmez.
*The older ..., the more expensive ...* "ne kadar eski ... o kadar pahalı" demektir ve birlikte artan iki şeyi anlatır.
*Had the doctors acted*, *If the doctors had acted* demektir. *Might have survived* "hayatta kalabilirdi" anlamındadır, yani hasta gerçekte kurtulamamıştır.
*Which was written in 1920* "1920'de yazılmış olan", *is still widely read* "hâlâ geniş çapta okunmaktadır" demektir.
*Be unaware of* "farkında olmamak" demektir. *How much sugar they consume* "ne kadar şeker tükettikleri" anlamındadır.
*Postpone* "ertelemek", *launch* "piyasaya sürme" demektir. *Cancel* (iptal etmek) ile karıştırılmamalıdır.
*Are still trying to understand why* "neden ... -diğini hâlâ anlamaya çalışmak" demektir. Yani neden henüz bilinmiyor.
*As long as* "... -dığın sürece" demektir ve koşul bildirir. *Easy to use* "kullanması kolay" anlamındadır.
*Cause sth to V1* "bir şeyin ... -mesine neden olmak" demektir: neden sıcaklık, sonuç erimedir. *Alarming* "endişe verici" anlamındadır.`,
"en-tr-a3":`*Only by V-ing* "ancak ... -arak" demektir ve cümleyi devrik yapar. *Tackle* "üstesinden gelmek, başa çıkmak" anlamındadır.
*Have yet to V1* "henüz ... -memek" demektir ve olumsuz çevrilir. *Whether* "olup olmadığı" anlamındadır.
*However hard he tried* "ne kadar uğraştıysa da" demektir. Sıfat ya da zarftan önce gelen *however* "ancak" anlamına gelmez.
*The extent to which* "ne ölçüde" demektir. *Is still being debated* "hâlâ tartışılmaktadır" anlamındadır.
*Were it not for* "olmasaydı" demektir. Yani yardım vardır ve insanlar bu sayede aç kalmamaktadır.
*Suggest* "ortaya koymak, göstermek", *tend to* "eğiliminde olmak" demektir. *Prove* (kanıtlamak) ise daha kesin bir anlam taşır.
*Little did ... know* "hiç bilmiyordu" demektir. Buradaki *little* "küçük" ya da "biraz" anlamında değildir.
*Provided that* "... -dığı takdirde" demektir ve koşul bildirir. *Will be launched* edilgendir: "fırlatılacak".
*Is thought to have been abandoned* "terk edildiği düşünülmektedir" demektir. *After* depremlerin terk edilmeden önce olduğunu gösterir.
*Whereas* "... -ken, oysa" demektir ve iki kuşağı karşılaştırır. *Rely on* "güvenmek" anlamındadır.
*Hardly had ... when* "... -r -mez" demektir. Önce gemi ayrılmış, hemen ardından fırtına çıkmıştır. *Break out* "patlak vermek" anlamındadır.
*It is essential that* "... -mesi çok önemlidir" demektir. Fiilin yalın kalması (*take*) bu kalıptan gelir.
*Contrary to what many people believe* "pek çok kişinin inandığının aksine" demektir. İnsanlar yarasaları kör sanıyor ama gerçek böyle değil.
*Criticise sb for failing to V1* "... -mediği için eleştirmek" demektir. *Address* burada "adres" değil, "ele almak" anlamındadır.
*Owing to* "nedeniyle", *either ... or* "ya ... ya da" demektir. Uçuşlar zamanında yapılmamıştır.`,
"tr-en-a1":`"Yalnızca ... değil, aynı zamanda" *not only ... but also* ile, "-e göre" *according to* ile verilir. Öbür çeviriler iki sağlık türünü karşılaştırıyor.
"-meden önce" *before*, "dikkate almak" *take into account*, "zorundadır" *has to* ile verilir. Olayların sırasını değiştiren şıklar yanlıştır.
"Nesli tehlike altında" *endangered* demektir. *Extinct* ise "soyu tükenmiş" anlamındadır ve henüz olmamıştır.
"Olasılığı daha düşük" *be less likely to* ile verilir. Kitap okumanın sorun yarattığını söyleyen şık anlamı ters çevirir.
"Amacıyla" *in order to*, "vergi indirimi" *tax cut* demektir. "Planlıyor" dendiği için iş henüz yapılmamıştır, geçmiş zaman kullanılmaz.
"Yapılan kazılar" *excavations carried out*, "ortaya koymak" *reveal* demektir. "Sanıldığından çok daha eski" *much older than was thought* olur.
"-e rağmen" *despite*, "hâlâ sınırlı" *still limited* ile verilir. *Because of* zıtlığı neden ilişkisine çevirir.
"Vurgulamak" *emphasise*, "sınırlandırılması gerektiğini" *should be limited* ile verilir. Sınırlanan şey çocuklar değil, geçirdikleri süredir.
"Uzun vadeli etkiler" *long-term effects*, "henüz tam olarak bilinmemek" *be not yet fully known* ile verilir.
"Kullansaydı ... azalırdı" bugün için gerçek dışı bir koşuldur: *if* + V2, ana cümlede *would* + V1.
"Ulaşması beklenmektedir" *is expected to reach*, "2050 yılına kadar" *by 2050* ile verilir. *Since 2050* başlangıç bildirir ve anlama uymaz.
"Yalnızca ... değil, ... de" *not only ... but also* ile verilir. "Dünyanın dört bir yanından" *from all over the world* demektir.
"Gözlemlemiştir" *have observed*, "değiştirdiğini" *has altered* ile verilir. Değiştiren iklim, değişen göç yollarıdır.
"Yanıt verebilmek için" *so that it can respond* ile verilir. Sistemi geliştiren müşteriler değil, şirkettir.
"Ne kadar ... o kadar" *the* + karşılaştırma, *the* + karşılaştırma ile verilir: *the earlier ..., the sooner ...*.`,
"tr-en-a2":`"Belirtmektedir" *state*, "riskini azalttığını" *reduces the risk of* ile verilir. *Increase* (artırmak) anlamı ters çevirir.
"Yağmasına rağmen" *although it rained*, "planlandığı gibi" *as planned* ile verilir. Festival yapılmıştır, iptal edilmemiştir.
"İnsanların çoğu" *most of the people*, "geçimini sağlamak" *make a living* demektir. *Few people* ise "çok az insan" anlamındadır.
"Düşürmek için" amaç bildirir: *to reduce costs*. Öbür çevirilerde giderler artıyor ya da önceden düşmüş görünüyor.
"Çıksaydık ... yakalanmazdık" geçmişte gerçekleşmemiş bir koşuldur: *if* + *had V3*, ana cümlede *wouldn't have V3*.
"Çekmek" *attract*, "bir milyondan fazla" *more than one million* demektir. "Her yıl" geniş zaman ister.
"Yürürlüğe girmek" *come into force* demektir. "Açıkladı" geçmişte olduğu için "gireceğini" *would come* ile verilir.
"Çok daha hızlı" *much faster than* ile verilir. Kimin daha hızlı öğrendiğini ters veren şık tuzaktır.
"Uykusuzluk" *lack of sleep*, "olumsuz etkilemek" *negatively affect* demektir. Neden uykusuzluk, etkilenen hafızadır.
"Ne kadar çok ... o kadar" *the more ..., the more ...* ile verilir. Cümle öğüt vermiyor, birlikte artan iki şeyi anlatıyor.
"Nedeniyle" *due to*, "ertelendi" *was postponed* ile verilir. *Cancel* ise "iptal etmek" demektir.
"Düşünüyordu" geçmiştir: *thought*. Ondan da önce olan yok oluş *had died out* ile verilir.
"Kimse ... tahmin etmemişti" *nobody had predicted* ile verilir. *Nobody* zaten olumsuz olduğu için fiil olumlu kalır.
"Yarıya indirmek" *halve* demektir. *Double* ise "iki katına çıkarmak" anlamında tersidir.
"-mekte zorlanmak" *have difficulty V-ing*, "başa çıkmak" *cope with* demektir. *Easily* anlamı ters çevirir.`,
"tr-en-a3":`"Tesadüfen" *by chance*, "kalıntılar" *ruins* demektir. "Bulunmuştur" edilgendir ve bulan kişi *by a farmer* ile verilir.
"Önlem almadıkça" *unless ... takes measures* ile verilir. "Devam edecek" *will continue* olur.
"Olup olmadığını" *whether*, "araştırma yapılması gerekmektedir" *research needs to be done* ile verilir. Sonuç henüz belli değildir.
"Göz önünde bulundurulduğunda" *given* ile, "şaşırtıcı değildir" *it is not surprising* ile verilir. *It is surprising* anlamı ters çevirir.
"Ancak 1990'larda" *it was only in the 1990s that* ile verilir. Buradaki "ancak" *but* değil, "daha önce değil" anlamındadır.
"Ne kadar zengin olursa olsun" *no matter how rich* ile verilir. "Satın alamaz" *cannot buy* olur.
"Desteği olmasaydı" *had it not been for the support* ile verilir. Festival gerçekleşmiştir, çünkü destek vardı.
"Nesli tükenmekle karşı karşıya" *be facing extinction* demektir. Tür henüz yok olmadığı için *became extinct* yanlıştır.
"Tutarlı" *consistent with* demektir. *Contradict* ise "çelişmek" anlamında tersidir.
"O kadar hızlı ... ki" *so rapidly that* ile verilir. "Konut sıkıntısı" *housing shortage*, "ortaya çıkmak" *emerge* demektir.
"Yarıdan fazlası" *more than half of*, "belirtilmektedir" *the report states* ile verilir. *Have jobs* anlamı ters çevirir.
"Kökten" *radically*, "çalışma şekli" *the way people work* ile verilir. Değiştiren teknoloji, değişen çalışma biçimidir.
"Trafiğe kapatılmak" *be closed to traffic*, "birkaç günlüğüne" *for several days* ile verilir. Kaza önce, kapatma sonra olmuştur.
"Olumsuz etkileyebilir" *can negatively affect* ile verilir. Etkileyen ekran süresi, etkilenen uykudur.
"-den kaynaklanmak" *result from* demektir. *Despite having no economic problems* anlamı ters çevirir.`,
"reading-a1":`*Making it difficult for them to find their way back to the hive* cevabı veriyor. Çiçek azalması ve parazitler metinde ayrı nedenler olarak geçiyor.|Böcek ilaçları arıların sinir sistemine zarar verip kovana dönüş yolunu bulmalarını zorlaştırabilir.
*Climate change also disrupts the timing ...* cümlesine bakılır. *Disrupt* ile *disturb* yakın anlamlıdır.|İklim değişikliği, çiçeklerin açma zamanı ile arıların etkin olduğu zaman arasındaki uyumu da bozuyor.
*NOT mentioned* sorusunda şıklar metinde tek tek aranır. İlaçlar, çiçek kaybı, parazitler ve iklim geçiyor, kentlerdeki hava kirliliği geçmiyor.|Metinde sayılan nedenler: böcek ilaçları, yaban çiçeklerinin azalması, parazitler, hastalıklar ve iklim değişikliği.
Ana amaç metnin tamamını kapsamalıdır. Metin önce azalmanın nedenlerini, sonra arıları korumak için yapılanları anlatıyor.|Metin, arı sayısının neden azaldığını ve arıların nasıl korunabileceğini açıklıyor.
*While receiving the same salary* daha az gün çalışırken maaşın değişmediğini söylüyor. *Without a reduction in pay* bunun başka sözlerle anlatımıdır.|Çalışanlar aynı maaşı alarak haftada dört gün çalıştı.
*Productivity remained the same or even increased* ve *felt less stressed* sözleri cevabı veriyor.|Şirketlerin çoğu verimliliğin aynı kaldığını, hatta arttığını; çalışanlar da daha az stresli ve daha istekli olduklarını bildirdi.
*Critics, however, argue that ...* cümlesine bakılır. Hastane, okul ve dükkân örnekleri her gün açık olması gereken sektörlerdir.|Eleştirenler bu modelin her sektörde işe yaramayabileceğini savunuyor.
*Re-* "yeniden", *consider* "düşünmek" demektir: "yeniden düşünmek, gözden geçirmek".|Geleneksel beş günlük haftanın yakında yeniden düşünülmesi gerekebilir.
*Introduced about a century ago* beş günlük haftanın sonradan getirildiğini, *may need to be reconsidered* de değişebileceğini gösterir. Buradan kalıcı olmadığı çıkar.|Beş günlük hafta yaklaşık bir yüzyıl önce getirildi ve yakında yeniden düşünülmesi gerekebilir.
*Including* sözünden sonra sayılan kaynaklara bakılır: plastik atıklar, sentetik giysiler, kozmetik ürünler. Araba lastiği geçmiyor.|Kaynaklar arasında zamanla parçalanan büyük plastik atıklar, yıkanınca lif bırakan sentetik giysiler ve kozmetik ürünler var.
*Because they are so small* nedeni açıkça veriyor. *So small* ile *extremely small* aynı anlamdadır.|Çok küçük oldukları için mikroplastikleri çevreden temizlemek zordur.
*Scientists are not yet sure* ve *remain unknown* sözleri etkilerin henüz tam bilinmediğini söylüyor.|Bilim insanları mikroplastiklerin insan sağlığı için ne kadar tehlikeli olduğundan henüz emin değil.
*Filters for washing machines that can catch synthetic fibres* sözü, filtrelerin ne işe yaradığını söylüyor.|Araştırmacılar, çamaşır makineleri için sentetik lifleri tutabilen filtreler geliştiriyor.
*The most effective solution is to reduce the amount of plastic we produce* cevabı veriyor. *Best way* ile *most effective solution* aynı şeyi anlatır.|En etkili çözüm, ürettiğimiz plastik miktarını en başta azaltmaktır.
Yazar tehlikeyi ciddiye alıyor ama bilinmeyenleri de söylüyor ve çözüm öneriyor. Bu, kaygılı ama gerçekçi bir tutumdur.|Metin hem olası zararları hem de alınan önlemleri ölçülü bir dille anlatıyor.`,
"reading-a2":`*Often created on unused land or rooftops* cevabı veriyor. *Unused* ile *not being used* aynı anlamdadır.|Bu küçük yeşil alanlar çoğu zaman kullanılmayan arazilerde ya da çatılarda kurulur.
*Bring neighbours together and create a sense of community* toplumsal yararı söylüyor.|Ayrıca komşuları bir araya getirir ve topluluk duygusu yaratırlar.
*May be contaminated with heavy metals, so it must be tested* cümlesinde neden ve sonuç birlikte verilmiş.|Bazı kent bölgelerinde toprağa ağır metaller karışmış olabilir, bu yüzden ürün yetiştirilmeden önce toprak test edilmelidir.
Metin önce yararları, *However* sözünden sonra da güçlükleri sayıyor. İkisini birden içeren tek şık budur.|Kent bahçelerinin yararları var ama pahalı arazi ve kirli toprak gibi güçlüklerle de karşılaşıyorlar.
*Contaminated with heavy metals* "ağır metallerle kirlenmiş" demektir. Toprağın test edilmesi gereği de olumsuz bir anlam ister.|Bazı kent bölgelerinde toprağa ağır metaller karışmış olabilir.
Ana fikir metnin tamamını kapsar. Taksi şoförleri ve beyin hasarı yalnızca örnektir, ortak konu beynin yaşam boyu değişebilmesidir.|Yetişkin beyni yaşam boyunca değişebilir ve yeni bağlar kurabilir.
*The part of their brain related to spatial memory was larger than average* cevabı veriyor.|Beyinlerinin uzamsal bellekle ilgili bölümü ortalamadan büyüktü.
*Healthy areas can sometimes take over the functions of damaged ones* cevabı veriyor. *Function* ile *work* burada aynı anlamdadır.|Sağlıklı bölgeler bazen hasarlı bölgelerin görevini üstlenebilir.
*It is never too late to learn* yazarın görüşünü veriyor. Öbür şıklar metinle çelişir.|Bu bulgular, öğrenmek için hiçbir zaman geç olmadığını gösteriyor.
*For centuries, people believed that ...* cümlesine bakılır. *Stopped developing* ile *did not continue developing* aynı anlamdadır.|İnsanlar yüzyıllarca beynin çocukluktan sonra gelişmeyi bıraktığına inandı.
*Made them available mainly to the Church and the wealthy* cevabı veriyor. *The wealthy* "zenginler" demektir.|Kitaplara başlıca Kilise ve zenginler ulaşabiliyordu.
*As a result, literacy rates rose* cümlesine bakılır. *Literacy* "okuryazarlık" demektir, yani daha çok kişi okumayı öğrenmiştir.|Bunun sonucunda okuryazarlık oranı yükseldi.
*Without the printing press, the Renaissance ... might not have happened* sözü, matbaanın bu hareketlerdeki önemini gösterir.|Bazı tarihçiler, matbaa olmasaydı Rönesans'ın, Reform'un ve Bilimsel Devrim'in aynı biçimde gerçekleşmeyebileceğini savunuyor.
*Feared that dangerous ideas would spread uncontrollably* cevabı veriyor. *Uncontrollably* ile *uncontrolled* aynı kökten gelir.|Yetkililer tehlikeli düşüncelerin denetimsiz biçimde yayılacağından korkuyordu.
Metin olayları neden ve sonuçlarıyla, duygu katmadan anlatıyor. Bu, bilgilendirici (*informative*) bir üsluptur.|Metin, matbaanın Avrupa toplumunu nasıl değiştirdiğini aktarıyor.`,
"reading-a3":`*Research, however, suggests the opposite* metnin ana fikrini veriyor: aynı anda birden çok iş yapmak sanıldığı kadar verimli değildir.|Ancak araştırmalar bunun tersini gösteriyor.
*Make more mistakes and take longer to complete tasks* cevabı veriyor. *Error* ile *mistake* eş anlamlıdır.|Sık sık aynı anda birden çok iş yapanlar daha çok hata yapar ve işlerini daha uzun sürede bitirir.
*The habit is encouraged by modern technology* sözü ile arkasındaki *notifications* teknolojinin rolünü söylüyor.|Telefon ve bilgisayarlar bildirimlerle sürekli dikkatimizi istediği için bu alışkanlığı modern teknoloji teşvik ediyor.
*Turning off unnecessary alerts* son cümlede öneri olarak geçiyor. *Alert* burada *notification* ile aynı anlamdadır.|Odaklanarak çalışmak için belli süreler ayırmayı ve gereksiz uyarıları kapatmayı öneriyorlar.
*Efficiency* "verim" demektir. Görevler arası geçişin bunu düşürmesi, çalışmanın verimliliğini anlatır.|Görevler arasında geçiş yapmak verimi düşürür.
*Almost 98 percent of it is covered by ice* cevabı veriyor. *Mostly* "büyük bölümü" demektir.|Kıtanın neredeyse yüzde 98'i buzla kaplı.
*No humans live there permanently, but thousands of scientists ... work* cümlesi cevabı veriyor. *Temporarily* "geçici olarak" demektir.|Orada sürekli yaşayan insan yok ama binlerce bilim insanı araştırma istasyonlarında çalışıyor.
*Reserved for peaceful purposes and scientific research* cevabı veriyor. *Military activity is forbidden* sözü askerî üs şıkkını eler.|Kıta, 1959'da imzalanan bir antlaşmayla barışçıl amaçlara ve bilimsel araştırmaya ayrıldı.
*Scientists study the ice to learn about the Earth's past climate* cümlesindeki *to* amaç bildiriyor.|Bilim insanları buzu, Dünya'nın geçmişteki iklimini öğrenmek için inceliyor.
*Despite these harsh conditions, Antarctica is home to ...* cümlesinden çıkarılır: zorlu koşullarda da yaşam var.|Bu zorlu koşullara rağmen Antarktika şaşırtıcı bir yaşam çeşitliliğine ev sahipliği yapıyor.
*Research shows that it also benefits volunteers themselves* metnin konusunu veriyor. Bütün örnekler gönüllünün kazandıklarıyla ilgili.|Araştırmalar, gönüllülüğün gönüllülerin kendisine de yarar sağladığını gösteriyor.
*Higher levels of happiness* ve *lower blood pressure* sözleri daha mutlu ve sağlıklı olduklarını gösteriyor.|Düzenli gönüllü çalışanlar daha mutlu olduklarını söylüyor, tansiyonları da daha düşük olma eğiliminde.
*One explanation is that ...* cümlesine bakılır: amaç duygusu ve toplumsal bağlar. Öbür şıklar metinde geçmiyor.|Başkalarına yardım etmek insana amaç duygusu verir ve toplumsal bağlarını güçlendirir.
*Volunteering too much can lead to stress and exhaustion* cevabı veriyor. *Lead to* ile *cause* eş anlamlıdır.|Uzmanlar, aşırı gönüllü çalışmanın stres ve bitkinliğe yol açabileceği konusunda uyarıyor.
*Exhaustion* "bitkinlik" demektir. *Too much* ile birlikte geçmesi de aşırı yorgunluğu düşündürür.|Aşırı gönüllü çalışmak stres ve bitkinliğe yol açabilir.`,
"dialog-a1":`Ayşe'nin *That's a good idea* demesi araya bir öneri girdiğini gösterir. *Why don't you ...?* öneri kalıbıdır ve para kaygısına çözüm sunar.|Neden burs aramıyorsun? Birçok üniversite yabancı öğrencilere maddi destek veriyor.
*How long have you had ...?* süre sorar ve cevap *for* + süre ile verilir.|Yaklaşık iki haftadır. Genellikle öğleden sonra başlıyor.
*Don't worry* karşısındakinin kaygılandığını, *a temporary reading room* ise çalışacak yer aradığını gösterir.|Gerçekten mi? O zaman sınavlarıma nerede çalışacağım?
Selin bir iyi, bir kötü yan söylüyor. Bu, olumlu ve olumsuz yönleri soran bir soruya cevaptır.|Başlıca olumlu ve olumsuz yanları neler?
*You should have told me earlier* bir mazeretin söylendiğini gösterir. Hastalık, ek süre verilmesini gerektiren bir nedendir.|Geçen haftanın çoğunda hastaydım ve bitiremedim.
*Yes, here it is* "Evet, buyurun" demektir. Demek ki satıcı bir şey istemiştir: fiş.|Fişi yanınızda mı?
*Exactly* görüş birliğini, *take measures immediately* de durumun ciddi olduğunu gösterir.|Evet, rakamlar gerçekten endişe verici.
*We often work in teams* sözü, adayın insanlarla çalışmada iyi olduğunu söylediğini gösterir.|İletişim kurmakta ve farklı insanlarla çalışmakta iyiyim.
Ali sevdiği dersi söylüyor. Demek ki Zeynep hangi derslerden hoşlandığını sormuş.|En çok hangi derslerden hoşlanıyorsun?
*Where is platform 7?* sorusu, görevlinin 7. peronu söylediğini gösterir. *Oh no!* da yanlış yerde beklediğini anlatır.|Hayır, Ankara treni bugün 7. perondan kalkıyor.
*You should put your phone away earlier* sözü, oğlunun telefon yüzünden geç yattığını gösterir.|Pek sayılmaz, gece ikiye kadar video izledim.
*Yes, and it's great that ...* görüşe katılıp bir olumlu yan daha ekliyor. Önceki söz de olumlu olmalıdır.|Kesinlikle, bölgeyi çok daha hoş bir yer yaptı.
*Yes, but you should continue ...* bir soruya verilen koşullu onaydır. Hasta iyileşip iyileşmediğini sormuş olmalı.|Bu harika bir haber! İyileştiğim anlamına mı geliyor?
*That's true, but there are more stations* sözü, şarj yeri bulma kaygısına verilen cevaptır.|Şarj edecek yer bulmak seni kaygılandırmıyor mu?
*I think I understand it now* öğretmenin konuyu yeniden açıkladığını gösterir.|Elbette. Sana birkaç örnek daha vereyim.`,
"dialog-a2":`*No, I haven't* cevabı *Have you ...?* sorusunu gösterir. *How can I do that?* da önerilen işin nasıl yapılacağını soruyor.|İhtiyacın olmayan dosyaları silmeyi denedin mi?
*Does it hurt when you bend it?* sözündeki *it* bükülebilen bir yeri gösterir: diz.|Dün bisikletten düştüm ve dizimi incittim.
*Great, could I try it on?* müşterinin istediği bedenin bulunduğunu gösterir.|Evet, büyük ve çok büyük bedenleri var.
*You missed a great game!* maçı izlemediğini gösterir. Çalışmak zorunda kalması bunun nedenidir.|Hayır, geç saate kadar çalışmak zorunda kaldım.
*Make sure you bring it tomorrow* ödevin yapıldığını ama getirilmediğini gösterir.|Özür dilerim, evde unuttum.
*Mostly for writing reports* bir amaç bildirir ve *What ... for?* sorusunun cevabıdır.|Onu ne için kullanacaksın?
*Could I have your name?* sorusu, rezervasyonu kontrol etmek için sorulur.|İki gecelik rezervasyonum var.
*It's worth the wait* (beklemeye değer) kalabalığın iyi bir nedeni olduğunu gösterir.|Çünkü yemekler harika.
*I know it's difficult* karşısındakinin sürenin kısalığından yakındığını gösterir.|Bu bize çok az zaman bırakıyor!
*Yes, she studied really hard for it* sözü, haberi ilk kez duyup sevinen birine verilen cevaptır.|Yok canım! Bu harika bir haber.
*OK, it's not far anyway* yürümeye karar verildiğini gösterir.|Yürüyelim. Güzel bir gün.
*No, that might upset your stomach* bir şeye izin verilip verilmediğinin sorulduğunu gösterir: ilacı aç karnına almak.|Onları yemekten önce alabilir miyim?
*Mostly by local workers* "kim tarafından" sorusunun cevabıdır.|Kim yaptı onu?
*That's a good idea* bir öneri geldiğini, film izleme düşüncesi de önerinin dinlenmeyle ilgili olduğunu gösterir.|Neden ara verip dinlenmiyorsun?
*We value innovation a lot* (yeniliğe çok değer veriyoruz) sözü, adayın yenilikten söz ettiğini gösterir.|Yenilikçi ürünlerinizi beğeniyorum ve katkıda bulunmak isterim.`,
"dialog-a3":`Profesör ne yapılacağını söylüyor: *Start each paragraph with ...*. Demek ki öğrenci yazısını nasıl düzelteceğini sormuş.|Onu nasıl geliştirebilirim?
*And what are you doing about it?* sözündeki *it*, belediye başkanının söylediği sorunu gösterir.|Kuşkusuz, uygun fiyatlı konut eksikliği.
*Some patients reported mild headaches* bir yan etkiyi anlatır, soru da bununla ilgili olmalıdır.|Herhangi bir yan etkisi oldu mu?
*Yes, it's 45821* karşıdakinin bir numara istediğini gösterir.|Bunu duyduğuma üzüldüm. Sipariş numaranız var mı?
*I know it's a risk* karşısındakinin riskten söz ettiğini gösterir.|Bu biraz riskli değil mi?
*Only if the weather stays dry* "ancak hava yağışsız geçerse" demektir. Soru, sürenin tutup tutmayacağıyla ilgili olmalıdır.|Bu tarihe yetişeceğinizden emin misiniz?
*True, but ...* olumsuz bir yanın söylendiğini ve kabul edildiğini gösterir: uzaklık.|Evet, ama merkeze biraz uzak.
*We'll work on it in tomorrow's training* oyuncunun nasıl gelişeceğini sorduğunu gösterir.|Daha iyi olmak için ne yapmalıyım?
Memur pasaportu alınca bir sonraki soruya geçiyor. *Here you are* bir şeyi uzatırken söylenir.|Elbette, buyurun.
*Then I'll definitely watch it* filmin övüldüğünü gösterir. *Why* sorusu da *because* ile başlayan bir cevap ister.|Çünkü eleştirmenler yılın en iyi filmi olduğunu söylüyor.
*That makes sense* bir öneri geldiğini, *know what to look for in the text* de bunun soruları önceden okumak olduğunu gösterir.|Paragrafı okumadan önce soruları okumayı dene.
*Because of rising energy costs* bir nedendir. Demek ki *Why?* diye sorulmuş.|Gerçekten mi? Neden?
*Because the light can damage ...* yasağın nedenini açıklıyor. Olumsuz bir ricanın nedeni *Why not?* ile sorulur.|Neden çekemiyoruz?
*That's a good idea. I'll practise ...* prova önerisini gösterir. *Rehearse* "prova yapmak" demektir.|Neden birkaç kez prova yapmıyorsun?
*Not at all* "hiç değil" demektir ve *Is it ...?* sorusuna cevaptır. Yalnızca limon ve zeytinyağı kullanılması, acı olup olmadığı sorusuna uyar.|Çok acı mı?`,
"similar-a1":`*Hardly had ... when* "... -r -mez" demektir, yani iki olay art ardadır: *just after*. Önce toplantı başlamış, sonra alarm çalmıştır.|Toplantı başlar başlamaz yangın alarmı çaldı.
*Unlikely* ile *not probable*, *in the short term* ile *soon* aynı anlamı verir. Öbür şıklar cümlede olmayan bilgiler ekliyor.|Yeni politikanın konut sorununu kısa vadede çözmesi pek olası değil.
*Had the warning been taken* gerçekleşmemiş bir koşuldur. Yani uyarı ciddiye alınmamış ve felaket olmuştur.|Uyarı ciddiye alınmış olsaydı felaket önlenebilirdi.
*No sooner ... than* ile *as soon as* aynı anlamdadır. Önce havaalanına varmış, hemen ardından uçuşu iptal edilmiştir.|Havaalanına varır varmaz uçuşu iptal edildi.
*It is essential that* zorunluluk bildirir ve *must* ile aynı anlamı verir.|Bütün çalışanların güvenlik eğitimine katılması şarttır.
*Not as effective as* ile *less effective than* aynı anlamdadır. Karşılaştırma hükümetin beklentisiyle yapılıyor.|Yeni politika hükümetin beklediği kadar etkili olmadı.
*Despite being* ile *although he was* aynı zıtlığı kurar. *Never achieved success* ile *never became successful* eş anlamlıdır.|Çok yetenekli olmasına rağmen müzisyen olarak hiç başarıya ulaşamadı.
*Only after ... did* ile *didn't ... until* aynı sırayı verir: önce soruşturma bitmiş, sonra ad açıklanmıştır.|Polis şüphelinin adını ancak soruşturma tamamlandıktan sonra açıkladı.
*So popular that* ile *such a popular place that* aynı anlamdadır. *In advance* ile *ahead* de eş anlamlıdır.|Müze o kadar popüler ki biletleri haftalar öncesinden almak gerekiyor.
*Regret not taking* "almadığına pişman olmak" demektir. *Wish* + *had V3* de geçmişle ilgili aynı pişmanlığı anlatır.|Londra'daki iş teklifini kabul etmediğine pişman.
*There is no point in* ile *it is useless to* aynı anlamdadır. *Because* ile *as* da aynı nedeni verir.|Onunla tartışmanın anlamı yok, çünkü fikrini asla değiştirmez.
*Not nearly as good as* "yanına bile yaklaşamaz" demektir. Yani kitap çok daha iyidir: *much better*.|Film, kitabın yanına bile yaklaşamadı.
*The longer ..., the more difficult ...* ile *if you wait longer, ... harder* aynı ilişkiyi kurar.|Ne kadar uzun beklersen sorunu çözmek o kadar zorlaşır.
*It's high time* + V2 bir işin çoktan yapılmış olması gerektiğini anlatır. *Should have V3 already* aynı anlama gelir.|Hükümetin yolsuzluğa karşı harekete geçmesinin zamanı geldi de geçiyor.
*Unless you apply* ile *only ... if you apply* aynı koşulu verir: cumadan önce başvurmak şart.|Cumadan önce başvurmazsan başvurun değerlendirilmeyecek.`,
"similar-a2":`*Too young to watch* ile *not old enough to watch* aynı anlamdadır: yaşı yetmiyor.|Bu filmi izlemek için yaşı çok küçük.
*Haven't seen him for two years* son görüşmenin iki yıl önce olduğunu söyler. *For the first time* anlamı değiştirir.|Onu iki yıldır görmedim.
*It's possible that he forgot* geçmişle ilgili bir olasılıktır: *may have V3*. *Must have* kesinlik, *can't have* olanaksızlık bildirir.|Toplantıyı unutmuş olabilir.
*Although* + cümle ile *despite* + isim aynı zıtlığı kurar. *Go ahead* burada "yapılmak" demektir.|Hava kötü olmasına rağmen maç yapıldı.
Etken cümle edilgene çevrilmiş: *built* yerine *was built*. Bu dönüşümde zaman değişmez.|Köprüyü 1890'da yaptılar.
*Regret not studying* ile *wish I had studied* aynı pişmanlığı anlatır. *Wish I studied* ise bugünle ilgili olurdu.|Okulda daha çok çalışmadığıma pişmanım.
*The most boring ... I've ever seen* ile *never seen a more boring ...* aynı anlama gelir: en sıkıcısı bu.|Bu şimdiye kadar izlediğim en sıkıcı film.
*It isn't necessary* "gerek yok" demektir: *don't have to*. *Mustn't* ise yasak bildirir.|Erken gelmene gerek yok.
Dolaylı anlatımda *I* yerine *he*, *am* yerine *was* gelir. *Tell* ise kişi ister: *told me that*.|"Yorgunum" dedi.
*Unless you hurry* ile *if you don't hurry* aynı anlamdadır, çünkü *unless* olumsuzluğu içinde taşır.|Acele etmezsen otobüsü kaçıracaksın.
*So boring that* ile *such a boring film that* aynı anlamdadır. İsim varsa *such* kullanılır.|Film o kadar sıkıcıydı ki erken çıktık.
*People say that he is* ile *he is said to be* aynı anlamdadır. İki biçimde de söyleyen belirsizdir.|İnsanlar onun büyük bir piyanist olduğunu söylüyor.
*Would prefer to V1* ile *would rather V1* aynı tercihi anlatır. *Had better* ise öğüt bildirir.|Bu gece evde kalmayı tercih ederim.
*As soon as* ile *no sooner ... than* aynı anlamdadır. *No sooner* başa gelince cümle devrik olur.|O gelir gelmez yağmur yağmaya başladı.
*Not many people* ile *few people* aynı anlamdadır: az kişi. *Nobody* ise "hiç kimse" demektir.|Toplantıya çok kişi katılmadı.`,
"similar-a3":`*Had it not been for her help* "yardımı olmasaydı" demektir ve *if she hadn't helped me* ile aynı koşuldur. Yani yardım etmiştir.|Onun yardımı olmasaydı başarısız olurdum.
*Little did they know* "hiç bilmiyorlardı" demektir: *had no idea*.|Şirketin yakında iflas edeceğini hiç bilmiyorlardı.
*It was only when ... that* ile *didn't realise ... until* aynı sırayı verir: önce eve varmış, sonra fark etmiştir.|Anahtarlarımı kaybettiğimi ancak eve varınca fark ettim.
*Not worth V-ing* "-meye değmez" demektir. Yani tamire verilecek para boşa gider: *a waste of money*.|Bu eski arabayı tamir etmeye değmez.
*Can't have written* "yazmış olamaz" demektir: *it's impossible that she wrote*. İki cümlede de neden aynı: bütün hafta tatildeydi.|Bu raporu yazmış olamaz; bütün hafta tatildeydi.
*However hard* ile *no matter how hard* aynı anlamdadır: "ne kadar çok ... -sa da".|Ne kadar çok çalışırsa çalışsın hiç zamanında bitiremiyor gibi görünüyor.
*Has been postponed until next week*, toplantının gelecek haftaya kaldığını söyler. *Cancelled* ise "iptal edildi" demektir.|Toplantı gelecek haftaya ertelendi.
*Should have acted sooner* geç kalındığını ve bunun bir hata olduğunu anlatır.|Hükümet daha erken harekete geçmeliydi.
*Scarcely ... when* iki olayın hemen art arda olduğunu söyler: *immediately after*.|Uçak iner inmez yolcular ayağa kalktı.
*I'd rather you didn't* ile *I'd prefer you not to* aynı isteği anlatır. Buradaki V2 geçmiş bildirmez.|Evin içinde sigara içmemeni tercih ederim.
*Far more efficient* ile *much less efficient* aynı farkı iki ayrı yönden anlatır. Özneler yer değiştirince sıfat da tersine döner.|Yeni sistem eskisinden çok daha verimli.
*It's thought that the fire was started* ile *the fire is thought to have been started* aynı anlamdadır. Olay geçmişte olduğu için *to have been V3* gelir.|Yangının kasıtlı çıkarıldığı düşünülüyor.
*Whether he agrees or not* ile *regardless of whether he agrees* aynı anlamdadır: sonuç onun kararına bağlı değil.|Kabul etse de etmese de plana devam edeceğiz.
*It's high time we left* "artık gitmeliyiz" demektir. Buradaki V2 geçmiş bildirmez, *should leave now* ile aynı anlamı verir.|Gitme zamanımız geldi; son tren on birde.
*Not only ... but also* iki özelliği birlikte verir: *both ... and*. Otel hem pahalı hem uzaktır.|Otel yalnızca pahalı değil, aynı zamanda plajdan uzak.`,
"paracomp-a1":`*In fact, the brain can only focus ...* baştaki inanışı çürütüyor. Araya *However* ile başlayan bir karşı çıkış gelmelidir.|Ancak araştırmalar bunun tersinin doğru olduğunu gösteriyor.
*Ideas ... also travelled* sözündeki *also*, daha önce başka bir şeyin taşındığını gösterir: mallar.|Tüccarlar ipek, baharat ve değerli metal gibi malları binlerce kilometre öteye taşıdı.
Paragraf geçmişten bugüne ilerliyor. *Today* ile başlayan ve kahvenin yaygınlığını gösteren cümle bunu tamamlar.|Bugün her gün iki milyardan fazla fincan kahve içiliyor.
*As a result, ... remember the information better* bir neden ister: beynin uykuda anıları saklaması.|Beyin uyku sırasında yeni anıları düzenler ve saklar.
*It also helps people relax* sözündeki *it* yürüyüşü gösterir. Önceki cümle yürüyüşü yalnızca bedensel egzersiz olarak anlatmalıdır.|Çoğu insan yürüyüşü başlıca bir bedensel egzersiz biçimi olarak görür.
*This is why visitors can easily float* bir neden ister: tuzlu suyun yoğun olması.|Yüksek tuz oranı yüzünden su, normal sudan çok daha yoğundur.
*Moreover* aynı yönde ikinci bir yarar ekliyor. Önceki cümle de bu sistemlerin bir yararını söylemelidir.|Bu sistemler arabalara çevre dostu bir seçenek sunuyor.
*Serious errors* ile şıktaki *these mistakes* aynı şeyi anlatır. Cümle bu hataların sonucunu veriyor.|Kâşifler bu hatalar yüzünden bazen yanlış yöne yelken açıyordu.
Mısırlıların balı yaraya sürmesinden sonra bunun bilimsel açıklaması gelir: antibakteriyel özellik.|Modern araştırmalar balın doğal antibakteriyel özellikleri olduğunu doğruladı.
*For example, people in Finland, Denmark and Norway* bir genellemenin örneğidir. Boşluk Kuzey ülkelerinin mutluluğunu söylemelidir.|Araştırmalar Kuzey ülkelerinin dünyanın en mutluları arasında olduğunu gösteriyor.
*For instance, volcanic soil is extremely fertile* bir yarar örneğidir. İlk cümle yıkımı anlattığı için araya *However* ile başlayan zıt bir cümle gelir.|Ancak yanardağların bazı yararları da vardır.
*Improvements in other areas* ile *In addition* arasında, bu gelişmelerin bir örneği olmalıdır.|Çalışmalar satrancı daha iyi dikkat ve sorun çözme becerisiyle ilişkilendirdi.
*As a result, many traditional shops ... close* alışverişin internete kaymasının sonucudur.|Milyonlarca müşteri artık ürünleri internetten almayı tercih ediyor.
*This ability* belleği gösterir, *droughts* (kuraklık) da suyla ilgili bir örnek ister.|Su kaynaklarının yerini yıllarca hatırlayabilirler.
*Some of them speak more than ten languages* sözündeki *them*, çok dil bilen insanlardır. Boşluk bu insanları tanıtmalıdır.|Çok dil konuşan insanlara poliglot denir.`,
"paracomp-a2":`*As a result, fewer people drive* alınan bir önlemin sonucudur: merkeze giriş ücreti.|Bazıları merkezî bölgelere giren arabalara ücret getirdi.
*Without them, the production ... would fall* sözü, arıların üretimdeki payını gösteren bir cümle ister.|Yediğimiz ürünlerin yaklaşık üçte birini onlar tozlaştırır.
Önceki cümle yararları sayıyor, *Therefore* de sonucu veriyor. Araya *also* ile bir yarar daha gelir.|Ayrıca ömür boyu süren bir kitap sevgisi geliştirmelerine yardımcı olur.
*However, ... a short nap ... can improve concentration* gündüz uykusunu savunuyor. Boşluk bunun tersi olan yaygın bir inanışı vermelidir.|Birçok insan gündüz uyumanın tembellik belirtisi olduğuna inanır.
*Lungs of the Earth* (Dünya'nın akciğerleri) benzetmesi oksijenle açıklanır. *Unfortunately* de bu önemin ardından gelir.|Dünyadaki oksijenin önemli bir bölümünü üretir.
Önce güçlük anlatılıyor, sonra çabaya değdiği söyleniyor. Aradaki dönüşü *Nevertheless* kurar.|Yine de büyük bir doyum verebilir.
*In the past* ile *Today* arasında değişimi açıklayan bir cümle gerekir: sanayileşme.|Ancak sanayileşme birçok kişiyi fabrika işleri için kentlere yöneltti.
*For example, the soil ... is very fertile* bir yarar örneğidir. *Yet* yıkımdan yarara dönüşü kurar.|Yine de insanlara bazı yararlar da sağlarlar.
*Cheaper to run than cars* ve *stay fit* sözleri bisikleti gösterir. *One reason* de yaygınlaşmanın nedenini verir.|Bisikletler kentlerde giderek daha yaygın hâle geldi.
*Even link heavy use to anxiety* aşırı kullanımın zararını güçlendiriyor. Boşluk *However* ile zarara geçmelidir.|Ancak orada çok fazla zaman geçirmenin olumsuz etkileri olabilir.
*This is why fresh water is ... precious* tatlı suyun azlığını söyleyen bir cümle ister.|Ancak bunun yalnızca çok küçük bir bölümü insanların kullanabileceği tatlı sudur.
*As a result, millions ... were able to buy a car* fiyatın düştüğünü gösterir.|Sonra Henry Ford, giderleri büyük ölçüde azaltan seri üretimi başlattı.
*They use the sun, the stars ... to navigate* yol bulmayı açıklıyor. Önceki cümle de yol bulma konusunu açmalıdır.|Yollarını nasıl buldukları araştırmacıları uzun zamandır şaşırtıyor.
*For instance, ... 95 percent less energy* enerji tasarrufunun örneğidir. Boşluk bu yararı söylemelidir.|Ayrıca çok büyük miktarda enerji tasarrufu sağlar.
Paragraf çayın yayılışını anlatıyor. *From there* "oradan" diyerek Çin'i gösterir ve *Today* cümlesine bağlanır.|Oradan yavaş yavaş Asya'nın öbür bölgelerine, sonra da Avrupa'ya yayıldı.`,
"paracomp-a3":`*In medicine* örneğinden sonra başka bir alanın örneği gelir: *In finance*. *These systems* ikisini birden gösterir.|Finansta ise dolandırıcılığı saptamak ve yatırımları yönetmek için kullanılıyor.
*For example ... partly because of their diet* beslenme ile uzun ömür arasındaki bağın örneğidir.|Beslenmenin yaşam süresinde önemli bir rol oynadığı görülüyor.
*Some of these roads are still in use today* yolların sağlamlığını gösterir. Boşluk bunu açıklar.|O kadar iyi yapılmışlardı ki yüzyıllarca ayakta kaldılar.
Son cümle insanların daha yaratıcı olabileceğini söylüyor. Boşluk, yaratıcılığın doğuştan geldiği inancına karşı çıkmalıdır.|Ancak araştırmalar onun alıştırmayla da geliştirilebileceğini gösteriyor.
*Sea turtles, for instance* deniz canlılarının zarar görmesinin örneğidir.|Plastik atıklar deniz hayvanlarına ciddi zarar verebilir.
*This may explain why teenagers ... take more risks* karar verme bölümünün geç geliştiği bilgisine dayanır. *For a long time* karşısında da *Now* gelir.|Artık karar vermeden sorumlu bölümün yirmili yaşların ortasına kadar gelişmeyi sürdürdüğünü biliyoruz.
*However, critics argue ...* bir eleştiri getiriyor. Demek ki önceki cümle olumlu sonuç bildiriyor.|İlk sonuçlar, çalışanların daha mutlu ve en az eskisi kadar üretken olduğunu gösteriyor.
*Instead, they suggest ...* sözündeki *they* uzmanları gösterir. *Instead* de önce neyi önermediklerini ister.|Birçok beslenme uzmanı aşırı diyetleri önermiyor.
*In this way, they provide valuable information* bir yöntem anlatıldığını gösterir: kabarcıkların incelenmesi.|Bilim insanları bu kabarcıkları inceleyerek binlerce yıl öncesinin atmosferini ölçebilir.
*It also weakens ...* sözündeki *also*, önce başka bir zararın söylendiğini gösterir.|Dikkatimizi toplama ve bilgileri hatırlama yeteneğimizi azaltabilir.
*Therefore, their environmental impact depends on ...* elektriğin kaynağından söz eden bir cümle ister.|Ancak kullandıkları elektrik kömür yakan santrallerden gelebilir.
*Could disappear by the end of this century* dillerin yok olmasını anlatır. Boşluk bunun nasıl olduğunu söyler.|Yaşlı konuşurlar öldükçe bu dillerin birçoğu bir sonraki kuşağa aktarılmıyor.
*As a result, deaths ... fell sharply* alınan bir önlemin sonucudur: temiz su ve kanalizasyon.|Bunun üzerine kentler modern kanalizasyon sistemleri kurmaya ve temiz içme suyu sağlamaya başladı.
*Therefore offering flexible hours* şirketlerin önlem aldığını gösterir. Boşluk stresin zararlarını söyleyerek bunun nedenini verir.|Hastalığa, işe gelmemeye ve düşük verime yol açabilir.
*Rising sea temperatures, however, ...* zıtlık kurar. Önce resifin zenginliği, sonra gördüğü zarar anlatılmalıdır.|Binlerce balık, mercan ve öbür deniz canlısı türüne ev sahipliği yapıyor.`,
"irrelevant-a1":`IV. cümle Brezilya'yı ve futbolu anlatıyor. Paragrafın konusu Amazon ormanlarının önemi ve tehlike altında olması.|Brezilya Güney Amerika'nın en büyük ülkesidir ve futboluyla ünlüdür.
IV. cümle piyanonun icadıyla ilgili bir tarih bilgisi. Paragraf müzik aleti çalmanın çocuklara yararlarını sayıyor.|Piyano on sekizinci yüzyılın başında İtalya'da icat edildi.
III. cümle uzun süredir etkin olmayan yanardağlar ve turizmle ilgili. Paragraf patlamaların yerel ve küresel etkilerini anlatıyor.|Bazı yanardağlar binlerce yıldır etkin değildir ve turistlerin gözdesidir.
IV. cümle futbolun ne kadar sevildiğiyle ilgili. Paragraf düzenli hareketin sağlığa yararlarını sayıyor.|Futbol, milyarlarca hayranıyla dünyanın en sevilen sporudur.
III. cümle çaydan söz ediyor. Paragraf kahvenin bulunuşunu ve yayılışını zaman sırasıyla anlatıyor.|Çay özellikle Çin'de ve İngiltere'de sevilir.
IV. cümle bugünkü Çin ekonomisiyle ilgili. Paragraf İpek Yolu'nun geçmişteki ticaret ve kültür rolünü anlatıyor.|Bugün Çin dünyanın en büyük ekonomilerinden biridir.
III. cümle ilk cep telefonunun ağırlığıyla ilgili. Paragraf akıllı telefonların iletişimi nasıl değiştirdiğini anlatıyor.|İlk cep telefonu bir kilogramdan ağırdı.
IV. cümle arıların uçuş hızıyla ilgili. Paragraf arıların tarım için önemini anlatıyor.|Bazı arılar saatte 25 kilometre hızla uçabilir.
IV. cümle İngilizcenin başka dillerden aldığı sözcüklerle ilgili. Paragraf dil öğrenmek için öneriler veriyor.|İngilizce, Fransızcadan ve Latinceden birçok sözcük almıştır.
IV. cümle penguenlerin yüzmesiyle ilgili. Paragraf Antarktika'nın koşullarını ve oradaki bilimsel çalışmaları anlatıyor.|Penguenler uçamaz ama çok iyi yüzer.
IV. cümle eski İskenderiye Kütüphanesi'yle ilgili. Paragraf kütüphanelerin dijital çağda nasıl değiştiğini anlatıyor.|İskenderiye Kütüphanesi antik dünyanın en büyük kütüphanelerinden biriydi.
V. cümle turistlerin ulaşım tercihiyle ilgili. Paragraf turizmin bir bölgeye yararlarını ve zararlarını tartışıyor.|Birçok turist trenden çok uçakla yolculuk etmeyi tercih eder.
III. cümle komedi filmlerinin kazancıyla ilgili. Paragraf gülmenin sağlığa etkilerini sayıyor.|Komedi filmleri sinema sektörünün en kârlı filmleri arasındadır.
IV. cümle Çin mutfağıyla ilgili. Paragraf Çin Seddi'nin yapımını, amacını ve bugününü anlatıyor.|Çin mutfağı çeşitliliğiyle dünyaca ünlüdür.
IV. cümle plastiğin ilk üretildiği dönemle ilgili. Paragraf geri dönüşümün çevreye yararlarını anlatıyor.|Plastik büyük ölçekte ilk kez 1950'lerde üretildi.`,
"irrelevant-a2":`IV. cümle çayla ilgili. Paragraf kahvenin üretimini ve ekonomisini anlatıyor.|Çay ise özellikle Çin'de ve İngiltere'de sevilir.
IV. cümle ünlü yazarların ilk kitaplarıyla ilgili. Paragraf okumanın çocuklara yararlarını sayıyor.|Birçok ünlü yazar ilk kitabını yirmili yaşlarında yazdı.
IV. cümle Antarktika'yla ilgili. Paragraf Sahra'nın yerini, canlılarını ve sıcaklığını anlatıyor.|Soğuk çöller de sayılırsa aslında en büyük çöl Antarktika'dır.
IV. cümle plastiğin üretim tarihiyle ilgili. Paragraf geri dönüşümün yararlarını ve nasıl işlediğini anlatıyor.|Plastik çok miktarda ilk kez 1950'lerde üretildi.
III. cümle ilk metronun açılış tarihiyle ilgili. Paragraf toplu taşımanın bugünkü kentlere yararlarını anlatıyor.|İlk yeraltı demiryolu 1863'te Londra'da açıldı.
IV. cümle yaban arılarıyla ilgili. Paragraf bal arılarının önemini ve korunmasını anlatıyor.|Bazı yaban arısı türleri de birkaç kez sokabilir.
V. cümle İngiltere'nin havasıyla ilgili. Paragraf Sanayi Devrimi'ni ve işçilere etkilerini anlatıyor.|İngiltere yağmurlu havasıyla ünlüdür.
IV. cümle Çince konuşanların sayısıyla ilgili. Paragraf yabancı dil bilmenin iş yaşamına yararlarını anlatıyor.|Mandarin Çincesini ana dili olarak konuşanlar, bütün öbür dillerinkinden daha kalabalıktır.
IV. cümle insanların uyurken pencere tercihiyle ilgili. Paragraf uykunun sağlık için önemini anlatıyor.|Bazı insanlar pencere açık uyumayı tercih eder.
IV. cümle bugünkü Yunanistan turizmiyle ilgili. Paragraf Olimpiyat Oyunları'nın tarihini anlatıyor.|Yunanistan bugün turistlerin gözde bir tatil yeridir.
IV. cümle bir yanardağ olmayan Everest'le ilgili. Paragraf yanardağların oluşumunu ve patlamalarını anlatıyor.|Everest dünyanın en yüksek dağıdır.
V. cümle yemek kurslarıyla ilgili. Paragraf hazır yemeğin yaygınlığını ve zararlarını anlatıyor.|Yemek kursları yeni insanlarla tanışmanın iyi bir yoludur.
IV. cümle ilk trafik ışıklarıyla ilgili. Paragraf elektrikli arabaların yaygınlaşmasını anlatıyor.|İlk trafik ışıkları 1868'de Londra'da kuruldu.
V. cümle müze çalışanlarının çalışma saatleriyle ilgili. Paragraf müzelerin kültürel mirasa katkısını anlatıyor.|Bazı müze çalışanları hafta sonları da çalışmak zorundadır ve bunu yorucu bulur.
IV. cümle mobilya fiyatlarıyla ilgili. Paragraf ormanların canlılar ve iklim için önemini anlatıyor.|Ahşap mobilya çoğu zaman plastik mobilyadan pahalıdır.`,
"irrelevant-a3":`IV. cümle kırsal turizmle ilgili. Paragraf kentleşmenin yararlarını ve sorunlarını anlatıyor.|Kırsal turizm, tatil geçirmenin yaygın bir yolu hâline geldi.
IV. cümle Fleming'in boş zaman uğraşıyla ilgili. Paragraf antibiyotiklerin yararını ve aşırı kullanımının tehlikesini anlatıyor.|Alexander Fleming boş zamanlarında resim yapmaktan da hoşlanırdı.
IV. cümle tropik ada tatiliyle ilgili. Paragraf deniz seviyesindeki yükselmeyi ve alınan önlemleri anlatıyor.|Birçok turist kışın tropik adalara gitmekten hoşlanır.
IV. cümle İngilizce ile Almancanın dil bilgisini karşılaştırıyor. Paragraf iki dilli büyümenin çocuklara yararlarını anlatıyor.|Dil öğrenen birçok kişi İngilizce dil bilgisini Almancanınkinden kolay bulur.
IV. cümle günümüzdeki e-kitaplarla ilgili. Paragraf matbaanın kendi dönemindeki etkilerini anlatıyor.|Bugün e-kitaplar giderek daha yaygın hâle geliyor.
V. cümle fillerin büyüklüğüyle ilgili. Paragraf hayvanların çevreye uyarak nasıl gizlendiğini örnekliyor.|Filler Dünya'daki en büyük kara hayvanlarıdır.
IV. cümle şişelenmiş suyun fiyatıyla ilgili. Paragraf suyun bedendeki görevlerini anlatıyor.|Bazı şişelenmiş su markaları çok pahalıdır.
IV. cümle ofis binalarının yüksekliğiyle ilgili. Paragraf uzaktan çalışmanın iyi ve kötü yanlarını anlatıyor.|Kent merkezlerindeki ofis binaları çoğu zaman çok yüksektir.
IV. cümle Paris'in parklarıyla ilgili. Paragraf Marie Curie'nin çalışmalarını ve etkisini anlatıyor.|Paris'te birçok güzel park ve müze vardır.
V. cümle müzik festivalleriyle ilgili. Paragraf gürültü kirliliğini, etkilerini ve alınan önlemleri anlatıyor.|Müzik festivalleri her yaz binlerce genci çeker.
IV. cümle Akdeniz'in coğrafyasıyla ilgili. Paragraf Akdeniz tipi beslenmenin sağlığa yararlarını anlatıyor.|Akdeniz, Atlas Okyanusu'na bağlıdır.
IV. cümle futbolun ne kadar sevildiğiyle ilgili. Paragraf egzersizin ruh sağlığına yararlarını anlatıyor.|Futbol birçok ülkede en sevilen spordur.
IV. cümle şeker kamışıyla ilgili. Paragraf balın besin ve ilaç olarak kullanımını anlatıyor.|Şeker kamışı birçok tropik ülkede yetiştirilir.
IV. cümle çocukların astronot olma hayaliyle ilgili. Paragraf uzay araştırmalarının yaşamımıza kattıklarını anlatıyor.|Birçok çocuk astronot olmayı hayal eder.
IV. cümle kâğıdın icadıyla ilgili. Paragraf plastik poşetlerin çevreye zararını anlatıyor.|Kâğıt yaklaşık iki bin yıl önce Çin'de icat edildi.`
};
