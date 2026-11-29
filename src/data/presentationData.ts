export type TextDirection = 'rtl' | 'ltr';

export interface StudentMember {
  number: number;
  name: string;
  code: string;
}

export interface TocChapter {
  chapterTitle: string;
  items: { label: string; page: string }[];
}

export interface InputFieldRow {
  inputName: string;
  description: string;
}

export interface DatabaseTableSummary {
  tableName: string;
  role: string;
}

export interface TableRelationshipRow {
  pair: string;
  cardinality: '1:M' | '1:1';
  description: string;
}

export interface ErdColumn {
  name: string;
  arabicLabel?: string;
  type: string;
  keyBadge?: 'PK' | 'FK' | 'PK, FK';
  encrypted: boolean;
  plainSample: string;
  cipherSample: string;
}

export interface ErdEntity {
  id: string;
  englishName: string;
  arabicName: string;
  schemaTitle: string;
  role: string;
  columns: ErdColumn[];
  /** Relative grid coordinates on the interactive SVG/card canvas (0-100%) */
  layout: { col: number; row: number };
}

export interface ErdEdge {
  id: string;
  from: string;
  to: string;
  cardinality: '1:M' | '1:1';
  fromLabel: string;
  toLabel: string;
  verbArabic: string;
  participation?: 'partial' | 'total';
  description: string;
}

export interface SqlBlockItem {
  id: string;
  title: string;
  pageRef: string;
  code: string;
}

export interface BeforeAfterRow {
  dataType: string;
  before: string;
  after: string;
  isEncrypted: boolean;
}

export interface CoverMetadata {
  institute: string;
  department: string;
  projectLabel: string;
  projectTitle: string;
  studentsHeading: string;
  students: StudentMember[];
  supervisorHeading: string;
  supervisorName: string;
  greetingEnglish: string;
  greetingArabic: string;
}

export const COVER_DATA: CoverMetadata = {
  institute: 'المعهد العالى للحاسب ونظم المعلومات',
  department: 'قسم نظم ومعلومات الاعمال',
  projectLabel: '(أسم المشروع )',
  projectTitle: '(التشفير وأمن المعلومات)',
  studentsHeading: 'اعداد الطلاب /',
  students: [
    { number: 1, name: 'محمود حارس رفاعى على', code: 'C2301693' },
    { number: 2, name: 'محمد احمد السيد حامد', code: 'C2301606' },
    { number: 3, name: 'فاطمه حسين حسنين حسين البقلى', code: 'C2301250' },
    { number: 4, name: 'نانسى سامح سعيد محمد', code: 'C2300161' },
    { number: 5, name: 'ماريان جورج فرج الله', code: 'C2300066' },
    { number: 6, name: 'منه الله احمد محمد محمد إبراهيم', code: 'C2300507' },
  ],
  supervisorHeading: 'تحت اشراف/',
  supervisorName: 'دكتور / عبد العزيز محمد',
  greetingEnglish: 'Welcome to Our Enterprise Cybersecurity Presentation',
  greetingArabic: 'مرحباً بكم في عرض مشروع الأمن الإلكتروني للشركات',
};

export const TOC_DATA: { title: string; chapters: TocChapter[] } = {
  title: 'المحتوى',
  chapters: [
    {
      chapterTitle: 'الفصل الأول',
      items: [
        { label: '1-المقدمه', page: 'ص3' },
        { label: '2- الأهداف', page: 'ص4' },
      ],
    },
    {
      chapterTitle: 'الفصل التانى (تحليل النظام)',
      items: [
        { label: '3- تحليل نظام تشفير بيانات المطعم', page: 'ص5' },
        { label: '4- وصف النظام', page: 'ص5' },
        { label: '5-المشكله التي يعالجها النظام', page: 'ص6' },
        { label: '6-تحليل النظام المقترح لهذه المشكله', page: 'ص6' },
        { label: '7-اليه عمل النظام المقترح', page: 'ص6' },
        { label: '8- مخطط دوره عمل النظام', page: 'ص7' },
        { label: '9-تحليل مدخلات النظام', page: 'ص8' },
        { label: '10-تحليل عمليات النظام', page: 'ص8' },
        { label: '11-تحليل مخرجات النظام', page: 'ص9' },
        { label: '12- تحليل قاعده البيانات', page: 'ص9' },
      ],
    },
    {
      chapterTitle: 'الفصل الثالث',
      items: [{ label: '13- تصميم النظام', page: 'ص11,12' }],
    },
    {
      chapterTitle: 'الفصل الرابع (تنفيذ النظام)',
      items: [{ label: '14- أوامر ال SQL', page: 'ص13,14,15' }],
    },
    {
      chapterTitle: 'الفصل الخامس (حمايه النظام)',
      items: [
        { label: '15-مقدمه عن حمايه النظام', page: 'ص16' },
        { label: '16-اليه حمايه البيانات', page: 'ص16' },
        { label: '17-الحقول التي تم تشفيرها', page: 'ص17' },
        { label: '18-خطوات حمايه البيانات داخل النظام', page: 'ص18' },
        { label: '19-حمايه قاعده البيانات', page: 'ص19' },
        { label: '20-فك التشفير', page: 'ص19' },
        { label: '21-اداره المخاطر', page: 'ص20' },
        { label: '22-الخاتمه', page: 'ص21' },
      ],
    },
  ],
};

