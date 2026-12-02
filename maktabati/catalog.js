/* فهرس المكتبة: الصفوف والفصلان الدراسيان والمواد والكتب والدروس.
   لإضافة درس: أضفه داخل books['g<الصف>-<المادة>-t<الفصل>'] مع href لصفحته.
   درس بلا href يظهر «قيد الإعداد». */
window.CATALOG = (() => {
  const S = {
    islamic:   { n: 'التربية الإسلامية', c: '#1f7a8c', g: 'إ', i: '<path d="M15.5 3.5a8.5 8.5 0 1 0 5 14.5 7 7 0 0 1-5-14.5z"/><path d="M18 6.5l.8 1.7 1.7.3-1.3 1.2.3 1.8-1.5-.9-1.5.9.3-1.8-1.3-1.2 1.7-.3z"/>' },
    arabic:    { n: 'اللغة العربية', c: '#c2185b', g: 'ض' },
    english:   { n: 'اللغة الإنجليزية', c: '#3b5bdb', g: 'Aa' },
    math:      { n: 'الرياضيات', c: '#e67700', g: '٣+', i: '<path d="M4 7h6M7 4v6M14 7h6M4.5 15.5l5 5M9.5 15.5l-5 5M14 16h6M14 20h6"/>' },
    science:   { n: 'العلوم', c: '#2b8a3e', g: 'ع', i: '<path d="M9 3h6M10 3v6l-5.5 9.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3"/><path d="M7 15h10"/>' },
    identity:  { n: 'الهوية والمواطنة', c: '#a61e4d', g: 'هـ', i: '<path d="M5 21V3.5M5 4h12l-2.5 4L17 12H5"/>' },
    social:    { n: 'الدراسات الاجتماعية', c: '#8f5b2e', g: 'د', i: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9z"/>' },
    life:      { n: 'المهارات الحياتية', c: '#0c8599', g: 'م', i: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/>' },
    it:        { n: 'تقنية المعلومات', c: '#495057', g: '</>', i: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M9.5 8.5L7.5 10l2 1.5M14.5 8.5l2 1.5-2 1.5"/>' },
    pe:        { n: ['التربية البدنية والصحية', 'الرياضة المدرسية'], c: '#d9480f', g: 'ر', i: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5l4.3 3.1-1.6 5H9.3l-1.6-5z"/><path d="M12 3v4.5M21 10.6l-4.7 0M17.5 19.5l-2.8-3.9M6.5 19.5l2.8-3.9M3 10.6h4.7"/>' },
    art:       { n: ['الفنون البصرية', 'الفنون التشكيلية'], c: '#9c36b5', g: 'ف', i: '<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-1.8 0-1.3-1.2-1.7-.4-2.8.9-1.1 3.2-.2 5-1.4A9 9 0 0 0 12 3z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10.5" cy="7" r="1.2"/><circle cx="15.5" cy="8" r="1.2"/>' },
    music:     { n: ['الفنون الموسيقية', 'المهارات الموسيقية'], c: '#5f3dc4', g: '♪', i: '<path d="M9 18V5.5l11-2.5v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>' },
    physics:   { n: 'الفيزياء', c: '#1864ab', g: 'ف', i: '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>' },
    chemistry: { n: 'الكيمياء', c: '#087f5b', g: 'ك', i: '<path d="M6 3h12M7.5 3v14.5A3.5 3.5 0 0 0 11 21h2a3.5 3.5 0 0 0 3.5-3.5V3"/><path d="M7.5 12h9"/><circle cx="11" cy="16" r=".8"/><circle cx="13.5" cy="14.5" r=".8"/>' },
    biology:   { n: 'الأحياء', c: '#5c940d', g: 'أ', i: '<path d="M5 19C5 10 10.5 5 20 4c-1 9.5-6 15-15 15z"/><path d="M5 19l8.5-8.5"/>' },
    earth:     { n: 'علوم الأرض والبيئة', c: '#795548', g: 'ب', i: '<path d="M2.5 20l6.5-11 4.5 7 3-4.5 5 8.5z"/><circle cx="17" cy="5.5" r="2"/>' },
    history:   { n: 'التاريخ', c: '#a0522d', g: 'ت', i: '<path d="M3.5 20.5h17M5.5 17.5h13M7 17.5v-8M12 17.5v-8M17 17.5v-8M4 9.5l8-6 8 6z"/>' },
    geography: { n: 'الجغرافيا', c: '#2f9e44', g: 'ج', i: '<path d="M3 6.5l6-3 6 3 6-3v14l-6 3-6-3-6 3z"/><path d="M9 3.5v14M15 6.5v14"/>' },
    world:     { n: 'العالم من حولي', c: '#1971c2', g: 'ع', i: '<circle cx="12" cy="12" r="9"/><path d="M3.5 9h17M3.5 15h17M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9z"/>' },
    homeland:  { n: 'هذا وطني', c: '#c92a2a', g: 'و', i: '<path d="M5 21V3.5"/><rect x="5" y="4" width="14" height="10" rx="1"/><path d="M9.5 4v10M9.5 7.3H19M9.5 10.7H19"/>' },
  };
  const C1 = ['islamic', 'arabic', 'english', 'math', 'science', 'identity', 'it', 'pe', 'art', 'music'];
  const C2 = ['islamic', 'arabic', 'english', 'math', 'science', 'social', 'life', 'it', 'pe', 'art', 'music'];
  const PB = ['islamic', 'arabic', 'english', 'math', 'physics', 'chemistry', 'biology', 'earth', 'history', 'geography'];
  const NAMES = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر', 'الحادي عشر', 'الثاني عشر'];
  const grades = NAMES.map((name, i) => {
    const g = i + 1;
    const subjects = g <= 4 ? C1 : g <= 10 ? C2 : [...PB, g === 11 ? 'world' : 'homeland'];
    const cycle = g <= 4 ? 'الحلقة الأولى' : g <= 10 ? 'الحلقة الثانية' : 'التعليم ما بعد الأساسي';
    return { g, name: 'الصف ' + name, cycle, subjects };
  });
  const subjectName = (id, g) => { const n = S[id].n; return Array.isArray(n) ? n[g <= 4 ? 0 : 1] : n; };

  const books = {
    'g1-arabic-t1': {
      title: 'أحب لغتي',
      units: [
        { title: 'الجزء الأول – التَّهْيِئَةُ', lessons: [
          { t: 'أَتَعَرَّفُ مَدْرَسَتي', href: 'g1/g1-arabic-school.html', img: 'img/g1/arabic/ar1-p015.jpg', goals: ['أَتَعَرَّفُ أَماكِنَ مَدْرَسَتي.', 'أُمَيِّزُ الصَّوْتَ الأَوَّلَ في الكَلِمَةِ.'] },
          { t: 'أَتَعَرَّفُ صَفّي', href: 'g1/g1-arabic-class.html', img: 'img/g1/arabic/ar1-p023.jpg', goals: ['أَتَعَرَّفُ أَشْياءَ صَفّي.', 'أُحافِظُ عَلى نِظامِ صَفّي وَنَظافَتِهِ.'] },
          { t: 'مِنَ البَيْتِ إِلى المَدْرَسَةِ', href: 'g1/g1-arabic-home.html', img: 'img/g1/arabic/ar1-p031.jpg', goals: ['أُجَهِّزُ حَقيبَتي بِأَدَواتِ المَدْرَسَةِ.', 'أُرَتِّبُ أَحْداثَ صَباحي.'] },
        ] },
        { title: 'المحور الأول: هنا أعيش', lessons: [
          { t: 'حَرْفُ الباءِ (ب)', href: 'g1/g1-arabic-ba.html', img: 'img/g1/arabic/ar1-p046.jpg', goals: ['أَقْرَأُ وَأَكْتُبُ حَرْفَ الباءِ (ب) بِأَشْكالِهِ.', 'أَنْطِقُ حَرْفَ الباءِ بِالحَرَكاتِ القَصيرَةِ وَالطَّويلَةِ.'] },
          { t: 'حَرْفُ اللّامِ (ل)', href: 'g1/g1-arabic-lam.html', img: 'img/g1/arabic/ar1-p056.jpg', goals: ['أَقْرَأُ وَأَكْتُبُ حَرْفَ اللّامِ (ل) بِأَشْكالِهِ.', 'أَنْطِقُ حَرْفَ اللّامِ بِالحَرَكاتِ القَصيرَةِ وَالطَّويلَةِ.'] },
          { t: 'حَرْفُ الميمِ (م)', href: 'g1/g1-arabic-mim.html', img: 'img/g1/arabic/ar1-p066.jpg', goals: ['أَقْرَأُ وَأَكْتُبُ حَرْفَ الميمِ (م) بِأَشْكالِهِ.', 'أَنْطِقُ حَرْفَ الميمِ بِالحَرَكاتِ القَصيرَةِ وَالطَّويلَةِ.'] },
          { t: 'حَرْفُ الرّاءِ (ر)', href: 'g1/g1-arabic-ra.html', img: 'img/g1/arabic/ar1-p076.jpg', goals: ['أَقْرَأُ وَأَكْتُبُ حَرْفَ الرّاءِ (ر) بِأَشْكالِهِ.', 'أَنْطِقُ حَرْفَ الرّاءِ بِالحَرَكاتِ القَصيرَةِ وَالطَّويلَةِ.'] },
          { t: 'المُراجَعَةُ الأولى', href: 'g1/g1-arabic-rev1.html', img: 'img/g1/arabic/ar1-p086.jpg', goals: ['أُراجِعُ الحُروفَ: ب، ل، م، ر.', 'أُكَوِّنُ كَلِماتٍ مِنَ المَقاطِعِ.'] },
        ] },
        { title: 'المحور الثاني: هنا أتعلم', lessons: [
          { t: 'حَرْفُ الدّالِ (د)', href: 'g1/g1-arabic-dal.html', img: 'img/g1/arabic/ar1-p096.jpg', goals: ['أَقْرَأُ وَأَكْتُبُ حَرْفَ الدّالِ (د) بِأَشْكالِهِ.', 'أَنْطِقُ حَرْفَ الدّالِ بِالحَرَكاتِ القَصيرَةِ وَالطَّويلَةِ.'] },
          { t: 'حَرْفُ السّينِ (س)', href: 'g1/g1-arabic-sin.html', img: 'img/g1/arabic/ar1-p108.jpg', goals: ['أَقْرَأُ وَأَكْتُبُ حَرْفَ السّينِ (س) بِأَشْكالِهِ.', 'أَنْطِقُ حَرْفَ السّينِ بِالحَرَكاتِ القَصيرَةِ وَالطَّويلَةِ.'] },
          { t: 'حَرْفُ الكافِ (ك)', href: 'g1/g1-arabic-kaf.html', img: 'img/g1/arabic/ar1-p118.jpg', goals: ['أَقْرَأُ وَأَكْتُبُ حَرْفَ الكافِ (ك) بِأَشْكالِهِ.', 'أَنْطِقُ حَرْفَ الكافِ بِالحَرَكاتِ القَصيرَةِ وَالطَّويلَةِ.'] },
          { t: 'حَرْفُ النّونِ (ن)', href: 'g1/g1-arabic-nun.html', img: 'img/g1/arabic/ar1-p132.jpg', goals: ['أَقْرَأُ وَأَكْتُبُ حَرْفَ النّونِ (ن) بِأَشْكالِهِ.', 'أَنْطِقُ حَرْفَ النّونِ بِالحَرَكاتِ القَصيرَةِ وَالطَّويلَةِ.'] },
          { t: 'المُراجَعَةُ الثّانِيَةُ', href: 'g1/g1-arabic-rev2.html', img: 'img/g1/arabic/ar1-p142.jpg', goals: ['أُراجِعُ الحُروفَ: د، س، ك، ن.', 'أُكَوِّنُ كَلِماتٍ مِنَ المَقاطِعِ.'] },
        ] },
        { title: 'الجزء الثاني – المحور الثالث: أنا نظيف', lessons: [
          { t: 'حَرْفُ الفاءِ (ف)', href: 'g1/g1-arabic-fa.html', img: 'img/g1/arabic/ar2-p018.jpg', goals: ['أَقْرَأُ وَأَكْتُبُ حَرْفَ الفاءِ (ف) بِأَشْكالِهِ.', 'أَنْطِقُ حَرْفَ الفاءِ بِالحَرَكاتِ القَصيرَةِ وَالطَّويلَةِ.'] },
          { t: 'حَرْفُ التّاءِ (ت)', href: 'g1/g1-arabic-ta.html', img: 'img/g1/arabic/ar2-p028.jpg', goals: ['أَقْرَأُ وَأَكْتُبُ حَرْفَ التّاءِ (ت) بِأَشْكالِهِ.', 'أَنْطِقُ حَرْفَ التّاءِ بِالحَرَكاتِ القَصيرَةِ وَالطَّويلَةِ.'] },
          { t: 'حَرْفُ الحاءِ (ح)', href: 'g1/g1-arabic-ha.html', img: 'img/g1/arabic/ar2-p038.jpg', goals: ['أَقْرَأُ وَأَكْتُبُ حَرْفَ الحاءِ (ح) بِأَشْكالِهِ.', 'أَنْطِقُ حَرْفَ الحاءِ بِالحَرَكاتِ القَصيرَةِ وَالطَّويلَةِ.'] },
          { t: 'حَرْفُ القافِ (ق)', href: 'g1/g1-arabic-qaf.html', img: 'img/g1/arabic/ar2-p050.jpg', goals: ['أَقْرَأُ وَأَكْتُبُ حَرْفَ القافِ (ق) بِأَشْكالِهِ.', 'أَنْطِقُ حَرْفَ القافِ بِالحَرَكاتِ القَصيرَةِ وَالطَّويلَةِ.'] },
          { t: 'حَرْفُ الزّايِ (ز)', href: 'g1/g1-arabic-zay.html', img: 'img/g1/arabic/ar2-p062.jpg', goals: ['أَقْرَأُ وَأَكْتُبُ حَرْفَ الزّايِ (ز) بِأَشْكالِهِ.', 'أَنْطِقُ حَرْفَ الزّايِ بِالحَرَكاتِ القَصيرَةِ وَالطَّويلَةِ.'] },
          { t: 'حَرْفُ الطّاءِ (ط)', href: 'g1/g1-arabic-tah.html', img: 'img/g1/arabic/ar2-p074.jpg', goals: ['أَقْرَأُ وَأَكْتُبُ حَرْفَ الطّاءِ (ط) بِأَشْكالِهِ.', 'أَنْطِقُ حَرْفَ الطّاءِ بِالحَرَكاتِ القَصيرَةِ وَالطَّويلَةِ.'] },
          { t: 'المُراجَعَةُ الثّالِثَةُ', href: 'g1/g1-arabic-rev3.html', img: 'img/g1/arabic/ar2-p086.jpg', goals: ['أُراجِعُ الحُروفَ: ف، ت، ح، ق، ز، ط.', 'أُكَوِّنُ كَلِماتٍ مِنَ المَقاطِعِ.'] },
        ] },
        { title: 'المحور الرابع: هذا غذائي', lessons: [
          { t: 'حَرْفُ الهَمْزَةِ (ء)', href: 'g1/g1-arabic-hamza.html', img: 'img/g1/arabic/ar2-p094.jpg', goals: ['أَقْرَأُ وَأَكْتُبُ حَرْفَ الهَمْزَةِ (ء) بِأَشْكالِهِ.', 'أَنْطِقُ حَرْفَ الهَمْزَةِ بِالحَرَكاتِ القَصيرَةِ وَالطَّويلَةِ.'] },
          { t: 'حَرْفُ الجيمِ (ج)', href: 'g1/g1-arabic-jim.html', img: 'img/g1/arabic/ar2-p106.jpg', goals: ['أَقْرَأُ وَأَكْتُبُ حَرْفَ الجيمِ (ج) بِأَشْكالِهِ.', 'أَنْطِقُ حَرْفَ الجيمِ بِالحَرَكاتِ القَصيرَةِ وَالطَّويلَةِ.'] },
          { t: 'حَرْفُ الواوِ (و)', href: 'g1/g1-arabic-waw.html', img: 'img/g1/arabic/ar2-p118.jpg', goals: ['أَقْرَأُ وَأَكْتُبُ حَرْفَ الواوِ (و) بِأَشْكالِهِ.', 'أَنْطِقُ حَرْفَ الواوِ بِالحَرَكاتِ القَصيرَةِ وَالطَّويلَةِ.'] },
          { t: 'حَرْفُ الشّينِ (ش)', href: 'g1/g1-arabic-shin.html', img: 'img/g1/arabic/ar2-p130.jpg', goals: ['أَقْرَأُ وَأَكْتُبُ حَرْفَ الشّينِ (ش) بِأَشْكالِهِ.', 'أَنْطِقُ حَرْفَ الشّينِ بِالحَرَكاتِ القَصيرَةِ وَالطَّويلَةِ.'] },
          { t: 'حَرْفُ العَيْنِ (ع)', href: 'g1/g1-arabic-ain.html', img: 'img/g1/arabic/ar2-p142.jpg', goals: ['أَقْرَأُ وَأَكْتُبُ حَرْفَ العَيْنِ (ع) بِأَشْكالِهِ.', 'أَنْطِقُ حَرْفَ العَيْنِ بِالحَرَكاتِ القَصيرَةِ وَالطَّويلَةِ.'] },
          { t: 'حَرْفُ الظّاءِ (ظ)', href: 'g1/g1-arabic-zah.html', img: 'img/g1/arabic/ar2-p154.jpg', goals: ['أَقْرَأُ وَأَكْتُبُ حَرْفَ الظّاءِ (ظ) بِأَشْكالِهِ.', 'أَنْطِقُ حَرْفَ الظّاءِ بِالحَرَكاتِ القَصيرَةِ وَالطَّويلَةِ.'] },
          { t: 'المُراجَعَةُ الرّابِعَةُ', href: 'g1/g1-arabic-rev4.html', img: 'img/g1/arabic/ar2-p166.jpg', goals: ['أُراجِعُ الحُروفَ: ء، ج، و، ش، ع، ظ.', 'أُكَوِّنُ كَلِماتٍ مِنَ المَقاطِعِ.'] },
        ] },
      ],
    },
    'g1-english-t1': {
      title: 'English',
      units: [
        { title: 'Welcome', lessons: [
          { t: 'Hello!', href: 'g1/g1-english-hello.html', img: 'img/g1/english/en1-p012.jpg', goals: ['say Hello and Hi.', 'say the names of my new friends.'] },
        ] },
        { title: 'Unit 1: Family and friends', lessons: [
          { t: 'Family and friends', href: 'g1/g1-english-family1.html', img: 'img/g1/english/en1-p014.jpg', goals: ['say boy, girl, cat, friend.', 'ask What\'s your name? and answer My name\'s ...'] },
          { t: 'My family', href: 'g1/g1-english-family2.html', img: 'img/g1/english/en1-p016.jpg', goals: ['say dad, mum, brother, sister.', 'ask Who\'s this? and answer This is my ...'] },
        ] },
        { title: 'Unit 2: My school bag', lessons: [
          { t: 'My school bag', href: 'g1/g1-english-bag1.html', img: 'img/g1/english/en1-p022.jpg', goals: ['say pen, eraser, ruler, bag.', 'say I\'ve got a ...'] },
          { t: 'Look after your things', href: 'g1/g1-english-bag2.html', img: 'img/g1/english/en1-p024.jpg', goals: ['say book, crayon, pencil, pencil case.', 'say I haven\'t got a ...'] },
        ] },
        { title: 'Meg\'s Learning Club 1', lessons: [
          { t: 'Numbers and colours', href: 'g1/g1-english-numbers.html', img: 'img/g1/english/en1-p030.jpg', goals: ['count from one to six.', 'say the colours.'] },
        ] },
        { title: 'Unit 3: Our classroom', lessons: [
          { t: 'Our classroom', href: 'g1/g1-english-class1.html', img: 'img/g1/english/en1-p034.jpg', goals: ['say door, teacher, whiteboard, window.', 'ask What\'s this? and answer It\'s a ...'] },
          { t: 'Be tidy', href: 'g1/g1-english-class2.html', img: 'img/g1/english/en1-p036.jpg', goals: ['say chair, desk, floor, wall.', 'say in, on and under.'] },
        ] },
        { title: 'Unit 4: My favourite toy', lessons: [
          { t: 'My favourite toy', href: 'g1/g1-english-toys1.html', img: 'img/g1/english/en1-p042.jpg', goals: ['say ball, car, teddy, robot.', 'ask What colour is it? and answer It\'s ...'] },
          { t: 'Share', href: 'g1/g1-english-toys2.html', img: 'img/g1/english/en1-p044.jpg', goals: ['say yo-yo, doll, plane, train.', 'ask What\'s your favourite toy?'] },
        ] },
        { title: 'Meg\'s Learning Club 2', lessons: [
          { t: 'Shapes', href: 'g1/g1-english-shapes.html', img: 'img/g1/english/en1-p050.jpg', goals: ['say circle, square, triangle, rectangle.', 'count the sides of shapes.'] },
        ] },
      ],
    },
    'g1-it-t1': {
      title: 'تقنية المعلومات',
      units: [
        { title: 'الوحدة ١: حاسوبي', lessons: [
          { t: 'الحاسوب في حياتنا', href: 'g1/g1-it-life.html', img: 'img/g1/it/it1-p018.jpg', goals: ['نَسْتَخْدِمُ الحاسوبَ في المَنْزِلِ وَخارِجَهُ.', 'نَتَفاعَلُ مَعَ الحاسوبِ بِالصَّوْتِ وَاللَّمْسِ وَالحَرَكَةِ.'] },
          { t: 'أجزاء جهاز الحاسوب', href: 'g1/g1-it-parts.html', img: 'img/g1/it/it1-p024.jpg', goals: ['يَتَكَوَّنُ الحاسوبُ مِنَ الشّاشَةِ وَلَوْحَةِ المَفاتيحِ وَالفَأْرَةِ وَوَحْدَةِ النِّظامِ.', 'أَتَّبِعُ إِرْشاداتِ الأَمْنِ وَالسَّلامَةِ.'] },
          { t: 'سطح المكتب', href: 'g1/g1-it-desktop.html', img: 'img/g1/it/it1-p032.jpg', goals: ['أَعْرِفُ أَيْقوناتِ سَطْحِ المَكْتَبِ.', 'أُمَيِّزُ أَنْواعَ المَلَفّاتِ الرَّقْمِيَّةِ: صورَةً وَصَوْتًا وَنَصًّا وَفيديو.'] },
          { t: 'انقر واكتب', href: 'g1/g1-it-click.html', img: 'img/g1/it/it1-p038.jpg', goals: ['أَسْتَخْدِمُ الفَأْرَةَ: النَّقْرَةَ الواحِدَةَ وَالمُزْدَوِجَةَ وَعَجَلَةَ التَّمْريرِ.', 'أَجْلِسُ جِلْسَةً صَحيحَةً أَمامَ الحاسوبِ.'] },
          { t: 'دعنا نتذكر', href: 'g1/g1-it-remember.html', img: 'img/g1/it/it1-p045.jpg', goals: ['أَتَذَكَّرُ أَجْزاءَ الحاسوبِ وَأَجْزاءَ الفَأْرَةِ.', 'أَعْرِفُ مِفْتاحَيِ المَسافَةِ وَالحَذْفِ.'] },
          { t: 'لنطبق معا', href: 'g1/g1-it-apply.html', img: 'img/g1/it/it1-p050.jpg', goals: ['أَسْتَخْدِمُ الفَأْرَةَ وَلَوْحَةَ المَفاتيحِ مَعًا.', 'أَكْتُبُ الأَرْقامَ وَالحُروفَ بِكِلْتا يَدَيَّ.'] },
        ] },
        { title: 'الوحدة ٢: هيا نرسم', lessons: [
          { t: 'مقدمة إلى الرسم الرقمي', href: 'g1/g1-it-digital.html', img: 'img/g1/it/it1-p058.jpg', goals: ['الرَّسْمُ الرَّقْمِيُّ رَسْمٌ بِاسْتِخْدامِ الحاسوبِ.', 'تَتَكَوَّنُ الصّورَةُ مِنْ وَحَداتٍ صَغيرَةٍ اسْمُها البِكْسِلُ.'] },
          { t: 'رسم الأشكال', href: 'g1/g1-it-paint.html', img: 'img/g1/it/it1-p062.jpg', goals: ['أَفْتَحُ تَطْبيقَ الرَّسّامِ وَأَرْسُمُ الأَشْكالَ.', 'أَسْتَخْدِمُ الأَلْوانَ وَأَداةَ التَّعْبِئَةِ وَالمِمْحاةَ.'] },
          { t: 'لنتدرب على الأشكال', href: 'g1/g1-it-shapes.html', img: 'img/g1/it/it1-p069.jpg', goals: ['أُطابِقُ أَدَواتِ الرَّسْمِ بِوَظائِفِها.', 'أَرْسُمُ الأَشْكالَ وَأُلَوِّنُها.'] },
          { t: 'دمج الأشكال', href: 'g1/g1-it-combine.html', img: 'img/g1/it/it1-p072.jpg', goals: ['أَدْمُجُ الأَشْكالَ لِأَرْسُمَ صورَةً.', 'أُغَيِّرُ لَوْنَ الحُدودِ وَحَجْمَها.'] },
          { t: 'لنتدرب على دمج الأشكال', href: 'g1/g1-it-practice.html', img: 'img/g1/it/it1-p076.jpg', goals: ['أَدْمُجُ الأَشْكالَ لِأَرْسُمَ سَيّارَةً وَوَجْهًا.'] },
          { t: 'الرسم الحر', href: 'g1/g1-it-free.html', img: 'img/g1/it/it1-p079.jpg', goals: ['أَرْسُمُ رَسْمًا حُرًّا بِالفُرْشاةِ.', 'أَحْفَظُ رَسْمي وَأَفْتَحُهُ مَرَّةً أُخْرى.'] },
        ] },
        { title: 'الوحدة ٣: لنتصفح', lessons: [
          { t: 'الإنترنت', href: 'g1/g1-it-internet.html', img: 'img/g1/it/it1-p088.jpg', goals: ['الإِنْتَرْنِتُ يَصِلُ الحَواسيبَ في العالَمِ بِبَعْضِها.', 'أَتَّبِعُ قَواعِدَ السَّلامَةِ عَلى الإِنْتَرْنِتِ.'] },
          { t: 'استمتع', href: 'g1/g1-it-browse.html', img: 'img/g1/it/it1-p096.jpg', goals: ['أَفْتَحُ مُتَصَفِّحَ الإِنْتَرْنِتِ وَأَزورُ مَوْقِعَ ويبٍ.'] },
          { t: 'تواصل', href: 'g1/g1-it-email.html', img: 'img/g1/it/it1-p100.jpg', goals: ['أَتَواصَلُ مَعَ أَصْدِقائي عَبْرَ البَريدِ الإِلِكْتْرونِيِّ.', 'أُرْسِلُ المَلَفّاتِ الرَّقْمِيَّةَ: صورَةً وَنَصًّا وَصَوْتًا وَفيديو.'] },
          { t: 'ابحث', href: 'g1/g1-it-search.html', img: 'img/g1/it/it1-p105.jpg', goals: ['أَسْتَخْدِمُ مُحَرِّكَ البَحْثِ لِأَجِدَ المَعْلوماتِ.', 'أَبْحَثُ عَنِ الحَيَواناتِ البَرِّيَّةِ في سَلْطَنَةِ عُمانَ.'] },
        ] },
      ],
    },
    'g1-identity-t1': {
      title: 'الهوية والمواطنة',
      units: [
        { title: 'تمهيد', lessons: [
          { t: 'أحب وطني والشخصيات', href: 'g1/g1-identity-watani.html', img: 'img/g1/identity/idn-p019.jpg', goals: ['أُحِبُّ وَطَني سَلْطَنَةَ عُمانَ.', 'أَعْرِفُ شَخْصِيّاتِ الكِتابِ: ناصِرًا وَشَمْساءَ.'] },
        ] },
        { title: 'الوحدة الأولى: ذاتي المميزة', lessons: [
          { t: 'من أنا؟', href: 'g1/g1-identity-whoami.html', img: 'img/g1/identity/idn-p026.jpg', goals: ['أُعَبِّرُ عَنْ ذاتي: اسْمي وَعُمْري وَوَطَني وَهِوايَتي.', 'لِكُلٍّ مِنّا أَشْياءُ يُحِبُّها.'] },
          { t: 'أنا مميز', href: 'g1/g1-identity-special.html', img: 'img/g1/identity/idn-p033.jpg', goals: ['أَتَشابَهُ مَعَ الآخَرينَ في أَشْياءَ، وَأَخْتَلِفُ عَنْهُمْ في أَشْياءَ.', 'أَنا مُمَيَّزٌ، وَأَتَقَبَّلُ الآخَرَ الَّذي يَخْتَلِفُ عَنّي.'] },
          { t: 'أعبر عن مشاعري', href: 'g1/g1-identity-feelings.html', img: 'img/g1/identity/idn-p036.jpg', goals: ['أُمَيِّزُ بَيْنَ المَشاعِرِ: السَّعادَةِ وَالغَضَبِ وَالحُزْنِ وَالخَوْفِ.', 'أُعَبِّرُ عَنْ مَشاعِري بِطَريقَةٍ صَحيحَةٍ.'] },
          { t: 'أتعامل مع مشاعري', href: 'g1/g1-identity-cope.html', img: 'img/g1/identity/idn-p039.jpg', goals: ['أَتَعامَلُ مَعَ مَشاعِري بِطَريقَةٍ مُناسِبَةٍ.', 'عِنْدَما أَغْضَبُ آخُذُ نَفَسًا عَميقًا وَأَعُدُّ حَتّى خَمْسَةٍ.'] },
        ] },
        { title: 'الوحدة الثانية: عائلتي السعيدة', lessons: [
          { t: 'أسرتي', href: 'g1/g1-identity-family.html', img: 'img/g1/identity/idn-p054.jpg', goals: ['أَتَعَرَّفُ أَفْرادَ أُسْرَتي وَما يُحِبّونَهُ.', 'أُحِبُّ أُسْرَتي وَأَحْتَرِمُ أَفْرادَها.'] },
          { t: 'أقربائي', href: 'g1/g1-identity-relatives.html', img: 'img/g1/identity/idn-p058.jpg', goals: ['أَعْرِفُ أَقْرِبائي: جَدّي وَجَدَّتي وَعَمّي وَعَمَّتي وَخالي وَخالَتي.', 'العَمُّ أَخو الأَبِ، وَالخالُ أَخو الأُمِّ.'] },
          { t: 'شجرة عائلتي', href: 'g1/g1-identity-tree.html', img: 'img/g1/identity/idn-p062.jpg', goals: ['أُكْمِلُ شَجَرَةَ العائِلَةِ.', 'أَعْتَزُّ بِعائِلَتي وَأَقْرِبائي.'] },
        ] },
        { title: 'الوحدة الثالثة: حينا المتكامل', lessons: [
          { t: 'الحي الذي أعيش فيه', href: 'g1/g1-identity-hay.html', img: 'img/g1/identity/idn-p070.jpg', goals: ['أَعْرِفُ مُكَوِّناتِ الحَيِّ: المَسْجِدَ وَالمَدْرَسَةَ وَالبَقّالَةَ وَالحَديقَةَ.', 'أَسْتَخْدِمُ الاتِّجاهاتِ: أَمامَ، خَلْفَ، يَمينٌ، يَسارٌ.'] },
          { t: 'الخدمات في حينا', href: 'g1/g1-identity-services.html', img: 'img/g1/identity/idn-p074.jpg', goals: ['يُقَدِّمُ كُلُّ مُكَوِّنٍ في الحَيِّ خِدْمَةً لَنا.', 'أُحافِظُ عَلى مُكَوِّناتِ حَيّي.'] },
          { t: 'الحي الذي أريد', href: 'g1/g1-identity-future.html', img: 'img/g1/identity/idn-p078.jpg', goals: ['أَتَخَيَّلُ الحَيَّ الَّذي أُريدُهُ في المُسْتَقْبَلِ.', 'أُحِبُّ حَيّي وَأُساهِمُ في تَطْويرِهِ.'] },
        ] },
      ],
    },
    'g1-math-t1': {
      title: 'الرياضيات',
      units: [
        { title: 'الوحدة الأولى (أ): الأعداد', lessons: [
          { t: 'الأعداد حتى عشرة', href: 'g1/g1-math-count10.html', img: 'img/g1/math/m1-p05.jpg', goals: ['أَعُدُّ الأَشْياءَ حَتّى ١٠.', 'أَقْرَأُ الأَعْدادَ مِنْ ١ إِلى ١٠ وَأُرَتِّبُها.'] },
          { t: 'تكوين العدد ١٠ والأخذ من عشرة', href: 'g1/g1-math-make10.html', img: 'img/g1/math/m1-p07.jpg', goals: ['أُكَوِّنُ العَدَدَ ١٠ مِنْ عَدَدَيْنِ.', 'أَعْرِفُ كَمْ يَبْقى عِنْدَما آخُذُ مِنْ عَشَرَةٍ.'] },
          { t: 'الضعف', href: 'g1/g1-math-double.html', img: 'img/g1/math/m1-p09.jpg', goals: ['ضِعْفُ العَدَدِ هُوَ العَدَدُ مَجْموعًا مَعَ نَفْسِهِ.', 'ضِعْفُ ٢ هُوَ ٤، وَضِعْفُ ٥ هُوَ ١٠.'] },
          { t: 'أزواج الأعداد', href: 'g1/g1-math-bonds.html', img: 'img/g1/math/m1-p12.jpg', goals: ['زَوْجا العَدَدِ عَدَدانِ مَجْموعُهُما يُساوي العَدَدَ.', 'أَزْواجُ العَدَدِ ٧: ٦ وَ١، ٥ وَ٢، ٤ وَ٣.'] },
          { t: 'أعداد أكثر من عشرة ولوحة المائة', href: 'g1/g1-math-teens.html', img: 'img/g1/math/m1-p13.jpg', goals: ['الأَعْدادُ مِنْ ١١ إِلى ٢٠ تَتَكَوَّنُ مِنْ عَشَرَةٍ وَآحادٍ.', 'في لَوْحَةِ المِائَةِ أَنْماطٌ مِثْلُ: ١٠، ٢٠، ٣٠.'] },
          { t: 'التقدير والعد', href: 'g1/g1-math-estimate.html', img: 'img/g1/math/m1-p14.jpg', goals: ['أُخَمِّنُ عَدَدَ الأَشْياءِ ثُمَّ أَعُدُّها.', 'التَّخْمينُ الجَيِّدُ يَكونُ قَريبًا مِنَ العَدَدِ الصَّحيحِ.'] },
        ] },
        { title: 'الوحدة الأولى (ب): الأشكال', lessons: [
          { t: 'ما الشكل؟', href: 'g1/g1-math-shapes.html', img: 'img/g1/math/m1-p16.jpg', goals: ['أُسَمّي الدّائِرَةَ وَالمُرَبَّعَ وَالمُسْتَطيلَ وَالمُثَلَّثَ.', 'أَعُدُّ أَضْلاعَ الأَشْكالِ.'] },
          { t: 'المجسمات', href: 'g1/g1-math-solids.html', img: 'img/g1/math/m1-p18.jpg', goals: ['أُسَمّي المُجَسَّماتِ: المُكَعَّبَ وَالكُرَةَ وَالمَخْروطَ وَالهَرَمَ وَالمَنْشورَ.', 'أَصْنَعُ المُجَسَّماتِ مِنَ الأَشْكالِ.'] },
          { t: 'ما التالي؟ الأنماط والتماثل', href: 'g1/g1-math-patterns.html', img: 'img/g1/math/m1-p19.jpg', goals: ['النَّمَطُ شَيْءٌ يَتَكَرَّرُ بِتَرْتيبٍ ثابِتٍ.', 'الشَّكْلُ المُتَماثِلُ نِصْفاهُ مُتَطابِقانِ.'] },
        ] },
        { title: 'الوحدة الأولى (ج): القياس', lessons: [
          { t: 'الطول', href: 'g1/g1-math-length.html', img: 'img/g1/math/m1-p11.jpg', goals: ['أُقارِنُ بَيْنَ الأَطْوالِ: أَطْوَلُ مِنْ، أَقْصَرُ مِنْ.', 'أَقيسُ الطّولَ بِالأَقْلامِ أَوِ المُكَعَّباتِ.'] },
          { t: 'السعة', href: 'g1/g1-math-capacity.html', img: 'img/g1/math/m1-p23.jpg', goals: ['السَّعَةُ هِيَ ما يَتَّسِعُ لَهُ الوِعاءُ.', 'أُرَتِّبُ الأَوْعِيَةَ مِنَ الأَقَلِّ إِلى الأَكْثَرِ سَعَةً.'] },
          { t: 'مطعم المدرسة والوقت', href: 'g1/g1-math-time.html', img: 'img/g1/math/m1-p27.jpg', goals: ['أَقْرَأُ السّاعَةَ عِنْدَما يَكونُ العَقْرَبُ الكَبيرُ عَلى ١٢.', 'أَعْرِفُ أَوْقاتَ اليَوْمِ: الصَّباحَ وَالظُّهْرَ.'] },
          { t: 'الأخف والأثقل', href: 'g1/g1-math-mass.html', img: 'img/g1/math/m1-p29.jpg', goals: ['أَسْتَخْدِمُ المِيزانَ ذا الكِفَّتَيْنِ لِلْمُقارَنَةِ.', 'الكِفَّةُ النّازِلَةُ فيها الشَّيْءُ الأَثْقَلُ.'] },
        ] },
        { title: 'الوحدة الثانية: الأعداد', lessons: [
          { t: 'الأعداد الزوجية والفردية', href: 'g1/g1-math-evenodd.html', img: 'img/g1/math/m1-p32.jpg', goals: ['الأَعْدادُ الزَّوْجِيَّةُ: ٢، ٤، ٦، ٨، ١٠.', 'الأَعْدادُ الفَرْدِيَّةُ: ١، ٣، ٥، ٧، ٩.'] },
          { t: 'الأعداد بالترتيب', href: 'g1/g1-math-ordinal.html', img: 'img/g1/math/m1-p35.jpg', goals: ['أَسْتَخْدِمُ الأَعْدادَ التَّرْتيبِيَّةَ: الأَوَّلَ، الثّانِيَ، الثّالِثَ.', 'أُكْمِلُ النَّمَطَ لِأَعْرِفَ لَوْنَ الكُرَةِ.'] },
          { t: 'بين والجمع', href: 'g1/g1-math-add3.html', img: 'img/g1/math/m1-p37.jpg', goals: ['أَجِدُ العَدَدَ الَّذي يَقَعُ بَيْنَ عَدَدَيْنِ.', 'أَجْمَعُ ثَلاثَةَ أَعْدادٍ مُسْتَعينًا بِأَزْواجِ العَدَدِ ١٠.'] },
          { t: 'خط الأعداد', href: 'g1/g1-math-numline.html', img: 'img/g1/math/m1-p41.jpg', goals: ['أَسْتَخْدِمُ خَطَّ الأَعْدادِ لِأَجِدَ الفَرْقَ.', 'أَقْفِزُ إِلى الأَمامِ لِلْجَمْعِ، وَإِلى الخَلْفِ لِلطَّرْحِ.'] },
          { t: 'كومة صناديق الأحذية', href: 'g1/g1-math-shoes.html', img: 'img/g1/math/m1-p43.jpg', goals: ['أُرَتِّبُ الأَعْدادَ مِنَ الأَصْغَرِ إِلى الأَكْبَرِ.', 'أُقارِنُ بَيْنَ عَدَدَيْنِ لِأَعْرِفَ الأَكْبَرَ.'] },
          { t: 'النقود', href: 'g1/g1-math-money.html', img: 'img/g1/math/m1-p44.jpg', goals: ['أَعْرِفُ الأَوْراقَ النَّقْدِيَّةَ: ١ وَ٥ وَ١٠ رِيالاتٍ.', 'أَجْمَعُ النُّقودَ لِأَعْرِفَ المَجْموعَ.'] },
        ] },
      ],
    },
    'g1-science-t1': {
      title: 'العلوم',
      units: [
        { title: 'الوحدة الأولى: الكائنات الحية', lessons: [
          { t: 'النَّباتاتُ وَالْحَيَواناتُ كائِناتٌ حَيَّةٌ', href: 'g1/g1-science-living.html', img: 'img/g1/science/sl-tree.jpg', goals: ['أُمَيِّزُ الْكائِناتِ الْحَيَّةَ مِنَ الأَشْياءِ غَيْرِ الْحَيَّةِ', 'أَبْحَثُ عَنْ كائِناتٍ حَيَّةٍ حَوْلي'] },
          { t: 'الْبيئاتُ الْمَحَلِّيَّةُ', href: 'g1/g1-science-habitats.html', img: 'img/g1/science/sh-scene.jpg', goals: ['أَعْرِفُ أَنَّ لِكُلِّ كائِنٍ حَيٍّ بيئَةً يَعيشُ فيها', 'أَعْرِفُ ما تُوَفِّرُهُ الْبيئَةُ: الْمَسْكَنَ وَالطَّعامَ وَالْماءَ'] },
          { t: 'صَغيرُ الإِنْسانِ وَصَغيرُ الْحَيَوانِ', href: 'g1/g1-science-young.html', img: 'img/g1/science/sy-fox.jpg', goals: ['أَعْرِفُ أَنَّ الإِنْسانَ وَالْحَيَوانَ يُنْجِبانِ صِغارًا', 'أَرْبِطُ بَيْنَ الْحَيَوانِ وَصَغيرِهِ'] },
          { t: 'الطَّعامُ وَالشَّرابُ الصِّحِّيُّ', href: 'g1/g1-science-food.html', img: 'img/g1/science/sf-lunch.jpg', goals: ['أُمَيِّزُ الطَّعامَ الصِّحِّيَّ مِنْ غَيْرِ الصِّحِّيِّ', 'أَشْرَبُ الْكَثيرَ مِنَ الْماءِ'] },
          { t: 'تَحَقَّقْ مِنْ تَقَدُّمِكَ', href: 'g1/g1-science-check1.html', img: 'img/g1/science/c1-lib.jpg', goals: ['أُراجِعُ ما تَعَلَّمْتُهُ في الْوَحْدَةِ الأولى'] },
        ] },
        { title: 'الوحدة الثانية: النباتات', lessons: [
          { t: 'أَجْزاءُ النَّباتِ', href: 'g1/g1-science-parts.html', img: 'img/g1/science/sp-plant.jpg', goals: ['أُسَمّي أَجْزاءَ النَّباتِ', 'أَعْرِفُ عَمَلَ كُلِّ جُزْءٍ'] },
          { t: 'زِراعَةُ الْبُذورِ', href: 'g1/g1-science-seeds.html', img: 'img/g1/science/ss-sprout.jpg', goals: ['أُرَتِّبُ مَراحِلَ نُمُوِّ الْبِذْرَةِ', 'أَعْرِفُ أَنَّ الْبُذورَ تَحْتاجُ إِلى الْماءِ'] },
          { t: 'النَّباتُ وَالضَّوْءُ', href: 'g1/g1-science-light.html', img: 'img/g1/science/sg-sun.jpg', goals: ['أَعْرِفُ أَنَّ النَّباتاتِ تَحْتاجُ إِلى الضَّوْءِ', 'أُجَرِّبُ لِأَكْتَشِفَ'] },
          { t: 'تَحَقَّقْ مِنْ تَقَدُّمِكَ', href: 'g1/g1-science-check2.html', img: 'img/g1/science/c2-fatima.jpg', goals: ['أُراجِعُ ما تَعَلَّمْتُهُ في الْوَحْدَةِ الثّانِيَةِ'] },
        ] },
        { title: 'الوحدة الثالثة: نحن', lessons: [
          { t: 'نَحْنُ مُتَشابِهونَ', href: 'g1/g1-science-alike.html', img: 'img/g1/science/sa-kids.jpg', goals: ['أُلاحِظُ أَوْجُهَ التَّشابُهِ بَيْني وَبَيْنَ أَصْدِقائي'] },
          { t: 'نَحْنُ مُخْتَلِفونَ', href: 'g1/g1-science-differ.html', img: 'img/g1/science/sd-class.jpg', goals: ['أُلاحِظُ الاخْتِلافاتِ بَيْنَنا', 'أُصَنِّفُ زُمَلائي في مَجْموعاتٍ'] },
          { t: 'أَجْسامُنا', href: 'g1/g1-science-body.html', img: 'img/g1/science/sb-body.jpg', goals: ['أُسَمّي الأَجْزاءَ الرَّئيسِيَّةَ في الْجِسْمِ', 'أَعُدُّ أَجْزاءَ جِسْمي'] },
          { t: 'حَواسُّنا الرّائِعَةُ', href: 'g1/g1-science-senses.html', img: 'img/g1/science/sn-game.jpg', goals: ['أَعْرِفُ حَواسّي الْخَمْسَ', 'أَرْبِطُ كُلَّ حاسَّةٍ بِعُضْوِها'] },
          { t: 'تَحَقَّقْ مِنْ تَقَدُّمِكَ', href: 'g1/g1-science-check3.html', img: 'img/g1/science/c3-swing.jpg', goals: ['أُراجِعُ ما تَعَلَّمْتُهُ في الْوَحْدَةِ الثّالِثَةِ'] },
        ] },
      ],
    },
    'g1-islamic-t1': {
      title: 'ديني حياتي',
      units: [
        { title: 'الوحدة الأولى', lessons: [
          { t: 'سورة الفاتحة', href: 'g1/g1-islamic-fatiha.html', img: 'img/g1/islamic/f-road.jpg',
            goals: ['أَتْلو سورَةَ الْفاتِحَةِ وَأَسْتَمِعُ إِلى تِلاوَتِها', 'أَعْرِفُ مَعانِيَ كَلِماتِها بِالصُّوَرِ', 'أَحْمَدُ اللَّهَ وَأَسْتَعينُ بِهِ'] },
          { t: 'أنا مسلم نظيف', href: 'g1/g1-islamic-clean.html', img: 'img/g1/islamic/c-bus.jpg',
            goals: ['أَحْفَظُ حَديثَ: «اسْتاكُوا وَتَنَظَّفُوا»', 'أَتَعَرَّفُ أَدَواتِ النَّظافَةِ الشَّخْصِيَّةِ', 'أُنَظِّفُ أَسْناني كُلَّ يَوْمٍ'] },
          { t: 'آداب العطاس', href: 'g1/g1-islamic-sneeze.html', img: 'img/g1/islamic/s-advice.jpg',
            goals: ['أُغَطّي فَمي وَأَنْفي عِنْدَ الْعُطاسِ', 'أَقولُ: الْحَمْدُ لِلَّهِ، وَأَرُدُّ التَّشْميتَ', 'أَحْتاطُ عِنْدَ الإِصابَةِ بِالزُّكامِ'] },
          { t: 'مَوْلِدُ الصّادِقِ الأَمينِ ﷺ', href: 'g1/g1-islamic-mawlid.html', img: 'img/g1/islamic/m-makkah.jpg', goals: ['أَعْرِفُ مَكانَ مَوْلِدِ الرَّسولِ ﷺ وَزَمانَهُ', 'أَتَعَرَّفُ قِصَّةَ عامِ الْفيلِ', 'أُحِبُّ الرَّسولَ ﷺ وَأُصَلّي عَلَيْهِ'] }, { t: 'النَّجاساتُ', href: 'g1/g1-islamic-najasat.html', img: 'img/g1/islamic/n-circle.jpg', goals: ['أُعَدِّدُ بَعْضَ أَنْواعِ النَّجاساتِ', 'أَكْتَشِفُ النَّجاساتِ مِنْ حَوْلي', 'أَتَجَنَّبُ النَّجاساتِ لِأَكونَ طاهِرًا'] }, { t: 'شُكْرًا يا رَبِّ', href: 'g1/g1-islamic-shukr.html', img: 'img/g1/islamic/s2-family.jpg', goals: ['أَشْكُرُ اللَّهَ عَلى نِعَمِهِ بِالْقَوْلِ وَالْفِعْلِ', 'أَصِلُ بَيْنَ النِّعْمَةِ وَشُكْرِها', 'أَحْفَظُ ذِكْرَ الاسْتيقاظِ مِنَ النَّوْمِ'] },
        ] },
        { title: 'الوحدة الثانية', lessons: [
          { t: 'أُحِبُّ اللَّهَ رَبّي', href: 'g1/g1-islamic-uhibbu.html', img: 'img/g1/islamic/h-feed.jpg', goals: ['أَعْرِفُ أَنَّ اللَّهَ رَبّي يَحْفَظُني وَيَرْزُقُني', 'أَسْتَمِعُ إِلى آياتٍ مِنْ سورَةِ الشُّعَراءِ', 'أُحِبُّ اللَّهَ تَعالى رَبّي'] }, { t: 'سُورَةُ النّاسِ', href: 'g1/g1-islamic-nas.html', img: 'img/g1/islamic/na-mushaf.jpg', goals: ['أَتْلو سورَةَ النّاسِ وَأَسْتَمِعُ إِلى تِلاوَتِها', 'أَسْتَعيذُ بِاللَّهِ مِنَ الشَّرِّ', 'أَقولُ لا لِمَنْ يَدْعوني إِلى الشَّرِّ'] }, { t: 'أَحَقُّ النّاسِ', href: 'g1/g1-islamic-ahaqq.html', img: 'img/g1/islamic/a-p2.jpg', goals: ['أَحْفَظُ حَديثَ: مَنْ أَحَقُّ النّاسِ بِحُسْنِ صَحابَتي', 'أَبَرُّ أُمّي وَأَبي', 'أَخْتارُ اللَّفْظَ الْمُناسِبَ مَعَ والِدَيَّ'] },
          { t: 'أُطيعُ أُمّي وَأَبي', href: 'g1/g1-islamic-atee.html', img: 'img/g1/islamic/t-p4.jpg', goals: ['أَعْرِفُ أَنَّ طاعَةَ الْوالِدَيْنِ مِنْ طاعَةِ اللَّهِ', 'أَعْتَذِرُ إِذا أَخْطَأْتُ', 'أُساعِدُ والِدَيَّ'] }, { t: 'طَهارَتي عُنْواني', href: 'g1/g1-islamic-tahara.html', img: 'img/g1/islamic/th-p1.jpg', goals: ['أُطَهِّرُ ثَوْبي وَمَكانَ صَلاتي', 'أَتْلو: وَثِيابَكَ فَطَهِّرْ', 'أُحافِظُ عَلى نَظافَةِ الْمَسْجِدِ'] }, { t: 'رَسولي مُحَمَّدٌ ﷺ', href: 'g1/g1-islamic-rasul.html', img: 'img/g1/islamic/r-nasab.jpg', goals: ['أَذْكُرُ نَسَبَ الرَّسولِ ﷺ', 'أَعْرِفُ أَبا الرَّسولِ ﷺ وَأُمَّهُ وَجَدَّهُ وَقَبيلَتَهُ', 'أُصَلّي عَلى الرَّسولِ ﷺ عِنْدَ ذِكْرِهِ'] },
        ] },
      ],
    },
  };

  /* كتب الوزارة الأصلية (تُعرض صفحاتها من مكتبة المناهج العمانية) */
  const MOE = 'https://ict.moe.gov.om/book/PDF/';
  const scans = {
    'g1-islamic-t1': [['dini_hiati_cls1_p1_f1', 'ديني حياتي – الجزء الأول (الكتاب الأصلي)', 92]],
    'g1-arabic-t1': [['cls1_Arabic_F1P1', 'أحب لغتي – الجزء الأول', 152], ['cls1_Arabic_F1P2', 'أحب لغتي – الجزء الثاني', 176]],
    'g1-english-t1': [['cls1_Class_book_1A', 'Team Together – Class Book 1A', 78], ['cls1_Activity_Book_A1', 'Team Together – Activity Book 1A', 46], ['cls1_Sounds_And_Spelling_book_A1', 'Sounds and Spelling 1A', 96]],
    'g1-math-t1': [['cls1_Math_Tahia_p1', 'الرياضيات – كتاب التهيئة', 92], ['Math Telmith class1 p1', 'الرياضيات – كتاب التلميذ', 62], ['Math nashat class1 p1', 'الرياضيات – كتاب النشاط', 78]],
    'g1-science-t1': [['ScienceTahia class1 p1', 'العلوم – كتاب التلميذ', 54], ['Science Nashat class1 p1', 'العلوم – كتاب النشاط', 98]],
    'g1-identity-t1': [['cls1_Identity_Citizenship_P1', 'الهوية والمواطنة', 90]],
    'g1-it-t1': [['cls1_IT_p1', 'عالمي الرقمي', 115]],
  };
  const scanList = key => (scans[key] || []).map(([id, t, n]) => ({ id, t, n, g: +key.match(/^g(\d+)/)[1], base: MOE + key.match(/^g(\d+)/)[1] + '/' + encodeURIComponent(id) + '/', key }));
  const scanById = id => { for (const k in scans) { const f = scanList(k).find(b => b.id === id); if (f) return f; } return null; };
  const cover = key => { const L = scanList(key); if (!L.length) return ''; const m = L.find(b => !/نشاط|تهيئة|Activity|Sounds/.test(b.t)) || L[0]; return m.base + 'files/mobile/1.jpg'; };
  const TERMS = ['الفصل الدراسي الأول', 'الفصل الدراسي الثاني'];
  const icon = (id, cls = '') => S[id].i ? `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${S[id].i}</svg>` : `<span class="${cls} tx" aria-hidden="true">${S[id].g}</span>`;
  const ready = () => Object.entries(books).flatMap(([k, b]) => { const [, g, s, t] = k.match(/^g(\d+)-([a-z]+)-t(\d)$/); return b.units.flatMap(u => u.lessons).filter(l => l.href).map(l => ({ ...l, g: +g, s, term: +t, book: b.title })); });
  return { S, grades, subjectName, books, TERMS, icon, ready, scans, scanList, scanById, cover };
})();
