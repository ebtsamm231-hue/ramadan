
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
// two surprises in every level: a power, then a ride
['m h','x f','s h','m f','x h','s f','m h'].forEach((q,i)=>{const [a,b]=q.split(' '),t=L[i].m.split(' ');t.splice(2,0,a);t.splice(6,0,b);L[i].m=t.join(' ')});
/* ---------- save ---------- */
let sv={u:1,st:[],h:0,mute:0,own:[[0],[0]],wear:[0,0],dy:{},best:0,bd:[]};try{Object.assign(sv,JSON.parse(localStorage.getItem('rt1')||'{}'))}catch(e){}if(sv.done&&sv.u<6){sv.u=6;sv.done=0}L.forEach((_,i)=>sv.st[i]=sv.st[i]||0);if(sv.tm==null)sv.tm=sv.st.reduce((a,b)=>a+b,0)*8;const LAST=L.length-1;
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
// wardrobe: [name, price, main, dark, extra]
const FIT=[[['الدقلة الحمراء',0,'#A32B38','#8d2430'],['الدقلة الخضراء',60,'#2f6b57','#24523f'],['البشت النجدي',130,'#F4EADA','#5a3a26','b'],['الشماغ والبشت الأسود',220,'#DEC9B2','#2a2425','bs']],
 [['ثوب أخضر وذهبي',0,'#2f6b57','#7e1f2b'],['ثوب عنّابي',60,'#A32B38','#7e1f2b'],['ثوب بنفسجي',130,'#6b4f8f','#4a3568'],['ثوب النشل',220,'#2a2425','#2a2425','n']]];
