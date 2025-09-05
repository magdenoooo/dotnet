export const problemSolvingQuestions = [
  {
    id: 1,
    title: "FizzBuzz Challenge",
    description: "اكتب برنامج يطبع الأرقام من 1 إلى 50، لكن:",
    requirements: [
      "استبدل الأرقام القابلة للقسمة على 3 بكلمة 'Fizz'",
      "استبدل الأرقام القابلة للقسمة على 5 بكلمة 'Buzz'", 
      "استبدل الأرقام القابلة للقسمة على 3 و 5 معاً بكلمة 'FizzBuzz'"
    ],
    examples: [
      {
        input: "الأرقام من 1 إلى 15",
        output: "1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz, 11, Fizz, 13, 14, FizzBuzz"
      }
    ],
    hints: [
      "استخدم حلقة for للتكرار من 1 إلى 50",
      "استخدم العامل % للتحقق من القسمة",
      "تحقق من القسمة على 15 أولاً (3×5)"
    ],
    validation: [
      "for",
      "fizz",
      "buzz",
      "%",
      "Console.WriteLine"
    ],
    sampleSolution: `using System;

class Program
{
    static void Main()
    {
        for (int i = 1; i <= 50; i++)
        {
            if (i % 15 == 0)
                Console.WriteLine("FizzBuzz");
            else if (i % 3 == 0)
                Console.WriteLine("Fizz");
            else if (i % 5 == 0)
                Console.WriteLine("Buzz");
            else
                Console.WriteLine(i);
        }
    }
}`
  },
  {
    id: 2,
    title: "حساب المجموع والمتوسط",
    description: "اكتب برنامج يحسب مجموع ومتوسط الأرقام في مصفوفة:",
    requirements: [
      "أنشئ مصفوفة تحتوي على الأرقام: {10, 20, 30, 40, 50}",
      "احسب مجموع جميع الأرقام",
      "احسب المتوسط",
      "اطبع النتائج"
    ],
    examples: [
      {
        input: "[10, 20, 30, 40, 50]",
        output: "المجموع: 150, المتوسط: 30"
      }
    ],
    hints: [
      "استخدم foreach أو for للمرور على المصفوفة",
      "المتوسط = المجموع ÷ عدد العناصر",
      "استخدم .Length للحصول على حجم المصفوفة"
    ],
    validation: [
      "int[]",
      "foreach",
      "Length",
      "Console.WriteLine"
    ],
    sampleSolution: `using System;

class Program
{
    static void Main()
    {
        int[] numbers = {10, 20, 30, 40, 50};
        int sum = 0;
        
        foreach (int num in numbers)
        {
            sum += num;
        }
        
        double average = (double)sum / numbers.Length;
        
        Console.WriteLine("المجموع: " + sum);
        Console.WriteLine("المتوسط: " + average);
    }
}`
  },
  {
    id: 3,
    title: "كشف النص المنعكس (Palindrome)",
    description: "اكتب برنامج يتحقق إذا كان النص قابل للقراءة بنفس الطريقة من اليسار واليمين:",
    requirements: [
      "اقرأ نص من المستخدم",
      "تحقق إذا كان النص palindrome",
      "اطبع النتيجة (صحيح أو خطأ)"
    ],
    examples: [
      {
        input: "madam",
        output: "النص palindrome: صحيح"
      },
      {
        input: "hello",
        output: "النص palindrome: خطأ"
      }
    ],
    hints: [
      "يمكنك عكس النص ومقارنته بالأصل",
      "أو استخدم مؤشرين من البداية والنهاية",
      "تجاهل المسافات والأحرف الكبيرة/الصغيرة"
    ],
    validation: [
      "string",
      "Console.ReadLine",
      "ToLower",
      "Console.WriteLine"
    ],
    sampleSolution: `using System;

class Program
{
    static void Main()
    {
        Console.Write("أدخل النص: ");
        string input = Console.ReadLine().ToLower();
        
        bool isPalindrome = true;
        int length = input.Length;
        
        for (int i = 0; i < length / 2; i++)
        {
            if (input[i] != input[length - 1 - i])
            {
                isPalindrome = false;
                break;
            }
        }
        
        Console.WriteLine("النص palindrome: " + isPalindrome);
    }
}`
  },
  {
    id: 4,
    title: "آلة حاسبة بسيطة",
    description: "اكتب برنامج آلة حاسبة تقوم بالعمليات الأساسية:",
    requirements: [
      "اقرأ رقمين من المستخدم",
      "اقرأ نوع العملية (+, -, *, /)",
      "احسب النتيجة واطبعها",
      "تعامل مع القسمة على صفر"
    ],
    examples: [
      {
        input: "10, 5, +",
        output: "النتيجة: 15"
      },
      {
        input: "10, 0, /",
        output: "خطأ: لا يمكن القسمة على صفر"
      }
    ],
    hints: [
      "استخدم switch للتحقق من نوع العملية",
      "استخدم double للأرقام العشرية",
      "تحقق من القسمة على صفر قبل الحساب"
    ],
    validation: [
      "Console.ReadLine",
      "double.Parse",
      "switch",
      "Console.WriteLine"
    ],
    sampleSolution: `using System;

class Program
{
    static void Main()
    {
        Console.Write("أدخل الرقم الأول: ");
        double num1 = double.Parse(Console.ReadLine());
        
        Console.Write("أدخل العملية (+, -, *, /): ");
        string operation = Console.ReadLine();
        
        Console.Write("أدخل الرقم الثاني: ");
        double num2 = double.Parse(Console.ReadLine());
        
        double result = 0;
        
        switch (operation)
        {
            case "+":
                result = num1 + num2;
                break;
            case "-":
                result = num1 - num2;
                break;
            case "*":
                result = num1 * num2;
                break;
            case "/":
                if (num2 == 0)
                {
                    Console.WriteLine("خطأ: لا يمكن القسمة على صفر");
                    return;
                }
                result = num1 / num2;
                break;
            default:
                Console.WriteLine("عملية غير صحيحة");
                return;
        }
        
        Console.WriteLine("النتيجة: " + result);
    }
}`
  },
  {
    id: 5,
    title: "رسم مثلث بالنجوم",
    description: "اكتب برنامج يرسم مثلث بالنجوم:",
    requirements: [
      "اقرأ ارتفاع المثلث من المستخدم",
      "ارسم مثلث بالنجوم (*)",
      "كل سطر يحتوي على عدد نجوم يساوي رقم السطر"
    ],
    examples: [
      {
        input: "5",
        output: "*\n**\n***\n****\n*****"
      }
    ],
    hints: [
      "استخدم حلقتين متداخلتين",
      "الحلقة الخارجية للأسطر",
      "الحلقة الداخلية للنجوم في كل سطر"
    ],
    validation: [
      "for",
      "Console.Write",
      "Console.WriteLine",
      "int.Parse"
    ],
    sampleSolution: `using System;

class Program
{
    static void Main()
    {
        Console.Write("أدخل ارتفاع المثلث: ");
        int height = int.Parse(Console.ReadLine());
        
        for (int i = 1; i <= height; i++)
        {
            for (int j = 1; j <= i; j++)
            {
                Console.Write("*");
            }
            Console.WriteLine();
        }
    }
}`
  }
];