export const CHAPTER_ONE = {
  chapterHeading: 'الفصل الأول',
  introTitle: '( المقدمه)',
  introParagraphs: [
    'في ظل التطور التكنولوجي المتسارع والأعتماد المتزايد على نظم المعلومات وقواعد البيانات في إدارة المؤسسات، أصبحت حماية البيانات والمعلومات من أهم التحديات التي تواجه المؤسسات المختلفة، وخاصة المؤسسات التي تتعامل مع بيانات العملاء والموظفين والمعاملات اليومية، مثل المطاعم.',
    'حيث تعتمد المطاعم على قواعد البيانات في تخزين وإدارة العديد من المعلومات المهمة، مثل بيانات العملاء وأسمائهم وأرقام هواتفهم وعناوينهم، بالإضافة إلى بيانات الموظفين والطلبات والأصناف والفواتير وعمليات الدفع. وتُعد هذه البيانات من المعلومات التي تتطلب الحماية من الوصول غير المصرح به أو الأطلاع عليها دون إذن، مما يجعل تطبيق أساليب أمن المعلومات أمرًا ضروريًا للحفاظ على سرية البيانات وسلامتها.',
    'ومن هنا جاءت فكرة هذا المشروع، والتي تتمثل في تصميم وتطوير نظام تعليمي لتشفير بيانات المطعم باستخدام خوارزميه (شفره قيصر) بهدف توضيح كيفية حماية البيانات النصية من خلال تحويلها من صورتها الأصلية إلى صورة مشفرة يصعب فهمها دون استخدام مفتاح التشفير الصحيح، مع إمكانية استرجاع البيانات الأصلية من خلال عملية فك التشفير.',
    'يعتمد المشروع على إنشاء قاعدة بيانات خاصة بالمطعم تتكون من سبعة جداول مترابطة، وهي: العملاء، الموظفون، الطلبات، عناصر الطلب، قائمة الطعام، الفواتير، والمدفوعات، مع توضيح العلاقات بين هذه الجداول والمفاتيح الأساسية والخارجية التي تربط بينها.',
    'كما يتضمن المشروع تطبيقًا عمليًا يوضح مراحل التعامل مع البيانات بداية من إدخال بيانات العملاء، مرورًا بتشفير الحقول النصية المختارة وحفظها في صورة مشفرة، وصولًا إلى استرجاع البيانات الأصلية باستخدام مفتاح فك التشفير، بالإضافة إلى عرض الفرق بين البيانات قبل التشفير وبعده، وإجراء تجربة مباشرة لعمليتي التشفير وفك التشفير.',
  ],
  objectivesTitle: '(الأهداف)',
  objectivesParagraphs: [
    'يهدف المشروع بشكل أساسي إلى الربط بين الجانب النظري والجانب العملي في مجال أمن المعلومات وإدارة مخاطر تكنولوجيا المعلومات، وإظهار أهمية التشفير كإحدى الوسائل المستخدمة في حماية سرية البيانات، مع التعرف على حدود خوارزمية قيصر باعتبارها خوارزمية تعليمية مبسطة وليست وسيلة كافية لتأمين البيانات الحساسة في الأنظمة الحقيقية.',
    'مع تطبيق عملي يوضح مراحل إدخال البيانات وتخزينها واسترجاعها، وإبراز أهمية أمن المعلومات وإدارة المخاطر في حماية بيانات المؤسسات.',
  ],
};

