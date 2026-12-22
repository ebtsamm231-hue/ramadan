
{
if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h){this.rect(x,y,w,h)};
const $=i=>document.getElementById(i),cv=$('c'),X=cv.getContext('2d'),C={br:'#6B4E45',be:'#F4EADA',sa:'#DEC9B2',ink:'#231f20',cr:'#A32B38',co:'#E76A58',pi:'#D2988F',ye:'#F5D758',gr:'#8DAD73',te:'#629BA6',pu:'#8A77A1',or:'#BA7747'};
const AR=n=>String(n);
/* ---------- content ---------- */
const L=[
{n:'حي الطريف',t:'عصر رمضان',sky:['#F5D758','#F4EADA'],far:'#DEC9B2',mid:'#BA7747',gd:'#6B4E45',ed:'#8a665a',sun:1,sp:270,
 f:'الطريف حي تاريخي في الدرعية، عاصمة الدولة السعودية الأولى.',
 m:'d j d r l d j d',
 a:['سفرة الإفطار','يجتمع أهل البيت قبل الأذان حول التمر والقهوة السعودية والماء، ويرسلون من فطورهم طبقًا للجيران.'],
 s:['مع زوجته صفية','زارت صفية رضي الله عنها النبي ﷺ وهو معتكف في العشر الأواخر من رمضان، فتحدثت عنده ساعة، ثم قام معها يوصلها إلى باب المسجد.','في الموقف: حُسن العشرة، ومرافقة الأهل حتى مع الانشغال بالعبادة.','صحيح البخاري 2035، صحيح مسلم 2175 (بالمعنى)'],
 d:['عند الإفطار','ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ العُرُوقُ، وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللهُ','سنن أبي داود 2357، حسّنه الألباني'],
 v:["أبواب الجنة تُفتح", "إِذَا جَاءَ رَمَضَانُ فُتِحَتْ أَبْوَابُ الجَنَّةِ، وَغُلِّقَتْ أَبْوَابُ النَّارِ، وَصُفِّدَتِ الشَّيَاطِينُ", "موسم رحمة يتكرر مرة في السنة، فاستقبلوه بتوبة ونية صادقة.", "صحيح مسلم 1079، وأصله في صحيح البخاري 1899"],
 g:["شهر القرآن", "شَهْرُ رَمَضَانَ الَّذِي أُنْزِلَ فِيهِ الْقُرْآنُ هُدًى لِلنَّاسِ وَبَيِّنَاتٍ مِنَ الْهُدَى وَالْفُرْقَانِ", "عظُم قدر رمضان بنزول القرآن فيه، فاجعلوا لكم وردًا كل يوم ولو صفحة.", "سورة البقرة، من الآية 185"],
 e:["عند رؤية الهلال", "اللَّهُمَّ أَهِلَّهُ عَلَيْنَا بِاليُمْنِ وَالإِيمَانِ وَالسَّلَامَةِ وَالإِسْلَامِ، رَبِّي وَرَبُّكَ اللهُ", "سنن الترمذي 3451، وقال: حسن غريب"]},
{n:'وادي حنيفة',t:'وقت المغرب',sky:['#E76A58','#F5D758'],far:'#D2988F',mid:'#A8553f',gd:'#4b5f3a',ed:'#8DAD73',sun:2,palms:1,sp:280,
 f:'على ضفاف وادي حنيفة قامت الدرعية بين مزارع النخيل.',
 m:'d r d g d j l d r d',
 a:['مدفع الإفطار','كان صوت المدفع يُعلن دخول وقت الإفطار، فيسمعه من لا يصله صوت الأذان.'],
 s:['سحور الصحابة','قال زيد بن ثابت رضي الله عنه إنهم تسحّروا مع النبي ﷺ ثم قام إلى الصلاة. فسأله أنس: كم كان بين الأذان والسحور؟ قال: قدر خمسين آية.','في الموقف: تأخير السحور، وكيف كان القرآن مقياس وقتهم.','صحيح البخاري 1921، صحيح مسلم 1097'],
 d:['لمن فطّرك','أَفْطَرَ عِنْدَكُمُ الصَّائِمُونَ، وَأَكَلَ طَعَامَكُمُ الأَبْرَارُ، وَصَلَّتْ عَلَيْكُمُ المَلَائِكَةُ','سنن أبي داود 3854، صححه الألباني'],
 v:["مغفرة ما مضى", "مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ", "إيمانًا بفرضه، واحتسابًا لأجره عند الله، لا عادةً مع الناس.", "صحيح البخاري 38، صحيح مسلم 760"],
 g:["لماذا نصوم؟", "يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِنْ قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ", "صوم رمضان فرض، وهو من أركان الإسلام الخمسة، وغايته التقوى.", "سورة البقرة، الآية 183"],
 e:["دعاء قبول العمل", "رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ", "سورة البقرة، من الآية 127"]},
{n:'سوق الموسم',t:'بعد التراويح',sky:['#24505c','#629BA6'],far:'#3b7480',mid:'#1f424c',gd:'#6B4E45',ed:'#BA7747',moon:1,stalls:1,sp:290,
 f:'أسس الإمام محمد بن سعود الدولة السعودية الأولى عام 1139هـ، الموافق 1727م.',
 m:'d j d c l d g d j d',
 a:['أسواق ليالي رمضان','تنشط الأسواق الشعبية بعد التراويح، وتضيء الفوانيس الطرقات، وتجتمع العائلات على القهوة والحلا.'],
 s:['مع زوجته عائشة','كان النبي ﷺ إذا اعتكف يُدني رأسه وهو في المسجد إلى حجرة عائشة رضي الله عنها، فترجّل شعره، ولا يدخل البيت إلا لحاجة.','في الموقف: المودة في التفاصيل الصغيرة بين الزوجين.','صحيح البخاري 2029، صحيح مسلم 297 (بالمعنى)'],
 d:['بعد كل صلاة','اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ','سنن أبي داود 1522، صححه الألباني'],
 v:["باب الريّان", "إِنَّ فِي الجَنَّةِ بَابًا يُقَالُ لَهُ الرَّيَّانُ، يَدْخُلُ مِنْهُ الصَّائِمُونَ يَوْمَ القِيَامَةِ، لَا يَدْخُلُ مِنْهُ أَحَدٌ غَيْرُهُمْ", "باب في الجنة يُكرَم به الصائمون وحدهم.", "صحيح البخاري 1896، صحيح مسلم 1152"],
 g:["هيبة الصيام", "مَنْ لَمْ يَدَعْ قَوْلَ الزُّورِ وَالعَمَلَ بِهِ، فَلَيْسَ لِلَّهِ حَاجَةٌ فِي أَنْ يَدَعَ طَعَامَهُ وَشَرَابَهُ", "ليس الصيام جوعًا وعطشًا فقط، بل حفظ اللسان والأخلاق أيضًا.", "صحيح البخاري 1903"],
 e:["دعاء الثبات", "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً إِنَّكَ أَنْتَ الْوَهَّابُ", "سورة آل عمران، الآية 8"]},
{n:'طريق السَّحَر',t:'قبل الفجر',sky:['#3c3150','#8A77A1'],far:'#66557d',mid:'#332a45',gd:'#2f2638',ed:'#8A77A1',moon:1,palms:1,sp:300,
 f:'النخلة من رموز يوم التأسيس، وتمرها أول ما يُفطر عليه الصائم.',
 m:'d g d r d j l d c d',
 a:['المسحّر','كان المسحّر يطوف الحارات بطبلته قبل الفجر، يوقظ الناس للسحور بصوته.'],
 s:['عمر وصلاة التراويح','رأى عمر بن الخطاب رضي الله عنه الناس يصلّون في المسجد متفرقين في ليالي رمضان، فجمعهم على إمام واحد هو أُبيّ بن كعب رضي الله عنه.','في الموقف: الاجتماع على الخير يقوّي القلوب.','صحيح البخاري 2010 (بالمعنى)'],
 d:['أكثر دعاء النبي ﷺ','رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ','سورة البقرة 201، وفي صحيح البخاري 6389 أنه أكثر دعائه ﷺ'],
 v:["فرحتا الصائم", "لِلصَّائِمِ فَرْحَتَانِ: فَرْحَةٌ عِنْدَ فِطْرِهِ، وَفَرْحَةٌ عِنْدَ لِقَاءِ رَبِّهِ", "وفي الحديث نفسه يقول الله تعالى عن الصيام: «فإنه لي وأنا أجزي به».", "صحيح البخاري 1904، صحيح مسلم 1151"],
 g:["الله قريب", "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ", "جاءت هذه الآية بين آيات الصيام، فأكثروا من الدعاء وأنتم صائمون.", "سورة البقرة، من الآية 186"],
 e:["للوالدين والمؤمنين", "رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ", "سورة إبراهيم، الآية 41"]},
{n:'ليلة القرقيعان',t:'منتصف رمضان',sky:['#5d1220','#A32B38'],far:'#7d1f2c',mid:'#430c17',gd:'#6B4E45',ed:'#F5D758',moon:2,flags:1,sp:310,
 f:'يوافق 22 فبراير 2027 منتصف رمضان 1448هـ فلكيًا، فيلتقي التأسيس بالقرقيعان.',
 m:'d j d g l d c d r d g d',
 a:['القرقيعان','في ليلة منتصف رمضان يلبس الأطفال الزي الشعبي ويطوفون على البيوت بأكياسهم وأناشيدهم، فيُعطون المكسرات والحلوى. وتشتهر به المنطقة الشرقية.'],
 s:["جود النبي ﷺ", "قال ابن عباس رضي الله عنهما إن النبي ﷺ كان أجود الناس، وكان أجود ما يكون في رمضان حين يلقاه جبريل، فيدارسه القرآن.", "في الموقف: رمضان شهر العطاء والقرآن معًا.", "صحيح البخاري 6، صحيح مسلم 2308 (بالمعنى)"],
 d:["دعاء للعائلة", "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا", "سورة الفرقان، من الآية 74"],
 v:["من رمضان إلى رمضان", "الصَّلَوَاتُ الخَمْسُ، وَالجُمُعَةُ إِلَى الجُمُعَةِ، وَرَمَضَانُ إِلَى رَمَضَانَ، مُكَفِّرَاتٌ مَا بَيْنَهُنَّ إِذَا اجْتَنَبَ الكَبَائِرَ", "رمضان يمحو صغائر الذنوب لمن ابتعد عن كبائرها.", "صحيح مسلم 233"],
 g:["دين اليُسر", "يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ", "جاءت في آية الصيام نفسها، ففيها رخصة الفطر للمريض والمسافر، ثم القضاء.", "سورة البقرة، من الآية 185"],
 e:["دعاء التوبة", "رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ", "سورة الأعراف، من الآية 23"]},
{n:'العشر الأواخر',t:'صلاة القيام',sky:['#0f2b2c','#3f6f63'],far:'#2c5650',mid:'#143331',gd:'#3a2c25',ed:'#8DAD73',moon:1,mosque:1,sp:305,
 f:'كان النبي ﷺ يعتكف العشر الأواخر من رمضان حتى توفاه الله. متفق عليه.',
 m:'d j d g l d c d r d g d',
 a:["صلاة القيام", "تمتلئ المساجد في ليالي العشر بالمصلين، ويرجع الأهل بعد القيام ليجتمعوا على السحور."],
 s:['العشر الأواخر مع أهله','قالت عائشة رضي الله عنها إن النبي ﷺ كان إذا دخلت العشر اجتهد في العبادة، وأحيا ليله، وأيقظ أهله.','في الموقف: يأخذ أهله معه إلى الخير، ولا يكتفي بنفسه.','صحيح البخاري 2024، صحيح مسلم 1174 (بالمعنى)'],
 d:["دعاء المغفرة", "رَبَّنَا فَاغْفِرْ لَنَا ذُنُوبَنَا وَكَفِّرْ عَنَّا سَيِّئَاتِنَا وَتَوَفَّنَا مَعَ الْأَبْرَارِ", "سورة آل عمران، من الآية 193"],
 v:["متى نتحرّاها؟", "تَحَرَّوْا لَيْلَةَ القَدْرِ فِي الوِتْرِ مِنَ العَشْرِ الأَوَاخِرِ مِنْ رَمَضَانَ", "ليالي الوتر: 21 و23 و25 و27 و29. اجتهدوا فيها كلها.", "صحيح البخاري 2017"],
 g:["فضل العشر الأواخر", "كَانَ رَسُولُ اللهِ ﷺ يَجْتَهِدُ فِي العَشْرِ الأَوَاخِرِ مَا لَا يَجْتَهِدُ فِي غَيْرِهِ", "العبرة بالخواتيم، فلا يفتر حماسكم آخر الشهر.", "صحيح مسلم 1175"],
 e:["دعاء الثبات على الصلاة", "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ", "سورة إبراهيم، الآية 40"]},
{n:'ليلة القدر',t:'حتى مطلع الفجر',sky:['#0d1733','#4b5f8f'],far:'#34456f',mid:'#141f42',gd:'#2b2440',ed:'#F5D758',moon:1,mosque:1,palms:1,sp:305,
 f:'تتنزّل الملائكة فيها، وهي سلام حتى مطلع الفجر، كما في سورة القدر.',
 m:'d g d j l d r d c d g d',
 a:["إحياء الليلة", "يقضي الناس ليالي الوتر بالصلاة وقراءة القرآن والدعاء والصدقة، ويوقظ الأهل بعضهم بعضًا."],
 s:["سؤال زوجته عائشة", "سألت عائشة رضي الله عنها النبي ﷺ: إن علمتُ أي ليلة ليلة القدر، فماذا أقول فيها؟ فعلّمها دعاء العفو، وهو في البطاقة التالية.", "في الموقف: السؤال عمّا ينفع، واختيار دعاء قصير جامع.", "سنن الترمذي 3513 (بالمعنى)"],
 d:['ليلة القدر','اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ العَفْوَ فَاعْفُ عَنِّي','سنن الترمذي 3513، وقال: حسن صحيح'],
 v:["قيام ليلة القدر", "مَنْ قَامَ لَيْلَةَ القَدْرِ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ", "تُطلب في العشر الأواخر من رمضان، فلا تفوّتوا لياليها.", "صحيح البخاري 1901، صحيح مسلم 760"],
 g:["خير من ألف شهر", "إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ ۝ وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ ۝ لَيْلَةُ الْقَدْرِ خَيْرٌ مِنْ أَلْفِ شَهْرٍ", "ألف شهر تزيد على ثلاث وثمانين سنة. هذا قدر ليلة واحدة من رمضان.", "سورة القدر، الآيات 1 إلى 3"],
 e:["لنا ولمن سبقونا", "رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ", "سورة الحشر، من الآية 10"]}];
