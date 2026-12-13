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
  sample: string;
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

export const COVER_DATA: CoverMetadata = {
  institute: 'المعهد العالى للحاسب ونظم المعلومات',
  department: 'قسم نظم ومعلومات الاعمال',
  projectLabel: '(أسم المشروع )',
  projectTitle: '(التشفير وأمن المعلومات)',
  labBrand: 'RESTAURANT / DATABASE LAB',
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
  tag: '01 / نظرة عامة',
  title: 'نظام قاعدة بيانات المطعم',
  heroEnglish: 'Restaurant Database & ERD Architecture',
  intro:
    'تصميم وتحليل قاعدة بيانات متكاملة لإدارة المطاعم تضم العملاء والموظفين والطلبات وقائمة الطعام والفواتير والمدفوعات.',
  cards: [
    {
      heading: 'تنظيم البيانات',
      body: 'تخزين وإدارة بيانات العملاء والموظفين والطلبات والأصناف في جداول مترابطة.',
      tone: 'rose' as const,
    },
    {
      heading: 'الهدف',
      body: 'بناء مخطط علاقات (ERD) واضح يربط الجداول عبر المفاتيح الأساسية والخارجية.',
      tone: 'emerald' as const,
    },
    {
      heading: 'النطاق',
      body: 'سبعة جداول رئيسية تغطي دورة الطلب والفاتورة والدفع داخل المطعم.',
      tone: 'cyan' as const,
    },
  ],
};