export const CHAPTER_TWO = {
  chapterHeading: 'الفصل التانى',
  chapterSubHeading: '(تحليل النظام )',
  analysisTitle: 'تحليل نظام تشفيربيانات المطعم (System Analysis):',
  analysisParagraphs: [
    'يُعد تحليل النظام من أهم مراحل تطوير نظم المعلومات، حيث يهدف إلى دراسة النظام وتحديد المشكلة التي يعالجها، وتحليل البيانات والعمليات التي تتم داخله، وتحديد متطلباته ووظائفه والعلاقات بين مكوناته، للوصول إلى نظام يساعد على تحقيق الأهداف المطلوبة بكفاءة.',
    'وفي هذا المشروع يتم تحليل نظام تشفير بيانات المطعم باستخدام خوارزمية (قيصر)، من خلال دراسة طريقة إدارة بيانات المطعم، وتحديد البيانات التي تحتاج إلى الحماية، وتوضيح كيفية تشفيرها وتخزينها واسترجاعها عند الحاجة.',
  ],
  descriptionTitle: 'أولا :وصف النظام (System Description):',
  descriptionParagraphs: [
    'النظام عبارة عن تطبيق تعليمي يهدف إلى حماية بعض البيانات النصية الخاصة بالمطعم من خلال استخدام خوارزمية شفرة قيصر، حيث يسمح بإدخال بيانات العملاء وتشفير الأسماء والعناوين قبل تخزينها في جدول تجريبي، مع إمكانية استرجاع البيانات الأصلية عن طريق فك التشفير باستخدام المفتاح الصحيح.',
    'ويعتمد النظام على قاعدة بيانات تتكون من سبعة جداول مترابطة، بالإضافة إلى واجهة تفاعلية توضح عمليات التشفير وفك التشفير ومراحل انتقال البيانات داخل النظام.',
  ],
  problemTitle: 'ثانيا : المشكله التي يعالجها النظام (Problem Definition):',
  problemParagraph:
    'تتمثل المشكلة الأساسية في إمكانية الاطلاع على بيانات العملاء والموظفين عند تخزينها في قواعد البيانات بصورة واضحة وغير مشفرة، مما قد يؤدي إلى كشف معلوماتهم الشخصية في حالة الوصول غير المصرح به إلى البيانات.',
  proposedAnalysisTitle: 'ثالثا : تحليل النظام المقترح لحل هذه المشكله(Proposed System Analysis)',
  proposedAnalysisParagraph:
    'لتشفير بعض البيانات النصية الخاصة بالمطعم يقترح المشروع استخدام خوارزمية (قيصر)قبل تخزينها، بحيث لا تظهر البيانات بصورتها الأصلية، ولا يمكن استرجاعها إلا بإجراء عملية فك التشفير باستخدام مفتاح الإزاحة الصحيح.',
  mechanismTitle: 'رابعا :آلية عمل النظام المقترح',
  mechanismSteps: [
    '1- إدخال بيانات العميل من خلال واجهة المستخدم.',
    '2-التحقق من صحة البيانات المدخلة.',
    '3-تحديد الحقول التي تحتاج إلى التشفير.',
    '4- تطبيق خوارزميه قيصر على الأسماء والعنواين.',
    '5-الاحتفاظ بالبيانات الأخرى مثل رقم العميل ورقم الهاتف دون تغيير.',
    '6-عرض البيانات المشفرة في جدول قاعدة البيانات التجريبي.',
    '7-تحديد العميل المطلوب استرجاع بياناته.',
    '8-ادخال وتنفيذ عمليه فك التشفير .',
    '9-عرض البيانات الأصلية للمستخدم.',
  ],
  lifecycleTitle: 'خامسا: مخطط دوره عمل النظام',
  lifecycleNodes: [
    {
      title: 'ادخال البيانات(input)',
      subtitle: 'اسم العميل,العنوان,رقم الهاتف',
    },
    {
      title: 'التحقق من البيانات (validation)',
    },
    {
      title: 'تشفير البيانات (Encryption)',
      subtitle: 'باستخدام قيصر والمفتاح3',
    },
    {
      title: 'تخزين البيانات المشفره (storage)',
    },
    {
      title: 'فك التشفير(Decryption)',
    },
    {
      title: 'عرض البيانات الاصليه(output)',
    },
  ],
  inputsTitle: 'سادسا: تحليل مدخلات النظام(System Inputs):',
  inputsIntro:
    'المدخلات هي البيانات التي يقوم المستخدم بإدخالها إلى النظام حتى يتم تنفيذ العمليات المطلوبة. وتشمل :',
  inputsTable: [
    { inputName: 'Customer ID', description: 'رقم العميل' },
    { inputName: 'Name', description: 'اسم العميل' },
    { inputName: 'Phone', description: 'رقم الهاتف' },
    { inputName: 'Address', description: 'عنوان العميل' },
    { inputName: 'Encryption Key', description: 'مفتاح التشفير' },
    { inputName: 'Decryotion Key', description: 'مفتاح فك التشفير' },
    { inputName: 'Encrypted Text', description: 'النص المراد فك تشفيره' },
  ] as InputFieldRow[],
  processesTitle: 'سابعا: تحليل عمليات النظام (System Processes):',
  processesIntro: 'قوم النظام بمجموعة من العمليات الأساسية، وهي',
  processesSteps: [
    '1-عمليه ادخال البيانات: استقبال بيانات العميل من خلال واجهة المستخدم',
    '2-عمليه التحقيق: لتأكد من صحة البيانات، وعدم تكرار رقم العميل، والتحقق من الحقول المطلوبة.',
    '3-عمليه التشفير: تحويل الحروف الإنجليزية إلى حروف أخرى عن طريق إزاحتها ثلاث خانات وفقًا لخوارزمية قيصر.',
    '4-عمليه التخزين: حفظ البيانات المشفرة في الجدول التجريبي مع الاحتفاظ بالحقول التي لم يتم تشفيرها.',
    '5-عمليه استرجاع البيانات: البحث عن العميل باستخدام رقم التعريف الخاص به.',
    '6-عمليه فك التشفير: عادة الحروف المشفرة إلى صورتها الأصلية باستخدام مفتاح الإزاحة الصحيح.',
    '7-عرض النتائج: إظهار البيانات الأصلية بعد نجاح عملية فك التشفير.',
  ],
  outputsTitle: 'ثامنا : تحليل مخرجات النظام(System Outputs) :',
  outputsIntro: 'تتمثل مخرجات النظام في النتائج التي تظهر للمستخدم بعد تنفيذ العمليات، وتشمل:',
  outputsSteps: [
    '1- عرض النص الاصلى قبل التشفير',
    '2-عرض النص بعد عمليه التشفير',
    '3-عرض بيانات العملاء داخل الجدول بصوره مشفره',
    '4-عرض نتائج فك التشفير واستعاده البيانات الاصليه',
    '5-عرض رساله تؤكد نجاح حفظ البيانات التجربيه',
    '6- عرض امر SQL تجريبى يوضح شكل عمليه ادخال البيانات',
    '7- عرض رسائل تنبيه عند وجود بيانات غير صحيحه اومفتاح غير صالح اورقم عميل غير موجود',
  ],
  dbAnalysisTitle: 'تاسعا: تحليل قاعده البيانات(Database Analysis)',
  dbAnalysisIntro:
    'يعتمد المشروع على قاعدة بيانات تتكون من سبعة جداول مترابطة، ويؤدي كل جدول وظيفة محددة في تنظيم وإدارة بيانات المطعم.',
  dbTablesSummary: [
    { tableName: 'Customer', role: 'تخزين بيانات العملاء' },
    { tableName: 'Employee', role: 'تخزين بيانات الموظفين' },
    { tableName: 'Orders', role: 'تخزين بيانات الطلبات' },
    { tableName: 'Orders-Itme', role: 'تخزين تفاصيل الأصناف داخل الطلبات' },
    { tableName: 'Menue-Itme', role: 'تخزين بيانات قائمه الطعام' },
    { tableName: 'Invoice', role: 'تخزين بيانات الفواتير' },
    { tableName: 'payment', role: 'تخزين بيانات المدفوعات' },
  ] as DatabaseTableSummary[],
  relationshipsTitle: 'العلاقات بين الجداول',
  relationships: [
    {
      pair: 'Customer مع Orders',
      cardinality: '1:M',
      description: 'علاقة واحد إلى متعدد (1:M) لأن العميل يمكن أن يمتلك أكثر من طلب.',
    },
    {
      pair: 'Employee مع Orders',
      cardinality: '1:M',
      description: 'علاقة واحد إلى متعدد (1:M) لأن الموظف يمكن أن يتولى أكثر من طلب.',
    },
    {
      pair: 'Orders مع Order_Item',
      cardinality: '1:M',
      description: 'علاقة واحد إلى متعدد (1:M) لأن الطلب يمكن أن يحتوي على عدة أصناف.',
    },
    {
      pair: 'Menu_Item مع Order_Item',
      cardinality: '1:M',
      description: 'علاقة واحد إلى متعدد (1:M) لأن الصنف يمكن أن يظهر في طلبات متعددة.',
    },
    {
      pair: 'Orders مع Invoice',
      cardinality: '1:1',
      description: 'علاقة واحد إلى واحد (1:1)، وفقًا لقيد عدم تكرار Order_ID في جدول الفواتير.',
    },
    {
      pair: 'Invoice مع Payment',
      cardinality: '1:1',
      description: 'علاقة واحد إلى واحد (1:1)، وفقًا لقيد عدم تكرار Invoice_ID في جدول المدفوعات.',
    },
  ] as TableRelationshipRow[],
};

