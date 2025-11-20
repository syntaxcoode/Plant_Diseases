const DISEASES = [
  {
    id: 'd1',
    name: 'البياض الدقيقي (Powdery Mildew)',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Rose_Powdery_Mildew.jpg/500px-Rose_Powdery_Mildew.jpg?20140308192917',
    symptoms: ['بقع بيضاء على الأوراق', 'ضعف نمو النبات', 'تساقط الأوراق'],
    causes: ['رطوبة عالية', 'تهوية ضعيفة'],
    treatment: ['تقليم الأجزاء المصابة', 'استخدام مبيدات فطرية']
  },
  {
    id: 'd2',
    name: 'العفن الرمادي (Botrytis)',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Botrytis_cinerea_179936706.jpg/500px-Botrytis_cinerea_179936706.jpg?20220331060626',
    symptoms: ['بقع بنية رمادية', 'تعفن الأجزاء المصابة'],
    causes: ['رطوبة عالية', 'تهوية ضعيفة'],
    treatment: ['إزالة الأجزاء المصابة', 'مبيدات فطرية']
  },
  {
    id: 'd3',
    name: 'ذبول الجذور (Root Rot)',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Phytophthora_infestans_potato.jpg/960px-Phytophthora_infestans_potato.jpg?20160811173642',
    symptoms: ['ذبول الأوراق', 'اصفرار النبات', 'جذور طرية'],
    causes: ['ري زائد', 'تربة سيئة الصرف'],
    treatment: ['تقليل الري', 'زراعة في تربة جيدة التصريف']
  },
  {
    id: 'd4',
    name: 'السوس الأبيض (Whitefly)',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Weisse-Fliege.jpg/250px-Weisse-Fliege.jpg',
    symptoms: ['اصفرار الأوراق', 'حشرات صغيرة بيضاء على النبات'],
    causes: ['نقل من نباتات مصابة', 'بيئة حارة ورطبة'],
    treatment: ['مبيدات حشرية', 'مكافحة يدوية']
  },
  {
    id: 'd5',
    name: 'الصدأ (Rust)',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Puccinia_sessilis_0521.jpg/250px-Puccinia_sessilis_0521.jpg',
    symptoms: ['بقع برتقالية على الأوراق', 'ضعف نمو النبات'],
    causes: ['رطوبة عالية', 'نقل العدوى من نباتات مصابة'],
    treatment: ['إزالة الأجزاء المصابة', 'مبيدات فطرية']
  },
  
];
