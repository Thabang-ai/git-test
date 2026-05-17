export const LANGUAGES = [
  { id: 'html', label: 'HTML', color: '#f16529', icon: '🌐' },
  { id: 'css', label: 'CSS', color: '#264de4', icon: '🎨' },
  { id: 'javascript', label: 'JavaScript', color: '#f7df1e', icon: '⚡' },
  { id: 'python', label: 'Python', color: '#3572A5', icon: '🐍' },
];

export const LESSONS = {
  html: [
    {
      id: 'html-1',
      title: 'What is HTML?',
      type: 'lesson',
      content: `## What is HTML?

HTML stands for **HyperText Markup Language**. It is the backbone of every webpage on the internet.

Think of HTML as the **skeleton** of a webpage:
- It defines the **structure** and **content**
- Browsers read HTML and display it as a visual page
- It uses **tags** wrapped in angle brackets \`< >\`

### Your First HTML Tag

Every piece of content in HTML is wrapped in a **tag**:

\`\`\`html
<tagname>content goes here</tagname>
\`\`\`

Most tags have an **opening tag** and a **closing tag** (notice the \`/\`):
- Opening: \`<p>\`
- Closing: \`</p>\`

### The Basic HTML Document

Every HTML page follows this structure:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <title>My Page</title>
  </head>
  <body>
    <h1>Hello, World!</h1>
    <p>This is a paragraph.</p>
  </body>
</html>
\`\`\`

**Key parts:**
- \`<!DOCTYPE html>\` — tells the browser this is HTML5
- \`<html>\` — wraps everything
- \`<head>\` — invisible settings (title, styles, etc.)
- \`<body>\` — everything the user sees`,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>My First Page</title>
  </head>
  <body>
    <h1>Hello, World!</h1>
    <p>This is my first HTML page.</p>
  </body>
</html>`,
      language: 'html',
    },
    {
      id: 'html-2',
      title: 'Headings & Paragraphs',
      type: 'lesson',
      content: `## Headings & Paragraphs

HTML gives you **6 levels of headings** — \`<h1>\` is the biggest, \`<h6>\` is the smallest.

\`\`\`html
<h1>Main Title</h1>
<h2>Section Title</h2>
<h3>Sub-section</h3>
<h4>Sub-sub-section</h4>
<h5>Small heading</h5>
<h6>Smallest heading</h6>
\`\`\`

**Paragraphs** use the \`<p>\` tag:
\`\`\`html
<p>This is a paragraph of text.</p>
<p>This is another paragraph.</p>
\`\`\`

### Text Formatting

Make text **bold** with \`<strong>\` or *italic* with \`<em>\`:

\`\`\`html
<p>This is <strong>bold</strong> and this is <em>italic</em>.</p>
\`\`\`

Add a **line break** with \`<br>\` (self-closing — no \`</br>\` needed):
\`\`\`html
<p>Line one.<br>Line two.</p>
\`\`\`

Add a **horizontal rule** with \`<hr>\`:
\`\`\`html
<hr>
\`\`\``,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Headings & Paragraphs</title>
  </head>
  <body>
    <h1>My Blog</h1>
    <h2>Welcome!</h2>
    <p>This is my <strong>first post</strong>.</p>
    <p>I am learning <em>HTML</em> today.</p>
    <hr>
    <h2>About Me</h2>
    <p>I am a developer in training.<br>I love coding!</p>
  </body>
</html>`,
      language: 'html',
    },
    {
      id: 'html-ex-1',
      title: 'Exercise: Build a Profile',
      type: 'exercise',
      content: `## Exercise: Build a Profile Page

Using what you've learned, build a simple **profile page** with:

1. An \`<h1>\` with your name
2. An \`<h2>\` that says "About Me"
3. A \`<p>\` describing yourself (use **bold** for one word)
4. An \`<h2>\` that says "My Hobbies"
5. A \`<p>\` listing your hobbies (use *italic* for one)
6. A \`<hr>\` between sections

**Tip:** Look at the lesson code if you get stuck!`,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>My Profile</title>
  </head>
  <body>
    <!-- Write your profile page here -->
    <!-- Use h1, h2, p, strong, em, and hr tags -->

  </body>
</html>`,
      language: 'html',
    },
    {
      id: 'html-3',
      title: 'Links & Images',
      type: 'lesson',
      content: `## Links & Images

### Links — \`<a>\`

Create clickable links with the **anchor tag**:

\`\`\`html
<a href="https://www.google.com">Visit Google</a>
\`\`\`

- \`href\` is an **attribute** — extra info about the tag
- Open in a new tab with \`target="_blank"\`:

\`\`\`html
<a href="https://www.google.com" target="_blank">Google (new tab)</a>
\`\`\`

### Images — \`<img>\`

Display images with the self-closing \`<img>\` tag:

\`\`\`html
<img src="photo.jpg" alt="A beautiful photo" width="300">
\`\`\`

- \`src\` — the image source (URL or file path)
- \`alt\` — text shown if image fails to load (also helps screen readers)
- \`width\` / \`height\` — size in pixels

### Using Online Images

You can use any image URL:

\`\`\`html
<img src="https://via.placeholder.com/300x200" alt="Placeholder image">
\`\`\``,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Links & Images</title>
  </head>
  <body>
    <h1>Places I Love</h1>

    <h2>South Africa</h2>
    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/All_Gizah_Pyramids.jpg/320px-All_Gizah_Pyramids.jpg"
         alt="Famous landmark" width="300">
    <p>
      Learn more at <a href="https://www.southafrica.net" target="_blank">South Africa Tourism</a>
    </p>
  </body>
</html>`,
      language: 'html',
    },
    {
      id: 'html-4',
      title: 'Lists',
      type: 'lesson',
      content: `## Lists

HTML has two main types of lists:

### Unordered List — \`<ul>\`
Uses bullet points:
\`\`\`html
<ul>
  <li>Apples</li>
  <li>Bananas</li>
  <li>Oranges</li>
</ul>
\`\`\`

### Ordered List — \`<ol>\`
Uses numbers:
\`\`\`html
<ol>
  <li>Wake up</li>
  <li>Brush teeth</li>
  <li>Code!</li>
</ol>
\`\`\`

### Nested Lists
Put a list inside a list:
\`\`\`html
<ul>
  <li>Fruits
    <ul>
      <li>Apple</li>
      <li>Mango</li>
    </ul>
  </li>
  <li>Vegetables</li>
</ul>
\`\`\`

Each item uses \`<li>\` (list item) — works in both \`<ul>\` and \`<ol>\`.`,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Lists</title>
  </head>
  <body>
    <h1>My Shopping List</h1>
    <ul>
      <li>Milk</li>
      <li>Eggs</li>
      <li>Bread</li>
    </ul>

    <h2>Recipe Steps</h2>
    <ol>
      <li>Preheat oven to 180°C</li>
      <li>Mix ingredients</li>
      <li>Bake for 30 minutes</li>
      <li>Enjoy!</li>
    </ol>
  </body>
</html>`,
      language: 'html',
    },
  ],
  css: [
    {
      id: 'css-1',
      title: 'What is CSS?',
      type: 'lesson',
      content: `## What is CSS?

CSS stands for **Cascading Style Sheets**. It controls the **appearance** of HTML elements.

If HTML is the skeleton, CSS is the **skin and clothing** — it makes things look good!

### How CSS Works

CSS uses **rules** with this structure:

\`\`\`css
selector {
  property: value;
  property: value;
}
\`\`\`

- **Selector** — which HTML element to style
- **Property** — what to change (color, size, etc.)
- **Value** — how to change it

### Three Ways to Add CSS

**1. Inline** (directly on the element — not recommended):
\`\`\`html
<p style="color: red;">Red text</p>
\`\`\`

**2. Internal** (in a \`<style>\` tag in \`<head>\` — good for learning):
\`\`\`html
<head>
  <style>
    p { color: blue; }
  </style>
</head>
\`\`\`

**3. External** (a separate .css file — best practice):
\`\`\`html
<link rel="stylesheet" href="styles.css">
\`\`\`

### Basic Properties

\`\`\`css
h1 {
  color: navy;
  font-size: 32px;
  text-align: center;
}
\`\`\``,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>My Styled Page</title>
    <style>
      body {
        background-color: #f0f4f8;
        font-family: Arial, sans-serif;
      }

      h1 {
        color: #2c5f8a;
        text-align: center;
        font-size: 36px;
      }

      p {
        color: #444;
        font-size: 18px;
      }
    </style>
  </head>
  <body>
    <h1>Welcome to CSS!</h1>
    <p>CSS makes web pages look beautiful.</p>
  </body>
</html>`,
      language: 'html',
    },
    {
      id: 'css-2',
      title: 'Colors & Backgrounds',
      type: 'lesson',
      content: `## Colors & Backgrounds

CSS supports many ways to define colors:

### Color Formats

\`\`\`css
/* Named colors */
color: red;
color: tomato;
color: steelblue;

/* Hex codes */
color: #ff5733;
color: #3498db;

/* RGB */
color: rgb(255, 87, 51);

/* RGBA (with transparency) */
color: rgba(52, 152, 219, 0.5);
\`\`\`

### Background Properties

\`\`\`css
/* Solid background color */
background-color: #2c3e50;

/* Background image */
background-image: url('photo.jpg');
background-size: cover;
background-position: center;

/* Gradient */
background: linear-gradient(to right, #6a11cb, #2575fc);
\`\`\`

### Text Color vs Background Color

\`\`\`css
body {
  background-color: #1a1a2e;  /* dark navy background */
  color: #eaeaea;              /* light text */
}
\`\`\`

**Tip:** Always make sure there's enough contrast between text and background!`,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Colors</title>
    <style>
      body {
        margin: 0;
        font-family: Arial, sans-serif;
      }

      .header {
        background: linear-gradient(to right, #6a11cb, #2575fc);
        color: white;
        text-align: center;
        padding: 40px;
      }

      .card {
        background-color: #f8f9fa;
        color: #333;
        padding: 20px;
        margin: 20px;
        border-radius: 8px;
      }

      .highlight {
        color: #e74c3c;
        background-color: #ffeaa7;
        padding: 4px 8px;
      }
    </style>
  </head>
  <body>
    <div class="header">
      <h1>Color Showcase</h1>
      <p>CSS colors in action</p>
    </div>
    <div class="card">
      <p>This is a <span class="highlight">highlighted</span> word in a card.</p>
    </div>
  </body>
</html>`,
      language: 'html',
    },
  ],
  javascript: [
    {
      id: 'js-1',
      title: 'What is JavaScript?',
      type: 'lesson',
      content: `## What is JavaScript?

JavaScript is the **programming language of the web**. It makes webpages **interactive and dynamic**.

- **HTML** = structure (bones)
- **CSS** = style (skin)
- **JavaScript** = behavior (muscles)

### Where to Write JavaScript

Inside a \`<script>\` tag in your HTML:

\`\`\`html
<script>
  // Your JavaScript code here
  console.log("Hello from JavaScript!");
</script>
\`\`\`

Or in a separate \`.js\` file:
\`\`\`html
<script src="app.js"></script>
\`\`\`

### Your First JavaScript

\`\`\`javascript
// Print to the browser console
console.log("Hello, World!");

// Show a popup alert
alert("Welcome to my site!");

// Write to the page
document.write("This appeared from JavaScript!");
\`\`\`

### Comments

\`\`\`javascript
// This is a single-line comment

/*
  This is a
  multi-line comment
*/
\`\`\`

Open the **browser console** with \`F12\` → Console to see \`console.log()\` output.`,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>JavaScript Intro</title>
  </head>
  <body>
    <h1>JavaScript Demo</h1>
    <p id="output">This will change...</p>

    <script>
      // Log to console (press F12 to see)
      console.log("JavaScript is running!");

      // Change the paragraph text
      document.getElementById("output").textContent = "JavaScript changed this!";

      // Do some math
      let result = 10 + 5;
      console.log("10 + 5 =", result);
    </script>
  </body>
</html>`,
      language: 'html',
    },
    {
      id: 'js-2',
      title: 'Variables & Data Types',
      type: 'lesson',
      content: `## Variables & Data Types

Variables store data. Use \`let\` or \`const\`:

\`\`\`javascript
let name = "Thabo";        // can change later
const PI = 3.14159;        // cannot change (constant)
\`\`\`

### Data Types

\`\`\`javascript
// String (text)
let greeting = "Hello!";
let city = 'Johannesburg';

// Number
let age = 25;
let price = 99.99;

// Boolean (true/false)
let isStudent = true;
let isExpired = false;

// Null (intentionally empty)
let nothing = null;

// Undefined (not yet set)
let future;
\`\`\`

### Template Literals (String Interpolation)

Embed variables inside strings with backticks:

\`\`\`javascript
let name = "Thabo";
let age = 20;

console.log(\`My name is \${name} and I am \${age} years old.\`);
// Output: My name is Thabo and I am 20 years old.
\`\`\`

### typeof

Check the type of a value:

\`\`\`javascript
console.log(typeof "hello");  // "string"
console.log(typeof 42);       // "number"
console.log(typeof true);     // "boolean"
\`\`\``,
      starterCode: `<!DOCTYPE html>
<html>
  <head><title>Variables</title></head>
  <body>
    <h1>Variables Demo</h1>
    <div id="output"></div>

    <script>
      let name = "Thabo";
      let age = 20;
      let city = "Johannesburg";
      const country = "South Africa";

      let output = document.getElementById("output");
      output.innerHTML = \`
        <p>Name: <strong>\${name}</strong></p>
        <p>Age: <strong>\${age}</strong></p>
        <p>City: <strong>\${city}</strong></p>
        <p>Country: <strong>\${country}</strong></p>
        <p>In 5 years, \${name} will be \${age + 5} years old.</p>
      \`;

      console.log(typeof name, typeof age, typeof true);
    </script>
  </body>
</html>`,
      language: 'html',
    },
  ],
  python: [
    {
      id: 'py-1',
      title: 'What is Python?',
      type: 'lesson',
      content: `## What is Python?

Python is a **powerful, beginner-friendly** programming language used for:
- Web development (Django, Flask)
- Data science & AI (pandas, TensorFlow)
- Automation & scripting
- Games (Pygame)

### Why Python?

✓ Reads almost like English
✓ No curly braces — uses **indentation**
✓ Huge community and libraries
✓ Used by Google, Netflix, NASA

### Your First Python Program

\`\`\`python
print("Hello, World!")
\`\`\`

That's it! Python is that simple.

### Comments

\`\`\`python
# This is a comment — Python ignores it
print("This runs")  # Inline comment
\`\`\`

### print() Function

\`\`\`python
print("Hello")           # Text
print(42)                # Number
print("Age:", 25)        # Multiple items
print("Sum:", 10 + 5)    # With math
\`\`\`

### Python vs JavaScript Syntax

| Feature | Python | JavaScript |
|---------|--------|------------|
| Print | \`print("hi")\` | \`console.log("hi")\` |
| Comments | \`# comment\` | \`// comment\` |
| Blocks | indentation | \`{ }\` |`,
      starterCode: `# My first Python program

print("Hello, World!")
print("Welcome to Python!")

# Basic math
print("5 + 3 =", 5 + 3)
print("10 * 4 =", 10 * 4)
print("15 / 4 =", 15 / 4)
print("2 ** 8 =", 2 ** 8)  # 2 to the power of 8

# Strings
name = "Thabo"
print("My name is", name)
print(f"Hello, {name}!")  # f-string`,
      language: 'python',
    },
    {
      id: 'py-2',
      title: 'Variables & Types',
      type: 'lesson',
      content: `## Variables & Data Types

In Python, you don't need to declare the type — Python figures it out:

\`\`\`python
name = "Amara"       # str (string)
age = 22             # int (integer)
height = 1.75        # float (decimal)
is_student = True    # bool (boolean)
\`\`\`

### Checking Types

\`\`\`python
print(type(name))       # <class 'str'>
print(type(age))        # <class 'int'>
print(type(height))     # <class 'float'>
print(type(is_student)) # <class 'bool'>
\`\`\`

### F-Strings (Modern Way to Format)

\`\`\`python
name = "Amara"
age = 22
print(f"My name is {name} and I am {age} years old.")
print(f"Next year I'll be {age + 1}!")
\`\`\`

### Converting Types

\`\`\`python
# String to number
num = int("42")
decimal = float("3.14")

# Number to string
text = str(100)

# String to int for math
age_str = "25"
print(int(age_str) + 5)  # 30
\`\`\`

### Multiple Assignment

\`\`\`python
x, y, z = 10, 20, 30
a = b = c = 0  # all equal 0
\`\`\``,
      starterCode: `# Variables in Python

name = "Amara"
age = 22
height = 1.75
is_student = True

# Print info
print(f"Name: {name}")
print(f"Age: {age}")
print(f"Height: {height}m")
print(f"Student: {is_student}")

# Types
print()
print("Types:")
print(type(name))
print(type(age))
print(type(height))
print(type(is_student))

# Math with variables
print()
print(f"In 10 years, {name} will be {age + 10} years old.")
print(f"Height in cm: {height * 100}cm")`,
      language: 'python',
    },
  ],
};