/* ---------- save ---------- */
let sv={u:1,st:[],h:0,mute:0};try{Object.assign(sv,JSON.parse(localStorage.getItem('rt1')||'{}'))}catch(e){}if(sv.done&&sv.u<6){sv.u=6;sv.done=0}L.forEach((_,i)=>sv.st[i]=sv.st[i]||0);const LAST=L.length-1;
const save=()=>{try{localStorage.setItem('rt1',JSON.stringify(sv))}catch(e){}};
/* ---------- sound effects only, no music ---------- */
let ac,mg,sl;const tone=(f,d=.1,ty='sine',v=.12,to)=>{if(sv.mute||!ac)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=ty;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(mg);o.start();o.stop(t+d)};
// phones: play through the ring/silent switch, and louder for small speakers
const quiet=()=>{const u=new Uint8Array(4044).fill(128),d=new DataView(u.buffer),w=(o,t)=>[...t].forEach((c,i)=>u[o+i]=c.charCodeAt(0));w(0,'RIFF');d.setUint32(4,4036,true);w(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,8000,true);d.setUint32(28,8000,true);d.setUint16(32,1,true);d.setUint16(34,8,true);w(36,'data');d.setUint32(40,4000,true);const a=new Audio(URL.createObjectURL(new Blob([u],{type:'audio/wav'})));a.loop=true;return a};
const wake=()=>{try{const as=navigator.audioSession;if(as)as.type=sv.mute?'ambient':'playback';
 if(!ac){ac=new(window.AudioContext||webkitAudioContext)();mg=ac.createGain();mg.gain.value=2.6;const k=ac.createDynamicsCompressor();mg.connect(k).connect(ac.destination)}
 if(ac.state!='running')ac.resume();
 if(!as&&/iP(hone|ad|od)/.test(navigator.userAgent)){sl=sl||quiet();sv.mute?sl.pause():sl.paused&&sl.play().catch(()=>{})}}catch(e){}};
