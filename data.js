/* =========================================================
   NOVA HUB — Demo content
   All placeholder text/images; swap with real data/API later.
========================================================= */
const NovaData = {

  stories: [
    { name:'سارة',  img:'https://picsum.photos/seed/nova-story-1/200/280' },
    { name:'عمر',   img:'https://picsum.photos/seed/nova-story-2/200/280' },
    { name:'ليان',  img:'https://picsum.photos/seed/nova-story-3/200/280' },
    { name:'فهد',   img:'https://picsum.photos/seed/nova-story-4/200/280' },
    { name:'نورة',  img:'https://picsum.photos/seed/nova-story-5/200/280' },
    { name:'خالد',  img:'https://picsum.photos/seed/nova-story-6/200/280' },
    { name:'ريم',   img:'https://picsum.photos/seed/nova-story-7/200/280' },
  ],

  posts: [
    { name:'سارة العتيبي', time:'قبل 12 دقيقة', text:'أول رحلة تصوير في الصحراء هذا الموسم 🌅 الإضاءة كانت خرافية.', img:'https://picsum.photos/seed/nova-post-1/700/420', likes:284, comments:31, liked:false },
    { name:'مجتمع المطورين', time:'قبل ساعة', text:'أطلقنا اليوم أداة جديدة لتسريع بناء الواجهات الزجاجية. الرابط في التعليقات.', img:null, likes:512, comments:87, liked:true },
    { name:'عمر الشهري', time:'قبل 3 ساعات', text:'أفضل قهوة جربتها هالأسبوع ☕ محل صغير بس النكهة قوية.', img:'https://picsum.photos/seed/nova-post-3/700/420', likes:96, comments:14, liked:false },
    { name:'نادي التصوير', time:'أمس', text:'مسابقة أفضل صورة ليلية تبدأ الليلة. شارك عملك واحصل على مايزة مميزة.', img:'https://picsum.photos/seed/nova-post-4/700/420', likes:733, comments:120, liked:false },
  ],

  trends: [
    { tag:'#تصميم_زجاجي', count:'42 ألف منشور' },
    { tag:'#موسم_الرياض', count:'128 ألف منشور' },
    { tag:'#تقنية_الذكاء_الاصطناعي', count:'91 ألف منشور' },
    { tag:'#عروض_نهاية_الأسبوع', count:'17 ألف منشور' },
  ],

  suggestions: [
    { name:'ريما القحطاني', mutual:'5 أصدقاء مشتركين' },
    { name:'يزيد الحربي', mutual:'2 أصدقاء مشتركين' },
    { name:'دانة العنزي', mutual:'9 أصدقاء مشتركين' },
  ],

  videos: [
    { title:'جولة داخل استوديو تصميم واجهات زجاجية', channel:'قناة التصميم', dur:'12:04', img:'https://picsum.photos/seed/nova-vid-1/400/240' },
    { title:'كيف تبني تطبيقك الأول خلال أسبوع', channel:'مطوّر عربي', dur:'21:47', img:'https://picsum.photos/seed/nova-vid-2/400/240' },
    { title:'أفضل 10 وجهات سفر لعام القادم', channel:'رحّالة', dur:'15:30', img:'https://picsum.photos/seed/nova-vid-3/400/240' },
    { title:'تجربة طبخ: عشاء فاخر في 20 دقيقة', channel:'مطبخ يومي', dur:'09:12', img:'https://picsum.photos/seed/nova-vid-4/400/240' },
    { title:'مراجعة شاملة لأحدث لوحة رسوم رقمية', channel:'قناة التقنية', dur:'18:02', img:'https://picsum.photos/seed/nova-vid-5/400/240' },
    { title:'تمارين صباحية لطاقة يوم كامل', channer:'لياقة', channel:'لياقة يومية', dur:'07:45', img:'https://picsum.photos/seed/nova-vid-6/400/240' },
  ],

  shorts: [
    { label:'وصفة سريعة 🍳', img:'https://picsum.photos/seed/nova-short-1/300/500' },
    { label:'حيلة تصميم ⚡',  img:'https://picsum.photos/seed/nova-short-2/300/500' },
    { label:'لحظة من الرحلة', img:'https://picsum.photos/seed/nova-short-3/300/500' },
    { label:'تحدي اليوم 🔥',  img:'https://picsum.photos/seed/nova-short-4/300/500' },
  ],

  playlists: [
    { name:'مزاجي اليوم', img:'https://picsum.photos/seed/nova-pl-1/100/100' },
    { name:'تركيز عميق', img:'https://picsum.photos/seed/nova-pl-2/100/100' },
    { name:'طاقة الصباح', img:'https://picsum.photos/seed/nova-pl-3/100/100' },
    { name:'ليالي هادئة', img:'https://picsum.photos/seed/nova-pl-4/100/100' },
    { name:'قيادة طويلة', img:'https://picsum.photos/seed/nova-pl-5/100/100' },
  ],

  heroPlaylist: {
    img:'https://picsum.photos/seed/nova-hero-pl/900/300',
    art:'https://picsum.photos/seed/nova-hero-art/200/200',
    title:'مزاجي اليوم',
    subtitle:'قائمة تشغيل • 24 أغنية • محدثة اليوم',
  },

  tracks: [
    { title:'أضواء المدينة', artist:'ليان فهد', album:'مزاجي اليوم', dur:'3:24' },
    { title:'خطوة أخرى', artist:'فرقة الأفق', album:'تركيز عميق', dur:'4:02' },
    { title:'بين السطور', artist:'نايف سعد', album:'ليالي هادئة', dur:'2:58' },
    { title:'موجة صيف', artist:'ريتا كريم', album:'طاقة الصباح', dur:'3:40' },
    { title:'طريق العودة', artist:'حمد العلي', album:'قيادة طويلة', dur:'3:15' },
  ],

  productChips: ['الكل','إلكترونيات','منزل','أزياء','ألعاب','رياضة'],

  products: [
    { name:'سماعة لاسلكية عزل صوت', price:349, old:429, rating:'★★★★☆', img:'https://picsum.photos/seed/nova-prod-1/300/220' },
    { name:'ساعة ذكية شاشة أموليد', price:599, old:null, rating:'★★★★★', img:'https://picsum.photos/seed/nova-prod-2/300/220' },
    { name:'كرسي مكتب مريح', price:780, old:920, rating:'★★★★☆', img:'https://picsum.photos/seed/nova-prod-3/300/220' },
    { name:'حقيبة ظهر مقاومة للماء', price:159, old:199, rating:'★★★★☆', img:'https://picsum.photos/seed/nova-prod-4/300/220' },
    { name:'مصباح طاولة بإضاءة دافئة', price:89, old:null, rating:'★★★★★', img:'https://picsum.photos/seed/nova-prod-5/300/220' },
    { name:'لوحة مفاتيح ميكانيكية', price:265, old:310, rating:'★★★★☆', img:'https://picsum.photos/seed/nova-prod-6/300/220' },
  ],

  games: [
    { name:'رحلة الفضاء', playing:true,  img:'https://picsum.photos/seed/nova-game-1/300/400' },
    { name:'أساطير الممالك', playing:false, img:'https://picsum.photos/seed/nova-game-2/300/400' },
    { name:'سباق الشوارع', playing:false, img:'https://picsum.photos/seed/nova-game-3/300/400' },
    { name:'ألغاز الزمن', playing:false, img:'https://picsum.photos/seed/nova-game-4/300/400' },
    { name:'حرب النجوم القادمة', playing:false, img:'https://picsum.photos/seed/nova-game-5/300/400' },
  ],

  deals: [
    { name:'ملحمة الفرسان', price:99, discount:'-40%', img:'https://picsum.photos/seed/nova-deal-1/300/160' },
    { name:'مدينة الغد', price:129, discount:'-25%', img:'https://picsum.photos/seed/nova-deal-2/300/160' },
    { name:'جزيرة البقاء', price:79, discount:'-50%', img:'https://picsum.photos/seed/nova-deal-3/300/160' },
  ],
};