function hero(k,ph,air,blink,wr){
 const ft=FIT[k][wr==null?sv.wear[k]|0:wr]||FIT[k][0],m1=ft[2],m2=ft[3],xt=ft[4]||'';
 const s=air?.9:Math.sin(ph),bob=air?0:-Math.abs(Math.cos(ph))*3;c.save();
 const leg=(q,col)=>{const x=q*11,y=air?-6+q*4:-Math.max(0,q)*6;Ln(col,7,q*3,-20,x,-5+y);O('#5a3326',x+3,-2+y,7,3.6)};
 leg(s,'#c98d6b');leg(-s,'#d9a07c');c.translate(0,bob);
 const sw=s*5;
 if(k==0){ // Yamen: thobe, daglah coat, ghutrah
  Ln(m2,8,-4,-42,-12-sw,-30);
  B(C.be,Q('M-13 -48Q-17 -26 -16 -10Q0 -5 16 -10Q15 -28 12 -48Z'));
  B(m1,Q('M-14 -49Q-19 -28 -17 -15L-5 -13L-3 -49Z'));B(m1,Q('M13 -49Q18 -28 17 -15L8 -13L6 -49Z'));
  Ln(C.ye,1.8,-5,-14,-3,-47);Ln(C.ye,1.8,8,-14,6,-47);R(C.or,-3,-31,10,4);
  if(xt){B(m2,Q('M-15 -50Q-24 -26 -21 -7L-6 -5L-4 -49Z'));B(m2,Q('M13 -50Q21 -28 20 -8L11 -6L7 -49Z'));Ln(C.ye,2.2,-6,-6,-4,-47);Ln(C.ye,2.2,11,-7,7,-47)}
  B('#fff',Q('M-19 -72Q-24 -48 -17 -40L-8 -44L10 -46L16 -62Z'));
  O('#d9a07c',3,-63,16,15);if(xt=='bs')Ln('#A32B38',1.6,-17,-66,-15,-46);
  B('#fff',Q('M-19 -58Q-22 -84 2 -84Q19 -84 20 -67Q8 -74 -5 -70Q-9 -58 -11 -44Q-18 -46 -19 -58Z'));
  if(xt=='bs')[[-12,-78],[-4,-81],[5,-81],[13,-78],[-15,-68],[-14,-60],[-9,-65],[-15,-52],[-11,-56],[-8,-74],[-3,-74]].forEach(p=>P(C.cr,p[0],p[1]-2.6,p[0]+2.6,p[1],p[0],p[1]+2.6,p[0]-2.6,p[1]));
  Ln(C.ink,4.5,-16,-73,-4,-78,8,-77,18,-71);Ln(C.or,1.4,-14,-75,8,-79);
  Ln(xt?m2:m1,8,5,-42,14+sw,-32);O('#d9a07c',15+sw,-31,4.2);
 }else{ // Khadija: red dress with gold, bukhnuq
  Ln(m2,8,-4,-42,-12-sw,-31);
  B(m1,Q('M-10 -48Q-21 -24 -20 -9Q0 -3 20 -9Q19 -26 11 -48Z'));
  Ln(C.ye,2.4,-19,-13,-6,-9,8,-9,19,-13);Ln(C.ye,1.6,-18,-18,0,-14,18,-18);
  [[-9,-26],[2,-23],[12,-27],[-3,-33],[8,-36]].forEach(p=>P(C.ye,p[0],p[1]-3,p[0]+2.4,p[1],p[0],p[1]+3,p[0]-2.4,p[1]));
  if(xt)for(let i=0;i<9;i++){const a=-15+i%5*7.4+(i>4?3:0),b=i>4?-20:-14-(i%2)*2;O(C.ye,a,b-1,1.7)}O(C.ink,1,-61,20,21);B(C.ink,Q('M-19 -62Q-25 -40 -17 -30Q0 -24 14 -33Q19 -44 19 -60Z'));
  O('#e0ab88',5,-62,14.5,14);
  c.strokeStyle=C.ye;c.lineWidth=2.2;c.beginPath();c.ellipse(5,-62,15.5,15,0,0,7);c.stroke();
  Ln(C.ye,2,5,-46,4,-29);P(C.ye,4,-31,8,-27,4,-23,0,-27);O(C.ye,8,-78,2.4);
  if(xt){Ln(C.ye,2.6,-12,-77,0,-81,13,-78);for(let i=0;i<5;i++)O(C.or,-10+i*5.6,-76-(i%4?2:0),1.7)}Ln(m1,8,5,-41,14+sw,-33);O('#e0ab88',15+sw,-32,4.2);O(C.ye,12+sw,-34,2.6);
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
function horse(ph,air){const col='#7a4326',dk='#5a2f1b',a=air?.9:0;c.save();c.translate(0,air?0:-Math.abs(Math.sin(ph))*4);
 [[-26,0,dk],[20,1.2,dk],[-20,2.2,col],[27,3.3,col]].forEach(q=>{const w=air?(q[0]>0?1:-1):Math.sin(ph+q[1]);Ln(q[2],7,q[0],-36,q[0]+w*9,-19,q[0]+w*17-3,-3-Math.max(0,-w)*7);O('#2a1a12',q[0]+w*17-2,-2-Math.max(0,-w)*7,5,3)});
 const t=Math.sin(ph*.7)*5;B(dk,new Path2D(`M-36 -52Q-60 ${-60+t} -66 ${-28+t}Q-52 ${-34+t} -36 -40Z`));
 O(col,-2,-46,38,17);B(col,Q('M18 -56Q30 -78 40 -94L56 -90Q54 -66 36 -38Z'));B(col,Q('M38 -92Q44 -104 54 -99L76 -82Q79 -74 71 -72L54 -78Z'));P(col,42,-98,44,-111,51,-99);B(dk,Q('M42 -103Q24 -92 14 -56L22 -56Q30 -78 44 -92Z'));O(C.ink,57,-90,2.2);Ln(C.cr,2.4,50,-96,60,-78,70,-83);Ln(C.ye,2,60,-79,30,-54);
 P(C.cr,-24,-62,16,-62,20,-34,-28,-34);Ln(C.ye,2.4,-27,-38,19,-38);for(let i=0;i<4;i++)P(C.be,-22+i*11,-46,-17+i*11,-52,-12+i*11,-46,-17+i*11,-40);c.restore()}
function falcon(t){const w=Math.sin(t*11);c.save();B('#6b4a33',new Path2D(`M-6 0Q-26 ${-10-w*26} -58 ${-4-w*34}Q-34 ${8-w*8} -4 8Z`));B('#8a6446',Q('M-34 6Q-46 10 -54 4L-34 -3Z'));O('#8a6446',-6,2,28,11);O('#f0e2cc',4,6,17,6);B('#8a6446',Q('M12 -5Q24 -16 34 -6Q36 2 24 8L10 8Z'));P(C.ye,32,-6,42,0,33,2);O(C.ink,28,-5,2.2);B('#7a563c',new Path2D(`M6 -2Q-14 ${-16-w*30} -44 ${-16-w*44}Q-22 ${4-w*10} -8 6Z`));Ln(C.ye,2.6,2,11,2,19);c.restore()}
function pwr(o,t){c.save();c.translate(o.x,o.y+Math.sin(t*4)*5);O('#F5D75833',0,0,34+Math.sin(t*6)*3);O('#F4EADA',0,0,25);c.strokeStyle=C.ye;c.lineWidth=4;c.beginPath();c.arc(0,0,25,0,7);c.stroke();const k=o.k;
 if(k=='s'){B(C.cr,Q('M-11 -8L11 -8Q11 6 5 11L-5 11Q-11 6 -11 -8Z'));Ln(C.ye,2.4,-9,-3,9,-3)}
 else if(k=='x'){c.fillStyle=C.or;c.save();c.scale(.48,.48);c.fill(Q('M20 -27.5A34 34 0 1 0 20 27.5A29 29 0 1 1 20 -27.5Z'));c.restore();P(C.cr,9,-6,12,0,9,6,6,0)}
 else if(k=='m'){P(C.cr,-9,-2,9,-2,5,8,-5,8);P(C.or,-7,13,7,13,4,8,-4,8);P(C.ye,-10,-6,10,-6,9,-2,-9,-2);Ln('#9a8577',2,-3,-9,-5,-13,-2,-17);Ln('#9a8577',2,4,-9,2,-13,5,-17)}
 else if(k=='h'){c.scale(.72,.72);B('#7a4326',Q('M-14 18Q-14 -8 2 -16L4 -24L10 -15L22 -2Q22 6 14 5L6 2Q10 10 8 18Z'));O(C.ink,9,-8,2.2);Ln('#5a2f1b',4,-14,12,-9,-6,1,-15)}
 else{c.scale(.42,.42);falcon(t)}c.restore()}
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
const build=l=>add({ob:[],gap:[],pl:[],da:[],la:[],pw:[],x:460},l.m,l.sp);
function add(W,m,v){let x=W.x;const row=(a,y,n=4)=>{for(let i=0;i<n;i++)W.da.push({x:a+i*38,y})},arc=(a,n=3,h=150)=>{for(let i=0;i<n;i++){const t=(i+.5)/n;W.da.push({x:a+t*v*.72,y:-40-4*h*t*(1-t)})}};
 for(const w of m.split(' ')){for(const k of w){
  if(k=='d'){row(x,-38,3);x+=140}
  else if(k=='j'||k=='r'||k=='c'){const h=k=='j'?46:k=='r'?28:40,hw=k=='j'?17:k=='r'?25:46;arc(x-v*.36,3,k=='c'?145:130);W.ob.push({x,k,h,hw});x+=k=='j'&&w=='jj'&&!W.jj?(W.jj=1,v*1.12):(W.jj=0,v*1.15)}
  else if(k=='g'){const g=v*.46;arc(x-v*.13);W.gap.push([x,x+g]);x+=g+v*.62}
  else if(k=='p'){W.pl.push([x,x+230,-92]);row(x+38,-130,5);x+=230+v*.55}
  else if('mxshf'.includes(k)){W.pw.push({x:x+10,y:-64,k});x+=v*.5}
  else if(k=='l'){W.la.push({x:x+20,y:-185});arc(x+20-v*.36,3,130);x+=v*.9}}}
 W.x=x;W.end=x+160;return W}
/* ---------- state ---------- */
let W,lv=0,mode='home',px,py,vy,gr,jumps,life,nd,nl,inv,T=0,ph=0,hist=[],fx=[],cam=0,hold=0,fin=0,shake=0,tipT=0;
const G=2300,V=-790;
const cup='<svg viewBox="0 0 22 24"><path d="M2 5h18c0 9-3 15-6 16H8C5 20 2 14 2 5z" fill="FILL"/><path d="M4 9h14" stroke="#A32B38" stroke-width="2.4"/></svg>';
const hud=()=>{$('nd').textContent=AR(nd);$('life').innerHTML=[0,1,2].map(i=>cup.replace('FILL',i<life?'#F4EADA':'#6d625e')).join('');$('life').setAttribute('aria-label','الفناجيل المتبقية '+life)};
const tip=(s,t=3)=>{$('tip').firstChild.textContent=s;$('tip').style.opacity=1;tipT=t};
let gm='lvl',SP=270,dayN=0,D=[],fl=0,dn=0,mets=0;
function start(i){gm='lvl';begin(i,build(L[i]),L[i].sp)}
let pu={},cb=0,ft=[],n0=0,rt=0;const clr=()=>{for(const k of'mxshf')pu[k]=0;cb=0;ft=[];rt=0};clr();
function begin(i,w,sp){clr();n0=w.da.length;lv=i;W=w;SP=sp;dn=0;fl=0;px=0;py=0;vy=0;gr=1;jumps=0;life=3;nd=nl=0;inv=0;hist=[];fx=[];fin=0;hold=0;shake=0;mode='run';hide();size();$('hud').hidden=false;$('mt').hidden=gm!='inf';$('bar').style.visibility=gm=='inf'?'hidden':'';for(const e of[$('nd').parentNode,$('life')])e.style.display=gm=='duo'&&e.id=='life'?'none':'';hud();if(gm=='lvl')tip(i||sv.st[0]?L[i].n+' · الهدف: '+goal()+' تمرة بدون صدمات':'المس الشاشة للقفز، ومرتين لقفزة أعلى',3)}
const say=(t,x=px+40,y=py-130)=>ft.push({x,y,t,s:1.1}),burst=(x,y,col,n=10,p=150)=>{for(let i=0;i<n;i++){const a=i/n*6.283;fx.push({x,y,vx:Math.cos(a)*p*(.6+Math.random()*.6),vy:Math.sin(a)*p*(.6+Math.random()*.6)-60,t:.5+Math.random()*.35,c:col})}};
const PT={m:'المبخرة تجذب لك التمر!',x:'هلال الخير: كل تمرة بثنتين!',s:'فنجال قهوة يحميك من صدمة',h:'اركبوا الخيل!',f:'طيروا مع الصقر! ثبّت إصبعك ترتفع'},safe=()=>!W.gap.some(g=>g[1]>px-20&&g[0]<px+190)&&!W.ob.some(o=>!o.g&&o.x>px-50&&o.x<px+230);
function power(k){tone(523,.12,'triangle',.1);tone(1046,.3,'triangle',.08);burst(px,py-50,C.ye,16,190);tip(PT[k],2.2);if(k=='h'){pu.f=0;pu.h=4.2}else if(k=='f'){pu.h=0;pu.f=4.2;const n=Math.floor(4*SP*1.3/46);for(let i=6;i<n;i++)if(px+i*46<W.end-260)W.da.push({x:px+i*46,y:-150-62*Math.sin(i*.55),b:1})}else pu[k]=k=='s'?1e9:6.5}
const jump=()=>{if(mode!='run'||fin)return;if(pu.f>0){hold=1;tone(620,.1,'sine',.05,760);return}if(gr||jumps<2){if(!gr&&jumps==0)jumps=1;vy=jumps?V*.88:V;jumps++;gr=0;hold=1;tone(jumps>1?520:390,.14,'triangle',.1,jumps>1?820:620)}};
const drop=()=>{hold=0;if(vy<-330)vy=-330};
const ground=x=>!W.gap.some(g=>x>g[0]+6&&x<g[1]-6);
// two players and endless
const RT='d j r d g c d j g r l d c j g d r'.split(' '),pick=(n,f=Math.random)=>{let o=[],q='';while(o.length<n){const k=RT[Math.floor(f()*RT.length)];if(k==q||(k=='l'&&f()<.4))continue;o.push(q=k)}return o.join(' ')};
function inf(){gm='inf';const w=add({ob:[],gap:[],pl:[],da:[],la:[],pw:[],x:460},'d j d r d g',270);begin(sv.u>4?4:0,w,270);mets=0;w.end=1e9;tip('اجروا لأبعد مسافة، والسرعة تزيد!',3)}
let mk=0;function more(){W=add(W,pick(5)+' '+'mhxfsh'[mk++%6]+' d',SP);W.pw=W.pw.filter(a=>a.x>px-900);W.end=1e9;const o=px-900;W.ob=W.ob.filter(a=>a.x>o);W.da=W.da.filter(a=>a.x>o&&!a.g);W.la=W.la.filter(a=>a.x>o);W.gap=W.gap.filter(a=>a[1]>o)}
let tu=null;const NM=['يامن','خديجة'],tick=q=>step(q);
function duo(){gm='duo';const i=Math.floor(Math.random()*L.length);tu={i:0,sc:[],lv:i,m:'d j '+pick(4)+' h d '+pick(3)+' x '+pick(3)+' f d'};duoC()}
function duoC(){const k=tu.i;if(!W){begin(tu.lv,build({m:tu.m,sp:285}),285)}mode='card';$('hud').hidden=true;show(`<h2>دور ${NM[k]}</h2>${k?`<p>يامن جمع <b>${tu.sc[0]}</b> تمرة. عطوا الجوال لخديجة!</p>`:'<p>كل واحد يلعب جولته كاملة، واللي يجمع تمر أكثر يفوز.</p>'}<canvas class="hc" data-k="${k}" width="160" height="184"></canvas><p class="k">نفس الطريق للاثنين، وكل صدمة تنقص 3 تمرات.</p><button data-a="turn">ابدأ جولة ${NM[k]}</button><br><button class="t" data-a="home">الرئيسية</button>`);pics()}
function turn(){gm='duo';const l=L[tu.lv];begin(tu.lv,build({m:tu.m,sp:285}),285);$('mt').hidden=false;$('mt').innerHTML=NM[tu.i]+(tu.i?`<small>اللي لازم تكسره: ${tu.sc[0]} تمرة</small>`:'');tip('المس الشاشة للقفز',2)}
const pics=()=>$('sh').querySelectorAll('.hc').forEach(e=>{const q=e.getContext('2d');c=q;q.setTransform(-1.85,0,0,1.85,84,172);hero(+e.dataset.k,.6,0,0);c=X});
function hurt(pit){if(inv>0&&!pit)return;if(pu.s){pu.s=0;tone(880,.3,'triangle',.1,440);say('القهوة حمتك!');burst(px,py-40,C.ye,14)}else if(gm=='duo')nd=Math.max(0,nd-3);else{life--;lost1=1}cb=0;shake=.3;tone(170,.25,'sawtooth',.09,80);hud();if(life<=0){mode='lost';lost();return}inv=1.7;if(pit){const g=W.gap.find(g=>px>=g[0]-20&&px<=g[1]+20);px=g?g[1]+30:px;py=-150;vy=0;jumps=0;hist=[]}}
function step(dt){T+=dt;if(tipT>0&&(tipT-=dt)<=0)$('tip').style.opacity=0;if(shake>0)shake-=dt;ft=ft.filter(f=>(f.s-=dt)>0&&(f.y-=50*dt,1));
 if((mode=='won'||fin)&&gm!='inf'&&(rt+=dt)<2.6&&Math.floor(rt/.17)!=Math.floor((rt-dt)/.17)){burst(px+Math.random()*340-120,-Math.random()*190-190,[C.ye,C.co,C.gr,C.be,C.pi][Math.floor(Math.random()*5)],18,210);if(mode!='won')tone(200+Math.random()*200,.12,'triangle',.05,90)}
 if(mode!='run'){fx=fx.filter(f=>(f.t-=dt)>0&&(f.x+=f.vx*dt,f.y+=f.vy*dt,f.vy+=260*dt,1));return}
 for(const k of'mx')if(pu[k]>0)pu[k]-=dt;for(const k of'hf')if(pu[k]>0){pu[k]-=dt;if(pu[k]<=0){if(!safe()&&px<W.end-120)pu[k]=.05;else{pu[k]=0;inv=.9;if(k=='f')vy=0}}if(px>W.end-150)pu[k]=0}
 if(gm=='inf'){SP=Math.min(420,270+px*.0055);if(W.x<px+2600)more();const a=Math.floor(px/40);if(a!=mets){mets=a;$('mt').innerHTML=a+' م'+(sv.best?`<small>رقمكم ${sv.best} م</small>`:'')}const z=((sv.u>4?4:0)+Math.floor(px/7000))%L.length;if(z!=lv){lv=z;fl=1;tip(L[z].n,2)}}if(fl>0)fl-=dt*1.6;
 const l=L[lv];if(inv>0)inv-=dt;const rd=pu.h>0?1.45:pu.f>0?1.3:1,v=fin?170:SP*rd;px+=v*dt;ph+=dt*(fin?9:14);const oy=py;if(pu.f>0){vy=0;py+=((hold?-168:-92)-py)*Math.min(1,dt*5.5)}else{vy+=G*dt;py+=vy*dt}
 if(pu.h>0){if(gr&&(W.gap.some(g=>g[0]>px&&g[0]-px<46)||W.ob.some(o=>o.k=='c'&&!o.g&&o.x-o.hw>px&&o.x-o.hw-px<74))){vy=V*.94;gr=0;jumps=1}else if(gr&&Math.floor(ph/2.2)!=Math.floor((ph-dt*14)/2.2))tone(120,.05,'square',.03,70)}let was=gr;gr=0;
 for(const p of W.pl)if(px>p[0]-12&&px<p[1]+12&&vy>=0&&oy<=p[2]+2&&py>=p[2]){py=p[2];vy=0;gr=1}
 if(!gr&&py>=0&&oy<=14&&(pu.h>0||ground(px))){py=0;vy=0;gr=1}
 if(gr){jumps=0;if(!was)for(let i=0;i<4;i++)fx.push({x:px,y:py,vx:(i-1.5)*50,vy:-40,t:.35,c:l.ed})}
 if(py>170)hurt(1);if(mode!='run')return;
 for(const o of W.ob)if(!o.g&&Math.abs(o.x-px)<o.hw+9&&py>-o.h+7){if(pu.f>0)continue;if(pu.h>0){if(o.k!='c'){o.g=1;nd+=2;hud();say('+2');shake=.12;burst(o.x,-24,o.k=='j'?'#a9562f':'#9b877b',14,220);tone(140,.18,'square',.07,60)}continue}if(!(inv>0))hurt(0);if(mode!='run')return}
 for(const d of W.da)if(!d.g&&Math.abs(d.x-px)<30&&d.y>py-92&&d.y<py+8){d.g=1;nd+=pu.x>0?2:1;if(++cb%10==0){nd+=2;say(['رائع!','ما شاء الله!','أسطوري!'][Math.min(2,cb/10-1)]+' +2');burst(px,py-60,C.gr,16,200);tone(988,.25,'triangle',.09)}hud();tone(700+(nd%5)*70,.08,'sine',.09);for(let i=0;i<4;i++)fx.push({x:d.x,y:d.y,vx:(i-1.5)*70,vy:-90,t:.4,c:C.ye})}
 for(const d of W.da)if(!d.g){if(pu.m>0&&d.x>px-60&&d.x<px+230){const q=Math.min(1,dt*9);d.x+=(px-d.x)*q+v*dt*.6;d.y+=(py-45-d.y)*q}else if(!d.m&&!d.b&&d.x<px-50){d.m=1;cb=0}}
 for(const d of W.pw)if(!d.g&&Math.abs(d.x-px)<34&&d.y>py-120&&d.y<py+20){d.g=1;power(d.k);if(mode!='run')return}
 for(const d of W.la)if(!d.g&&Math.abs(d.x-px)<36&&(rd>1||d.y>py-120&&d.y<py+16)){d.g=1;nl++;if(gm=='duo')nd+=3;else if(life<3)life++;hud();tone(523,.3,'sine',.1);tone(784,.4,'sine',.08);if(gm!='duo')tip(BI[lv],2.6)}
 fx=fx.filter(f=>(f.t-=dt)>0&&(f.x+=f.vx*dt,f.y+=f.vy*dt,f.vy+=400*dt,1));
 hist.push([px,py,gr,ph,T]);if(hist.length>90)hist.shift();
 $('bar').firstChild.style.width=Math.min(100,px/W.end*100)+'%';
 if(!fin&&px>W.end-60)fin=1;if(px>W.end+70){mode='won';win()}}
/* ---------- render: world is mirrored so the run goes right to left like Arabic ---------- */
let vw,vh,S,CH=0,OY=0;const size=()=>{const d=Math.min(devicePixelRatio||1,2),w=innerWidth,h=innerHeight;cv.width=w*d;cv.height=h*d;CH=cv.height;OY=0;S=Math.min(h/520,w/500)*d;vw=cv.width/S;vh=CH/S};addEventListener('resize',size);addEventListener('orientationchange',()=>setTimeout(size,250));size();
const rnd=i=>{const s=Math.sin(i*127.1)*43758.5;return s-Math.floor(s)};
let grad={};
const draw=()=>lane(gm=='duo'&&mode!='home'?tu.i:null);
function lane(who){const home=mode=='home',l=L[home?(sv.u>4?4:0):lv],gy=vh*(vh>800?.66:.76),x0=home?T*26:px-vw*.24;c=X;c.setTransform(1,0,0,1,0,OY);
 const g=c.createLinearGradient(0,0,0,CH*.8);const sk=home?['#3b2620','#6B4E45']:l.sky;g.addColorStop(0,sk[0]);g.addColorStop(1,sk[1]);c.fillStyle=g;c.fillRect(0,0,cv.width,CH);
 c.setTransform(-S,0,0,S,cv.width,OY+gy*S+(shake>0?Math.sin(T*90)*4*S:0));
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
 if(mode!='x'){const nt=home||l.moon;if(!home&&nt){const q=T%6;if(q<.7){const a=vw*.95-q*vw*.7,b=-gy*.92+q*gy*.35;Ln('#ffffffaa',2.4,a,b,a+44,b-20)}}
  if(!nt)for(let i=0;i<4;i++){const x=((T*34+i*37+(i>1?210:0))%(vw+120))-60,y=-gy*.62-i%2*26-(i>1?60:0),w=Math.sin(T*9+i)*6;Ln('#4a2c1caa',2.6,x-11,y-w,x,y,x+11,y-w)}
  for(let i=0;i<16;i++){const x=(rnd(i)*vw*1.3+vw*3-(x0*(.5+rnd(i+7)*.4))%(vw*1.2)+vw*2.4)%(vw*1.2),y=-20-rnd(i+20)*gy*.6+Math.sin(T*1.6+i)*12;c.globalAlpha=.35+.4*Math.abs(Math.sin(T*2+i*1.7));O(nt?C.ye:'#fff',x,y,nt?2.6:2)}c.globalAlpha=1;
  if(pu.h>0||pu.f>0)for(let i=0;i<9;i++){const x=vw-((T*900+i*173)%(vw+160)),y=-30-rnd(i+3)*gy*.7;Ln('#ffffff55',2.4,x,y,x+70,y)}}
 if(home){R(gc,0,0,vw,vh);R(ec,0,0,vw,6);for(let i=Math.floor(x0/34)-1;i*34-x0<vw+34;i++)P(ec,i*34-x0,30,i*34-x0+24,30,i*34-x0+12,14);
  return}
 c.save();c.translate(-x0,0);
 let a=x0-40;const segs=[];R('#231f20aa',x0-40,0,vw+80,vh);for(const q of W.gap){if(q[1]<x0-40||q[0]>x0+vw+40)continue;segs.push([a,q[0]]);a=q[1]}segs.push([a,x0+vw+40]);
 for(const s of segs)if(s[1]>s[0]){R(gc,s[0],0,s[1]-s[0],vh);R(ec,s[0],0,s[1]-s[0],7);for(let i=Math.ceil((s[0]+4)/34);i*34+24<s[1]-2;i++){P(ec,i*34,34,i*34+24,34,i*34+12,17);O(ec,i*34+12,46,2.4)}
  if(mode!='x'){R(C.cr,s[0],66,s[1]-s[0],38);R(C.be,s[0],62,s[1]-s[0],4);R(C.be,s[0],104,s[1]-s[0],4);for(let i=Math.ceil((s[0]+18)/44);i*44+18<s[1];i++){const x=i*44;P(i%2?C.ye:C.be,x-14,85,x,72,x+14,85,x,98);P(C.ink,x-6,85,x,79,x+6,85,x,91)}}}
 for(const p of W.pl)if(p[1]>x0-50&&p[0]<x0+vw+50){R('#8a5a3c',p[0]+16,p[2]+16,12,-p[2]-16);R('#8a5a3c',p[1]-28,p[2]+16,12,-p[2]-16);R(C.or,p[0],p[2],p[1]-p[0],18,3);R(C.be,p[0],p[2],p[1]-p[0],5,2);for(let i=0;i<9;i++)P(C.cr,p[0]+6+i*24.6,p[2]+18,p[0]+26+i*24.6,p[2]+18,p[0]+16+i*24.6,p[2]+32)}
 for(const o of W.ob)if(!o.g&&o.x>x0-90&&o.x<x0+vw+90)obst(o);
 for(const o of W.pw||[])if(!o.g&&o.x>x0-60&&o.x<x0+vw+60)pwr(o,T);
 for(const d of W.da)if(!d.g&&d.x>x0-30&&d.x<x0+vw+30)date(d.x,d.y,T);
 for(const d of W.la)if(!d.g&&d.x>x0-40&&d.x<x0+vw+40)lantern(d.x,d.y+Math.sin(T*3)*5,1.25,1);
 const E=W.end;if(E<x0+vw+260){c.fillStyle=C.or;c.beginPath();c.moveTo(E-70,4);c.lineTo(E-70,-110);c.quadraticCurveTo(E-60,-170,E,-200);c.quadraticCurveTo(E+60,-170,E+70,-110);c.lineTo(E+70,4);c.lineTo(E+46,4);c.lineTo(E+46,-104);c.quadraticCurveTo(E+40,-146,E,-168);c.quadraticCurveTo(E-40,-146,E-46,-104);c.lineTo(E-46,4);c.fill();for(let i=0;i<4;i++){P(C.be,E-66,-20-i*24,E-50,-20-i*24,E-58,-33-i*24);P(C.be,E+50,-20-i*24,E+66,-20-i*24,E+58,-33-i*24)}lantern(E,-138,1.3,1);R(C.cr,E-46,-238,92,32,5);txt('رمضان',E,-215,21,C.be)}
 for(const f of fx){c.globalAlpha=Math.min(1,f.t*3);O(f.c,f.x,f.y,4)}c.globalAlpha=1;for(const f of ft){c.globalAlpha=Math.min(1,f.s*2.5);c.lineWidth=6;txt(f.t,f.x,f.y+2,31,'#231f20aa');txt(f.t,f.x,f.y,30,C.ye)}c.globalAlpha=1;
 const h=hist.length?hist.reduce((b,q)=>Math.abs(T-q[4]-.24)<Math.abs(T-b[4]-.24)?q:b,hist[0]):[px,py,1,ph];
 const sh=(x,y)=>{if(ground(x)&&y<=2)O('#0003',x,5,Math.max(6,20+y*.06),4)};
 if(!(inv>0&&Math.floor(T*12)%2)){const me=who==null?sv.h:who,fl_=pu.f>0,on=pu.h>0;
  if(on){sh(px,py);c.save();c.translate(px,py);if(rnd(Math.floor(T*20))>.3)O('#ffffff44',-60-rnd(Math.floor(T*20))*30,-4,8,5);horse(ph*.95,!gr);if(who==null){c.save();c.translate(-19,-40);c.scale(.82,.82);hero(1-me,1.2,0,T%2.9<.12);c.restore()}c.save();c.translate(who==null?9:0,-42);c.scale(.86,.86);hero(me,1.2,0,T%3.4<.12);c.restore();c.restore()}
  else{if(who==null){const fx_=Math.min(h[0],px-58);sh(fx_,h[1]);c.save();c.translate(fx_,h[1]);if(fl_){c.save();c.translate(0,-104);c.scale(.95,.95);falcon(T+.2);c.restore()}hero(1-me,h[3]+1,!h[2],T%2.9<.12);c.restore()}
  sh(px,py);c.save();c.translate(px,py);if(fl_){c.save();c.translate(0,-106);c.scale(1.12,1.12);falcon(T);c.restore()}hero(me,ph,!gr,T%3.4<.12);c.restore()}
  if(pu.s>0||pu.m>0||pu.x>0){c.lineWidth=3.5;c.strokeStyle=pu.s>0?'#F4EADAcc':pu.x>0?C.ye:C.co;c.globalAlpha=.55+.35*Math.sin(T*8);c.beginPath();c.ellipse(px,py-44,46,58,0,0,7);c.stroke();c.globalAlpha=1}}
 c.restore();
 if(fl>0){c.setTransform(1,0,0,1,0,0);c.globalAlpha=Math.min(1,fl);c.fillStyle=l.gd;c.fillRect(0,0,cv.width,cv.height);c.globalAlpha=1}}
/* ---------- the town: one piece per finished level ---------- */
const CB=['أسوار الدرعية','نخيل الوادي','سوق الموسم','بيوت الطين','زينة القرقيعان','المسجد','قصر سلوى'];
const TP=[
 l=>{const a='#8a5434';for(const x of[-190,-62,62,190]){R(a,x-15,-46,30,48);c.fillStyle=a;cren(x-15,-45,30,13)}for(const[x,w]of[[-176,100],[76,100]]){R(a,x,-28,w,30);c.fillStyle=a;cren(x,-27,w,12)}for(const x of[-190,-62,62,190])triw(x-5,-24,10)},
 l=>{for(const[x,h,q]of[[-205,92,.8],[-172,72,.6],[204,96,.8],[170,70,.6]])palm(x,h,'#5d7a45',q)},
 l=>{for(const x of[-150,-110,104,144]){R('#4a332b',x-14,-20,3,22);R('#4a332b',x+13,-20,3,22);for(let q=0;q<4;q++)P(q%2?C.be:C.cr,x-18+q*9.5,-32,x-8.5+q*9.5,-32,x-9.5+q*9,-19,x-18.5+q*9,-19);O(C.or,x-5,-3,5,5);O(C.gr,x+6,-3,5,5)}},
 l=>{house(-150,74,78,'#b06f42',l,1);house(-100,58,104,'#a5653b',l,3);house(74,58,98,'#a5653b',l,2);house(110,72,74,'#b06f42',l,5)},
 l=>{for(const g of[-1,1]){const x0=g*188,x1=g*42,y0=-104,y1=-150;c.strokeStyle='#F4EADA';c.lineWidth=1.4;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo((x0+x1)/2,y0+4,x1,y1);c.stroke();for(let i=0;i<7;i++){const t=(i+.5)/7,x=(1-t)*(1-t)*x0+2*t*(1-t)*(x0+x1)/2+t*t*x1,y=(1-t)*(1-t)*y0+2*t*(1-t)*(y0+4)+t*t*y1;P([C.ye,C.te,C.gr,C.pi,C.co,C.be,C.pu][i],x-6,y,x+6,y,x,y+13)}}},
 l=>{const a='#96603a';R(a,-108,-92,56,94);c.fillStyle=a;c.beginPath();c.moveTo(-106,-90);c.quadraticCurveTo(-108,-122,-80,-134);c.quadraticCurveTo(-52,-122,-54,-90);c.fill();Ln(C.ye,2,-80,-134,-80,-144);R(a,-48,-160,15,162);R(a,-52,-126,23,6);P(a,-50,-160,-31,-160,-40.5,-182);O(C.ye,-40.5,-185,2.4);c.fillStyle=l;c.fillRect(-43,-118,5,12)},
 l=>{const a='#c4814e';P(a,-34,2,-30,-124,30,-124,34,2);c.fillStyle=a;cren(-30,-123,60,19);P('#b06f42',26,2,28,-94,68,-94,72,2);c.fillStyle='#b06f42';cren(28,-93,40,16);for(let i=0;i<3;i++)for(let q=0;q<2+i%2;q++)triw((i%2?-22:-14)+q*17,-88+i*24,10);triw(40,-62,10);triw(50,-44,10);c.fillStyle='#4a2c1c';c.beginPath();c.moveTo(-9,2);c.lineTo(-9,-18);c.quadraticCurveTo(0,-30,9,-18);c.lineTo(9,2);c.fill()}],ORD=[5,3,6,4,1,0,2];
const has=i=>sv.st[i]>0,ncb=()=>L.filter((_,i)=>has(i)).length;
function town(neu){const e=$('ct');if(!e)return;const q=e.getContext('2d'),w=e.width,h=e.height,k=w/440,full=ncb()==L.length;let t0=0;
 const fr=t=>{if(!e.isConnected)return;t0=t0||t;const u=neu==null?1:Math.min(1,(t-t0)/900),z=1-Math.pow(1-u,3);c=q;q.setTransform(1,0,0,1,0,0);const g=q.createLinearGradient(0,0,0,h);g.addColorStop(0,full?'#0d1733':'#5d1220');g.addColorStop(1,full?'#4b5f8f':'#E7A45A');q.fillStyle=g;q.fillRect(0,0,w,h);
  q.setTransform(k,0,0,k,w/2,h-18*k);if(full)for(let i=0;i<40;i++)O('#F4EADAcc',rnd(i)*440-220,-40-rnd(i+50)*165,i%6?.8:1.5);q.fillStyle=full?C.be:C.ye;q.save();q.translate(158,-158);q.scale(.5,.5);q.rotate(-.5);q.fill(Q('M20 -27.5A34 34 0 1 0 20 27.5A29 29 0 1 1 20 -27.5Z'));q.restore();
  for(const i of ORD){q.save();if(!has(i)){q.globalAlpha=.13}else if(i==neu){q.beginPath();q.rect(-220,-220,440,222);q.clip();q.globalAlpha=z;q.translate(0,(1-z)*70)}TP[i](full?C.ye:'#5a3020');q.restore()}
  R('#3a2c25',-220,1,440,20);for(let i=0;i<19;i++)P(C.or,-218+i*23.4,13,-204+i*23.4,13,-211+i*23.4,5);
  if(full)for(const x of[-190,-62,62,190])lantern(x,-68,.55,1);c=X;if(u<1)requestAnimationFrame(fr)};requestAnimationFrame(fr)}
const CT='<canvas id="ct" class="ct" width="880" height="420" role="img" aria-label="الدرعية"></canvas>';
/* ---------- screens ---------- */
const E=s=>s.replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const hide=()=>document.querySelectorAll('.s').forEach(e=>e.classList.remove('on')),noTip=()=>{$('tip').style.opacity=0;tipT=0};
const show=h=>{noTip();$('sh').innerHTML=h;hide();$('ov').classList.add('on');$('ov').scrollTop=0;$('sh').querySelector('button[data-a]')?.focus({preventScroll:true})};
const star=f=>`<svg viewBox="-12 -12 24 24"><path d="M0-11Q2-2 11 0Q2 2 0 11Q-2 2-11 0Q-2-2 0-11z" fill="${f?'#BA7747':'#DEC9B2'}"/></svg>`;
// medals: 3 gold, 2 silver, 1 bronze
const MC=[['#DEC9B2','#cbb59c','#e9dac6'],['#B9713A','#8a4f22','#d99a63'],['#A9AFB6','#7d848c','#d9dde1'],['#E9B93A','#b98516','#F9E08A']],MN=['','برونزية','فضية','ذهبية'],
med=(n,h=44)=>`<svg viewBox="0 0 40 52" style="height:${h}px;width:auto" role="img" aria-label="${n?'ميدالية '+MN[n]:'بدون ميدالية'}"><path d="M8 0h10l6 22H14z" fill="${n?'#A32B38':'#cbb59c'}"/><path d="M32 0H22l-6 22h10z" fill="${n?'#2f6b57':'#d6c3ab'}"/><circle cx="20" cy="34" r="17" fill="${MC[n][1]}"/><circle cx="20" cy="34" r="14.5" fill="${MC[n][0]}"/><circle cx="20" cy="34" r="11" fill="none" stroke="${MC[n][2]}" stroke-width="1.6"/>${n?`<path d="M20 25q1.600 7.400 9 9q-7.400 1.600-9 9q-1.600-7.400-9-9q7.400-1.600 9-9z" fill="#fff"/>`:''}</svg>`;
const dua=d=>`<div class="card d"><span class="k">${/سورة/.test(d[2])?'دعاء من القرآن':'دعاء'}</span><b>${E(d[0])}</b><q>${E(d[1])}</q><small>المصدر: ${E(d[2])}</small></div>`,
txt=(c,k,d)=>`<div class="card ${c}"><span class="k">${k}</span><b>${E(d[0])}</b><q>${/سورة/.test(d[3])?'﴿'+E(d[1])+'﴾':E(d[1])}</q><span class="tx">${E(d[2])}</span><small>المصدر: ${E(d[3])}</small></div>`,NC=6;
const card=(l,n)=>n==1?txt('v','فضل رمضان والصيام · حديث شريف',l.v):n==2?txt('g',/سورة/.test(l.g[3])?'عظمة رمضان · قرآن كريم':'عظمة رمضان · حديث شريف',l.g):n==5?dua(l.e):card3(l,n==0?0:n-2);
const card3=(l,k)=>k==0?`<div class="card a"><span class="k">عادة رمضانية</span><b>${E(l.a[0])}</b><span class="tx">${E(l.a[1])}</span></div>`:k==1?`<div class="card m"><span class="k">${/زوجته|أهله/.test(l.s[0])?'النبي ﷺ وأهله في رمضان':/النبي/.test(l.s[0])?'هدي النبي ﷺ في رمضان':'من حياة الصحابة'}</span><b>${E(l.s[0])}</b><span class="tx">${E(l.s[1])}</span><small>${E(l.s[2])}</small><small>المصدر: ${E(l.s[3])}</small></div>`:dua(l.d);
let stars=0,neu=null;
const QF=[["في أي سنة هجرية فُرض صيام رمضان؟", "السنة الثانية", "السنة العاشرة", 1, "وصام النبي ﷺ تسع رمضانات قبل وفاته.", ""], ["وش في السحور كما أخبرنا النبي ﷺ؟", "البركة", "الراحة", 0, "قال ﷺ: «تسحّروا، فإن في السحور بركة».", "صحيح البخاري 1923، صحيح مسلم 1095"], ["متى تأسست الدولة السعودية الأولى؟", "1727م", "1932م", 1, "أسّسها الإمام محمد بن سعود في الدرعية منتصف عام 1139هـ.", ""], ["العمرة في رمضان، ماذا تعدل؟", "حجة", "عمرتين", 0, "في الأجر والثواب، ولا تُغني عن حج الفريضة.", "صحيح البخاري 1782، صحيح مسلم 1256"], ["متى تكون ليلة القرقيعان؟", "منتصف رمضان", "آخر رمضان", 1, "وفي 2027 يوافق منتصف رمضان يوم التأسيس فلكيًا، فتصير الفرحة فرحتين!", ""], ["كم يومًا اعتكف النبي ﷺ في عامه الأخير؟", "عشرين يومًا", "عشرة أيام", 0, "كان يعتكف كل رمضان عشرة أيام، فلما كان العام الذي قُبض فيه اعتكف عشرين.", "صحيح البخاري 2044"], ["إلى متى تستمر ليلة القدر سلامًا؟", "مطلع الفجر", "منتصف الليل", 1, "«سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ»، فاغتنموها كلها.", "سورة القدر، الآية 5"]],QM=[["على ماذا كان النبي ﷺ يفطر؟", "رطبات", "خبز", 0, "كان يفطر على رطبات قبل أن يصلي، فإن لم يجد فتمرات، فإن لم يجد شرب حسوات من ماء.", "سنن أبي داود 2356، سنن الترمذي 696 (بالمعنى)"], ["كم كان بين سحور النبي ﷺ والصلاة؟", "قدر خمسين آية", "ساعتين", 1, "قالها زيد بن ثابت رضي الله عنه وقد تسحّر معه. كان القرآن مقياس وقتهم!", "صحيح البخاري 1921، صحيح مسلم 1097"], ["مَن كانت ترجّل شعر النبي ﷺ وهو معتكف؟", "زوجته عائشة", "زوجته حفصة", 0, "كان يُدني رأسه من المسجد إلى حجرتها، فترجّل شعره. مودة حتى في الاعتكاف.", "صحيح البخاري 2029، صحيح مسلم 297 (بالمعنى)"], ["مَن جمع الناس على إمام واحد في التراويح؟", "عمر بن الخطاب", "عثمان بن عفان", 1, "رآهم رضي الله عنه يصلّون متفرقين، فجمعهم خلف أُبيّ بن كعب رضي الله عنه.", "صحيح البخاري 2010 (بالمعنى)"], ["مَن كان يدارس النبي ﷺ القرآن في رمضان؟", "جبريل", "ميكائيل", 0, "كان يلقاه كل ليلة من رمضان، وكان النبي ﷺ أجود الناس، وأجود ما يكون في رمضان.", "صحيح البخاري 6، صحيح مسلم 2308 (بالمعنى)"], ["زارته زوجته صفية وهو معتكف، فماذا فعل ﷺ؟", "قام يوصلها", "ودّعها من مكانه", 1, "تحدثت عنده ساعة، ثم قام معها يوصلها إلى باب المسجد. حُسن عشرة ﷺ.", "صحيح البخاري 2035، صحيح مسلم 2175 (بالمعنى)"], ["ماذا علّم النبي ﷺ زوجته عائشة أن تدعو ليلة القدر؟", "سؤال العفو", "سؤال الرزق", 0, "سألته رضي الله عنها: ماذا أقول فيها؟ فعلّمها دعاء العفو. تلقونه في آخر المخطوطة.", "سنن الترمذي 3513 (بالمعنى)"]],BI=["الطريف: مقر الحكم في الدولة السعودية الأولى", "من فطّر صائمًا كان له مثل أجره", "للصائمين باب في الجنة اسمه الريّان", "النخلة من رموز يوم التأسيس", "القرقيعان: فرحة الأطفال بمنتصف رمضان", "كان النبي ﷺ يوقظ أهله في العشر الأواخر", "ليلة القدر خير من ألف شهر"],WX=[null, null, null, ["رحمته ﷺ بأمته", "صلى النبي ﷺ من الليل في المسجد، فصلى الناس بصلاته ليالي، ثم لم يخرج إليهم خشية أن تُفرض عليهم.", "في الموقف: رحمته ﷺ بأمته، وحرصه ألا يشق عليهم.", "صحيح البخاري 1129، صحيح مسلم 761 (بالمعنى)"], null, ["اعتكاف عشرين يومًا", "كان النبي ﷺ يعتكف في كل رمضان عشرة أيام، فلما كان العام الذي قُبض فيه اعتكف عشرين يومًا.", "في الموقف: يزيد في العمل الصالح في آخر عمره ﷺ.", "صحيح البخاري 2044"], ["اعتكاف زوجاته ﷺ", "كان النبي ﷺ يعتكف العشر الأواخر حتى توفاه الله، ثم اعتكفت زوجاته من بعده.", "في الموقف: بيت كامل يحيي السنّة.", "متفق عليه (بالمعنى)"]];
const PICK=['vd','ve','gd','ve','gd','ve','vd'],brief=l=>{const [a,b]=PICK[L.indexOf(l)],x=l[a],y=l[b],q=/سورة/.test(x[3]);return `<div class="card br ${a}"><q>${q?'﴿'+E(x[1])+'﴾':E(x[1])}</q><small>${E(x[3])}</small></div><div class="card br d"><b>دعاء</b><q>${E(y[1])}</q><small>${E(y[2])}</small></div>`};
const QX=[["أي حي في الدرعية سجّلته اليونسكو تراثًا عالميًا؟", "حي الطريف", "حي البجيري", 0, "سُجّل عام 2010، وفيه قصر سلوى وجامع الإمام محمد بن سعود.", ""], ["وش قام على ضفاف وادي حنيفة؟", "الدرعية", "جدة", 1, "عاصمة الدولة السعودية الأولى، بين مزارع النخيل.", ""], ["مَن قام مع الإمام حتى ينصرف، وش يُكتب له؟", "قيام ليلة كاملة", "نصف ليلة", 0, "فكمّلوا التراويح مع إمامكم إلى آخرها.", "سنن الترمذي 806، وقال: حسن صحيح"], ["أي وقت من الليل أرجى لإجابة الدعاء؟", "الثلث الأخير", "أول الليل", 1, "يقول الله فيه: «من يدعوني فأستجيب له؟». وهو وقت السحور، فلا تفوّتوه.", "صحيح البخاري 1145، صحيح مسلم 758"], ["وش يجمع الأطفال في القرقيعان؟", "المكسرات والحلوى", "الفوانيس", 0, "يلبسون الزي الشعبي ويطوفون على البيوت بأكياسهم وأناشيدهم. وتشتهر به المنطقة الشرقية.", ""], ["متى نحتفل بيوم التأسيس؟", "22 فبراير", "23 سبتمبر", 0, "ذكرى بدء عهد الإمام محمد بن سعود وتأسيس الدولة السعودية الأولى عام 1727م.", ""], ["مَن وحّد المملكة العربية السعودية عام 1932م؟", "الملك عبدالعزيز", "الإمام تركي", 1, "رحلة بدأت من الدرعية 1727م، ثم جدّدها الإمام تركي بن عبدالله 1824م.", ""]],XL=['من التأسيس','من التأسيس','فضل القيام في رمضان','فضل الدعاء في رمضان','ليلة القرقيعان','من التأسيس','من التأسيس'],QS=[QF,QM,QX];
const qk=(k,i)=>k==2?XL[i]:k?'موقف من رمضان':i==2?'من التأسيس':i==4?'ليلة القرقيعان':'معلومة رمضانية',fact=(q,k)=>`<div class="card br ${k==2&&/سورة|صحيح|سنن/.test(q[5])?'d':['a','m','a'][k]}"><b>${E(q[1])}</b><span class="tx">${E(q[4])}</span>${q[5]?`<small>${E(q[5])}</small>`:''}</div>`;
const lib=l=>{const i=L.indexOf(l);return `<div class="card a"><span class="k">${qk(0,i)}</span><b>${E(QF[i][0])}</b><span class="tx">${E(QF[i][1])}. ${E(QF[i][4])}</span>${QF[i][5]?`<small>المصدر: ${E(QF[i][5])}</small>`:''}</div>`+(i?'':`<div class="card m"><span class="k">هدي النبي ﷺ في رمضان</span><b>${E(QM[i][0])}</b><span class="tx">${E(QM[i][4])}</span><small>المصدر: ${E(QM[i][5])}</small></div>`)+[...Array(NC).keys()].map(k=>card(l,k)).join('')+(WX[i]?card3({s:WX[i]},1):'')+(QX[i]?`<div class="card ${i==2||i==3?'d':'a'}"><span class="k">${qk(2,i)}</span><b>${E(QX[i][0])}</b><span class="tx">${E(QX[i][1])}. ${E(QX[i][4])}</span>${QX[i][5]?`<small>المصدر: ${E(QX[i][5])}</small>`:''}</div>`:'')};
const TQ=[["في أي شهر أُنزل القرآن الكريم؟", ["شعبان", "رمضان", "محرّم"], 1, "شهر رمضان هو شهر القرآن.", "سورة البقرة، الآية 185"], ["ما اسم باب الجنة الذي يدخل منه الصائمون؟", ["باب الريّان", "باب الصدقة", "باب الجهاد"], 0, "لا يدخل منه أحد غيرهم، فإذا دخلوا أُغلق.", "صحيح البخاري 1896، صحيح مسلم 1152"], ["متى نتحرّى ليلة القدر؟", ["أول ليلة من رمضان", "ليلة النصف من رمضان", "الليالي الوتر من العشر الأواخر"], 2, "21 و23 و25 و27 و29، فاجتهدوا فيها كلها.", "صحيح البخاري 2017"], ["أي غزوة كانت في شهر رمضان؟", ["غزوة أُحد", "غزوة بدر", "غزوة الخندق"], 1, "كانت في السنة الثانية للهجرة، وسمّاها القرآن يوم الفرقان.", "سورة الأنفال، الآية 41"]];let qs=0,tk=0,ts=0;
function tah(p){if(tk>3){show(`<div class="st" role="img" aria-label="${ts} من 4">${[1,2,3,4].map(i=>star(i<=ts)).join('')}</div><h2>جاوبتم ${ts} من 4</h2><p>${ts==4?'ما شاء الله، علامة كاملة!':'أحسنتم، والمعلومة صارت عندكم.'}</p><button data-a="next">المرحلة التالية</button>`);return}
 const q=TQ[tk],d=p!=null;show(`<p class="qk">تحدي رمضان · ${tk+1} من 4</p><p class="qq">${E(q[0])}</p><div class="tq">${q[1].map((a,i)=>`<button class="q${d?i==q[2]?' gd':i==p?' bd':' of':''}" ${d?'disabled':`data-a="tap" data-k="${i}"`}>${E(a)}</button>`).join('')}</div>${d?`<p class="${p==q[2]?'ok':'no'}">${p==q[2]?'إجابة صحيحة!':'الصحيحة باللون الأخضر'}</p><p>${E(q[3])}<br><small>${E(q[4])}</small></p><button data-a="tnx">التالي</button>`:''}`)}

const PU=()=>`<span class="pu"><svg viewBox="4 1 16 21"><path d="M12 5c5 0 7 4 7 8s-3 9-7 9-7-5-7-9 2-8 7-8z" fill="#BA7747"/><path d="M9 5l3-3 3 3z" fill="#8DAD73"/></svg><b>${sv.tm}</b></span>`;
function townS(){const n=ncb();show(`<h2>ابنوا الدرعية</h2>${CT}<p>${n==7?'اكتملت الدرعية ونوّرت بكم!':n?`بنيتم ${n} من 7. باقي: ${CB.filter((_,i)=>!has(i)).join('، ')}.`:'كل مرحلة تنهونها تبني جزءًا من الدرعية.'}</p><div class="row">${n<7?`<button data-a="play" data-i="${sv.st.findIndex(a=>!a)}">ابنوا ${CB[sv.st.findIndex(a=>!a)]}</button>`:''}<button class="q" data-a="home">الرئيسية</button></div>`);town()}
/* wardrobe */
function shop(msg){const y=msg==null?0:$('ov').scrollTop;show(`<h2>خزانة الأزياء</h2>${PU()}<p>${msg||'التمر اللي تجمعونه يفتح لكم أزياء جديدة.'}</p>${[0,1].map(k=>`<p class="qk">${k?'خديجة':'يامن'}</p><div class="wg">${FIT[k].map((f,w)=>{const o=sv.own[k].includes(w),on=sv.wear[k]==w;return `<button data-a="fit" data-k="${k}" data-w="${w}" class="${on?'on':''}"><canvas width="160" height="184"></canvas>${f[0]}<small>${on?'تلبسه الحين':o?'اضغطوا للبس':f[1]+' تمرة'}</small></button>`}).join('')}</div>`).join('')}<button data-a="home">الرئيسية</button>`);$('ov').scrollTop=y;
 $('sh').querySelectorAll('.wg button').forEach(b=>{const q=b.firstChild.getContext('2d');c=q;q.setTransform(-1.85,0,0,1.85,84,172);hero(+b.dataset.k,.6,0,0,+b.dataset.w);c=X})}
function fit(k,w){const f=FIT[k][w];if(!sv.own[k].includes(w)){if(sv.tm<f[1]){tone(220,.2,'sine',.06);return shop(`باقي لكم ${f[1]-sv.tm} تمرة على «${f[0]}».`)}sv.tm-=f[1];sv.own[k].push(w);tone(660,.15,'sine',.1);tone(880,.25,'sine',.08)}sv.wear[k]=w;save();pk();shop(`${k?'خديجة':'يامن'} الحين بـ«${f[0]}».`)}
/* 30 days of Ramadan: 1 Ramadan 1448 = 8 Feb 2027 by calculation; three days are open before it */
const DQ=[["وش يصير لأبواب الجنة إذا جاء رمضان؟", ["تُفتح", "تُغلق", "ما يتغيّر شي"], 0, "وتُغلق أبواب النار، وتُصفّد الشياطين.", "صحيح مسلم 1079"], ["كم أركان الإسلام اللي منها صوم رمضان؟", ["ثلاثة", "خمسة", "سبعة"], 1, "الشهادتان، والصلاة، والزكاة، والصوم، والحج.", "صحيح البخاري 8، صحيح مسلم 16"], ["وش قال النبي ﷺ عن تعجيل الفطر؟", ["يُكره التعجيل", "ننتظر العشاء", "الناس بخير ما عجّلوه"], 2, "يعني أول ما نتأكد من غروب الشمس.", "صحيح البخاري 1957، صحيح مسلم 1098 (بالمعنى)"], ["وش يقول الصائم إذا سابّه أحد؟", ["إني صائم", "يرد عليه بالمثل", "يفطر"], 0, "الصيام يحفظ اللسان مثل ما يحفظ البطن.", "صحيح البخاري 1904، صحيح مسلم 1151"], ["وش الشي الأطيب عند الله من ريح المسك؟", ["ريح العود", "خلوف فم الصائم", "ريح الورد"], 1, "وهو رائحة فم الصائم من أثر الصيام.", "صحيح البخاري 1904، صحيح مسلم 1151"], ["مَن فطّر صائمًا، وش له من الأجر؟", ["نصف أجره", "عُشر أجره", "مثل أجره"], 2, "من غير ما ينقص من أجر الصائم شي. ولو على تمر وماء!", "سنن الترمذي 807، وقال: حسن صحيح"], ["أكل الصائم ناسيًا، وش يسوي؟", ["يكمّل صومه", "يفطر ذاك اليوم", "يصوم يومين"], 0, "قال النبي ﷺ: «فإنما أطعمه الله وسقاه».", "صحيح البخاري 1933، صحيح مسلم 1155"], ["مَن كان يدارس النبي ﷺ القرآن كل ليلة في رمضان؟", ["ميكائيل عليه السلام", "جبريل عليه السلام", "إسرافيل عليه السلام"], 1, "وكان النبي ﷺ أجود ما يكون في رمضان حين يلقاه.", "صحيح البخاري 6، صحيح مسلم 2308"], ["كم عدد سور القرآن الكريم؟", ["100", "120", "114"], 2, "أولها الفاتحة وآخرها الناس. كم سورة قرأتوا هذا الشهر؟", ""], ["أي سورة تعدل ثلث القرآن؟", ["الإخلاص", "الكوثر", "الفلق"], 0, "قالها النبي ﷺ عن ﴿قُلْ هُوَ اللَّهُ أَحَدٌ﴾.", "صحيح البخاري 5013"], ["في أي سورة جاءت آيات صيام رمضان؟", ["آل عمران", "البقرة", "النور"], 1, "وهي أطول سورة في القرآن.", "سورة البقرة، الآيات 183 إلى 187"], ["أي فتح عظيم كان في رمضان؟", ["فتح خيبر", "فتح مصر", "فتح مكة"], 2, "كان في السنة الثامنة للهجرة.", "صحيح البخاري 4275"], ["وش عاصمة الدولة السعودية الثانية؟", ["الرياض", "الدرعية", "حائل"], 0, "أسّسها الإمام تركي بن عبدالله عام 1824م.", ""], ["وش يحمل الأطفال ليلة القرقيعان؟", ["كتب", "أكياسًا للحلوى", "سلال خبز"], 1, "يعبّونها مكسرات وحلوى وهم يدورون على البيوت.", ""], ["مَن أسّس الدولة السعودية الأولى؟", ["الملك عبدالعزيز", "الإمام تركي بن عبدالله", "الإمام محمد بن سعود"], 2, "تولّى الحكم في الدرعية عام 1139هـ، الموافق 1727م.", ""], ["وش عاصمة الدولة السعودية الأولى؟", ["الدرعية", "الرياض", "مكة المكرمة"], 0, "على ضفاف وادي حنيفة، وفيها حي الطريف.", ""], ["الصلاة اللي نصلّيها بعد العشاء في ليالي رمضان؟", ["الضحى", "التراويح", "الاستسقاء"], 1, "جمع عمر رضي الله عنه الناس فيها على إمام واحد.", "صحيح البخاري 2010"], ["مَن أفطر في رمضان لأنه مسافر، وش يسوي؟", ["ما عليه شي", "يصوم شهرين", "يقضي أيامًا بعده"], 2, "﴿فَعِدَّةٌ مِنْ أَيَّامٍ أُخَرَ﴾", "سورة البقرة، من الآية 184"], ["وش اسم اللي كان يطوف الحارات يوقظ الناس للسحور؟", ["المسحّر", "المنادي", "الحارس"], 0, "كان يطوف بطبلته قبل الفجر.", ""], ["بأي ليلة تبدأ العشر الأواخر؟", ["ليلة 20", "ليلة 21", "ليلة 25"], 1, "تبدأ من مغرب يوم 20، فاستعدوا لها.", ""], ["وش كان النبي ﷺ يسوي مع أهله إذا دخلت العشر؟", ["يسافر بهم", "يتركهم نايمين", "يوقظهم للصلاة"], 2, "وكان يحيي ليله ويجتهد في العبادة.", "صحيح البخاري 2024، صحيح مسلم 1174"], ["وش اسم المكث في المسجد للعبادة في العشر؟", ["الاعتكاف", "الإحرام", "الاستخارة"], 0, "كان النبي ﷺ يعتكف العشر الأواخر.", "صحيح البخاري 2026، صحيح مسلم 1172"], ["ليلة القدر خير من كم؟", ["مئة شهر", "ألف شهر", "ألف يوم"], 1, "يعني أكثر من ثلاث وثمانين سنة!", "سورة القدر، الآية 3"], ["مَن يتنزّل في ليلة القدر؟", ["المطر", "النجوم", "الملائكة"], 2, "﴿تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا﴾", "سورة القدر، من الآية 4"], ["وش الدعاء اللي علّمه النبي ﷺ عائشة لليلة القدر؟", ["اللهم إنك عفوٌّ تحب العفو فاعفُ عني", "رب زدني علمًا", "ربنا آتنا في الدنيا حسنة"], 0, "ردّدوه في كل ليالي العشر.", "سنن الترمذي 3513، وقال: حسن صحيح"], ["قيام ليلة القدر إيمانًا واحتسابًا، وش فضله؟", ["يعدل حجة", "مغفرة ما تقدّم من الذنب", "يعدل صيام شهر"], 1, "فلا تفوّتوا ليالي العشر.", "صحيح البخاري 1901، صحيح مسلم 760"], ["مَن المقصود بـ«الروح» في سورة القدر؟", ["ميكائيل عليه السلام", "إسرافيل عليه السلام", "جبريل عليه السلام"], 2, "هذا قول أكثر المفسرين.", "سورة القدر، الآية 4"], ["كم مقدار زكاة الفطر عن كل شخص؟", ["صاع من طعام", "نصف تمرة", "عشرة آصع"], 0, "مثل التمر أو الشعير، عن الصغير والكبير.", "صحيح البخاري 1503، صحيح مسلم 984"], ["متى تُخرج زكاة الفطر؟", ["بعد العيد بأسبوع", "قبل صلاة العيد", "أول رمضان"], 1, "أمر النبي ﷺ أن تؤدّى قبل خروج الناس إلى الصلاة.", "صحيح البخاري 1503، صحيح مسلم 986"], ["مَن صام رمضان ثم ستًّا من شوال، كان كصيام...", ["شهرين", "نصف سنة", "الدهر"], 2, "كمّلوا الخير بعد العيد. تقبّل الله منكم!", "صحيح مسلم 1164"]];
const R0=new Date(2027,1,8),openD=()=>{const q=+new URLSearchParams(location.search).get('day')||0,n=Math.floor((new Date().setHours(0,0,0,0)-R0)/864e5+.01)+1;return Math.max(q,n<1?3:Math.min(30,n))};
const SC=d=>d<5?0:d<9?1:d<14?2:d<16?4:d<21?3:d<27?5:6,GO=[['اجمعوا 20 تمرة',()=>nd>=20],['لا تخسروا ولا فنجال',()=>!lost1],['التقطوا الفانوسين',()=>nl>=2]];let lost1=0;
const lan=f=>`<svg viewBox="0 0 24 24"><path d="M7 8l5-5 5 5z" fill="${f?'#BA7747':'#9a8577'}"/><path d="M6 8h12l1 5-3 6H8l-3-6z" fill="${f==2?'#F5D758':f?'#F4EADA':'#b9a48f'}"/><path d="M8 20h8v2H8z" fill="${f?'#BA7747':'#9a8577'}"/></svg>`;
function days(msg){const o=openD(),n=Object.keys(sv.dy).length,wait=Math.ceil((R0-new Date())/864e5);show(`<h2>مشوار 30 يوم</h2><p>${msg||(n==30?'أضأتم فوانيس الشهر كلها، تقبّل الله منكم!':o<30&&wait>0?`كل يوم في رمضان ينفتح فانوس جديد. باقي ${wait} يوم، وأول 3 مفتوحة لكم من الحين.`:'كل يوم تحدٍّ وسؤال وفانوس جديد.')}</p><p class="qk">أضأتم ${n} من 30</p><div class="dg">${DQ.map((_,i)=>{const d=i+1,k=sv.dy[d]|0,op=d<=o;return `<button data-a="day" data-d="${d}" class="${k?'o'+k:''}" ${op?'':'disabled'} aria-label="اليوم ${d}${k?'، مضاء':op?'، مفتوح':'، مقفل'}">${lan(k?2:op?1:0)}${d}</button>`}).join('')}</div><p class="k">الفانوس الأحمر: أنجزتم تحدي اليوم كاملًا.</p><button data-a="home">الرئيسية</button>`)}
const seed=n=>()=>{n=n*16807%2147483647;return n/2147483647};
function dayMap(d){const f=seed(d*7919+13);for(let i=0;i<5;i++)f();const a=pick(9,f).split(' ').filter(k=>k!='l');while(a.length<8)a.push(a.length%2?'d':'j');if(d%3==2){a.splice(3,0,'l');a.push('l','d')}else a.splice(5,0,'l');a.splice(2,0,'mxs'[d%3]);a.splice(7,0,'hf'[d%2]);return 'd '+a.join(' ')}
function day(d){gm='day';dayN=d;lost1=0;const l=SC(d);begin(l,build({m:dayMap(d),sp:L[l].sp}),L[l].sp);tip(`اليوم ${d}: ${GO[d%3][0]}`,3.4)}
function dayQ(p){const d=dayN,q=DQ[d-1],g=GO[d%3],ok=g[1](),a=p!=null;if(a){sv.dy[d]=Math.max(sv.dy[d]|0,ok?2:1);if(p==q[2]){nd+=5;sv.tm+=5}save()}
 show(`<div class="st">${lan(a?2:1)}</div><h2>اليوم ${d} من رمضان</h2><p class="${ok?'ok':'no'}">${g[0]}: ${ok?'أنجزتموه!':'ما اكتمل، جرّبوه مرة ثانية متى ما بغيتم'}</p><p class="qq">${E(q[0])}</p><div class="tq">${q[1].map((t,i)=>`<button class="q${a?i==q[2]?' gd':i==p?' bd':' of':''}" ${a?'disabled':`data-a="dq" data-k="${i}"`}>${E(t)}</button>`).join('')}</div>${a?`<p class="${p==q[2]?'ok':'no'}">${p==q[2]?'صح عليكم! +5 تمرات':'الصحيحة باللون الأخضر'}</p><p>${E(q[3])}${q[4]?`<br><small>${E(q[4])}</small>`:''}</p><div class="row"><button data-a="days">فوانيس الشهر</button><button class="q" data-a="home">الرئيسية</button></div>`:''}`)}
function infEnd(){const m=mets,n=m>sv.best;if(n)sv.best=m;sv.tm+=nd;save();$('mt').hidden=true;show(`<h2>قطعتم ${m} متر</h2>${n?'<p class="ok">رقم قياسي جديد!</p>':`<p>رقمكم القياسي ${sv.best} متر</p>`}<p>جمعتم ${nd} تمرة، وانضافت لرصيدكم.</p><div class="row"><button data-a="again">مرة ثانية</button><button class="q" data-a="home">الرئيسية</button></div>`)}
function duoEnd(){const [a,b]=tu.sc;sv.tm+=Math.max(a,b);save();$('hud').hidden=true;show(`<h2>${a==b?'تعادل!':a>b?'فاز يامن!':'فازت خديجة!'}</h2><div class="pick" style="justify-content:center">${[0,1].map(k=>`<div class="card ${k?'v':'m'}" style="text-align:center;min-width:120px"><canvas class="hc" data-k="${k}" width="160" height="184"></canvas><b>${NM[k]}</b>${tu.sc[k]} تمرة</div>`).join('')}</div><div class="row"><button data-a="again">جولة ثانية</button><button class="q" data-a="home">الرئيسية</button></div>`);pics()}
let mg0=null;
function mini(){const k=lv==1?0:1;clearInterval(mg0);const done=n=>{clearInterval(mg0);nd+=n;sv.tm+=n;save();n&&(tone(660,.15,'sine',.1),tone(880,.25,'sine',.08));const r=$('mr');if(r)r.innerHTML=`<p class="${n?'ok':'no'}">${n?`أحسنتم! +${n} تمرات`:'قريبة! المرة الجاية أحلى'}</p><button data-a="next">المرحلة التالية</button>`};
 if(!k){show(`<h2>صبّوا القهوة</h2><p>اضغطوا مطوّلًا للصب، وارفعوا إصبعكم عند الخط الذهبي.</p><svg id="cf" viewBox="0 0 200 210" class="mg" role="button" aria-label="صب القهوة"><g id="dl"><path d="M120 8l10-6 10 6-3 10h20q18 6 14 34h-9q0-18-8-20l6 34h-52l8-40-28-6-4-7z" fill="#BA7747"/><path d="M112 66h48" stroke="#F5D758" stroke-width="4"/></g><rect id="st" x="83" y="20" width="6" height="0" fill="#6b3f1d"/><clipPath id="cp"><path d="M44 96h84q0 66-24 96H68Q44 162 44 96z"/></clipPath><path d="M44 96h84q0 66-24 96H68Q44 162 44 96z" fill="#fff" stroke="#6B4E45" stroke-width="4"/><rect id="fi" clip-path="url(#cp)" x="40" y="192" width="92" height="0" fill="#8a5426"/><path d="M40 122h92" stroke="#F5D758" stroke-width="5"/><path d="M40 122h92" stroke="#A32B38" stroke-width="1.5" stroke-dasharray="5 4"/></svg><div id="mr"><button class="t" data-a="next">تخطّي</button></div>`);
  let f=0,on=0,end=0;const e=$('cf'),up=()=>{if(!on||end)return;on=0;end=1;$('st').setAttribute('height',0);const d=Math.abs(f-70);done(d<5?10:d<13?6:0);if(d<5)$('mr').insertAdjacentHTML('afterbegin','<p class="qk">صبّة مضبوطة!</p>')};
  e.onpointerdown=v=>{v.preventDefault();if(!end){wake();on=1}};e.oncontextmenu=v=>v.preventDefault();e.addEventListener('touchstart',v=>v.preventDefault(),{passive:false});addEventListener('pointerup',up,{once:false});
  mg0=setInterval(()=>{if(!e.isConnected){removeEventListener('pointerup',up);return clearInterval(mg0)}if(on){f=Math.min(98,f+.95);$('fi').setAttribute('y',192-f);$('fi').setAttribute('height',f);$('st').setAttribute('height',172-f);if(Math.round(f)%6==0)tone(260+f*4,.05,'sine',.04);if(f>=98)up()}},22)}
 else{let n=0,t=8;show(`<h2>عبّوا كيس القرقيعان</h2><p>المسوا الحلوى والمكسرات قبل ما تطيح!</p><div class="qg" id="qg"><b id="qn">0</b><i id="qt"></i></div><div id="mr"><button class="t" data-a="next">تخطّي</button></div>`);const g=$('qg'),t0=performance.now();let last=0;
  g.addEventListener('pointerdown',v=>{const b=v.target.closest('span');if(!b||b.dataset.g)return;v.preventDefault();wake();b.dataset.g=1;b.className='hit';n++;$('qn').textContent=n;tone(600+n*30,.1,'triangle',.09)});
  mg0=setInterval(()=>{if(!g.isConnected)return clearInterval(mg0);const q=(performance.now()-t0)/1000;$('qt').style.width=Math.max(0,100-q/t*100)+'%';if(q<t-1&&q-last>.36){last=q;const b=document.createElement('span'),k=Math.floor(Math.random()*4);b.innerHTML=['<svg viewBox="0 0 40 40"><path d="M2 12l10 6v4L2 28zM38 12l-10 6v4l10 6z" fill="#F5D758"/><circle cx="20" cy="20" r="11" fill="#A32B38"/><path d="M13 14q7 6 14 0M12 24q8-6 16 0" stroke="#fff" stroke-width="2.5" fill="none"/></svg>','<svg viewBox="0 0 40 40"><path d="M20 3q14 14 11 24-4 10-11 10T9 27Q6 17 20 3z" fill="#BA7747"/><path d="M20 9v22M14 17l-1 10M26 17l1 10" stroke="#8a4f22" stroke-width="2"/></svg>','<svg viewBox="0 0 40 40"><ellipse cx="20" cy="22" rx="11" ry="15" fill="#7a4320"/><ellipse cx="17" cy="19" rx="5" ry="9" fill="#a9683a"/><path d="M14 9h12l-6-7z" fill="#8DAD73"/></svg>','<svg viewBox="0 0 40 40"><circle cx="20" cy="15" r="13" fill="#8DAD73"/><circle cx="20" cy="15" r="7" fill="#F4EADA"/><circle cx="20" cy="15" r="3" fill="#A32B38"/><path d="M20 28v11" stroke="#6B4E45" stroke-width="3"/></svg>'][k];b.style.right=4+Math.random()*78+'%';g.append(b);b.onanimationend=()=>b.remove()}
   if(q>=t){done(Math.min(12,n));g.querySelectorAll('span').forEach(b=>b.remove())}},30)}}
const redo=()=>gm=='day'?day(dayN):gm=='inf'?inf():gm=='duo'?duo():start(lv);

const nxt=()=>lv==LAST?'end':'next',nxl=()=>lv==LAST?'ختام الرحلة':'المرحلة التالية';
function quiz(ans){const q=QS[qs][lv],o=q[3]?[1,2]:[2,1];show(`${qs?'':`<div class="st" role="img" aria-label="ميدالية ${MN[stars]}">${med(stars,56)}</div><p class="md">ميدالية ${MN[stars]}!${stars<3?`<small>للذهبية: ${goal()} تمرة بدون ولا صدمة</small>`:''}</p>`}<h2>${qs?'':'جمعتم '}<span id="nq">${AR(nd)}</span> تمرة</h2><p class="qk">${qk(qs,lv)}</p><p class="qq">${E(q[0])}</p>${ans?`<p class="${ans==1?'ok':'no'}">${ans==1?'صح عليكم! +3 تمرات':'قريبة! الجواب:'}</p>${fact(q,qs)}<button data-a="more">التالي</button>`:`<div class="row qo">${o.map(k=>`<button class="q" data-a="ans" data-k="${k}">${E(q[k])}</button>`).join('')}</div><button class="t" data-a="${nxt()}">تخطّي</button>`}`)}
const goal=()=>Math.ceil(n0*.8);
function win(){if(gm=='duo'){tu.sc.push(nd);[523,659,784].forEach((f,i)=>setTimeout(()=>tone(f,.35,'sine',.1),i*130));$('mt').hidden=true;if(tu.i)return duoEnd();tu.i=1;return duoC()}if(gm=='day'){$('hud').hidden=true;sv.tm+=nd;save();[523,659,784].forEach((f,i)=>setTimeout(()=>tone(f,.35,'sine',.1),i*130));return dayQ()}neu=has(lv)?null:lv;sv.tm+=nd;const all=n0;stars=1+(nd>=all*.6)+(nd>=goal()&&life==3);sv.bd[lv]=Math.max(sv.bd[lv]|0,nd);sv.st[lv]=Math.max(sv.st[lv],stars);sv.u=Math.max(sv.u,Math.min(L.length,lv+2));if(lv==LAST)sv.done=1;save();[523,659,784].forEach((f,i)=>setTimeout(()=>tone(f,.35,'sine',.1),i*130));$('hud').hidden=true;qs=0;quiz()}
function lost(){$('hud').hidden=true;if(gm=='inf')return infEnd();show(`<h2>خلصت الفناجيل</h2><p>قطعتم ${AR(Math.min(99,Math.round(px/W.end*100)))}٪ من ${gm=='day'?'تحدي اليوم':E(L[lv].n)}. الفانوس يرجّع لكم فنجالًا.</p><div class="row"><button data-a="again">حاولوا مرة ثانية</button><button class="q" data-a="home">الرئيسية</button></div>`)}
const RK=()=>{const t=sv.st.reduce((a,b)=>a+b,0),n=sv.st.filter(a=>a).length;return n<7?'في الطريق إلى ليلة القدر':t==21?'أسطورة الدرعية':t>=17?'فارس الدرعية':t>=12?'نجم رمضان':'رفيق الرحلة'};
function result(e){const q=e.getContext('2d'),W0=1080,H0=1350,tx=(t,x,y,z,f,w=700)=>{q.fillStyle=f;q.font=w+' '+z+'px "El Messiri",Tahoma,sans-serif';q.textAlign='center';q.direction='rtl';q.fillText(t,x,y)};c=q;q.setTransform(1,0,0,1,0,0);
 const g=q.createLinearGradient(0,0,0,H0);g.addColorStop(0,'#3a0c16');g.addColorStop(.55,'#8c2230');g.addColorStop(1,'#6B4E45');q.fillStyle=g;q.fillRect(0,0,W0,H0);
 for(let i=0;i<60;i++)O('#F4EADA99',rnd(i)*W0,rnd(i+70)*620,i%6?2:4);q.save();q.translate(985,92);q.rotate(-.5);q.scale(1.15,1.15);q.fillStyle=C.ye;q.fill(Q('M20 -27.5A34 34 0 1 0 20 27.5A29 29 0 1 1 20 -27.5Z'));q.restore();
 tx('رحلة رمضان والتأسيس',540,120,58,C.be);tx(RK(),540,222,RK().length>16?66:82,C.ye);
 const dr=(n,x,y,k)=>{q.save();q.translate(x,y);q.scale(k,k);const a=MC[n];P(n?C.cr:'#ffffff22',-12,-34,-2,-34,4,-12,-6,-12);P(n?'#2f6b57':'#ffffff18',12,-34,2,-34,-4,-12,6,-12);if(n){O(a[1],0,0,17);O(a[0],0,0,14.5);q.strokeStyle=a[2];q.lineWidth=1.6;q.beginPath();q.arc(0,0,11,0,7);q.stroke();q.fillStyle='#fff';q.fill(Q('M0 -9Q1.6 -1.6 9 0Q1.6 1.6 0 9Q-1.6 1.6 -9 0Q-1.6 -1.6 0 -9Z'))}else{O('#ffffff22',0,0,17)}q.restore()};
 const cn=[3,2,1].map(n=>sv.st.filter(a=>a==n).length);[3,2,1].forEach((n,i)=>{const x=830-i*290;R('#231f2066',x-125,268,250,232,18);dr(n,x,358,2.15);tx(cn[i]+' '+MN[n],x,472,42,C.be)});
 L.forEach((l,i)=>{const top=i<4,x=top?930-i*260:800-(i-4)*260,y=top?592:770;dr(sv.st[i],x,y,1.75);tx(l.n,x,y+82,30,sv.st[i]?C.be:'#F4EADA88')});
 const td=sv.bd.reduce((a,b)=>a+(b|0),0);R(C.be,90,898,900,84,42);tx((td?'جمعت '+td+' تمرة  ·  ':'')+'بنيت '+ncb()+' من 7 من الدرعية',540,953,38,'#6B4E45');
 q.save();q.translate(540,1200);const v=ncb()==7;q.save();q.scale(1.75,1.75);for(const k of ORD)if(k!=4){q.save();if(!has(k))q.globalAlpha=.13;q.scale(1.35,.62);TP[k](v?C.ye:'#5a3020');q.restore()}q.restore();q.restore();
 R('#3a2c25',0,1200,W0,150);R(C.cr,0,1212,W0,44);for(let i=0;i<20;i++)P(i%2?C.ye:C.be,i*56+2,1234,i*56+20,1218,i*56+38,1234,i*56+20,1250);
 [[sv.h,470],[1-sv.h,615]].forEach(([k,x])=>{q.save();q.translate(x,1208);q.scale(-1.75,1.75);hero(k,.6,0,0);q.restore()});
 tx('تقدرون تغلبونني؟',540,1304,40,C.ye);tx('فكرة وتصميم ابتسام محمد © 2027',540,1338,24,C.be,500);c=X}
const LINK='https://ebtsamm231-hue.github.io/ramadan/';
async function share(){const e=$('rs');if(!e)return;const b=await new Promise(f=>e.toBlob(f,'image/png')),t=`${RK()}! جبت ${sv.st.filter(a=>a==3).length} ميدالية ذهبية في لعبة رحلة رمضان والتأسيس. تقدرون تغلبونني؟\n${/^http/.test(location.protocol)?location.origin+location.pathname:LINK}`;
 try{const f=new File([b],'injazi-ramadan.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:t});return}}catch(x){if(x.name=='AbortError')return}
 savei(b)}
const savei=async b=>{b=b instanceof Blob?b:await new Promise(f=>$('rs').toBlob(f,'image/png'));const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='injazi-ramadan.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3)};
function end(){const f=sv.st.every(a=>a),w=sv.st.findIndex(a=>a<3);show(`<h2>${f?'كمّلتم الرحلة':'إنجازكم لين الآن'}</h2><canvas id="rs" class="res" width="1080" height="1350" role="img" aria-label="${RK()}، ${sv.st.map((a,i)=>L[i].n+': '+(MN[a]||'لم تُلعب')).join('، ')}"></canvas><div class="row"><button data-a="share">شاركوا إنجازكم</button><button class="q" data-a="savei">احفظوا الصورة</button></div>${w<0?'<p class="ok">كل الميداليات ذهبية، ما شاء الله!</p>':`<p>باقي ${sv.st.filter(a=>a<3).length} ميداليات على الذهب الكامل.</p><button class="t" data-a="play" data-i="${w}">جرّبوا ذهبية ${E(L[w].n)}</button>`}<div><button class="t" data-a="map">المخطوطات</button> <button class="t" data-a="home">الرئيسية</button></div>`);neu=null;const d=()=>$('rs')&&result($('rs'));d();document.fonts&&document.fonts.ready.then(d)}
function map(){show(`<h2>المراحل والمخطوطات</h2>${sv.st.some(a=>a)?'<button data-a="end">شاشة إنجازي</button>':''}<ul class="lv">${L.map((l,i)=>`<li><button data-a="play" data-i="${i}" ${i<sv.u?'':'disabled'}><span>${E(l.n)}</span><span>${i<sv.u?(sv.st[i]?MN[sv.st[i]]+' '+med(sv.st[i],30):'جاهزة للعب'):'تنفتح بعد اللي قبلها'}</span></button></li>`).join('')}</ul>${L.map((l,i)=>sv.st[i]?`<h2>${E(l.n)}</h2>`+lib(l):'').join('')||'<p>أنهوا أول مرحلة لتنفتح أول مخطوطة هنا.</p>'}<button class="q" data-a="home">الرئيسية</button>`)}
const goHome=()=>{mode='home';gm='lvl';size();$('mt').hidden=true;$('tm').textContent=sv.tm;hide();$('home').classList.add('on');$('hud').hidden=true;$('tip').style.opacity=0};
const pause=()=>{if(mode!='run')return;mode='pause';show(`<h2>استراحة قهوة</h2><p>${gm=='day'?'اليوم '+dayN+' من رمضان':gm=='duo'?'جولة '+NM[tu.i]:gm=='inf'?mets+' متر':E(L[lv].n)}</p><div class="row"><button data-a="res">أكمل</button><button class="q" data-a="again">من البداية</button><button class="t" data-a="home">الرئيسية</button></div>`)};
const act={tah:()=>{tk=ts=0;tah()},tap:b=>{const k=+b.dataset.k,g=k==TQ[tk][2];if(g){ts++;tone(660,.15,'sine',.1);tone(880,.25,'sine',.08)}else tone(220,.2,'sine',.06);tah(k)},tnx:()=>{tk++;tah()},ans:b=>{const k=+b.dataset.k;if(k==1){nd+=3;sv.tm+=3;save();tone(660,.15,'sine',.1);tone(880,.25,'sine',.08)}else tone(220,.2,'sine',.06);quiz(k)},more:()=>{if(qs<(QX[lv]?2:1)){qs++;quiz()}else{show(`${neu!=null&&lv<LAST?`<p class="qk">بنيتم ${CB[neu]}!</p>${CT.replace('"ct" class="ct"','"ct" class="ct sm"')}`:''}${brief(L[lv])}<button class="stk" data-a="${lv==3?'tah':lv==1||lv==4?'mini':nxt()}">${lv==3?'تحدي رمضان: 4 أسئلة':lv==1?'لعبة صبّ القهوة':lv==4?'لعبة كيس القرقيعان':nxl()}</button><br><button class="t" data-a="home">الرئيسية</button>`);town(neu);if(lv<LAST)neu=null}},next:()=>start(lv+1),end,again:()=>gm=='duo'&&mode=='pause'?turn():redo(),turn,share:()=>{share()},savei:()=>{savei()},mini:()=>mini(),days:()=>days(),day:b=>day(+b.dataset.d),dq:b=>{const k=+b.dataset.k,g=k==DQ[dayN-1][2];if(g){tone(660,.15,'sine',.1);tone(880,.25,'sine',.08)}else tone(220,.2,'sine',.06);dayQ(k)},fit:b=>fit(+b.dataset.k,+b.dataset.w),home:goHome,map,play:b=>start(+b.dataset.i),res:()=>{hide();mode='run'}};
$('sh').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b){wake();act[b.dataset.a](b)}});
const play=()=>{wake();start(sv.done?0:sv.u-1)};$('go').onclick=play;$('map').onclick=map;document.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{wake();({days:()=>days(),town:townS,shop:()=>shop(),inf,duo})[b.dataset.g]()});$('tm').textContent=sv.tm;$('pau').onclick=pause;$('cover').onclick=()=>{wake();goHome();$('cover').classList.add('x');setTimeout(()=>$('cover').remove(),400)};window.__back=()=>{if($('cover')||mode=='home'&&!$('ov').classList.contains('on'))return 0;mode=='run'?pause():goHome();return 1};
const si=()=>{$('snd').innerHTML=`<svg viewBox="0 0 24 24" fill="#fff"><path d="M4 9v6h4l5 5V4L8 9z"/>${sv.mute?'<path d="M16 9l5 6M21 9l-5 6" stroke="#fff" stroke-width="2"/>':'<path d="M16 8q4 4 0 8" stroke="#fff" stroke-width="2" fill="none"/>'}</svg>`;$('snd').setAttribute('aria-label',sv.mute?'تشغيل الصوت':'كتم الصوت')};$('snd').onclick=()=>{sv.mute=sv.mute?0:1;save();si()};si();
const pk=()=>document.querySelectorAll('.pick button').forEach(b=>{b.setAttribute('aria-pressed',+b.dataset.h==sv.h);const q=b.firstChild.getContext('2d');c=q;q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,160,184);q.setTransform(-1.85,0,0,1.85,84,172);hero(+b.dataset.h,.6,0,0);c=X});
document.querySelectorAll('.pick button').forEach(b=>b.onclick=()=>{sv.h=+b.dataset.h;save();pk()});pk();
cv.addEventListener('pointerdown',e=>{e.preventDefault();wake();jump()});for(const n of['pointerup','pointercancel'])addEventListener(n,()=>drop());for(const n of['touchstart','touchmove'])cv.addEventListener(n,e=>e.cancelable&&e.preventDefault(),{passive:false});
addEventListener('keydown',e=>{if(e.code=='Escape'||e.code=='KeyP'){mode=='pause'?act.res():pause();return}if(mode=='run'&&['Space','ArrowUp','KeyW'].includes(e.code)){e.preventDefault();if(!e.repeat){wake();jump()}}});
addEventListener('keyup',e=>{if(['Space','ArrowUp','KeyW'].includes(e.code))drop()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
let lt=0;const loop=t=>{let d=Math.min(.05,(t-lt)/1000||0);lt=t;while(d>0){const q=Math.min(d,1/90);tick(q);d-=q}draw();requestAnimationFrame(loop)};requestAnimationFrame(loop);
}