for(const e of['touchend','click'])addEventListener(e,()=>wake(),{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){sl&&sl.pause();ac&&ac.suspend()}});
/* ---------- drawing helpers ---------- */
let c=X;const P=(col,...p)=>{c.fillStyle=col;c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fill()},
R=(col,x,y,w,h,r=0)=>{c.fillStyle=col;c.beginPath();r?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);c.fill()},
O=(col,x,y,a,b=a,rot=0)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,rot,0,7);c.fill()},
Ln=(col,w,...p)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke()},
B=(col,d)=>{c.fillStyle=col;c.fill(d)},pc={},Q=s=>pc[s]=pc[s]||new Path2D(s);
/* characters: feet at 0,0, facing +x, about 86 tall */
function hero(k,ph,air,blink){
 const s=air?.9:Math.sin(ph),bob=air?0:-Math.abs(Math.cos(ph))*3;c.save();
 const leg=(q,col)=>{const x=q*11,y=air?-6+q*4:-Math.max(0,q)*6;Ln(col,7,q*3,-20,x,-5+y);O('#5a3326',x+3,-2+y,7,3.6)};
 leg(s,'#c98d6b');leg(-s,'#d9a07c');c.translate(0,bob);
 const sw=s*5;
 if(k==0){ // Yamen: thobe, daglah coat, ghutrah
  Ln('#8d2430',8,-4,-42,-12-sw,-30);
  B(C.be,Q('M-13 -48Q-17 -26 -16 -10Q0 -5 16 -10Q15 -28 12 -48Z'));
  B(C.cr,Q('M-14 -49Q-19 -28 -17 -15L-5 -13L-3 -49Z'));B(C.cr,Q('M13 -49Q18 -28 17 -15L8 -13L6 -49Z'));
  Ln(C.ye,1.8,-5,-14,-3,-47);Ln(C.ye,1.8,8,-14,6,-47);R(C.or,-3,-31,10,4);
  B('#fff',Q('M-19 -72Q-24 -48 -17 -40L-8 -44L10 -46L16 -62Z'));
  O('#d9a07c',3,-63,16,15);
  B('#fff',Q('M-19 -58Q-22 -84 2 -84Q19 -84 20 -67Q8 -74 -5 -70Q-9 -58 -11 -44Q-18 -46 -19 -58Z'));
  Ln(C.ink,4.5,-16,-73,-4,-78,8,-77,18,-71);Ln(C.or,1.4,-14,-75,8,-79);
  Ln(C.cr,8,5,-42,14+sw,-32);O('#d9a07c',15+sw,-31,4.2);
 }else{ // Khadija: red dress with gold, bukhnuq
  Ln('#7e1f2b',8,-4,-42,-12-sw,-31);
  B('#2f6b57',Q('M-10 -48Q-21 -24 -20 -9Q0 -3 20 -9Q19 -26 11 -48Z'));
  Ln(C.ye,2.4,-19,-13,-6,-9,8,-9,19,-13);Ln(C.ye,1.6,-18,-18,0,-14,18,-18);
  [[-9,-26],[2,-23],[12,-27],[-3,-33],[8,-36]].forEach(p=>P(C.ye,p[0],p[1]-3,p[0]+2.4,p[1],p[0],p[1]+3,p[0]-2.4,p[1]));
  O(C.ink,1,-61,20,21);B(C.ink,Q('M-19 -62Q-25 -40 -17 -30Q0 -24 14 -33Q19 -44 19 -60Z'));
  O('#e0ab88',5,-62,14.5,14);
  c.strokeStyle=C.ye;c.lineWidth=2.2;c.beginPath();c.ellipse(5,-62,15.5,15,0,0,7);c.stroke();
  Ln(C.ye,2,5,-46,4,-29);P(C.ye,4,-31,8,-27,4,-23,0,-27);O(C.ye,8,-78,2.4);
  Ln('#2f6b57',8,5,-41,14+sw,-33);O('#e0ab88',15+sw,-32,4.2);O(C.ye,12+sw,-34,2.6);
 }
 const ey=k?-62:-62;if(blink)Ln(C.ink,2,7,ey,11,ey);else{O(C.ink,9,ey,2.4,3.1);O('#fff',9.8,ey-1.2,.8)}
 if(blink)Ln(C.ink,2,15,ey,18,ey);else{O(C.ink,16,ey,2,2.9);O('#fff',16.7,ey-1.2,.7)}
 O('#e07f6a66',6,ey+7,3,2);c.strokeStyle='#7a3a2c';c.lineWidth=1.8;c.beginPath();c.arc(12.5,ey+5,3.4,.3,2.7);c.stroke();c.restore()}
