export const QUIZZES = {
  html: [
    {
      id: 'html-quiz-1',
      title: 'HTML Basics Quiz',
      type: 'quiz',
      language: 'html',
      questions: [
        {
          q: 'What does HTML stand for?',
          options: ['HyperText Markup Language', 'High Tech Modern Language', 'HyperTransfer Markup Links', 'HyperText Modern Layout'],
          correct: 0,
          explanation: 'HTML stands for HyperText Markup Language — it\'s the standard markup language for creating web pages.',
        },
        {
          q: 'Which tag is used for the LARGEST heading?',
          options: ['<h6>', '<h1>', '<header>', '<big>'],
          correct: 1,
          explanation: '<h1> is the largest heading. There are 6 levels: <h1> through <h6>, with <h1> being the most important.',
        },
        {
          q: 'Which tag creates a hyperlink?',
          options: ['<link>', '<href>', '<a>', '<url>'],
          correct: 2,
          explanation: 'The <a> (anchor) tag creates hyperlinks. The destination is set with the href attribute.',
        },
        {
          q: 'What attribute is required for the <img> tag for accessibility?',
          options: ['src', 'href', 'alt', 'title'],
          correct: 2,
          explanation: 'The alt attribute provides alternative text for an image. It\'s essential for screen readers and when the image fails to load.',
        },
        {
          q: 'Which tag creates an unordered (bulleted) list?',
          options: ['<ol>', '<list>', '<ul>', '<li>'],
          correct: 2,
          explanation: '<ul> creates an unordered list with bullet points. <ol> creates an ordered (numbered) list. <li> is used for each list item inside both.',
        },
        {
          q: 'Where does the <title> tag go?',
          options: ['In the <body>', 'In the <head>', 'At the top of <html>', 'Anywhere'],
          correct: 1,
          explanation: 'The <title> tag goes inside the <head> section. It sets the text shown in the browser tab.',
        },
      ],
      codeChallenge: {
        instruction: 'Fix the broken HTML below. There are 3 errors to find and fix:',
        brokenCode: `<!DOCTYPE html>
<html>
  <head>
    <title>My Page<title>
  </head>
  <body>
    <h1>Welcome!</h2>
    <p>Click <a href="https://www.google.com>Google</a> to search.</p>
    <img src="photo.jpg" width="200">
  </body>
</html>`,
        solution: `<!DOCTYPE html>
<html>
  <head>
    <title>My Page</title>
  </head>
  <body>
    <h1>Welcome!</h1>
    <p>Click <a href="https://www.google.com">Google</a> to search.</p>
    <img src="photo.jpg" alt="A photo" width="200">
  </body>
</html>`,
        hints: [
          'Check the closing tag for <title>',
          'The closing tag for <h1> should match its opening tag',
          'The href value is missing a closing quote — and alt is missing from img',
        ],
        checks: [
          { test: 'includes("</title>")', msg: 'Title tag needs a proper closing </title>' },
          { test: 'includes("</h1>")', msg: 'Heading should close with </h1> not </h2>' },
          { test: 'match(/href="[^"]*"/)','msg': 'The href attribute value needs closing quotes' },
          { test: 'includes("alt=")', msg: 'Image should have an alt attribute' },
        ],
      },
    },
  ],
  css: [
    {
      id: 'css-quiz-1',
      title: 'CSS Basics Quiz',
      type: 'quiz',
      language: 'html',
      questions: [
        {
          q: 'How do you select all <p> elements in CSS?',
          options: ['.p { }', '#p { }', 'p { }', '*p { }'],
          correct: 2,
          explanation: 'Use the element name directly: p { }. A dot (.) selects classes, # selects IDs.',
        },
        {
          q: 'Which property changes the text color?',
          options: ['text-color', 'font-color', 'color', 'foreground'],
          correct: 2,
          explanation: 'The color property sets the text color in CSS. Example: color: red;',
        },
        {
          q: 'Which value of "display" enables flexbox?',
          options: ['block', 'flex', 'inline', 'grid'],
          correct: 1,
          explanation: 'display: flex enables the flexbox layout model on a container element.',
        },
        {
          q: 'What does "margin: 0 auto" do?',
          options: ['Removes all margins', 'Centers an element horizontally', 'Sets margin to automatic', 'Centers text'],
          correct: 1,
          explanation: 'margin: 0 auto sets top/bottom margin to 0 and left/right to auto, which horizontally centers a block element (that has a set width).',
        },
        {
          q: 'Which selector has the highest specificity?',
          options: ['p { }', '.class { }', '#id { }', '* { }'],
          correct: 2,
          explanation: 'ID selectors (#id) have higher specificity than class selectors (.class), which are higher than element selectors (p). Inline styles are highest of all.',
        },
      ],
      codeChallenge: {
        instruction: 'Style the HTML below to match these requirements:\n• Body background: #f0f4f8\n• h1 color: #2c3e50, centered, font-size 36px\n• p color: #666, font-size 16px\n• .card: white background, padding 20px, border-radius 8px',
        brokenCode: `<!DOCTYPE html>
<html>
  <head>
    <title>CSS Challenge</title>
    <style>
      /* Add your CSS here */

    </style>
  </head>
  <body>
    <h1>Hello CSS!</h1>
    <div class="card">
      <p>This card needs styling.</p>
      <p>Make it look great!</p>
    </div>
  </body>
</html>`,
        solution: `<!DOCTYPE html>
<html>
  <head>
    <title>CSS Challenge</title>
    <style>
      body {
        background-color: #f0f4f8;
        font-family: Arial, sans-serif;
        padding: 20px;
      }
      h1 {
        color: #2c3e50;
        text-align: center;
        font-size: 36px;
      }
      p {
        color: #666;
        font-size: 16px;
      }
      .card {
        background: white;
        padding: 20px;
        border-radius: 8px;
      }
    </style>
  </head>
  <body>
    <h1>Hello CSS!</h1>
    <div class="card">
      <p>This card needs styling.</p>
      <p>Make it look great!</p>
    </div>
  </body>
</html>`,
        hints: [
          'Add styles inside the <style> tag',
          'Use background-color: #f0f4f8 on body',
          'Use text-align: center to center the heading',
          'Target .card with a dot: .card { }',
        ],
        checks: [
          { test: 'includes("background-color: #f0f4f8") || includes("background: #f0f4f8")', msg: 'Set the body background-color to #f0f4f8' },
          { test: 'includes("text-align: center")', msg: 'Center the h1 with text-align: center' },
          { test: 'includes("#2c3e50")', msg: 'Set the h1 color to #2c3e50' },
          { test: 'includes(".card")', msg: 'Target .card using the class selector (.card { })' },
          { test: 'includes("border-radius")', msg: 'Add border-radius to .card' },
        ],
      },
    },
  ],
  javascript: [
    {
      id: 'js-quiz-1',
      title: 'JavaScript Basics Quiz',
      type: 'quiz',
      language: 'html',
      questions: [
        {
          q: 'Which keyword declares a variable that cannot be changed?',
          options: ['let', 'var', 'const', 'fix'],
          correct: 2,
          explanation: 'const declares a constant — a variable that cannot be reassigned. Use let for variables that need to change.',
        },
        {
          q: 'What does console.log() do?',
          options: ['Shows an alert popup', 'Writes to the page', 'Prints to the browser console', 'Logs errors only'],
          correct: 2,
          explanation: 'console.log() prints output to the browser\'s developer console (F12 → Console). It\'s the main debugging tool.',
        },
        {
          q: 'What is the correct way to write a JavaScript comment?',
          options: ['<!-- comment -->', '/* comment', '// comment', '## comment'],
          correct: 2,
          explanation: '// is a single-line comment in JavaScript. You can also use /* ... */ for multi-line comments.',
        },
        {
          q: 'What does typeof "hello" return?',
          options: ['"text"', '"String"', '"string"', 'String'],
          correct: 2,
          explanation: 'typeof returns a lowercase string. typeof "hello" returns "string". typeof 42 returns "number". typeof true returns "boolean".',
        },
        {
          q: 'Which is the correct template literal syntax?',
          options: ['"Hello ${name}"', '\'Hello ${name}\'', '`Hello ${name}`', '"Hello " + ${name}'],
          correct: 2,
          explanation: 'Template literals use backticks (`) and ${} for variable interpolation. Regular quote strings cannot use ${}.',
        },
        {
          q: 'What does the === operator check?',
          options: ['Only value', 'Only type', 'Value AND type', 'Assignment'],
          correct: 2,
          explanation: '=== (strict equality) checks both value AND type. 5 === "5" is false. Always prefer === over == in JavaScript.',
        },
      ],
      codeChallenge: {
        instruction: 'Complete the function below that returns a greeting message. It should:\n• Return "Good morning, [name]!" if hour < 12\n• Return "Good afternoon, [name]!" if hour < 18\n• Return "Good evening, [name]!" otherwise',
        brokenCode: `<!DOCTYPE html>
<html>
<head><title>JS Challenge</title></head>
<body>
<div id="output"></div>
<script>
  function getGreeting(name, hour) {
    // Complete this function!
    // Hint: use if / else if / else



  }

  // Test your function (don't change these)
  document.getElementById("output").innerHTML = \`
    <p>\${getGreeting("Thabo", 9)}</p>
    <p>\${getGreeting("Amara", 14)}</p>
    <p>\${getGreeting("Sipho", 20)}</p>
  \`;
</script>
</body>
</html>`,
        solution: `<!DOCTYPE html>
<html>
<head><title>JS Challenge</title></head>
<body>
<div id="output"></div>
<script>
  function getGreeting(name, hour) {
    if (hour < 12) {
      return \`Good morning, \${name}!\`;
    } else if (hour < 18) {
      return \`Good afternoon, \${name}!\`;
    } else {
      return \`Good evening, \${name}!\`;
    }
  }

  document.getElementById("output").innerHTML = \`
    <p>\${getGreeting("Thabo", 9)}</p>
    <p>\${getGreeting("Amara", 14)}</p>
    <p>\${getGreeting("Sipho", 20)}</p>
  \`;
</script>
</body>
</html>`,
        hints: [
          'Use if (hour < 12) for morning',
          'Use else if (hour < 18) for afternoon',
          'The else handles evening',
          'Return a template literal: return `Good morning, ${name}!`',
        ],
        checks: [
          { test: 'includes("if")', msg: 'Use an if statement to check the hour' },
          { test: 'includes("return")', msg: 'Your function needs to return a value' },
          { test: 'includes("morning") && includes("afternoon") && includes("evening")', msg: 'Handle morning, afternoon, and evening cases' },
          { test: 'includes("${name}")', msg: 'Include the name in your greeting using ${name}' },
        ],
      },
    },
  ],
  python: [
    {
      id: 'py-quiz-1',
      title: 'Python Basics Quiz',
      type: 'quiz',
      language: 'python',
      questions: [
        {
          q: 'How do you print "Hello" in Python?',
          options: ['console.log("Hello")', 'print("Hello")', 'echo "Hello"', 'puts "Hello"'],
          correct: 1,
          explanation: 'Python uses print() to output text. Unlike JavaScript\'s console.log() or PHP\'s echo, Python\'s syntax is simple and readable.',
        },
        {
          q: 'What is the correct way to write a comment in Python?',
          options: ['// comment', '/* comment */', '# comment', '<!-- comment -->'],
          correct: 2,
          explanation: '# is the comment character in Python. Everything after # on a line is ignored by Python.',
        },
        {
          q: 'What is the output of: print(type(3.14))?',
          options: ["<class 'number'>", "<class 'decimal'>", "<class 'float'>", "<class 'double'>"],
          correct: 2,
          explanation: '3.14 is a float (floating-point number) in Python. type() returns the class/type of any value.',
        },
        {
          q: 'Which Python keyword starts a function definition?',
          options: ['function', 'func', 'def', 'fn'],
          correct: 2,
          explanation: 'Python uses def to define a function. Example: def my_function(): — notice the colon at the end!',
        },
        {
          q: 'How do you access the first item in a list called "items"?',
          options: ['items.first()', 'items(0)', 'items[1]', 'items[0]'],
          correct: 3,
          explanation: 'Python lists are zero-indexed — the first item is at index 0: items[0]. items[1] would be the second item.',
        },
        {
          q: 'What does len([1, 2, 3, 4]) return?',
          options: ['3', '4', '5', 'Error'],
          correct: 1,
          explanation: 'len() returns the number of items in a list (or characters in a string). [1, 2, 3, 4] has 4 items, so len() returns 4.',
        },
      ],
      codeChallenge: {
        instruction: 'Write a Python function called calculate_bmi that:\n• Takes two parameters: weight_kg and height_m\n• Calculates BMI = weight / height²\n• Returns a string: "Underweight" (BMI < 18.5), "Normal" (18.5–24.9), "Overweight" (BMI ≥ 25)\n• Print the result for 3 test cases',
        brokenCode: `# BMI Calculator
# BMI = weight (kg) / height (m) squared

def calculate_bmi(weight_kg, height_m):
    # Step 1: Calculate BMI
    bmi = weight_kg / (height_m ** 2)

    # Step 2: Determine category
    # Complete this part!


    # Step 3: Return formatted result
    return f"BMI: {bmi:.1f} - {category}"


# Test cases (don't change these)
print(calculate_bmi(50, 1.70))   # Should be Underweight
print(calculate_bmi(70, 1.75))   # Should be Normal
print(calculate_bmi(90, 1.70))   # Should be Overweight`,
        solution: `# BMI Calculator
def calculate_bmi(weight_kg, height_m):
    bmi = weight_kg / (height_m ** 2)

    if bmi < 18.5:
        category = "Underweight"
    elif bmi < 25:
        category = "Normal"
    else:
        category = "Overweight"

    return f"BMI: {bmi:.1f} - {category}"

print(calculate_bmi(50, 1.70))
print(calculate_bmi(70, 1.75))
print(calculate_bmi(90, 1.70))`,
        hints: [
          'Use if bmi < 18.5: to check for underweight',
          'Use elif bmi < 25: for normal range',
          'Use else: for overweight',
          'Assign the string to a variable called category',
        ],
        checks: [
          { test: 'includes("if") && includes("elif") && includes("else")', msg: 'Use if/elif/else to categorize the BMI' },
          { test: 'includes("18.5")', msg: 'Check for BMI < 18.5 for "Underweight"' },
          { test: 'includes("Underweight") && includes("Normal") && includes("Overweight")', msg: 'Return all three category strings' },
          { test: 'includes("category")', msg: 'Store the result in a variable called category' },
        ],
      },
    },
  ],
};