export const CHAPTER_THREE = {
  chapterHeading: 'الفصل الثالث',
  chapterSubHeading: '(تصميم النظام)',
  legend: {
    partial: 'مشاركة جزئية',
    total: 'مشاركة كلية',
  },
  /** Combined entities from Page 11 (Conceptual ERD), Page 12 (Relational Schema), and Pages 13-15 (SQL) */
  erdEntities: [
    {
      id: 'Customer',
      englishName: 'Customer',
      arabicName: 'العميل',
      schemaTitle: 'العميل (Customer)',
      role: 'تخزين بيانات العملاء',
      layout: { col: 0, row: 0 },
      columns: [
        {
          name: 'Customer_ID',
          arabicLabel: 'كود العميل',
          type: 'INT',
          keyBadge: 'PK',
          encrypted: false,
          plainSample: '101',
          cipherSample: '101',
        },
        {
          name: 'Name',
          arabicLabel: 'الاسم',
          type: 'VARCHAR(100)',
          encrypted: true,
          plainSample: 'AHMED',
          cipherSample: 'DKPHG',
        },
        {
          name: 'Phone',
          arabicLabel: 'الهاتف',
          type: 'VARCHAR(20)',
          encrypted: false,
          plainSample: '01000000001',
          cipherSample: '01000000001',
        },
        {
          name: 'Address',
          arabicLabel: 'العنوان',
          type: 'VARCHAR(200)',
          encrypted: true,
          plainSample: 'CAIRO',
          cipherSample: 'FDLUR',
        },
      ],
    },
    {
      id: 'Employee',
      englishName: 'Employee',
      arabicName: 'الموظف',
      schemaTitle: 'الموظف (Employee)',
      role: 'تخزين بيانات الموظفين',
      layout: { col: 0, row: 1 },
      columns: [
        {
          name: 'Employee_ID',
          arabicLabel: 'كود الموظف',
          type: 'INT',
          keyBadge: 'PK',
          encrypted: false,
          plainSample: '201',
          cipherSample: '201',
        },
        {
          name: 'Name',
          arabicLabel: 'الاسم (اسم أول / لقب)',
          type: 'VARCHAR(100)',
          encrypted: true,
          plainSample: 'KARIM',
          cipherSample: 'NDULP',
        },
        {
          name: 'Role',
          arabicLabel: 'First_Name / Last_Name',
          type: 'VARCHAR(50)',
          encrypted: false,
          plainSample: 'Cashier',
          cipherSample: 'Cashier',
        },
        {
          name: 'Phone',
          arabicLabel: 'الهاتف',
          type: 'VARCHAR(20)',
          encrypted: false,
          plainSample: '01122334455',
          cipherSample: '01122334455',
        },
      ],
    },
    {
      id: 'Menu_Item',
      englishName: 'Menu_Item',
      arabicName: 'قائمة الأصناف',
      schemaTitle: 'قائمة الأصناف (Menue-Itme)',
      role: 'تخزين بيانات قائمه الطعام',
      layout: { col: 0, row: 2 },
      columns: [
        {
          name: 'Item_ID',
          arabicLabel: 'كود الصنف',
          type: 'INT',
          keyBadge: 'PK',
          encrypted: false,
          plainSample: '305',
          cipherSample: '305',
        },
        {
          name: 'Name',
          arabicLabel: 'الاسم',
          type: 'VARCHAR(100)',
          encrypted: false,
          plainSample: 'GRILLED',
          cipherSample: 'GRILLED',
        },
        {
          name: 'Category',
          type: 'VARCHAR(50)',
          encrypted: false,
          plainSample: 'Main Dish',
          cipherSample: 'Main Dish',
        },
        {
          name: 'Price',
          arabicLabel: 'السعر',
          type: 'DECIMAL(10,2)',
          encrypted: false,
          plainSample: '180.00',
          cipherSample: '180.00',
        },
        {
          name: 'Description',
          type: 'VARCHAR(200)',
          encrypted: false,
          plainSample: 'Charcoal Meal',
          cipherSample: 'Charcoal Meal',
        },
      ],
    },
    {
      id: 'Orders',
      englishName: 'Orders',
      arabicName: 'الطلبات',
      schemaTitle: 'الطلبات (Orders)',
      role: 'تخزين بيانات الطلبات',
      layout: { col: 1, row: 0 },
      columns: [
        {
          name: 'Order_ID',
          arabicLabel: 'كود الطلبات / Orders_ID',
          type: 'INT',
          keyBadge: 'PK',
          encrypted: false,
          plainSample: '5001',
          cipherSample: '5001',
        },
        {
          name: 'Order_Date',
          arabicLabel: 'تاريخ الطلب',
          type: 'DATE',
          encrypted: false,
          plainSample: '2026-11-28',
          cipherSample: '2026-11-28',
        },
        {
          name: 'Status',
          arabicLabel: 'الحالة',
          type: 'VARCHAR(50)',
          encrypted: false,
          plainSample: 'Completed',
          cipherSample: 'Completed',
        },
        {
          name: 'Total_Price',
          arabicLabel: 'إجمالي السعر',
          type: 'DECIMAL(10,2)',
          encrypted: false,
          plainSample: '360.00',
          cipherSample: '360.00',
        },
        {
          name: 'Customer_ID',
          type: 'INT',
          keyBadge: 'FK',
          encrypted: false,
          plainSample: '101',
          cipherSample: '101',
        },
        {
          name: 'Employee_ID',
          type: 'INT',
          keyBadge: 'FK',
          encrypted: false,
          plainSample: '201',
          cipherSample: '201',
        },
      ],
    },
    {
      id: 'Order_Item',
      englishName: 'Order_Item',
      arabicName: 'تفاصيل الطلب',
      schemaTitle: 'تفاصيل الطلب (Orders-Itme)',
      role: 'تخزين تفاصيل الأصناف داخل الطلبات',
      layout: { col: 1, row: 2 },
      columns: [
        {
          name: 'Order_ID',
          arabicLabel: 'كود الطلب / Orders_ID',
          type: 'INT',
          keyBadge: 'PK, FK',
          encrypted: false,
          plainSample: '5001',
          cipherSample: '5001',
        },
        {
          name: 'Item_ID',
          type: 'INT',
          keyBadge: 'PK, FK',
          encrypted: false,
          plainSample: '305',
          cipherSample: '305',
        },
        {
          name: 'Quantity',
          arabicLabel: 'الكمية',
          type: 'INT',
          encrypted: false,
          plainSample: '2',
          cipherSample: '2',
        },
        {
          name: 'Unit_Price',
          arabicLabel: 'سعر الوحدة',
          type: 'DECIMAL(10,2)',
          encrypted: false,
          plainSample: '180.00',
          cipherSample: '180.00',
        },
        {
          name: 'Total_Price',
          arabicLabel: 'إجمالي الطلب / Total_Order',
          type: 'DECIMAL(10,2)',
          encrypted: false,
          plainSample: '360.00',
          cipherSample: '360.00',
        },
      ],
    },
    {
      id: 'Invoice',
      englishName: 'Invoice',
      arabicName: 'الفاتورة',
      schemaTitle: 'الفاتورة (Invoice)',
      role: 'تخزين بيانات الفواتير',
      layout: { col: 2, row: 0 },
      columns: [
        {
          name: 'Invoice_ID',
          arabicLabel: 'كود الفاتورة',
          type: 'INT',
          keyBadge: 'PK',
          encrypted: false,
          plainSample: '7001',
          cipherSample: '7001',
        },
        {
          name: 'Invoice_Date',
          arabicLabel: 'بيانات الفاتورة / Invoice_Data',
          type: 'DATE',
          encrypted: false,
          plainSample: '2026-11-28',
          cipherSample: '2026-11-28',
        },
        {
          name: 'Total_Amount',
          arabicLabel: 'إجمالي المبلغ',
          type: 'DECIMAL(10,2)',
          encrypted: false,
          plainSample: '360.00',
          cipherSample: '360.00',
        },
        {
          name: 'Order_ID',
          arabicLabel: 'Orders_ID (UNIQUE)',
          type: 'INT UNIQUE',
          keyBadge: 'FK',
          encrypted: false,
          plainSample: '5001',
          cipherSample: '5001',
        },
      ],
    },
    {
      id: 'Payment',
      englishName: 'Payment',
      arabicName: 'الدفع',
      schemaTitle: 'الدفع (payment)',
      role: 'تخزين بيانات المدفوعات',
      layout: { col: 2, row: 2 },
      columns: [
        {
          name: 'Payment_ID',
          arabicLabel: 'كود الدفع',
          type: 'INT',
          keyBadge: 'PK',
          encrypted: false,
          plainSample: '9001',
          cipherSample: '9001',
        },
        {
          name: 'Method',
          arabicLabel: 'طريقة الدفع',
          type: 'VARCHAR(50)',
          encrypted: false,
          plainSample: 'Cash',
          cipherSample: 'Cash',
        },
        {
          name: 'Amount',
          arabicLabel: 'المبلغ',
          type: 'DECIMAL(10,2)',
          encrypted: false,
          plainSample: '360.00',
          cipherSample: '360.00',
        },
        {
          name: 'Payment_Date',
          type: 'DATE',
          encrypted: false,
          plainSample: '2026-11-28',
          cipherSample: '2026-11-28',
        },
        {
          name: 'Invoice_ID',
          type: 'INT UNIQUE',
          keyBadge: 'FK',
          encrypted: false,
          plainSample: '7001',
          cipherSample: '7001',
        },
      ],
    },
  ] as ErdEntity[],
  erdEdges: [
    {
      id: 'cust-orders',
      from: 'Customer',
      to: 'Orders',
      cardinality: '1:M',
      fromLabel: '1',
      toLabel: 'M',
      verbArabic: 'يقدم',
      participation: 'total',
      description: 'Customer مع Orders: علاقة واحد إلى متعدد (1:M) لأن العميل يمكن أن يمتلك أكثر من طلب.',
    },
    {
      id: 'emp-orders',
      from: 'Employee',
      to: 'Orders',
      cardinality: '1:M',
      fromLabel: '1',
      toLabel: 'M',
      verbArabic: 'يتعامل مع',
      participation: 'partial',
      description: 'Employee مع Orders: علاقة واحد إلى متعدد (1:M) لأن الموظف يمكن أن يتولى أكثر من طلب.',
    },
    {
      id: 'orders-orderitem',
      from: 'Orders',
      to: 'Order_Item',
      cardinality: '1:M',
      fromLabel: '1',
      toLabel: 'M',
      verbArabic: 'يحتوي على',
      participation: 'total',
      description: 'Orders مع Order_Item: علاقة واحد إلى متعدد (1:M) لأن الطلب يمكن أن يحتوي على عدة أصناف.',
    },
    {
      id: 'menuitem-orderitem',
      from: 'Menu_Item',
      to: 'Order_Item',
      cardinality: '1:M',
      fromLabel: '1',
      toLabel: 'M',
      verbArabic: 'يظهر في',
      participation: 'total',
      description: 'Menu_Item مع Order_Item: علاقة واحد إلى متعدد (1:M) لأن الصنف يمكن أن يظهر في طلبات متعددة.',
    },
    {
      id: 'orders-invoice',
      from: 'Orders',
      to: 'Invoice',
      cardinality: '1:1',
      fromLabel: '1',
      toLabel: '1',
      verbArabic: 'ينشئ',
      participation: 'partial',
      description: 'Orders مع Invoice: علاقة واحد إلى واحد (1:1)، وفقًا لقيد عدم تكرار Order_ID في جدول الفواتير.',
    },
    {
      id: 'invoice-payment',
      from: 'Invoice',
      to: 'Payment',
      cardinality: '1:1',
      fromLabel: '1',
      toLabel: '1',
      verbArabic: 'تحتوي على',
      participation: 'total',
      description: 'Invoice مع Payment: علاقة واحد إلى واحد (1:1)، وفقًا لقيد عدم تكرار Invoice_ID في جدول المدفوعات.',
    },
  ] as ErdEdge[],
  relationalSchemaPage12Note: {
    customerPhoneTable: {
      title: 'هاتف العميل',
      columns: ['PK, FK Customer_ID', 'PK Phone'],
    },
  },
};