const cren=(x,y,w,s)=>{const n=Math.max(1,Math.floor(w/s));const q=w/n;c.beginPath();for(let i=0;i<n;i++){const a=x+q*i+q*.14,k=q*.72;c.rect(a,y-s*.25,k,s*.27);c.rect(a+k*.2,y-s*.5,k*.6,s*.27);c.rect(a+k*.38,y-s*.72,k*.24,s*.24)}c.fill()};
const triw=(x,y,s)=>P(X.win,x,y,x+s,y,x+s/2,y-s*.9);
function house(x,w,h,col,win,sd){P(col,x,2,x+w*.05,-h,x+w*.95,-h,x+w,2);c.fillStyle=col;cren(x+w*.05,-h+1,w*.9,18);X.win=win;const n=Math.floor(w/34);for(let r=0;r<2;r++)for(let i=0;i<n;i++)if((i*7+r*3+sd)%4)triw(x+w*.12+i*(w*.8/n),-h*.62+r*26,11)}
function palm(x,h,col,s=1){c.save();c.translate(x,0);c.strokeStyle=col;c.lineCap='butt';c.lineWidth=9*s;c.beginPath();c.moveTo(0,4);c.quadraticCurveTo(5*s,-h*.5,0,-h);c.stroke();for(let i=0;i<7;i++){const a=-Math.PI*(.03+i*.157),L_=58*s,ex=Math.cos(a)*L_,ey=Math.sin(a)*L_*.62-h;c.fillStyle=col;c.beginPath();c.moveTo(0,-h);c.quadraticCurveTo(ex*.5,ey-26*s,ex*1.05,ey+22*s);c.quadraticCurveTo(ex*.5,ey-4*s,0,-h+4*s);c.fill()}c.restore()}
function lantern(x,y,s,on){c.save();c.translate(x,y);c.scale(s,s);if(on){O('#F5D75833',0,0,24)}Ln(C.ink,2,0,-20,0,-15);P(C.cr,-9,-9,9,-9,0,-17);R(C.ye,-8,-9,16,17);R(C.or,-1,-9,2,17);P(C.cr,-11,8,11,8,8,13,-8,13);c.restore()}
function date(x,y,t){c.save();c.translate(x,y+Math.sin(t*4+x*.02)*3);c.rotate(-.35);O('#7a4320',0,0,8,11.5);O('#a9683a',-1.5,-1,5,8);O('#e2b183',-3,-4,1.5,3);P(C.gr,-4,-10,4,-10,0,-15);c.restore()}
function obst(o){c.save();c.translate(o.x,0);
 if(o.k=='j'){B('#a9562f',Q('M-9 0Q-26 -20 -13 -38L-8 -44L8 -44L13 -38Q26 -20 9 0Z'));R('#8c4222',-11,-49,22,6,2);Ln(C.be,2.4,-18,-24,-12,-30,-6,-24,0,-30,6,-24,12,-30,18,-24);Ln('#8c4222',4,-13,-40,-21,-33,-18,-27)}
 else if(o.k=='r'){P('#7d6a60',-30,0,-24,-20,-8,-32,12,-28,26,-14,31,0);P('#9b877b',-24,-20,-8,-32,12,-28,-2,-18)}
 else{ // resting camel, whole head and neck
  B('#a97645',Q('M-50 0Q-58 -20 -44 -26L-40 -10Z'));
  B('#b98652',Q('M-50 0Q-54 -26 -36 -30Q-20 -58 -4 -30Q12 -34 24 -24Q36 -20 36 -36Q35 -56 44 -64Q52 -70 60 -66L72 -60Q77 -56 73 -52L58 -50Q52 -48 51 -36Q50 -10 34 0Z'));
  B('#8f6238',Q('M46 -64L43 -74L52 -67Z'));Ln('#8f6238',2,64,-55,73,-55);O(C.ink,57,-60,2.3);O('#8f6238',71,-58,1.1);
  B('#a97645',Q('M-40 0Q-34 -12 -18 -8L-10 0ZM8 0Q16 -12 34 -8L42 0Z'));
  P(C.cr,-34,-32,-4,-32,2,-12,-40,-12);Ln(C.ye,2.5,-38,-17,0,-17);P(C.ye,-20,-29,-14,-23,-20,-17,-26,-23);Ln(C.cr,2.5,36,-38,51,-38);O(C.ye,43,-35,2.6)}
 c.restore()}
/* ---------- level builder ---------- */
function build(l){const W={ob:[],gap:[],pl:[],da:[],la:[],x:0};let x=460;const v=l.sp,row=(a,y,n=4)=>{for(let i=0;i<n;i++)W.da.push({x:a+i*38,y})},arc=(a,n=3,h=150)=>{for(let i=0;i<n;i++){const t=(i+.5)/n;W.da.push({x:a+t*v*.72,y:-40-4*h*t*(1-t)})}};
 for(const w of l.m.split(' ')){for(const k of w){
  if(k=='d'){row(x,-38,3);x+=140}
  else if(k=='j'||k=='r'||k=='c'){const h=k=='j'?46:k=='r'?28:40,hw=k=='j'?17:k=='r'?25:46;arc(x-v*.36,3,k=='c'?145:130);W.ob.push({x,k,h,hw});x+=k=='j'&&w=='jj'&&!W.jj?(W.jj=1,v*1.12):(W.jj=0,v*1.15)}
  else if(k=='g'){const g=v*.46;arc(x-v*.13);W.gap.push([x,x+g]);x+=g+v*.62}
  else if(k=='p'){W.pl.push([x,x+230,-92]);row(x+38,-130,5);x+=230+v*.55}
  else if(k=='l'){W.la.push({x:x+20,y:-185});arc(x+20-v*.36,3,130);x+=v*.9}}}
 W.end=x+160;return W}
/* ---------- state ---------- */
let W,lv=0,mode='home',px,py,vy,gr,jumps,life,nd,nl,inv,T=0,ph=0,hist=[],fx=[],cam=0,hold=0,fin=0,shake=0,tipT=0;
const G=2300,V=-790;
const cup='<svg viewBox="0 0 22 24"><path d="M2 5h18c0 9-3 15-6 16H8C5 20 2 14 2 5z" fill="FILL"/><path d="M4 9h14" stroke="#A32B38" stroke-width="2.4"/></svg>';
const hud=()=>{$('nd').textContent=AR(nd);$('life').innerHTML=[0,1,2].map(i=>cup.replace('FILL',i<life?'#F4EADA':'#6d625e')).join('');$('life').setAttribute('aria-label','الفناجيل المتبقية '+life)};
const tip=(s,t=3)=>{$('tip').firstChild.textContent=s;$('tip').style.opacity=1;tipT=t};
function start(i){lv=i;W=build(L[i]);px=0;py=0;vy=0;gr=1;jumps=0;life=3;nd=nl=0;inv=0;hist=[];fx=[];fin=0;mode='run';hide();$('hud').hidden=false;hud();tip(i||sv.st[0]?L[i].n+' · '+L[i].t:'المس الشاشة أو اضغط المسطرة للقفز، ومرتين لقفزة أعلى',3)}
const jump=()=>{if(mode!='run'||fin)return;if(gr||jumps<2){if(!gr&&jumps==0)jumps=1;vy=jumps?V*.88:V;jumps++;gr=0;hold=1;tone(jumps>1?520:390,.14,'triangle',.1,jumps>1?820:620)}};
const drop=()=>{hold=0;if(vy<-330)vy=-330};
const ground=x=>!W.gap.some(g=>x>g[0]+6&&x<g[1]-6);
function hurt(pit){if(inv>0&&!pit)return;life--;shake=.3;tone(170,.25,'sawtooth',.09,80);hud();if(life<=0){mode='lost';lost();return}inv=1.7;if(pit){const g=W.gap.find(g=>px>=g[0]-20&&px<=g[1]+20);px=g?g[1]+30:px;py=-150;vy=0;jumps=0;hist=[]}}
function step(dt){T+=dt;if(tipT>0&&(tipT-=dt)<=0)$('tip').style.opacity=0;if(shake>0)shake-=dt;if(mode!='run')return;
 const l=L[lv];if(inv>0)inv-=dt;const v=fin?170:l.sp;px+=v*dt;ph+=dt*(fin?9:14);const oy=py;vy+=G*dt;py+=vy*dt;let was=gr;gr=0;
 for(const p of W.pl)if(px>p[0]-12&&px<p[1]+12&&vy>=0&&oy<=p[2]+2&&py>=p[2]){py=p[2];vy=0;gr=1}
 if(!gr&&py>=0&&oy<=14&&ground(px)){py=0;vy=0;gr=1}
 if(gr){jumps=0;if(!was)for(let i=0;i<4;i++)fx.push({x:px,y:py,vx:(i-1.5)*50,vy:-40,t:.35,c:l.ed})}
 if(py>170)hurt(1);if(mode!='run')return;
 for(const o of W.ob)if(Math.abs(o.x-px)<o.hw+9&&py>-o.h+7){if(!(inv>0))hurt(0);if(mode!='run')return}
 for(const d of W.da)if(!d.g&&Math.abs(d.x-px)<30&&d.y>py-92&&d.y<py+8){d.g=1;nd++;hud();tone(700+(nd%5)*70,.08,'sine',.09);for(let i=0;i<4;i++)fx.push({x:d.x,y:d.y,vx:(i-1.5)*70,vy:-90,t:.4,c:C.ye})}
 for(const d of W.la)if(!d.g&&Math.abs(d.x-px)<36&&d.y>py-120&&d.y<py+16){d.g=1;nl++;if(life<3)life++;hud();tone(523,.3,'sine',.1);tone(784,.4,'sine',.08);tip(BI[lv],2.6)}
 fx=fx.filter(f=>(f.t-=dt)>0&&(f.x+=f.vx*dt,f.y+=f.vy*dt,f.vy+=400*dt,1));
 hist.push([px,py,gr,ph,T]);if(hist.length>90)hist.shift();
 $('bar').firstChild.style.width=Math.min(100,px/W.end*100)+'%';
 if(!fin&&px>W.end-60)fin=1;if(px>W.end+70){mode='won';win()}}
