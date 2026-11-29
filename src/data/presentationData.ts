export interface StudentMember {
  number: number;
  name: string;
  code: string;
}

export interface CoverMetadata {
  institute: string;
  department: string;
  projectLabel: string;
  projectTitle: string;
  labBrand: string;
  labSubtitle: string;
  studentsHeading: string;
  students: StudentMember[];
  supervisorHeading: string;
  supervisorName: string;
  greetingBanner: string;
}

export interface ErdColumn {
  name: string;
  type: string;
  keyBadge?: 'PK' | 'FK' | 'PK/FK';
  encrypted: boolean;
  plainSample: string;
  cipherSample: string;
  unique?: boolean;
}

export interface ErdEntity {
  id: string;
  englishName: string;
  role: string;
  layout: { col: number; row: number };
  schemaFields: string[];
  columns: ErdColumn[];
}

export interface ErdEdge {
  id: string;
  from: string;
  to: string;
  cardinality: string;
  description: string;
}

export interface SimulatedCustomerRow {
  id: number;
  name: string;
  phone: string;
  address: string;
}

export function caesarCipher(text: string, shift: number): string {
  const k = ((shift % 26) + 26) % 26;
  return text.replace(/[A-Za-z]/g, (c) => {
    const base = c >= 'a' ? 97 : 65;
    return String.fromCharCode(base + ((c.charCodeAt(0) - base + k) % 26));
  });
}

export const COVER_DATA: CoverMetadata = {
  institute: 'المعهد العالى للحاسب ونظم المعلومات',
  department: 'قسم نظم ومعلومات الاعمال',
  projectLabel: '(أسم المشروع )',
  projectTitle: '(التشفير وأمن المعلومات)',
  labBrand: 'RESTAURANT / SECURITY LAB',
  labSubtitle: 'إدارة مخاطر وأمن تكنولوجيا المعلومات',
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
  greetingBanner: 'مرحبا بكم بي بحثنا',
};

export const SLIDE_01 = {
  tag: '01 / الشخص الأول',
  title: 'نظام تشفير بيانات المطعم',
  heroEnglish: 'Restaurant Data Encryption System',
  intro:
    'تطبيق تعليمي لشفرة قيصر على قاعدة بيانات المطعم، من إدخال البيانات حتى استعادتها.',
  cards: [
    {
      heading: 'المشكلة',
      body: 'إمكانية قراءة الأسماء والعناوين عند الاطلاع على قاعدة البيانات.',
      tone: 'rose' as const,
    },
    {
      heading: 'الهدف',
      body: 'توضيح كيفية تحويل النص إلى صيغة مشفرة ثم استعادته بالمفتاح.',
      tone: 'emerald' as const,
    },
    {
      heading: 'النطاق',
      body: 'بيانات وهمية باللغة الإنجليزية، وخوارزمية واحدة من المنهج.',
      tone: 'cyan' as const,
    },
  ],
};

export const SLIDE_02 = {
  tag: '02 / الشخص الأول',
  title: 'رحلة البيانات داخل النظام',
  flowSteps: ['Input', 'Encrypt', 'Database', 'Decrypt', 'Display'],
  cards: [
    { heading: 'النص الأصلي', value: 'AHMED', tone: 'amber' as const },
    { heading: 'النص المشفر', value: 'DKPHG', tone: 'emerald' as const },
    { heading: 'النص المستعاد', value: 'AHMED', tone: 'cyan' as const },
  ],
  source: 'المحاضرة 4، ص 3–5: مفهوم التشفير وفك التشفير وطريقة قيصر.',
};