export const CHAPTER_FOUR = {
  chapterHeading: 'الفصل الرابع',
  chapterSubHeading: '(تنفيذ النظام)',
  sqlBlocks: [
    {
      id: 'sql-init-customer-employee',
      title: 'CREATE DATABASE RESTAURANT & Customer / Employee Tables',
      pageRef: 'ص 13',
      code: `CREATE DATABASE RESTAURANT;
GO
USE RESTAURANT;

CREATE TABLE Customer (
  Customer_ID INT PRIMARY KEY,
  Name VARCHAR(100),
  Phone VARCHAR(20),
  Address VARCHAR(200)
);

CREATE TABLE Employee (
  Employee_ID INT PRIMARY KEY,
  Name VARCHAR(100),
  Role VARCHAR(50),
  Phone VARCHAR(20)
);`,
    },
    {
      id: 'sql-orders-menu-orderitem',
      title: 'Orders, Menu_Item & Order_Item Tables',
      pageRef: 'ص 13 - 15',
      code: `CREATE TABLE Orders (
  Order_ID INT PRIMARY KEY,
  Order_Date DATE,
  Status VARCHAR(50),
  Total_Price DECIMAL(10,2),
  Customer_ID INT,
  Employee_ID INT,
  FOREIGN KEY (Customer_ID) REFERENCES Customer(Customer_ID),
  FOREIGN KEY (Employee_ID) REFERENCES Employee(Employee_ID)
);

CREATE TABLE Menu_Item (
  Item_ID INT PRIMARY KEY,
  Name VARCHAR(100),
  Category VARCHAR(50),
  Price DECIMAL(10,2),
  Description VARCHAR(200)
);

CREATE TABLE Order_Item (
  Order_ID INT,
  Item_ID INT,
  Quantity INT,
  Unit_Price DECIMAL(10,2),
  Total_Price DECIMAL(10,2),
  PRIMARY KEY (Order_ID, Item_ID),
  FOREIGN KEY (Order_ID) REFERENCES Orders(Order_ID),
  FOREIGN KEY (Item_ID) REFERENCES Menu_Item(Item_ID)
);`,
    },
    {
      id: 'sql-invoice-payment',
      title: 'Invoice & Payment Tables',
      pageRef: 'ص 15',
      code: `CREATE TABLE Invoice (
  Invoice_ID INT PRIMARY KEY,
  Invoice_Date DATE,
  Total_Amount DECIMAL(10,2),
  Order_ID INT UNIQUE,
  FOREIGN KEY (Order_ID) REFERENCES Orders(Order_ID)
);

CREATE TABLE Payment (
  Payment_ID INT PRIMARY KEY,
  Method VARCHAR(50),
  Amount DECIMAL(10,2),
  Payment_Date DATE,
  Invoice_ID INT UNIQUE,
  FOREIGN KEY (Invoice_ID) REFERENCES Invoice(Invoice_ID)
);`,
    },
  ] as SqlBlockItem[],
};