/* ---------- render: world is mirrored so the run goes right to left like Arabic ---------- */
let vw,vh,S;const size=()=>{const d=Math.min(devicePixelRatio||1,2),w=innerWidth,h=innerHeight;cv.width=w*d;cv.height=h*d;S=Math.min(h/520,w/500)*d;vw=cv.width/S;vh=cv.height/S};addEventListener('resize',size);addEventListener('orientationchange',()=>setTimeout(size,250));size();
const rnd=i=>{const s=Math.sin(i*127.1)*43758.5;return s-Math.floor(s)};
let grad={};
function draw(){const home=mode=='home',l=L[home?(sv.u>4?4:0):lv],gy=vh*(vh>800?.66:.76),x0=home?T*26:px-vw*.24;c=X;c.setTransform(1,0,0,1,0,0);
 const g=c.createLinearGradient(0,0,0,cv.height*.8);const sk=home?['#3b2620','#6B4E45']:l.sky;g.addColorStop(0,sk[0]);g.addColorStop(1,sk[1]);c.fillStyle=g;c.fillRect(0,0,cv.width,cv.height);
 c.setTransform(-S,0,0,S,cv.width,gy*S+(shake>0?Math.sin(T*90)*4*S:0));
 const far=home?'#553a32':l.far,mid=home?'#432c26':l.mid,win=home?C.ye:l.moon?C.ye:l.sky[1];
 if(home||l.moon){for(let i=0;i<46;i++)O(i%3?'#F4EADA88':'#F4EADAdd',rnd(i)*vw,-gy+rnd(i+99)*gy*.75,i%7?1.3:2.2);
  const mx=vw*.8,my=-gy+Math.max(90,gy*.24);c.fillStyle=l.moon==2&&!home?C.ye:C.be;c.beginPath();c.arc(mx,my,34,0,7);if(home&&(vw>vh*1.9||vw<vh*1.2));else if(l.moon==2&&!home)c.fill();else{c.save();c.translate(mx,my);c.rotate(-.5);c.fill(Q('M20 -27.5A34 34 0 1 0 20 27.5A29 29 0 1 1 20 -27.5Z'));c.restore()}}
 else if(l.sun){O(l.sun==1?'#fff6':'#F5D75866',vw*.72,l.sun==1?-gy*.72:-120,l.sun==1?52:92);O(l.sun==1?C.be:C.ye,vw*.72,l.sun==1?-gy*.72:-120,l.sun==1?36:66)}
 const lay=(k,w,f)=>{const o=x0*k,a=Math.floor(o/w)-1;for(let i=a;i*w-o<vw+w;i++){c.save();c.translate(i*w-o,0);f(i);c.restore()}};
 c.globalAlpha=1;lay(.15,230,i=>{const r=rnd(i);house(0,150+r*70,95+r*95,far,i%2?win+'55':far,i&7);if(i%3==0){R(far,170,-190-r*40,44,240);c.fillStyle=far;cren(168,-189-r*40,48,16)}});
 if(l.mosque&&!home)lay(.22,520,i=>{R(mid,60,-120,210,130);c.fillStyle=mid;c.beginPath();c.moveTo(95,-118);c.quadraticCurveTo(88,-190,165,-225);c.quadraticCurveTo(242,-190,235,-118);c.fill();Ln(win,2.5,165,-224,165,-240);R(mid,290,-275,30,285);R(mid,283,-215,44,9);R(mid,286,-282,38,9);P(mid,288,-282,322,-282,305,-322);O(win,305,-326,3);for(let q=0;q<4;q++){c.fillStyle=win+'cc';c.beginPath();c.moveTo(80+q*46,-20);c.lineTo(80+q*46,-52);c.quadraticCurveTo(91+q*46,-74,102+q*46,-52);c.lineTo(102+q*46,-20);c.fill()}R(win+'cc',301,-205,8,18)});
 lay(.35,300,i=>{const r=rnd(i+40);if(l.palms||i%3==1){palm(60,120+r*60,mid,1.1);palm(130,90+r*50,mid,.85)}if(!l.palms||i%2)house(170,120+r*60,70+r*55,mid,win+(l.moon||home?'':'88'),i&5);
  if(l.stalls&&!home&&i%2){R(mid,20,-64,6,66);R(mid,130,-64,6,66);for(let q=0;q<6;q++)P(q%2?C.be:C.cr,10+q*23,-78,33+q*23,-78,31+q*22,-54,12+q*22,-54)}});
 if(l.flags&&!home)lay(.35,260,i=>{c.strokeStyle='#F4EADA99';c.lineWidth=1.5;c.beginPath();const y=-Math.min(gy*.55,250);c.moveTo(0,y);c.quadraticCurveTo(130,y+60,260,y);c.stroke();for(let q=0;q<7;q++){const t=(q+.5)/7,bx=260*t,by=y+120*t*(1-t);P([C.ye,C.te,C.gr,C.pi,C.co,C.be,C.pu][q],bx-13,by,bx+13,by,bx,by+27)}});
 const txt=(t,x,y,z,f)=>{c.save();c.translate(x,y);c.scale(-1,1);c.fillStyle=f;c.font='700 '+z+'px "El Messiri",Tahoma,sans-serif';c.textAlign='center';c.fillText(t,0,0);c.restore()};
 const gc=home?'#2f1e19':l.gd,ec=home?C.or:l.ed;
 if(home){R(gc,0,0,vw,vh);R(ec,0,0,vw,6);for(let i=Math.floor(x0/34)-1;i*34-x0<vw+34;i++)P(ec,i*34-x0,30,i*34-x0+24,30,i*34-x0+12,14);
  return}
 c.save();c.translate(-x0,0);
 let a=x0-40;const segs=[];R('#231f20aa',x0-40,0,vw+80,vh);for(const q of W.gap){if(q[1]<x0-40||q[0]>x0+vw+40)continue;segs.push([a,q[0]]);a=q[1]}segs.push([a,x0+vw+40]);
 for(const s of segs)if(s[1]>s[0]){R(gc,s[0],0,s[1]-s[0],vh);R(ec,s[0],0,s[1]-s[0],7);for(let i=Math.ceil((s[0]+4)/34);i*34+24<s[1]-2;i++){P(ec,i*34,34,i*34+24,34,i*34+12,17);O(ec,i*34+12,46,2.4)}}
 for(const p of W.pl)if(p[1]>x0-50&&p[0]<x0+vw+50){R('#8a5a3c',p[0]+16,p[2]+16,12,-p[2]-16);R('#8a5a3c',p[1]-28,p[2]+16,12,-p[2]-16);R(C.or,p[0],p[2],p[1]-p[0],18,3);R(C.be,p[0],p[2],p[1]-p[0],5,2);for(let i=0;i<9;i++)P(C.cr,p[0]+6+i*24.6,p[2]+18,p[0]+26+i*24.6,p[2]+18,p[0]+16+i*24.6,p[2]+32)}
 for(const o of W.ob)if(o.x>x0-90&&o.x<x0+vw+90)obst(o);
 for(const d of W.da)if(!d.g&&d.x>x0-30&&d.x<x0+vw+30)date(d.x,d.y,T);
 for(const d of W.la)if(!d.g&&d.x>x0-40&&d.x<x0+vw+40)lantern(d.x,d.y+Math.sin(T*3)*5,1.25,1);
 const E=W.end;if(E<x0+vw+260){c.fillStyle=C.or;c.beginPath();c.moveTo(E-70,4);c.lineTo(E-70,-110);c.quadraticCurveTo(E-60,-170,E,-200);c.quadraticCurveTo(E+60,-170,E+70,-110);c.lineTo(E+70,4);c.lineTo(E+46,4);c.lineTo(E+46,-104);c.quadraticCurveTo(E+40,-146,E,-168);c.quadraticCurveTo(E-40,-146,E-46,-104);c.lineTo(E-46,4);c.fill();for(let i=0;i<4;i++){P(C.be,E-66,-20-i*24,E-50,-20-i*24,E-58,-33-i*24);P(C.be,E+50,-20-i*24,E+66,-20-i*24,E+58,-33-i*24)}lantern(E,-138,1.3,1);R(C.cr,E-46,-238,92,32,5);txt('رمضان',E,-215,21,C.be)}
 for(const f of fx){c.globalAlpha=Math.min(1,f.t*3);O(f.c,f.x,f.y,4)}c.globalAlpha=1;
 const h=hist.length?hist.reduce((b,q)=>Math.abs(T-q[4]-.24)<Math.abs(T-b[4]-.24)?q:b,hist[0]):[px,py,1,ph];
 const sh=(x,y)=>{if(ground(x)&&y<=2)O('#0003',x,5,Math.max(6,20+y*.06),4)};
 if(!(inv>0&&Math.floor(T*12)%2)){const fx_=Math.min(h[0],px-58);sh(fx_,h[1]);c.save();c.translate(fx_,h[1]);hero(1-sv.h,h[3]+1,!h[2],T%2.9<.12);c.restore();sh(px,py);c.save();c.translate(px,py);hero(sv.h,ph,!gr,T%3.4<.12);c.restore()}
 c.restore()}
