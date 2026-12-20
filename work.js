// The first still of a series is its cover. Video numbers refer to Vimeo.
const portfolio = [
  {
    title: ['The Hills', 'ذا هيلز'], category: ['Portraits', 'بورتريه'],
    photos: ['hills-neon', 'hills-art', 'hills-smile', 'hills-poster']
  },
  {
    title: ['Wedding II', 'زفاف ٢'], category: ['Wedding', 'زفاف'],
    vimeo: '1091541012', duration: '0:58'
  },
  {
    title: ['Serpent', 'الثعبان'], category: ['Portrait', 'بورتريه'],
    photos: ['serpent']
  },
  {
    title: ['The Walk', 'المشوار'], category: ['Travel', 'سفر'],
    vimeo: '995542094', duration: '0:31'
  },
  {
    title: ['In Print', 'تفاصيل الطباعة'], category: ['Fashion', 'أزياء'],
    photos: ['streetwear', 'hoodie', 'print']
  },
  {
    title: ['Just Engaged', 'خطوبة'], category: ['Engagement', 'خطوبة'],
    photos: ['engaged', 'rings', 'cake', 'roses']
  },
  {
    title: ['Hoodies', 'هوديز'], category: ['Fashion', 'أزياء'],
    vimeo: '1102737769', duration: '0:15'
  },
  {
    title: ['After Dark', 'بعد الغروب'], category: ['Portraits', 'بورتريه'],
    photos: ['red', 'el-sett']
  },
  {
    title: ['Wedding I', 'زفاف ١'], category: ['Wedding', 'زفاف'],
    vimeo: '1091535490', duration: '1:40'
  },
  {
    title: ['Topkapi Roof Cafe', 'توبكابي روف كافيه'], category: ['Commercial', 'إعلان'],
    vimeo: '1094565386', duration: '0:30'
  },
  {
    title: ['Wedding III', 'زفاف ٣'], category: ['Wedding', 'زفاف'],
    vimeo: '1166068726', duration: '2:50'
  }
];

const photoDescriptions = {
  'hills-neon': ['Portrait in a leather jacket under neon lights', 'بورتريه بجاكت جلد تحت أضواء النيون'],
  'hills-art': ['Standing among framed pictures at the art exhibition', 'وسط اللوحات في المعرض الفني'],
  'hills-smile': ['A smile in front of the exhibition sign', 'ابتسامة أمام لافتة المعرض'],
  'hills-poster': ['The Hills poster in red and yellow', 'بوستر ذا هيلز بالأحمر والأصفر'],
  serpent: ['A portrait with a black snake in blue and red light', 'بورتريه مع ثعبان أسود بإضاءة زرقاء وحمراء'],
  streetwear: ['Model looking over his shoulder in a black hoodie', 'عارض أزياء يرتدي هودي أسود ويلتفت للخلف'],
  hoodie: ['The printed back of a black hoodie', 'الطباعة على ظهر الهودي الأسود'],
  print: ['Close-up of the white print on the hood', 'تفاصيل الطباعة البيضاء على غطاء الرأس'],
  engaged: ['A couple at their engagement party', 'عروسان في حفل خطوبتهما'],
  rings: ['The couple showing their new rings', 'العروسان يستعرضان الدبل'],
  cake: ['Hands and roses above an engagement cake', 'الورد والدبل فوق تورتة الخطوبة'],
  roses: ['The bride with a bouquet of red roses', 'العروس مع باقة من الورد الأحمر'],
  red: ['A woman in profile lit by deep red light', 'صورة جانبية لفتاة بإضاءة حمراء'],
  'el-sett': ['Portrait next to the El Sett poster', 'بورتريه بجوار بوستر الست']
};

// Relative peaks measured from radio.mp3 for the seek control.
const peaks = [
  23,23,19,21,22,27,82,73,63,69,63,81,87,89,70,97,84,84,84,92,100,97,81,72,70,51,33,44,56,58,45,61,29,39,69,84,
  84,18,70,89,51,30,13,24,71,63,75,86,76,84,86,62,74,92,49,17,40,91,81,14,38,70,32,8,8,79,57,70,93,63,62,71,
  67,69,21,69,79,57,52,82,6,56,85,51,10,32,69,65,82,74,53,18,50,70,32,63,65,62,9,38,54,83,83,57,18,10,10,38,
  49,55,54,77,95,26,65,80,53,60,40,66,43,15,37,55,71,67,74,88,14,12,79,62,68,55,89,44,42,69,84,66,30,16,41,63,
  89,33,24,30,31,29,24,24,23,20,23,21,20,33,23,22,18,21,17,17,19,17,15,16,14,13,9,11,5,4,4,3,2,1,1,1
];