export const SLIDE_03_04 = {
  erdTag: '03 / الشخص الثاني',
  erdTitle: 'ERD — العلاقات بين الجداول',
  erdCaption:
    'العميل والموظف يرتبطان بالطلبات، وعناصر الطلب تربط الطلب بقائمة الطعام، ثم الفاتورة والدفع.',
  erdSource: 'إعادة رسم مبسطة وفق علاقات كود SQL في المشروع القديم، ص 5–8.',
  schemaTag: '04 / الشخص الثاني',
  schemaTitle: 'Database Schema — الجداول السبعة',
  schemaSource:
    'المصدر: مشروع المطعم، كود SQL Server في الصفحات 5–8. PK = مفتاح أساسي، FK = مفتاح خارجي.',
  entities: [
    {
      id: 'Customer',
      englishName: 'Customer',
      role: 'العملاء',
      layout: { col: 0, row: 0 },
      schemaFields: ['PK Customer_ID', 'Name', 'Phone', 'Address'],
      columns: [
        {
          name: 'Customer_ID',
          type: 'INT',
          keyBadge: 'PK',
          encrypted: false,
          plainSample: '101',
          cipherSample: '101',
        },
        {
          name: 'Name',
          type: 'VARCHAR(100)',
          encrypted: true,
          plainSample: 'AHMED',
          cipherSample: 'DKPHG',
        },
        {
          name: 'Phone',
          type: 'VARCHAR(20)',
          encrypted: false,
          plainSample: '01000000001',
          cipherSample: '01000000001',
        },
        {
          name: 'Address',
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
      role: 'الموظفون',
      layout: { col: 0, row: 1 },
      schemaFields: ['PK Employee_ID', 'Name', 'Role', 'Phone'],
      columns: [
        {
          name: 'Employee_ID',
          type: 'INT',
          keyBadge: 'PK',
          encrypted: false,
          plainSample: '201',
          cipherSample: '201',
        },
        {
          name: 'Name',
          type: 'VARCHAR(100)',
          encrypted: true,
          plainSample: 'KARIM',
          cipherSample: 'NDULP',
        },
        {
          name: 'Role',
          type: 'VARCHAR(50)',
          encrypted: false,
          plainSample: 'Cashier',
          cipherSample: 'Cashier',
        },
        {
          name: 'Phone',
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
      role: 'قائمة الطعام',
      layout: { col: 0, row: 2 },
      schemaFields: ['PK Item_ID', 'Name', 'Category', 'Price', 'Description'],
      columns: [
        {
          name: 'Item_ID',
          type: 'INT',
          keyBadge: 'PK',
          encrypted: false,
          plainSample: '305',
          cipherSample: '305',
        },
        {
          name: 'Name',
          type: 'VARCHAR(100)',
          encrypted: false,
          plainSample: 'GRILLED',
          cipherSample: 'GRILLED',
        },
        {
          name: 'Category',
          type: 'VARCHAR(50)',
          encrypted: false,
          plainSample: 'Main',
          cipherSample: 'Main',
        },
        {
          name: 'Price',
          type: 'DECIMAL(10,2)',
          encrypted: false,
          plainSample: '180.00',
          cipherSample: '180.00',
        },
        {
          name: 'Description',
          type: 'VARCHAR(200)',
          encrypted: false,
          plainSample: 'Meal',
          cipherSample: 'Meal',
        },
      ],
    },
    {
      id: 'Orders',
      englishName: 'Orders',
      role: 'الطلبات',
      layout: { col: 1, row: 0 },
      schemaFields: [
        'PK Order_ID',
        'Order_Date',
        'Status',
        'Total_Price',
        'FK Customer_ID',
        'FK Employee_ID',
      ],
      columns: [
        {
          name: 'Order_ID',
          type: 'INT',
          keyBadge: 'PK',
          encrypted: false,
          plainSample: '5001',
          cipherSample: '5001',
        },
        {
          name: 'Order_Date',
          type: 'DATE',
          encrypted: false,
          plainSample: '2026-11-29',
          cipherSample: '2026-11-29',
        },
        {
          name: 'Status',
          type: 'VARCHAR(50)',
          encrypted: false,
          plainSample: 'Paid',
          cipherSample: 'Paid',
        },
        {
          name: 'Total_Price',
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
      role: 'عناصر الطلب',
      layout: { col: 1, row: 2 },
      schemaFields: [
        'PK/FK Order_ID',
        'PK/FK Item_ID',
        'Quantity',
        'Unit_Price',
        'Total_Price',
      ],
      columns: [
        {
          name: 'Order_ID',
          type: 'INT',
          keyBadge: 'PK/FK',
          encrypted: false,
          plainSample: '5001',
          cipherSample: '5001',
        },
        {
          name: 'Item_ID',
          type: 'INT',
          keyBadge: 'PK/FK',
          encrypted: false,
          plainSample: '305',
          cipherSample: '305',
        },
        {
          name: 'Quantity',
          type: 'INT',
          encrypted: false,
          plainSample: '2',
          cipherSample: '2',
        },
        {
          name: 'Unit_Price',
          type: 'DECIMAL(10,2)',
          encrypted: false,
          plainSample: '180.00',
          cipherSample: '180.00',
        },
        {
          name: 'Total_Price',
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
      role: 'الفاتورة',
      layout: { col: 2, row: 0 },
      schemaFields: [
        'PK Invoice_ID',
        'Invoice_Date',
        'Total_Amount',
        'FK Order_ID (UNIQUE)',
      ],
      columns: [
        {
          name: 'Invoice_ID',
          type: 'INT',
          keyBadge: 'PK',
          encrypted: false,
          plainSample: '7001',
          cipherSample: '7001',
        },
        {
          name: 'Invoice_Date',
          type: 'DATE',
          encrypted: false,
          plainSample: '2026-11-29',
          cipherSample: '2026-11-29',
        },
        {
          name: 'Total_Amount',
          type: 'DECIMAL(10,2)',
          encrypted: false,
          plainSample: '360.00',
          cipherSample: '360.00',
        },
        {
          name: 'Order_ID',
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
      role: 'الدفع',
      layout: { col: 2, row: 2 },
      schemaFields: [
        'PK Payment_ID',
        'Method',
        'Amount',
        'Payment_Date',
        'FK Invoice_ID (UNIQUE)',
      ],
      columns: [
        {
          name: 'Payment_ID',
          type: 'INT',
          keyBadge: 'PK',
          encrypted: false,
          plainSample: '9001',
          cipherSample: '9001',
        },
        {
          name: 'Method',
          type: 'VARCHAR(50)',
          encrypted: false,
          plainSample: 'Cash',
          cipherSample: 'Cash',
        },
        {
          name: 'Amount',
          type: 'DECIMAL(10,2)',
          encrypted: false,
          plainSample: '360.00',
          cipherSample: '360.00',
        },
        {
          name: 'Payment_Date',
          type: 'DATE',
          encrypted: false,
          plainSample: '2026-11-29',
          cipherSample: '2026-11-29',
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
  edges: [
    {
      id: 'cust-orders',
      from: 'Customer',
      to: 'Orders',
      cardinality: '1 : M',
      description: 'Customer → Orders (1 : M)',
    },
    {
      id: 'emp-orders',
      from: 'Employee',
      to: 'Orders',
      cardinality: '1 : M',
      description: 'Employee → Orders (1 : M)',
    },
    {
      id: 'orders-orderitem',
      from: 'Orders',
      to: 'Order_Item',
      cardinality: '1 : M',
      description: 'Orders → Order_Item (1 : M)',
    },
    {
      id: 'orderitem-menuitem',
      from: 'Menu_Item',
      to: 'Order_Item',
      cardinality: '1 : M',
      description: 'Menu_Item → Order_Item (M : 1)',
    },
    {
      id: 'orders-invoice',
      from: 'Orders',
      to: 'Invoice',
      cardinality: '1 : 1',
      description: 'Orders → Invoice (1 : 1)',
    },
    {
      id: 'invoice-payment',
      from: 'Invoice',
      to: 'Payment',
      cardinality: '1 : 1',
      description: 'Invoice → Payment (1 : 1)',
    },
  ] as ErdEdge[],
};

export const SLIDE_05 = {
  tag: '05 / الشخص الثالث',
  title: 'كيف تبدو البيانات قبل التشفير؟',
  tableHeading: 'dbo.Customer',
  rows: [
    { id: 101, name: 'AHMED', phone: '01000000001', address: 'CAIRO' },
    { id: 102, name: 'SARA', phone: '01000000002', address: 'ASSIUT' },
  ],
  note: 'البيانات المعروضة وهمية. في نسخة غير مشفرة تظهر الحقول النصية بصورة مباشرة.',
};

export const SLIDE_06 = {
  tag: '06 / الشخص الثالث',
  title: 'اختيار الحقول المراد تشفيرها',
  encryptedHeading: 'حقول نصية مشفرة',
  encryptedFields: ['Customer.Name', 'Customer.Address', 'Employee.Name'],
  unchangedHeading: 'حقول لا تتغير',
  unchangedFields: ['Customer_ID', 'Employee_ID', 'Phone', 'Price', 'Date'],
  sqlCode: `CREATE TABLE Customer (
  Customer_ID INT PRIMARY KEY,
  Name VARCHAR(100),
  Phone VARCHAR(20),
  Address VARCHAR(200)
);`,
  explanation:
    'نحتفظ ببنية الجدول الأصلية ونغير قيمة الحقول المختارة قبل الحفظ. لا نشفر الأرقام لأن طريقة المحاضرة تعتمد على الحروف اللاتينية.',
};

export const SLIDE_07 = {
  tag: '07 / الشخص الرابع',
  title: 'خوارزمية Caesar Cipher',
  encryptFormula: 'x = (m + K) mod 26',
  decryptFormula: 'x = (m − K) mod 26',
  description:
    'نرقم الحروف من 0 إلى 25، ثم نضيف مفتاح الإزاحة للتشفير ونطرحه لفك التشفير.',
  originalAlphabet: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''),
  encryptedAlphabet: 'DEFGHIJKLMNOPQRSTUVWXYZABC'.split(''),
  source: 'المحاضرة 4، ص 4–5. المفتاح المستخدم في العرض = 3.',
};

export const SLIDE_08 = {
  tag: '08 / الشخص الرابع',
  title: 'تجربة مباشرة: التشفير وفك التشفير',
  defaultText: 'HELLO',
  defaultKey: 3,
  exampleChain: 'HELLO → KHOOR → HELLO',
};

export const SLIDE_09 = {
  tag: '09 / الشخص الخامس',
  title: 'إدخال بيانات العميل — تجربة حية',
  sqlPlaceholder: '-- اضغط على زر الحفظ لعرض أمر SQL',
};

export const SLIDE_10 = {
  tag: '10 / الشخص الخامس',
  title: 'شكل قاعدة البيانات بعد التشفير',
  tableHeading: 'dbo.Customer — simulated storage',
  caption:
    'الأسماء والعناوين مشفرة، بينما رقم العميل والهاتف لم يتغيرا. كل صف يمكن استعادته بالمفتاح 3.',
};

export const SLIDE_11 = {
  tag: '11 / الشخص السادس',
  title: 'فك التشفير داخل صفحة HTML',
  selectSql: `SELECT Customer_ID, Name, Phone, Address
FROM Customer WHERE Customer_ID = 101;`,
  note: 'الاستعلام يجلب النص المشفر؛ ثم تقوم JavaScript بعملية فك التشفير. المفتاح الخاطئ ينتج نصًا مختلفًا ولا يمكن لقيصر اكتشاف الخطأ تلقائيًا.',
};

export const SLIDE_12 = {
  tag: '12 / الشخص السادس',
  title: 'النتائج وإدارة المخاطر',
  cards: [
    {
      heading: 'ما الذي أثبتناه؟',
      body: 'تحويل البيانات النصية إلى نص مشفر وإعادتها بالمفتاح، دون تغيير بنية الجداول أو العلاقات.',
    },
    {
      heading: 'حدود الطريقة',
      body: 'قيصر شفرة تعليمية يسهل كسرها، ولا توفر حماية حقيقية للبيانات الحساسة.',
    },
    {
      heading: 'المراجع',
      lines: [
        'محاضرة 4: ص 3–5 و8.',
        'محاضرة 1: السرية وإدارة المخاطر.',
        'محاضرة 3: حماية قواعد البيانات.',
        'ملف مشروع المطعم: ص 3–8.',
      ],
    },
  ],
  note: 'هذا العرض نموذج تفاعلي محلي: الجداول محاكاة في ذاكرة المتصفح، وليس اتصالًا فعليًا بـ SQL Server. إعادة تحميل الصفحة تعيد البيانات التجريبية.',
  closingHero: 'شكرًا لحسن استماعكم',
};

export const INITIAL_SIMULATED_DB: SimulatedCustomerRow[] = [
  {
    id: 101,
    name: caesarCipher('AHMED', 3),
    phone: '01000000001',
    address: caesarCipher('CAIRO', 3),
  },
  {
    id: 102,
    name: caesarCipher('SARA', 3),
    phone: '01000000002',
    address: caesarCipher('ASSIUT', 3),
  },
];