export const SLIDE_03_04 = {
  erdTag: '02 / مخطط العلاقات',
  erdTitle: 'ERD — العلاقات بين الجداول',
  erdCaption:
    'العميل والموظف يرتبطان بالطلبات، وعناصر الطلب تربط الطلب بقائمة الطعام، ثم الفاتورة والدفع.',
  erdSource: 'إعادة رسم مبسطة وفق علاقات كود SQL في المشروع، ص 5–8.',
  schemaTag: '03 / بنية الجداول',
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
        { name: 'Customer_ID', type: 'INT', keyBadge: 'PK', sample: '101' },
        { name: 'Name', type: 'VARCHAR(100)', sample: 'AHMED' },
        { name: 'Phone', type: 'VARCHAR(20)', sample: '01000000001' },
        { name: 'Address', type: 'VARCHAR(200)', sample: 'CAIRO' },
      ],
    },
    {
      id: 'Employee',
      englishName: 'Employee',
      role: 'الموظفون',
      layout: { col: 0, row: 1 },
      schemaFields: ['PK Employee_ID', 'Name', 'Role', 'Phone'],
      columns: [
        { name: 'Employee_ID', type: 'INT', keyBadge: 'PK', sample: '201' },
        { name: 'Name', type: 'VARCHAR(100)', sample: 'KARIM' },
        { name: 'Role', type: 'VARCHAR(50)', sample: 'Cashier' },
        { name: 'Phone', type: 'VARCHAR(20)', sample: '01122334455' },
      ],
    },
    {
      id: 'Menu_Item',
      englishName: 'Menu_Item',
      role: 'قائمة الطعام',
      layout: { col: 0, row: 2 },
      schemaFields: ['PK Item_ID', 'Name', 'Category', 'Price', 'Description'],
      columns: [
        { name: 'Item_ID', type: 'INT', keyBadge: 'PK', sample: '305' },
        { name: 'Name', type: 'VARCHAR(100)', sample: 'GRILLED' },
        { name: 'Category', type: 'VARCHAR(50)', sample: 'Main' },
        { name: 'Price', type: 'DECIMAL(10,2)', sample: '180.00' },
        { name: 'Description', type: 'VARCHAR(200)', sample: 'Meal' },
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
        { name: 'Order_ID', type: 'INT', keyBadge: 'PK', sample: '5001' },
        { name: 'Order_Date', type: 'DATE', sample: '2026-11-29' },
        { name: 'Status', type: 'VARCHAR(50)', sample: 'Paid' },
        { name: 'Total_Price', type: 'DECIMAL(10,2)', sample: '360.00' },
        { name: 'Customer_ID', type: 'INT', keyBadge: 'FK', sample: '101' },
        { name: 'Employee_ID', type: 'INT', keyBadge: 'FK', sample: '201' },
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
        { name: 'Order_ID', type: 'INT', keyBadge: 'PK/FK', sample: '5001' },
        { name: 'Item_ID', type: 'INT', keyBadge: 'PK/FK', sample: '305' },
        { name: 'Quantity', type: 'INT', sample: '2' },
        { name: 'Unit_Price', type: 'DECIMAL(10,2)', sample: '180.00' },
        { name: 'Total_Price', type: 'DECIMAL(10,2)', sample: '360.00' },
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
        { name: 'Invoice_ID', type: 'INT', keyBadge: 'PK', sample: '7001' },
        { name: 'Invoice_Date', type: 'DATE', sample: '2026-11-29' },
        { name: 'Total_Amount', type: 'DECIMAL(10,2)', sample: '360.00' },
        { name: 'Order_ID', type: 'INT UNIQUE', keyBadge: 'FK', sample: '5001' },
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
        { name: 'Payment_ID', type: 'INT', keyBadge: 'PK', sample: '9001' },
        { name: 'Method', type: 'VARCHAR(50)', sample: 'Cash' },
        { name: 'Amount', type: 'DECIMAL(10,2)', sample: '360.00' },
        { name: 'Payment_Date', type: 'DATE', sample: '2026-11-29' },
        { name: 'Invoice_ID', type: 'INT UNIQUE', keyBadge: 'FK', sample: '7001' },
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

export const SAMPLE_DATA_SLIDE = {
  tag: '04 / نموذج البيانات و SQL',
  title: 'نموذج جدول العملاء وأوامر SQL',
  tableHeading: 'dbo.Customer',
  rows: [
    { id: 101, name: 'AHMED', phone: '01000000001', address: 'CAIRO' },
    { id: 102, name: 'SARA', phone: '01000000002', address: 'ASSIUT' },
  ],
  sqlCode: `CREATE DATABASE RESTAURANT;
GO
USE RESTAURANT;

CREATE TABLE Customer (
  Customer_ID INT PRIMARY KEY,
  Name VARCHAR(100),
  Phone VARCHAR(20),
  Address VARCHAR(200)
);

CREATE TABLE Orders (
  Order_ID INT PRIMARY KEY,
  Order_Date DATE,
  Status VARCHAR(50),
  Total_Price DECIMAL(10,2),
  Customer_ID INT,
  Employee_ID INT,
  FOREIGN KEY (Customer_ID) REFERENCES Customer(Customer_ID),
  FOREIGN KEY (Employee_ID) REFERENCES Employee(Employee_ID)
);`,
  note: 'البيانات المعروضة نموذج توضيحي لبنية جدول العملاء وربطه بجدول الطلبات.',
};

export const CLOSING_SLIDE = {
  tag: '05 / الخاتمة',
  title: 'ملخص التصميم والنتائج',
  cards: [
    {
      heading: 'هيكل قاعدة البيانات',
      body: 'سبعة جداول مترابطة تغطي بيانات العملاء والموظفين والأصناف والطلبات والفواتير والمدفوعات.',
    },
    {
      heading: 'تكامل العلاقات',
      body: 'ربط الجداول عبر المفاتيح الأساسية (PK) والخارجية (FK) بعلاقات (1:M) و(1:1) لضمان دقة البيانات.',
    },
    {
      heading: 'المراجع',
      lines: [
        'محاضرة 1: السرية وإدارة المخاطر.',
        'محاضرة 3: حماية قواعد البيانات.',
        'ملف مشروع المطعم: ص 3–8.',
      ],
    },
  ],
  closingHero: 'شكرًا لحسن استماعكم',
};
