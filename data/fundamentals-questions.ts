export const fundamentalsQuestions = [
  // Hello World & Basics
  {
    id: 1,
    category: "Hello World",
    question: "ما هو الأمر الصحيح لطباعة 'Hello World' في C#؟",
    options: [
      "Console.WriteLine('Hello World');",
      'Console.WriteLine("Hello World");',
      "print('Hello World');",
      "echo('Hello World');"
    ],
    correctAnswer: 'Console.WriteLine("Hello World");',
    explanation: "في C# نستخدم Console.WriteLine() مع علامات التنصيص المزدوجة للنصوص"
  },
  {
    id: 2,
    category: "Variables & Data Types",
    question: "أي من الطرق التالية صحيحة لإعلان متغير صحيح في C#؟",
    options: [
      "int number = 10;",
      "integer number = 10;",
      "num number = 10;",
      "var number = '10';"
    ],
    correctAnswer: "int number = 10;",
    explanation: "int هو النوع الصحيح للأعداد الصحيحة في C#"
  },
  {
    id: 3,
    category: "Variables & Data Types",
    question: "ما نوع البيانات المناسب لتخزين النص في C#؟",
    options: [
      "string",
      "text",
      "char",
      "varchar"
    ],
    correctAnswer: "string",
    explanation: "string هو النوع المخصص لتخزين النصوص في C#"
  },
  {
    id: 4,
    category: "Variables & Data Types",
    question: "أي من القيم التالية يمكن تخزينها في متغير من نوع bool؟",
    options: [
      "true",
      "1",
      "'yes'",
      "كل ما سبق"
    ],
    correctAnswer: "true",
    explanation: "المتغيرات من نوع bool تقبل فقط القيم true أو false"
  },
  {
    id: 5,
    category: "Operators",
    question: "ما نتيجة العملية التالية: 10 % 3",
    options: [
      "3",
      "1",
      "3.33",
      "0"
    ],
    correctAnswer: "1",
    explanation: "العامل % يعطي باقي القسمة، وباقي قسمة 10 على 3 هو 1"
  },
  {
    id: 6,
    category: "Input/Output",
    question: "ما الأمر المستخدم لقراءة مدخل من المستخدم في C#؟",
    options: [
      "Console.ReadLine()",
      "Console.Read()",
      "input()",
      "Scanner.read()"
    ],
    correctAnswer: "Console.ReadLine()",
    explanation: "Console.ReadLine() يقرأ سطر كامل من المدخل"
  },
  {
    id: 7,
    category: "Conditions",
    question: "ما المخرج التالي؟",
    code: `int x = 5;
if (x > 3)
    Console.WriteLine("كبير");
else
    Console.WriteLine("صغير");`,
    options: [
      "كبير",
      "صغير",
      "خطأ",
      "لا شيء"
    ],
    correctAnswer: "كبير",
    explanation: "5 أكبر من 3، لذا سيتم تنفيذ الجزء الأول من الشرط"
  },
  {
    id: 8,
    category: "Conditions",
    question: "متى نستخدم switch statement؟",
    options: [
      "عندما نريد مقارنة متغير بعدة قيم محددة",
      "عندما نريد عمل حلقات تكرار",
      "عندما نريد إعلان متغيرات",
      "عندما نريد كتابة دوال"
    ],
    correctAnswer: "عندما نريد مقارنة متغير بعدة قيم محددة",
    explanation: "switch يستخدم لمقارنة متغير واحد بعدة قيم ثابتة"
  },
  {
    id: 9,
    category: "Loops",
    question: "كم مرة ستتكرر الحلقة التالية؟",
    code: `for (int i = 0; i < 5; i++)
{
    Console.WriteLine(i);
}`,
    options: [
      "4 مرات",
      "5 مرات",
      "6 مرات",
      "لا نهائية"
    ],
    correctAnswer: "5 مرات",
    explanation: "الحلقة تبدأ من 0 وتنتهي عند 4، أي 5 مرات (0,1,2,3,4)"
  },
  {
    id: 10,
    category: "Loops",
    question: "ما الفرق بين while و do-while؟",
    options: [
      "while تتحقق من الشرط قبل التنفيذ، do-while بعد التنفيذ",
      "لا يوجد فرق",
      "while أسرع من do-while",
      "do-while تستخدم للأعداد فقط"
    ],
    correctAnswer: "while تتحقق من الشرط قبل التنفيذ، do-while بعد التنفيذ",
    explanation: "while تتحقق من الشرط أولاً، بينما do-while تنفذ مرة واحدة على الأقل ثم تتحقق"
  },
  {
    id: 11,
    category: "Functions",
    question: "ما الطريقة الصحيحة لإعلان دالة تستقبل رقمين وترجع مجموعهما؟",
    options: [
      "int Add(int a, int b) { return a + b; }",
      "function Add(a, b) { return a + b; }",
      "def Add(a, b): return a + b",
      "Add(int a, int b) = a + b"
    ],
    correctAnswer: "int Add(int a, int b) { return a + b; }",
    explanation: "في C# نبدأ بنوع الإرجاع، ثم اسم الدالة، ثم المعاملات"
  },
  {
    id: 12,
    category: "Arrays",
    question: "كيف نعلن مصفوفة من الأعداد الصحيحة بحجم 5؟",
    options: [
      "int[] numbers = new int[5];",
      "int numbers[5];",
      "array numbers = new int[5];",
      "int[5] numbers;"
    ],
    correctAnswer: "int[] numbers = new int[5];",
    explanation: "في C# نستخدم [] بعد النوع لإعلان المصفوفات"
  },
  {
    id: 13,
    category: "String Manipulation",
    question: "ما ناتج الكود التالي؟",
    code: `string name = "Ahmed";
Console.WriteLine(name.ToUpper());`,
    options: [
      "AHMED",
      "ahmed",
      "Ahmed",
      "خطأ"
    ],
    correctAnswer: "AHMED",
    explanation: "ToUpper() تحول جميع الحروف إلى أحرف كبيرة"
  },
  {
    id: 14,
    category: "String Manipulation",
    question: "كيف نحصل على طول النص في C#؟",
    options: [
      "text.Length",
      "text.length()",
      "text.size()",
      "Length(text)"
    ],
    correctAnswer: "text.Length",
    explanation: "Length هو خاصية (property) وليس دالة، لذا لا نحتاج أقواس"
  },
  {
    id: 15,
    category: "Type Casting",
    question: "أي من الطرق التالية صحيحة لتحويل string إلى int؟",
    options: [
      "int.Parse(stringValue)",
      "(int)stringValue",
      "stringValue.toInt()",
      "convert(stringValue)"
    ],
    correctAnswer: "int.Parse(stringValue)",
    explanation: "int.Parse() هي الطريقة الصحيحة لتحويل النصوص إلى أرقام"
  },
  {
    id: 16,
    category: "Exception Handling",
    question: "ما الغرض من استخدام try-catch؟",
    options: [
      "التعامل مع الأخطاء والاستثناءات",
      "إنشاء حلقات تكرار",
      "إعلان المتغيرات",
      "كتابة الدوال"
    ],
    correctAnswer: "التعامل مع الأخطاء والاستثناءات",
    explanation: "try-catch يستخدم لالتقاط الأخطاء والتعامل معها بطريقة آمنة"
  },
  {
    id: 17,
    category: "Classes & Objects",
    question: "ما هو الكلاس (Class)؟",
    options: [
      "قالب أو نموذج لإنشاء كائنات",
      "نوع من البيانات البدائية",
      "دالة معقدة",
      "متغير كبير"
    ],
    correctAnswer: "قالب أو نموذج لإنشاء كائنات",
    explanation: "الكلاس هو مخطط أو قالب يحدد خصائص وسلوكيات الكائنات"
  },
  {
    id: 18,
    category: "Classes & Objects",
    question: "كيف ننشئ كائن من كلاس اسمه Person؟",
    options: [
      "Person person = new Person();",
      "Person person = Person();",
      "new Person person;",
      "Person person;"
    ],
    correctAnswer: "Person person = new Person();",
    explanation: "نستخدم الكلمة new لإنشاء كائن جديد من الكلاس"
  },
  {
    id: 19,
    category: "Constructors",
    question: "ما هو Constructor؟",
    options: [
      "دالة خاصة تُستدعى عند إنشاء كائن جديد",
      "متغير خاص بالكلاس",
      "طريقة لحذف الكائنات",
      "نوع من البيانات"
    ],
    correctAnswer: "دالة خاصة تُستدعى عند إنشاء كائن جديد",
    explanation: "Constructor يُستدعى تلقائياً عند إنشاء كائن لتهيئة قيمه الابتدائية"
  },
  {
    id: 20,
    category: "Static vs Instance",
    question: "ما الفرق بين static و non-static members؟",
    options: [
      "static ينتمي للكلاس، non-static ينتمي للكائن",
      "static أسرع من non-static",
      "static للأعداد، non-static للنصوص",
      "لا يوجد فرق"
    ],
    correctAnswer: "static ينتمي للكلاس، non-static ينتمي للكائن",
    explanation: "العناصر الثابتة (static) مشتركة بين جميع الكائنات، بينما non-static خاص لكل كائن"
  },
  {
    id: 21,
    category: "Access Modifiers",
    question: "ما معنى الكلمة المفتاحية private؟",
    options: [
      "يمكن الوصول إليها من داخل الكلاس فقط",
      "يمكن الوصول إليها من أي مكان",
      "يمكن الوصول إليها من الكلاسات المشتقة فقط",
      "يمكن الوصول إليها من نفس المجموعة فقط"
    ],
    correctAnswer: "يمكن الوصول إليها من داخل الكلاس فقط",
    explanation: "private تجعل العنصر مرئياً فقط داخل الكلاس المُعرف فيه"
  },
  {
    id: 22,
    category: "Inheritance",
    question: "ما الكلمة المستخدمة للوراثة في C#؟",
    options: [
      ":",
      "extends",
      "inherits",
      "derives"
    ],
    correctAnswer: ":",
    explanation: "في C# نستخدم : لتحديد الوراثة بين الكلاسات"
  },
  {
    id: 23,
    category: "Polymorphism",
    question: "ما هو Method Overloading؟",
    options: [
      "إنشاء عدة دوال بنفس الاسم ومعاملات مختلفة",
      "تغيير تنفيذ دالة في الكلاس المشتق",
      "حذف دالة من الكلاس",
      "إخفاء دالة"
    ],
    correctAnswer: "إنشاء عدة دوال بنفس الاسم ومعاملات مختلفة",
    explanation: "Overloading يسمح بوجود عدة دوال بنفس الاسم لكن معاملات مختلفة"
  },
  {
    id: 24,
    category: "Interfaces",
    question: "ما خصائص Interface؟",
    options: [
      "يحتوي على تواقيع الدوال فقط بدون تنفيذ",
      "يحتوي على دوال مع تنفيذها",
      "يحتوي على متغيرات فقط",
      "نفس الكلاس العادي"
    ],
    correctAnswer: "يحتوي على تواقيع الدوال فقط بدون تنفيذ",
    explanation: "Interface يحدد عقد (contract) يجب على الكلاسات المُنفِذة اتباعه"
  },
  {
    id: 25,
    category: "Abstract Classes",
    question: "متى نستخدم Abstract Class؟",
    options: [
      "عندما نريد كلاس لا يمكن إنشاء كائنات منه مباشرة",
      "عندما نريد كلاس عادي",
      "عندما نريد interface",
      "عندما نريد struct"
    ],
    correctAnswer: "عندما نريد كلاس لا يمكن إنشاء كائنات منه مباشرة",
    explanation: "Abstract Class يُستخدم كقالب للكلاسات الأخرى ولا يمكن إنشاء كائنات منه"
  },
  {
    id: 26,
    category: "Collections",
    question: "ما الفرق بين Array و List؟",
    options: [
      "Array حجم ثابت، List حجم متغير",
      "Array أسرع من List",
      "List للنصوص، Array للأرقام",
      "لا يوجد فرق"
    ],
    correctAnswer: "Array حجم ثابت، List حجم متغير",
    explanation: "المصفوفات لها حجم ثابت، بينما القوائم يمكن إضافة وحذف العناصر منها"
  },
  {
    id: 27,
    category: "LINQ",
    question: "ما هو LINQ؟",
    options: [
      "تقنية للاستعلام عن البيانات في C#",
      "نوع من قواعد البيانات",
      "مكتبة للرسوميات",
      "أداة للتشبيك"
    ],
    correctAnswer: "تقنية للاستعلام عن البيانات في C#",
    explanation: "LINQ يوفر طريقة موحدة للاستعلام عن البيانات من مصادر مختلفة"
  },
  {
    id: 28,
    category: "File I/O",
    question: "كيف نقرأ محتوى ملف نصي في C#؟",
    options: [
      "File.ReadAllText(filePath)",
      "File.Read(filePath)",
      "ReadFile(filePath)",
      "Open(filePath)"
    ],
    correctAnswer: "File.ReadAllText(filePath)",
    explanation: "File.ReadAllText() يقرأ محتوى الملف النصي بالكامل كنص واحد"
  },
  {
    id: 29,
    category: "DateTime",
    question: "كيف نحصل على التاريخ والوقت الحالي؟",
    options: [
      "DateTime.Now",
      "DateTime.Today",
      "new DateTime()",
      "DateTime.Current"
    ],
    correctAnswer: "DateTime.Now",
    explanation: "DateTime.Now يعطي التاريخ والوقت الحالي"
  },
  {
    id: 30,
    category: "Best Practices",
    question: "ما أفضل طريقة لتسمية المتغيرات في C#؟",
    options: [
      "camelCase للمتغيرات المحلية، PascalCase للخصائص",
      "كلها بأحرف صغيرة",
      "كلها بأحرف كبيرة",
      "استخدام أرقام في البداية"
    ],
    correctAnswer: "camelCase للمتغيرات المحلية، PascalCase للخصائص",
    explanation: "هذا هو المعيار المُتبع في C# حسب إرشادات Microsoft"
  }
];