/* ---------- screens ---------- */
const E=s=>s.replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const hide=()=>document.querySelectorAll('.s').forEach(e=>e.classList.remove('on')),noTip=()=>{$('tip').style.opacity=0;tipT=0};
const show=h=>{noTip();$('sh').innerHTML=h;hide();$('ov').classList.add('on');$('ov').scrollTop=0;$('sh').querySelector('button[data-a]')?.focus({preventScroll:true})};
const star=f=>`<svg viewBox="-12 -12 24 24"><path d="M0-11Q2-2 11 0Q2 2 0 11Q-2 2-11 0Q-2-2 0-11z" fill="${f?'#BA7747':'#DEC9B2'}"/></svg>`;
const dua=d=>`<div class="card d"><span class="k">${/سورة/.test(d[2])?'دعاء من القرآن':'دعاء'}</span><b>${E(d[0])}</b><q>${E(d[1])}</q><small>المصدر: ${E(d[2])}</small></div>`,
txt=(c,k,d)=>`<div class="card ${c}"><span class="k">${k}</span><b>${E(d[0])}</b><q>${/سورة/.test(d[3])?'﴿'+E(d[1])+'﴾':E(d[1])}</q><span class="tx">${E(d[2])}</span><small>المصدر: ${E(d[3])}</small></div>`,NC=6;
const card=(l,n)=>n==1?txt('v','فضل رمضان والصيام · حديث شريف',l.v):n==2?txt('g',/سورة/.test(l.g[3])?'عظمة رمضان · قرآن كريم':'عظمة رمضان · حديث شريف',l.g):n==5?dua(l.e):card3(l,n==0?0:n-2);
const card3=(l,k)=>k==0?`<div class="card a"><span class="k">عادة رمضانية</span><b>${E(l.a[0])}</b><span class="tx">${E(l.a[1])}</span></div>`:k==1?`<div class="card m"><span class="k">${/زوجته|أهله/.test(l.s[0])?'النبي ﷺ وأهله في رمضان':/النبي/.test(l.s[0])?'هدي النبي ﷺ في رمضان':'من حياة الصحابة'}</span><b>${E(l.s[0])}</b><span class="tx">${E(l.s[1])}</span><small>${E(l.s[2])}</small><small>المصدر: ${E(l.s[3])}</small></div>`:dua(l.d);
let stars=0;
const QF=[["في أي سنة هجرية فُرض صيام رمضان؟", "السنة الثانية", "السنة العاشرة", 1, "وصام النبي ﷺ تسع رمضانات قبل وفاته.", ""], ["وش في السحور كما أخبرنا النبي ﷺ؟", "البركة", "الراحة", 0, "قال ﷺ: «تسحّروا، فإن في السحور بركة».", "صحيح البخاري 1923، صحيح مسلم 1095"], ["متى تأسست الدولة السعودية الأولى؟", "1727م", "1932م", 1, "أسّسها الإمام محمد بن سعود في الدرعية منتصف عام 1139هـ.", ""], ["العمرة في رمضان، ماذا تعدل؟", "حجة", "عمرتين", 0, "في الأجر والثواب، ولا تُغني عن حج الفريضة.", "صحيح البخاري 1782، صحيح مسلم 1256"], ["متى تكون ليلة القرقيعان؟", "منتصف رمضان", "آخر رمضان", 1, "وفي 2027 يوافق منتصف رمضان يوم التأسيس فلكيًا، فتصير الفرحة فرحتين!", ""], ["كم يومًا اعتكف النبي ﷺ في عامه الأخير؟", "عشرين يومًا", "عشرة أيام", 0, "كان يعتكف كل رمضان عشرة أيام، فلما كان العام الذي قُبض فيه اعتكف عشرين.", "صحيح البخاري 2044"], ["إلى متى تستمر ليلة القدر سلامًا؟", "مطلع الفجر", "منتصف الليل", 1, "«سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ»، فاغتنموها كلها.", "سورة القدر، الآية 5"]],QM=[["على ماذا كان النبي ﷺ يفطر؟", "رطبات", "خبز", 0, "كان يفطر على رطبات قبل أن يصلي، فإن لم يجد فتمرات، فإن لم يجد شرب حسوات من ماء.", "سنن أبي داود 2356، سنن الترمذي 696 (بالمعنى)"], ["كم كان بين سحور النبي ﷺ والصلاة؟", "قدر خمسين آية", "ساعتين", 1, "قالها زيد بن ثابت رضي الله عنه وقد تسحّر معه. كان القرآن مقياس وقتهم!", "صحيح البخاري 1921، صحيح مسلم 1097"], ["مَن كانت ترجّل شعر النبي ﷺ وهو معتكف؟", "زوجته عائشة", "زوجته حفصة", 0, "كان يُدني رأسه من المسجد إلى حجرتها، فترجّل شعره. مودة حتى في الاعتكاف.", "صحيح البخاري 2029، صحيح مسلم 297 (بالمعنى)"], ["مَن جمع الناس على إمام واحد في التراويح؟", "عمر بن الخطاب", "عثمان بن عفان", 1, "رآهم رضي الله عنه يصلّون متفرقين، فجمعهم خلف أُبيّ بن كعب رضي الله عنه.", "صحيح البخاري 2010 (بالمعنى)"], ["مَن كان يدارس النبي ﷺ القرآن في رمضان؟", "جبريل", "ميكائيل", 0, "كان يلقاه كل ليلة من رمضان، وكان النبي ﷺ أجود الناس، وأجود ما يكون في رمضان.", "صحيح البخاري 6، صحيح مسلم 2308 (بالمعنى)"], ["زارته زوجته صفية وهو معتكف، فماذا فعل ﷺ؟", "قام يوصلها", "ودّعها من مكانه", 1, "تحدثت عنده ساعة، ثم قام معها يوصلها إلى باب المسجد. حُسن عشرة ﷺ.", "صحيح البخاري 2035، صحيح مسلم 2175 (بالمعنى)"], ["ماذا علّم النبي ﷺ زوجته عائشة أن تدعو ليلة القدر؟", "سؤال العفو", "سؤال الرزق", 0, "سألته رضي الله عنها: ماذا أقول فيها؟ فعلّمها دعاء العفو. تلقونه في آخر المخطوطة.", "سنن الترمذي 3513 (بالمعنى)"]],BI=["الطريف: مقر الحكم في الدولة السعودية الأولى", "من فطّر صائمًا كان له مثل أجره", "للصائمين باب في الجنة اسمه الريّان", "النخلة من رموز يوم التأسيس", "القرقيعان: فرحة الأطفال بمنتصف رمضان", "كان النبي ﷺ يوقظ أهله في العشر الأواخر", "ليلة القدر خير من ألف شهر"],WX=[null, null, null, ["رحمته ﷺ بأمته", "صلى النبي ﷺ من الليل في المسجد، فصلى الناس بصلاته ليالي، ثم لم يخرج إليهم خشية أن تُفرض عليهم.", "في الموقف: رحمته ﷺ بأمته، وحرصه ألا يشق عليهم.", "صحيح البخاري 1129، صحيح مسلم 761 (بالمعنى)"], null, ["اعتكاف عشرين يومًا", "كان النبي ﷺ يعتكف في كل رمضان عشرة أيام، فلما كان العام الذي قُبض فيه اعتكف عشرين يومًا.", "في الموقف: يزيد في العمل الصالح في آخر عمره ﷺ.", "صحيح البخاري 2044"], ["اعتكاف زوجاته ﷺ", "كان النبي ﷺ يعتكف العشر الأواخر حتى توفاه الله، ثم اعتكفت زوجاته من بعده.", "في الموقف: بيت كامل يحيي السنّة.", "متفق عليه (بالمعنى)"]];
const PICK=['vd','ve','gd','ve','gd','ve','vd'],brief=l=>{const [a,b]=PICK[L.indexOf(l)],x=l[a],y=l[b],q=/سورة/.test(x[3]);return `<div class="card br ${a}"><q>${q?'﴿'+E(x[1])+'﴾':E(x[1])}</q><small>${E(x[3])}</small></div><div class="card br d"><b>دعاء</b><q>${E(y[1])}</q><small>${E(y[2])}</small></div>`};
const QX=[["أي حي في الدرعية سجّلته اليونسكو تراثًا عالميًا؟", "حي الطريف", "حي البجيري", 0, "سُجّل عام 2010، وفيه قصر سلوى وجامع الإمام محمد بن سعود.", ""], ["وش قام على ضفاف وادي حنيفة؟", "الدرعية", "جدة", 1, "عاصمة الدولة السعودية الأولى، بين مزارع النخيل.", ""], ["مَن قام مع الإمام حتى ينصرف، وش يُكتب له؟", "قيام ليلة كاملة", "نصف ليلة", 0, "فكمّلوا التراويح مع إمامكم إلى آخرها.", "سنن الترمذي 806، وقال: حسن صحيح"], ["أي وقت من الليل أرجى لإجابة الدعاء؟", "الثلث الأخير", "أول الليل", 1, "يقول الله فيه: «من يدعوني فأستجيب له؟». وهو وقت السحور، فلا تفوّتوه.", "صحيح البخاري 1145، صحيح مسلم 758"], ["وش يجمع الأطفال في القرقيعان؟", "المكسرات والحلوى", "الفوانيس", 0, "يلبسون الزي الشعبي ويطوفون على البيوت بأكياسهم وأناشيدهم. وتشتهر به المنطقة الشرقية.", ""], ["متى نحتفل بيوم التأسيس؟", "22 فبراير", "23 سبتمبر", 0, "ذكرى بدء عهد الإمام محمد بن سعود وتأسيس الدولة السعودية الأولى عام 1727م.", ""], ["مَن وحّد المملكة العربية السعودية عام 1932م؟", "الملك عبدالعزيز", "الإمام تركي", 1, "رحلة بدأت من الدرعية 1727م، ثم جدّدها الإمام تركي بن عبدالله 1824م.", ""]],XL=['من التأسيس','من التأسيس','فضل القيام في رمضان','فضل الدعاء في رمضان','ليلة القرقيعان','من التأسيس','من التأسيس'],QS=[QF,QM,QX];
const qk=(k,i)=>k==2?XL[i]:k?'موقف من رمضان':i==2?'من التأسيس':i==4?'ليلة القرقيعان':'معلومة رمضانية',fact=(q,k)=>`<div class="card br ${k==2&&/سورة|صحيح|سنن/.test(q[5])?'d':['a','m','a'][k]}"><b>${E(q[1])}</b><span class="tx">${E(q[4])}</span>${q[5]?`<small>${E(q[5])}</small>`:''}</div>`;
const lib=l=>{const i=L.indexOf(l);return `<div class="card a"><span class="k">${qk(0,i)}</span><b>${E(QF[i][0])}</b><span class="tx">${E(QF[i][1])}. ${E(QF[i][4])}</span>${QF[i][5]?`<small>المصدر: ${E(QF[i][5])}</small>`:''}</div>`+(i?'':`<div class="card m"><span class="k">هدي النبي ﷺ في رمضان</span><b>${E(QM[i][0])}</b><span class="tx">${E(QM[i][4])}</span><small>المصدر: ${E(QM[i][5])}</small></div>`)+[...Array(NC).keys()].map(k=>card(l,k)).join('')+(WX[i]?card3({s:WX[i]},1):'')+(QX[i]?`<div class="card ${i==2||i==3?'d':'a'}"><span class="k">${qk(2,i)}</span><b>${E(QX[i][0])}</b><span class="tx">${E(QX[i][1])}. ${E(QX[i][4])}</span>${QX[i][5]?`<small>المصدر: ${E(QX[i][5])}</small>`:''}</div>`:'')};
const TQ=[["في أي شهر أُنزل القرآن الكريم؟", ["شعبان", "رمضان", "محرّم"], 1, "شهر رمضان هو شهر القرآن.", "سورة البقرة، الآية 185"], ["ما اسم باب الجنة الذي يدخل منه الصائمون؟", ["باب الريّان", "باب الصدقة", "باب الجهاد"], 0, "لا يدخل منه أحد غيرهم، فإذا دخلوا أُغلق.", "صحيح البخاري 1896، صحيح مسلم 1152"], ["متى نتحرّى ليلة القدر؟", ["أول ليلة من رمضان", "ليلة النصف من رمضان", "الليالي الوتر من العشر الأواخر"], 2, "21 و23 و25 و27 و29، فاجتهدوا فيها كلها.", "صحيح البخاري 2017"], ["أي غزوة كانت في شهر رمضان؟", ["غزوة أُحد", "غزوة بدر", "غزوة الخندق"], 1, "كانت في السنة الثانية للهجرة، وسمّاها القرآن يوم الفرقان.", "سورة الأنفال، الآية 41"]];let qs=0,tk=0,ts=0;
function tah(p){if(tk>3){show(`<div class="st" role="img" aria-label="${ts} من 4">${[1,2,3,4].map(i=>star(i<=ts)).join('')}</div><h2>جاوبتم ${ts} من 4</h2><p>${ts==4?'ما شاء الله، علامة كاملة!':'أحسنتم، والمعلومة صارت عندكم.'}</p><button data-a="next">المرحلة التالية</button>`);return}
 const q=TQ[tk],d=p!=null;show(`<p class="qk">تحدي رمضان · ${tk+1} من 4</p><p class="qq">${E(q[0])}</p><div class="tq">${q[1].map((a,i)=>`<button class="q${d?i==q[2]?' gd':i==p?' bd':' of':''}" ${d?'disabled':`data-a="tap" data-k="${i}"`}>${E(a)}</button>`).join('')}</div>${d?`<p class="${p==q[2]?'ok':'no'}">${p==q[2]?'إجابة صحيحة!':'الصحيحة باللون الأخضر'}</p><p>${E(q[3])}<br><small>${E(q[4])}</small></p><button data-a="tnx">التالي</button>`:''}`)}