export const CHAPTER_FIVE = {
  chapterHeading: 'الفصل الخامس',
  chapterSubHeading: '(حمايه النظام)',
  protectionIntroTitle: 'أولا: مقدمه عن حمايه النظام:',
  protectionIntroParagraphs: [
    'يهدف النظام إلى حماية بعض البيانات النصية الموجودة في قاعدة بيانات المطعم، وذلك باستخدام خوارزمية التشفير وفك التشفير(قيصر)، حيث يتم تحويل البيانات الأصليه إلى رموز وحروف غير واضحة قبل حفظها، ثم استرجاعها مرة أخرى عند الحاجة باستخدام مفتاح التشفير الصحيح.',
    'تعتمد فكرة النظام على تشفير بعض الحقول المهمة مثل أسماء العملاء وعناوينهم وأسماء الموظفين، مع الحفاظ على باقي البيانات كما هي، دون تغيير تصميم الجداول أو العلاقات الموجودة في قاعدة البيانات.',
  ],
  encryptionMechanismTitle: 'ثانيا :اليه حمايه البيانات (Data Encryption)',
  encryptionMechanismParagraphs: [
    'يتم حماية البيانات من خلال تشفير الحقول النصية المختارة باستخدام خوارزميه (قيصر) ,مع استخدام مفتاح ازاحه قيمته(3).',
    'وتعتمد الخوارزمية على تحريك كل حرف ثلاث خانات إلى الأمام في ترتيب الحروف الإنجليزية',
  ],
  exampleHeading: 'مثال على التشفير:',
  encryptionKeyLabel: 'مفتاح التشفير=3',
  encryptionExamples: [
    { original: 'AHMED', encrypted: 'DKPHG' },
    { original: 'CAIRO', encrypted: 'FDLUR' },
  ],
  diagramLabels: {
    title: 'Caesar Cipher Example (مثال على التشفير)',
    originalHeader: 'Original Data (البيانات الأصلية)',
    keyBadge: 'Key = 3',
    encryptedHeader: 'Encrypted Data (البيانات المشفرة)',
    shiftCaption: 'Shift by 3 Positions (تحريك الحروف 3 خانات للأمام)',
    mappingNote: 'A → D , H → K , C → F',
  },
  fieldsSectionTitle: 'ثالثًا: الحقول التي يتم تشفيرها',
  fieldsSectionIntro: 'يقوم النظام بتحديد الحقول التي تحتاج إلى التشفير، مع ترك الحقول الأخرى دون تغيير',
  encryptedFieldsHeading: '1-الحقول التي يتم تشفيرها',
  encryptedFields: ['Customer.Name', 'Customer.Address', 'Employee.Name'],
  unencryptedFieldsHeading: '2-الحقول التي لا يتم تشفيرها',
  unencryptedFields: ['Customer_ID', 'Employee_ID', 'Phone', 'Price', 'Date'],
  unencryptedReason:
    'ويرجع ذلك إلى أن الخوارزمية المستخدمة تعتمد على الحروف الإنجليزية، ولا يتم تطبيقها على الأرقام',
  stepsTitle: 'رابعًا: خطوات حماية البيانات داخل النظام:',
  stepsFlow: [
    'إدخال البيانات',
    'تشفير البيانات (Encryption)',
    'البيانات المشفرة',
    'حفظ البيانات في قاعدة البيانات',
    'فك التشفير (Decryption)',
    'استرجاع البيانات الأصلية',
  ],
  dbProtectionTitle: 'خامسا :حمايه قاعده البيانات (Database Protection)',
  dbProtectionParagraphs: [
    'بعد تشفير البيانات يتم حفظ الحقول المختارة في صورة غير مقروءة بشكل مباشر، بينما تظل الحقول الأخرى مثل رقم العميل ورقم الهاتف دون تغيير',
    'كما يحافظ النظام على تصميم الجداول والعلاقات الأساسية بينها، حيث يتم تغيير قيم بعض الحقول فقط دون التأثير على بنية قاعدة البيانات',
  ],
  beforeAfterHeading: 'مثال على شكل البيانات قبل وبعد التشفير:',
  beforeAfterRows: [
    { dataType: 'اسم العميل', before: 'AHMED', after: 'DKPHG', isEncrypted: true },
    { dataType: 'العنوان', before: 'CAIRO', after: 'FDLUR', isEncrypted: true },
    { dataType: 'رقم العميل', before: '101', after: '101', isEncrypted: false },
    { dataType: 'رقم الهاتف', before: '01000000001', after: '01000000001', isEncrypted: false },
  ] as BeforeAfterRow[],
  decryptionTitle: 'سادسا : فك التشفير (Data Decryption)',
  decryptionParagraphs: [
    'تتم عملية فك التشفير عند الحاجة إلى استرجاع البيانات الأصلية، وذلك من خلال إدخال رقم العميل ومفتاح فك التشفير الصحيح.',
    'يقوم النظام بإرجاع الحروف إلى ترتيبها الأصلي عن طريق تحريك كل حرف ثلاث خانات إلى الخلف.',
  ],
  decryptionExampleLabel: 'مثال:',
  decryptionExampleValue: 'DKPHG → AHMED',
  decryptionWrongKeyNote: 'ويؤدي استخدام مفتاح غير صحيح إلى ظهور بيانات مختلفة عن البيانات الأصلية.',
  riskManagementTitle: 'سابعا :اداره المخاطر (Risk Management)',
  riskManagementIntro:
    'يساعد استخدام التشفير على تقليل إمكانية قراءة البيانات النصية بصورة مباشرة عند الاطلاع على البيانات المخزنة، ولكن توجد بعض المخاطر والقيود، ومنها:',
  risks: [
    '1- سهوله كسر خوارزميه قيصر لانها خوارزميه بسيطه.',
    '2-استخدام مفتاح غير صحيح يؤدي إلى ظهور بيانات غير صحيحه',
    '3-الخوارزمية لا توفر حماية قوية للبيانات الحساسه',
    '4-النظام الحالي عبارة عن نموذج تعليمي تجريبي، وليس نظام حماية متكاملًا',
  ],
  conclusionTitle: '(الخاتمه)',
  conclusionParagraphs: [
    'في ختام هذا المشروع، نكون قد أوضحنا أهمية تشفير البيانات ودوره في الحفاظ على سرية المعلومات داخل أنظمة قواعد البيانات، وذلك من خلال تصميم نموذج تطبيقي لتشفير بيانات المطعم باستخدام خوارزمية قيصر.',
    'وقد ساعدنا هذا المشروع على فهم المراحل الأساسية لعملية حماية البيانات، بدايةً من إدخال البيانات وتحديد الحقول المراد تشفيرها، ثم تحويلها إلى بيانات مشفرة باستخدام مفتاح الإزاحة، وصولًا إلى استرجاع البيانات الأصلية من خلال عملية فك التشفير',
    'كما أوضح المشروع إمكانية تشفير بعض البيانات النصية مثل أسماء العملاء وعناوينهم وأسماء الموظفين، مع الحفاظ على باقي البيانات وبنية الجداول والعلاقات داخل قاعدة البيانات دون تغيير.',
    'ومن خلال التطبيق العملي، تمكنا من توضيح كيفية عمل التشفير وفك التشفير بصورة مبسطة، والتعرف على أهمية استخدام مفاتيح التشفير الصحيحة، بالإضافة إلى إدراك المخاطر والقيود المرتبطة باستخدام خوارزمية قيصر، مما يجعلها مناسبة للتوضيح والتعلم أكثر من استخدامها في حماية البيانات الحساسة داخل الأنظمة الحقيقية.',
    'وفي النهاية، لم يكن هدف المشروع مجرد تنفيذ عملية تشفير للبيانات، بل كان فهمًا عمليًا لمفهوم أمن المعلومات وأهمية حماية البيانات داخل قواعد البيانات، ويمثل هذا المشروع خطوة تعليمية يمكن البناء عليها مستقبلًا لتطوير أنظمة أكثر أمانًا باستخدام تقنيات تشفير متقدمة ووسائل حماية أقوى.',
  ],
};
