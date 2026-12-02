/**
 * سجل جميع مساحات الصور في الموقع.
 * لاستبدال أي صورة: ضع ملف الصورة في public/images/ ثم اكتب مساره في src.
 * لا تحتاج لتعديل أي مكوّن آخر.
 *
 * مثال:
 *   hero: { ... images.hero, src: '/images/hero.jpg' }
 *
 * ملاحظة: المقاسات الواردة هي توصيات للتصوير/الاقتصاص، وليست قيودًا تقنية.
 */
export const images = {
  hero: {
    src: null,
    file: 'hero.jpg',
    size: '1200x1400',
    ratio: '6/7',
    icon: 'GraduationCap',
    caption: 'صورة: طالب يذاكر مع معلمه على تابلت',
    alt: 'طالب يذاكر مع معلمه على تابلت في جلسة متابعة دراسية',
    where: 'الصفحة الرئيسية — الهيرو',
  },
  whyUs: {
    src: null,
    file: 'why-us.jpg',
    size: '1000x1200',
    ratio: '5/6',
    icon: 'BookOpen',
    caption: 'صورة: معلمة تساعد طالبة في حل واجبها',
    alt: 'معلمة تساعد طالبة في حل واجبها على طاولة دراسة',
    where: 'الصفحة الرئيسية — لماذا بيرفكت',
  },
  'blog-choose-private-tutor': {
    src: null,
    file: 'blog-choose-private-tutor.jpg',
    size: '1200x800',
    ratio: '3/2',
    icon: 'Users',
    caption: 'صورة: ولي أمر يناقش خطة دراسية مع معلمة',
    alt: 'ولي أمر يناقش خطة دراسية مع معلمة',
    where: 'المدونة — مقال اختيار المدرس',
  },
  'blog-learning-difficulties-signs': {
    src: null,
    file: 'blog-learning-difficulties-signs.jpg',
    size: '1200x800',
    ratio: '3/2',
    icon: 'Brain',
    caption: 'صورة: طفل يكتب في دفتره بمساعدة معلمته',
    alt: 'طفل يكتب في دفتره بمساعدة معلمته',
    where: 'المدونة — مقال صعوبات التعلم',
  },
  'blog-school-curricula': {
    src: null,
    file: 'blog-school-curricula.jpg',
    size: '1200x800',
    ratio: '3/2',
    icon: 'BookOpenCheck',
    caption: 'صورة: كتب ومناهج دراسية مختلفة',
    alt: 'مجموعة من الكتب والمناهج الدراسية على مكتب',
    where: 'المدونة — مقال المناهج',
  },
  'blog-reading-writing-foundation': {
    src: null,
    file: 'blog-reading-writing-foundation.jpg',
    size: '1200x800',
    ratio: '3/2',
    icon: 'PenLine',
    caption: 'صورة: طفل يقرأ كتابًا مع والدته',
    alt: 'طفل يقرأ كتابًا مع والدته في المنزل',
    where: 'المدونة — مقال تأسيس القراءة والكتابة',
  },
}

export function getImage(key) {
  return images[key] ?? null
}

export default images