const nxt=()=>lv==LAST?'end':'next',nxl=()=>lv==LAST?'ختام الرحلة':'المرحلة التالية';
function quiz(ans){const q=QS[qs][lv],o=q[3]?[1,2]:[2,1];show(`${qs?'':`<div class="st" role="img" aria-label="${stars} من 3 نجوم">${[1,2,3].map(i=>star(i<=stars)).join('')}</div>`}<h2>${qs?'':'جمعتم '}<span id="nq">${AR(nd)}</span> تمرة</h2><p class="qk">${qk(qs,lv)}</p><p class="qq">${E(q[0])}</p>${ans?`<p class="${ans==1?'ok':'no'}">${ans==1?'صح عليكم! +3 تمرات':'قريبة! الجواب:'}</p>${fact(q,qs)}<button data-a="more">التالي</button>`:`<div class="row qo">${o.map(k=>`<button class="q" data-a="ans" data-k="${k}">${E(q[k])}</button>`).join('')}</div><button class="t" data-a="${nxt()}">تخطّي</button>`}`)}
function win(){const all=W.da.length;stars=1+(nd>=all*.6)+(nd>=all*.85&&life==3);sv.st[lv]=Math.max(sv.st[lv],stars);sv.u=Math.max(sv.u,Math.min(L.length,lv+2));if(lv==LAST)sv.done=1;save();[523,659,784].forEach((f,i)=>setTimeout(()=>tone(f,.35,'sine',.1),i*130));$('hud').hidden=true;qs=0;quiz()}
function lost(){$('hud').hidden=true;show(`<h2>خلصت الفناجيل</h2><p>قطعتم ${AR(Math.min(99,Math.round(px/W.end*100)))}٪ من ${E(L[lv].n)}. الفانوس يرجّع لكم فنجالًا.</p><div class="row"><button data-a="again">حاولوا مرة ثانية</button><button class="q" data-a="home">الرئيسية</button></div>`)}
function end(){show(`${document.querySelector('.art').outerHTML.replace('class="art"','class="art2"')}<h2>كمّلتم الرحلة</h2><p>جمعتم ${AR(sv.st.reduce((a,b)=>a+b))} من ${L.length*3} نجمة، وصارت كل المخطوطات مفتوحة لكم.</p><p>كل عام والمملكة بخير، وتقبّل الله صيامكم وقيامكم.</p><div class="row"><button data-a="map">اقرأ المخطوطات</button><button class="q" data-a="home">الرئيسية</button></div><p class="k">فكرة وتصميم ابتسام محمد © 2027</p>`)}
function map(){show(`<h2>المراحل والمخطوطات</h2><ul class="lv">${L.map((l,i)=>`<li><button data-a="play" data-i="${i}" ${i<sv.u?'':'disabled'}><span>${E(l.n)}</span><span>${i<sv.u?(sv.st[i]?sv.st[i]+' من 3 نجوم':'جاهزة للعب'):'تنفتح بعد اللي قبلها'}</span></button></li>`).join('')}</ul>${L.map((l,i)=>sv.st[i]?`<h2>${E(l.n)}</h2>`+lib(l):'').join('')||'<p>أنهوا أول مرحلة لتنفتح أول مخطوطة هنا.</p>'}<button class="q" data-a="home">الرئيسية</button>`)}
const goHome=()=>{mode='home';hide();$('home').classList.add('on');$('hud').hidden=true;$('tip').style.opacity=0};
const pause=()=>{if(mode!='run')return;mode='pause';show(`<h2>استراحة قهوة</h2><p>${E(L[lv].n)}</p><div class="row"><button data-a="res">أكمل</button><button class="q" data-a="again">من البداية</button><button class="t" data-a="home">الرئيسية</button></div>`)};
const act={tah:()=>{tk=ts=0;tah()},tap:b=>{const k=+b.dataset.k,g=k==TQ[tk][2];if(g){ts++;tone(660,.15,'sine',.1);tone(880,.25,'sine',.08)}else tone(220,.2,'sine',.06);tah(k)},tnx:()=>{tk++;tah()},ans:b=>{const k=+b.dataset.k;if(k==1){nd+=3;tone(660,.15,'sine',.1);tone(880,.25,'sine',.08)}else tone(220,.2,'sine',.06);quiz(k)},more:()=>{if(qs<(QX[lv]?2:1)){qs++;quiz()}else show(`${brief(L[lv])}<button data-a="${lv==3?'tah':nxt()}">${lv==3?'تحدي رمضان: 4 أسئلة':nxl()}</button>`)},next:()=>start(lv+1),end,again:()=>start(lv),home:goHome,map,play:b=>start(+b.dataset.i),res:()=>{hide();mode='run'}};
$('sh').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b){wake();act[b.dataset.a](b)}});
const play=()=>{wake();start(sv.done?0:sv.u-1)};$('go').onclick=play;$('map').onclick=map;$('pau').onclick=pause;$('cover').onclick=()=>{play();$('cover').classList.add('x');setTimeout(()=>$('cover').remove(),400)};window.__back=()=>{if($('cover')||mode=='home'&&!$('ov').classList.contains('on'))return 0;mode=='run'?pause():goHome();return 1};
const si=()=>{$('snd').innerHTML=`<svg viewBox="0 0 24 24" fill="#fff"><path d="M4 9v6h4l5 5V4L8 9z"/>${sv.mute?'<path d="M16 9l5 6M21 9l-5 6" stroke="#fff" stroke-width="2"/>':'<path d="M16 8q4 4 0 8" stroke="#fff" stroke-width="2" fill="none"/>'}</svg>`;$('snd').setAttribute('aria-label',sv.mute?'تشغيل الصوت':'كتم الصوت')};$('snd').onclick=()=>{sv.mute=sv.mute?0:1;save();si()};si();
const pk=()=>document.querySelectorAll('.pick button').forEach(b=>{b.setAttribute('aria-pressed',+b.dataset.h==sv.h);const q=b.firstChild.getContext('2d');c=q;q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,160,184);q.setTransform(-1.85,0,0,1.85,84,172);hero(+b.dataset.h,.6,0,0);c=X});
document.querySelectorAll('.pick button').forEach(b=>b.onclick=()=>{sv.h=+b.dataset.h;save();pk()});pk();
cv.addEventListener('pointerdown',e=>{e.preventDefault();wake();jump()});addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
addEventListener('keydown',e=>{if(e.code=='Escape'||e.code=='KeyP'){mode=='pause'?act.res():pause();return}if(mode=='run'&&['Space','ArrowUp','KeyW'].includes(e.code)){e.preventDefault();if(!e.repeat){wake();jump()}}});
addEventListener('keyup',e=>{if(['Space','ArrowUp','KeyW'].includes(e.code))drop()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
let lt=0;const loop=t=>{let d=Math.min(.05,(t-lt)/1000||0);lt=t;while(d>0){const q=Math.min(d,1/90);step(q);d-=q}draw();requestAnimationFrame(loop)};requestAnimationFrame(loop);
}
