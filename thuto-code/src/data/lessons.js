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
      language: 'html',
      content: `## What is HTML?

HTML stands for **HyperText Markup Language**. It is the backbone of every webpage on the internet.

Think of a website like a house:
- **HTML** = the structure (walls, floors, rooms)
- **CSS** = the decoration (paint, furniture, style)
- **JavaScript** = the electricity (makes things work)

### How HTML Works

HTML uses **tags** wrapped in angle brackets. Most tags come in pairs — an opening and a closing tag:

\`\`\`html
<tagname>content goes here</tagname>
\`\`\`

The closing tag has a forward slash \`/\` before the tag name.

### The Basic HTML Document

Every HTML page follows this structure:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <title>Page Title</title>
  </head>
  <body>
    <h1>Hello, World!</h1>
    <p>This is a paragraph.</p>
  </body>
</html>
\`\`\`

**Breaking it down:**
- \`<!DOCTYPE html>\` — tells the browser this is HTML5
- \`<html>\` — the root element, wraps everything
- \`<head>\` — invisible info (title, styles, scripts)
- \`<title>\` — the tab name in your browser
- \`<body>\` — everything the visitor sees

Click **Load Example Code** below to see a working example!`,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>My First Page</title>
  </head>
  <body>
    <h1>Hello, World!</h1>
    <p>This is my very first HTML page.</p>
    <p>HTML is not that hard!</p>
  </body>
</html>`,
    },
    {
      id: 'html-2',
      title: 'Headings & Paragraphs',
      type: 'lesson',
      language: 'html',
      content: `## Headings & Paragraphs

HTML gives you **6 levels of headings**. \`<h1>\` is the most important (biggest), \`<h6>\` is the least important (smallest):

\`\`\`html
<h1>Main Title of the Page</h1>
<h2>Section Heading</h2>
<h3>Sub-section</h3>
<h4>Sub-sub-section</h4>
<h5>Small heading</h5>
<h6>Smallest heading</h6>
\`\`\`

Use headings like a book's table of contents — only **one \`<h1>\`** per page!

### Paragraphs

The \`<p>\` tag creates a paragraph. Browsers automatically add space between paragraphs:

\`\`\`html
<p>First paragraph of text here.</p>
<p>Second paragraph — notice the spacing!</p>
\`\`\`

### Text Styling

Make text **bold** or *italic* inline:

\`\`\`html
<p>This word is <strong>bold</strong> and this is <em>italic</em>.</p>
\`\`\`

### Line Breaks & Horizontal Lines

\`\`\`html
<p>First line.<br>Second line (same paragraph).</p>

<hr>  <!-- A horizontal dividing line -->
\`\`\`

Note: \`<br>\` and \`<hr>\` are **self-closing** — no closing tag needed!`,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>My Blog</title>
  </head>
  <body>
    <h1>My Coding Journey</h1>

    <h2>Why I Started Learning</h2>
    <p>I decided to learn coding because I want to
       build my own websites and apps.</p>
    <p>Today I learned about <strong>headings</strong>
       and <em>paragraphs</em>!</p>

    <hr>

    <h2>What I've Learned So Far</h2>
    <p>HTML stands for HyperText Markup Language.<br>
       It's the structure of every webpage.</p>
  </body>
</html>`,
    },
    {
      id: 'html-3',
      title: 'Links & Images',
      type: 'lesson',
      language: 'html',
      content: `## Links & Images

### Links — \`<a>\`

The **anchor tag** creates clickable links:

\`\`\`html
<a href="https://www.google.com">Visit Google</a>
\`\`\`

- \`href\` is an **attribute** — extra information added inside the opening tag
- The text between the tags is what the user sees and clicks

Open in a **new tab**:
\`\`\`html
<a href="https://www.google.com" target="_blank">Google (new tab)</a>
\`\`\`

Link to another page in your site:
\`\`\`html
<a href="about.html">About Me</a>
\`\`\`

### Images — \`<img>\`

Display images with the self-closing \`<img>\` tag:

\`\`\`html
<img src="photo.jpg" alt="Description of photo" width="300">
\`\`\`

- \`src\` — **source**: where the image comes from (file path or URL)
- \`alt\` — **alternative text**: shown if image fails, read by screen readers
- \`width\` / \`height\` — size in pixels (always set these!)

**Always include \`alt\` text** — it makes your site accessible!`,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Links & Images</title>
  </head>
  <body>
    <h1>My Favourite Things</h1>

    <h2>A Useful Website</h2>
    <p>
      I use
      <a href="https://developer.mozilla.org" target="_blank">
        MDN Web Docs
      </a>
      when I need help with HTML.
    </p>

    <h2>A Beautiful Image</h2>
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/24701-nature-natural-beauty.jpg/320px-24701-nature-natural-beauty.jpg"
      alt="Beautiful nature landscape"
      width="300"
    >
    <p>Nature is amazing!</p>
  </body>
</html>`,
    },
    {
      id: 'html-4',
      title: 'Lists',
      type: 'lesson',
      language: 'html',
      content: `## Lists

HTML has three types of lists. All use \`<li>\` for each item.

### Unordered List — \`<ul>\` (bullet points)

\`\`\`html
<ul>
  <li>Apples</li>
  <li>Bananas</li>
  <li>Mangoes</li>
</ul>
\`\`\`

### Ordered List — \`<ol>\` (numbered)

\`\`\`html
<ol>
  <li>Boil water</li>
  <li>Add pasta</li>
  <li>Cook for 10 minutes</li>
  <li>Enjoy!</li>
</ol>
\`\`\`

### Definition List — \`<dl>\`

For terms and their descriptions:
\`\`\`html
<dl>
  <dt>HTML</dt>
  <dd>The structure of a webpage</dd>
  <dt>CSS</dt>
  <dd>The styling of a webpage</dd>
</dl>
\`\`\`

### Nested Lists

Put a list inside a list item:
\`\`\`html
<ul>
  <li>Africa
    <ul>
      <li>South Africa</li>
      <li>Nigeria</li>
      <li>Kenya</li>
    </ul>
  </li>
  <li>Europe</li>
</ul>
\`\`\``,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Lists</title>
  </head>
  <body>
    <h1>My Coding Bucket List</h1>

    <h2>Languages to Learn</h2>
    <ol>
      <li>HTML ✓</li>
      <li>CSS</li>
      <li>JavaScript</li>
      <li>Python</li>
    </ol>

    <h2>Projects to Build</h2>
    <ul>
      <li>Personal website
        <ul>
          <li>About page</li>
          <li>Portfolio page</li>
          <li>Contact form</li>
        </ul>
      </li>
      <li>Weather app</li>
      <li>Quiz game</li>
    </ul>
  </body>
</html>`,
    },
    {
      id: 'html-5',
      title: 'Tables',
      type: 'lesson',
      language: 'html',
      content: `## Tables

Tables organise data into **rows** and **columns**.

### Basic Table Structure

\`\`\`html
<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Age</th>
      <th>City</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Thabo</td>
      <td>25</td>
      <td>Johannesburg</td>
    </tr>
    <tr>
      <td>Amara</td>
      <td>22</td>
      <td>Cape Town</td>
    </tr>
  </tbody>
</table>
\`\`\`

**Key tags:**
- \`<table>\` — the entire table
- \`<thead>\` — header section (optional but good practice)
- \`<tbody>\` — body section with data
- \`<tr>\` — table row
- \`<th>\` — table header cell (bold by default)
- \`<td>\` — table data cell

### Spanning Columns / Rows

\`\`\`html
<td colspan="2">Spans 2 columns</td>
<td rowspan="3">Spans 3 rows</td>
\`\`\``,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Tables</title>
    <style>
      table { border-collapse: collapse; width: 100%; }
      th, td { border: 1px solid #ccc; padding: 8px 12px; text-align: left; }
      th { background: #f0f0f0; }
      tr:nth-child(even) { background: #f9f9f9; }
    </style>
  </head>
  <body>
    <h1>Student Grades</h1>
    <table>
      <thead>
        <tr>
          <th>Student</th>
          <th>HTML</th>
          <th>CSS</th>
          <th>JavaScript</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Thabo</td>
          <td>95%</td>
          <td>88%</td>
          <td>72%</td>
        </tr>
        <tr>
          <td>Amara</td>
          <td>91%</td>
          <td>94%</td>
          <td>85%</td>
        </tr>
        <tr>
          <td>Sipho</td>
          <td>78%</td>
          <td>82%</td>
          <td>90%</td>
        </tr>
      </tbody>
    </table>
  </body>
</html>`,
    },
    {
      id: 'html-6',
      title: 'Forms',
      type: 'lesson',
      language: 'html',
      content: `## Forms

Forms let users enter data — login pages, search bars, contact forms.

### Basic Form

\`\`\`html
<form action="/submit" method="post">
  <label for="name">Your Name:</label>
  <input type="text" id="name" name="name" placeholder="Enter your name">

  <label for="email">Email:</label>
  <input type="email" id="email" name="email">

  <button type="submit">Submit</button>
</form>
\`\`\`

### Input Types

\`\`\`html
<input type="text">      <!-- Single line text -->
<input type="email">     <!-- Validates email format -->
<input type="password">  <!-- Hides characters -->
<input type="number">    <!-- Numbers only -->
<input type="checkbox">  <!-- Tick box -->
<input type="radio">     <!-- Choose one from group -->
<input type="date">      <!-- Date picker -->
\`\`\`

### Textarea & Select

\`\`\`html
<!-- Multi-line text -->
<textarea rows="4" placeholder="Your message..."></textarea>

<!-- Dropdown -->
<select name="country">
  <option value="za">South Africa</option>
  <option value="ng">Nigeria</option>
  <option value="ke">Kenya</option>
</select>
\`\`\`

Always pair \`<label>\` with inputs using \`for\` and \`id\` — it's essential for accessibility!`,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Contact Form</title>
    <style>
      body { font-family: Arial, sans-serif; max-width: 500px; margin: 40px auto; padding: 0 20px; }
      label { display: block; margin: 12px 0 4px; font-weight: bold; }
      input, textarea, select { width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box; }
      button { margin-top: 16px; padding: 10px 24px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer; }
      button:hover { background: #0056b3; }
    </style>
  </head>
  <body>
    <h1>Contact Me</h1>
    <form>
      <label for="name">Full Name</label>
      <input type="text" id="name" placeholder="Your name" required>

      <label for="email">Email Address</label>
      <input type="email" id="email" placeholder="you@example.com" required>

      <label for="subject">Subject</label>
      <select id="subject">
        <option>General Question</option>
        <option>Feedback</option>
        <option>Collaboration</option>
      </select>

      <label for="message">Message</label>
      <textarea id="message" rows="5" placeholder="Write your message..."></textarea>

      <button type="submit">Send Message</button>
    </form>
  </body>
</html>`,
    },
    {
      id: 'html-ex-1',
      title: 'Exercise: Personal Profile',
      type: 'exercise',
      language: 'html',
      content: `## Exercise: Build Your Personal Profile Page

Using everything you've learned, build a profile page that has:

**Required elements:**
1. A proper HTML document structure (\`<!DOCTYPE html>\`, \`<html>\`, \`<head>\`, \`<body>\`)
2. A \`<title>\` in the \`<head>\`
3. An \`<h1>\` with your name
4. An \`<h2>\` for "About Me" section
5. At least 2 \`<p>\` tags describing yourself
6. An \`<h2>\` for "My Skills" or "Hobbies"
7. An **unordered list** \`<ul>\` with at least 3 items
8. A \`<hr>\` divider between sections
9. A link to your favourite website using \`<a>\`
10. One **bold** word using \`<strong>\` and one *italic* word using \`<em>\`

**Bonus challenge:**
- Add an image (use a URL from the internet)
- Add a "Contact Me" section with a form

**Tip:** Load the starter code to see a basic structure, then customise it!`,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>My Profile</title>
  </head>
  <body>

    <!-- Your name as the main heading -->
    <h1>Your Name Here</h1>

    <h2>About Me</h2>
    <!-- Add paragraphs about yourself -->
    <p>Replace this with information about yourself...</p>

    <hr>

    <h2>My Skills</h2>
    <!-- Add an unordered list of your skills or hobbies -->
    <ul>
      <li>Skill 1</li>
      <li>Skill 2</li>
      <li>Skill 3</li>
    </ul>

    <hr>

    <h2>Find Me Online</h2>
    <!-- Add a link to your favourite website -->
    <a href="https://www.example.com">My Favourite Website</a>

  </body>
</html>`,
    },
  ],

  css: [
    {
      id: 'css-1',
      title: 'What is CSS?',
      type: 'lesson',
      language: 'html',
      content: `## What is CSS?

CSS stands for **Cascading Style Sheets**. It controls how HTML looks — colours, fonts, sizes, layouts.

If HTML is the structure, CSS is the **paint, furniture, and décor**.

### The CSS Rule

\`\`\`css
selector {
  property: value;
  property: value;
}
\`\`\`

- **Selector** — which HTML elements to style
- **Property** — what aspect to change
- **Value** — how to change it

### Three Ways to Add CSS

**1. Internal CSS** (in \`<style>\` tag — good for learning):
\`\`\`html
<head>
  <style>
    h1 { color: blue; }
    p  { font-size: 16px; }
  </style>
</head>
\`\`\`

**2. Inline CSS** (directly on element — avoid this):
\`\`\`html
<p style="color: red;">Red text</p>
\`\`\`

**3. External CSS** (separate .css file — best practice):
\`\`\`html
<link rel="stylesheet" href="styles.css">
\`\`\`

### Common Properties

\`\`\`css
h1 {
  color: navy;           /* text colour */
  font-size: 32px;       /* text size */
  text-align: center;    /* alignment */
  font-family: Arial;    /* font */
}
\`\`\``,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>CSS Intro</title>
    <style>
      body {
        font-family: Arial, sans-serif;
        background-color: #f5f5f5;
        margin: 0;
        padding: 20px;
      }

      h1 {
        color: #2c3e50;
        text-align: center;
        font-size: 40px;
      }

      p {
        color: #555;
        font-size: 18px;
        line-height: 1.6;
      }

      .highlight {
        color: #e74c3c;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <h1>Welcome to CSS!</h1>
    <p>CSS makes pages look <span class="highlight">beautiful</span>.</p>
    <p>Without CSS, every website would look plain and boring.</p>
  </body>
</html>`,
    },
    {
      id: 'css-2',
      title: 'Selectors',
      type: 'lesson',
      language: 'html',
      content: `## CSS Selectors

Selectors tell CSS *which elements* to style.

### Element Selector
Targets all elements of that type:
\`\`\`css
p { color: grey; }
h1 { font-size: 40px; }
\`\`\`

### Class Selector (most common)
Add \`class="name"\` to HTML, then use \`.name\` in CSS:
\`\`\`html
<p class="intro">Special paragraph</p>
<p class="intro">Another special one</p>
\`\`\`
\`\`\`css
.intro {
  color: steelblue;
  font-size: 20px;
}
\`\`\`

### ID Selector (unique, use once)
Add \`id="name"\` to HTML, then use \`#name\` in CSS:
\`\`\`html
<h1 id="main-title">Page Title</h1>
\`\`\`
\`\`\`css
#main-title {
  color: darkred;
}
\`\`\`

### Combining Selectors

\`\`\`css
/* All p inside .card */
.card p { color: #333; }

/* Multiple selectors */
h1, h2, h3 { font-family: Georgia; }

/* Element AND class */
p.warning { color: orange; }
\`\`\`

### Specificity (who wins?)
ID > Class > Element
\`#title\` beats \`.title\` beats \`h1\``,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Selectors</title>
    <style>
      /* Element selector */
      body {
        font-family: sans-serif;
        padding: 20px;
      }

      /* Class selectors */
      .card {
        background: white;
        border: 1px solid #ddd;
        border-radius: 8px;
        padding: 20px;
        margin: 16px 0;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      }

      .card.success { border-left: 4px solid #27ae60; }
      .card.warning { border-left: 4px solid #f39c12; }
      .card.danger  { border-left: 4px solid #e74c3c; }

      /* ID selector */
      #page-title {
        color: #2c3e50;
        text-align: center;
      }
    </style>
  </head>
  <body>
    <h1 id="page-title">CSS Selectors Demo</h1>

    <div class="card success">
      <h3>Success!</h3>
      <p>This card has class "card" AND "success".</p>
    </div>

    <div class="card warning">
      <h3>Warning</h3>
      <p>This card has class "card" AND "warning".</p>
    </div>

    <div class="card danger">
      <h3>Danger</h3>
      <p>This card has class "card" AND "danger".</p>
    </div>
  </body>
</html>`,
    },
    {
      id: 'css-3',
      title: 'Colors & Backgrounds',
      type: 'lesson',
      language: 'html',
      content: `## Colors & Backgrounds

### Color Values

CSS accepts multiple color formats:

\`\`\`css
/* Named colors */
color: red;
color: steelblue;
color: tomato;

/* Hex (most common) */
color: #ff5733;    /* red */
color: #3498db;    /* blue */
color: #2ecc71;    /* green */

/* RGB */
color: rgb(255, 87, 51);

/* RGBA (A = alpha/transparency, 0–1) */
color: rgba(255, 87, 51, 0.5);   /* 50% transparent */

/* HSL (hue, saturation, lightness) */
color: hsl(9, 100%, 60%);
\`\`\`

### Background Properties

\`\`\`css
/* Solid colour */
background-color: #2c3e50;

/* Gradient */
background: linear-gradient(to right, #6a11cb, #2575fc);
background: linear-gradient(135deg, #ff6b6b, #feca57);

/* Image */
background-image: url('image.jpg');
background-size: cover;      /* fills the area */
background-position: center;
background-repeat: no-repeat;
\`\`\`

### Text Shadow & Box Shadow

\`\`\`css
h1 { text-shadow: 2px 2px 4px rgba(0,0,0,0.3); }
.card { box-shadow: 0 4px 8px rgba(0,0,0,0.15); }
\`\`\``,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Colors</title>
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body { font-family: sans-serif; }

      .hero {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        text-align: center;
        padding: 60px 20px;
        text-shadow: 0 2px 4px rgba(0,0,0,0.3);
      }

      .hero h1 { font-size: 48px; margin-bottom: 12px; }

      .cards {
        display: flex;
        gap: 16px;
        padding: 24px;
        flex-wrap: wrap;
      }

      .color-card {
        flex: 1;
        min-width: 150px;
        height: 120px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: bold;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      }
    </style>
  </head>
  <body>
    <div class="hero">
      <h1>Color Palette</h1>
      <p>Beautiful colors in CSS</p>
    </div>

    <div class="cards">
      <div class="color-card" style="background: #e74c3c;">Tomato</div>
      <div class="color-card" style="background: #3498db;">Ocean</div>
      <div class="color-card" style="background: #2ecc71;">Emerald</div>
      <div class="color-card" style="background: #f39c12;">Sunflower</div>
      <div class="color-card" style="background: #9b59b6;">Amethyst</div>
    </div>
  </body>
</html>`,
    },
    {
      id: 'css-4',
      title: 'Box Model',
      type: 'lesson',
      language: 'html',
      content: `## The CSS Box Model

Every HTML element is a **box**. The box model describes how space works:

\`\`\`
┌─────────────────────────────────┐
│           MARGIN                │  ← Space outside the border
│  ┌───────────────────────────┐  │
│  │         BORDER            │  │  ← The visible border
│  │  ┌─────────────────────┐  │  │
│  │  │      PADDING        │  │  │  ← Space inside the border
│  │  │  ┌───────────────┐  │  │  │
│  │  │  │    CONTENT    │  │  │  │  ← Your actual text/image
│  │  │  └───────────────┘  │  │  │
│  │  └─────────────────────┘  │  │
│  └───────────────────────────┘  │
└─────────────────────────────────┘
\`\`\`

### Setting Box Properties

\`\`\`css
.box {
  /* Content size */
  width: 300px;
  height: 200px;

  /* Padding (inside) */
  padding: 20px;             /* all sides */
  padding: 10px 20px;        /* top/bottom left/right */
  padding: 10px 15px 20px 25px; /* top right bottom left */

  /* Border */
  border: 2px solid #333;
  border-radius: 8px;        /* rounded corners */

  /* Margin (outside) */
  margin: 20px;
  margin: 0 auto;            /* centre horizontally */
}
\`\`\`

### Important: box-sizing

By default, \`width\` doesn't include padding/border. Fix this:

\`\`\`css
* {
  box-sizing: border-box;  /* width INCLUDES padding + border */
}
\`\`\`

This one rule makes layouts **much** easier!`,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Box Model</title>
    <style>
      * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }

      body {
        font-family: sans-serif;
        background: #f0f4f8;
        padding: 30px;
      }

      .card {
        background: white;
        width: 320px;
        padding: 24px;
        margin: 0 auto 20px;
        border: 2px solid #e2e8f0;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.08);
      }

      .card h2 {
        color: #2d3748;
        margin-bottom: 12px;
      }

      .card p {
        color: #718096;
        line-height: 1.6;
        margin-bottom: 16px;
      }

      .card .tag {
        display: inline-block;
        padding: 4px 12px;
        background: #ebf8ff;
        color: #2b6cb0;
        border-radius: 20px;
        font-size: 13px;
        border: 1px solid #bee3f8;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <h2>Box Model Card</h2>
      <p>This card uses padding for inner spacing, border for the outline, and margin for outer spacing.</p>
      <span class="tag">CSS</span>
      <span class="tag">Box Model</span>
    </div>
    <div class="card">
      <h2>Another Card</h2>
      <p>Every element on a webpage is a box. Understanding the box model is fundamental to CSS layouts!</p>
      <span class="tag">Layout</span>
    </div>
  </body>
</html>`,
    },
    {
      id: 'css-5',
      title: 'Flexbox Layout',
      type: 'lesson',
      language: 'html',
      content: `## Flexbox

Flexbox makes it easy to lay out elements in a **row or column**, align them, and distribute space.

### Enabling Flexbox

\`\`\`css
.container {
  display: flex;
}
\`\`\`

All direct children become **flex items**.

### Direction

\`\`\`css
flex-direction: row;         /* default: left → right */
flex-direction: row-reverse; /* right → left */
flex-direction: column;      /* top → bottom */
\`\`\`

### Alignment

\`\`\`css
/* Main axis (horizontal in row) */
justify-content: flex-start;   /* default */
justify-content: center;
justify-content: flex-end;
justify-content: space-between; /* items spread out */
justify-content: space-around;

/* Cross axis (vertical in row) */
align-items: stretch;    /* default */
align-items: center;     /* vertically centred */
align-items: flex-start;
align-items: flex-end;
\`\`\`

### Flex Items

\`\`\`css
.item {
  flex: 1;        /* grow to fill equal space */
  flex: 2;        /* grow twice as much as flex:1 */
  flex-shrink: 0; /* don't shrink */
  gap: 16px;      /* space between items (on container) */
}
\`\`\`

### Centering Anything

\`\`\`css
.centre-me {
  display: flex;
  justify-content: center;
  align-items: center;
}
\`\`\``,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Flexbox</title>
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body { font-family: sans-serif; background: #f8fafc; padding: 20px; }

      .nav {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: #1a202c;
        padding: 16px 24px;
        border-radius: 8px;
        margin-bottom: 24px;
      }

      .nav .logo { color: white; font-weight: bold; font-size: 20px; }
      .nav .links { display: flex; gap: 20px; }
      .nav .links a { color: #a0aec0; text-decoration: none; }
      .nav .links a:hover { color: white; }

      .cards {
        display: flex;
        gap: 16px;
        flex-wrap: wrap;
      }

      .card {
        flex: 1;
        min-width: 200px;
        background: white;
        border-radius: 10px;
        padding: 24px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.08);
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .card .icon { font-size: 32px; }
      .card h3 { color: #2d3748; }
      .card p { color: #718096; font-size: 14px; line-height: 1.5; flex: 1; }
      .card .btn {
        display: inline-block;
        padding: 8px 16px;
        background: #4299e1;
        color: white;
        border-radius: 6px;
        text-align: center;
        cursor: pointer;
        font-size: 14px;
      }
    </style>
  </head>
  <body>
    <nav class="nav">
      <span class="logo">🎓 Thuto</span>
      <div class="links">
        <a href="#">Home</a>
        <a href="#">Lessons</a>
        <a href="#">Projects</a>
      </div>
    </nav>

    <div class="cards">
      <div class="card">
        <span class="icon">🌐</span>
        <h3>HTML</h3>
        <p>The structure of every webpage. Learn tags, attributes, and semantic HTML.</p>
        <div class="btn">Start Learning</div>
      </div>
      <div class="card">
        <span class="icon">🎨</span>
        <h3>CSS</h3>
        <p>Style your web pages with colours, fonts, layouts, and animations.</p>
        <div class="btn">Start Learning</div>
      </div>
      <div class="card">
        <span class="icon">⚡</span>
        <h3>JavaScript</h3>
        <p>Add interactivity to your pages. Events, logic, and dynamic content.</p>
        <div class="btn">Start Learning</div>
      </div>
    </div>
  </body>
</html>`,
    },
    {
      id: 'css-ex-1',
      title: 'Exercise: Style a Profile Card',
      type: 'exercise',
      language: 'html',
      content: `## Exercise: Style a Profile Card

Create a **beautiful profile card** using HTML + CSS.

**Requirements:**
1. A card container with:
   - White/light background
   - Rounded corners (\`border-radius\`)
   - A shadow (\`box-shadow\`)
   - Padding inside

2. Inside the card:
   - A coloured header area (use a gradient or solid colour)
   - A profile initial or emoji (large, centred)
   - A name in bold
   - A job title or bio in grey text
   - At least 3 "skill badges" (small coloured tags)

3. The card should be centred on the page

**Bonus:**
- Add a hover effect (\`:hover\` selector) that lifts the card
- Make the card respond when you hover using \`transition\`

**Tip:** Load the starter code to see the HTML structure, then write CSS to style it!`,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Profile Card</title>
    <style>
      /* Reset */
      * { box-sizing: border-box; margin: 0; padding: 0; }

      /* Page background */
      body {
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        background: linear-gradient(135deg, #667eea, #764ba2);
        font-family: Arial, sans-serif;
      }

      /* TODO: Style the .card */
      .card {
        background: white;
        width: 300px;
        border-radius: 16px;
        overflow: hidden;
        box-shadow: 0 20px 40px rgba(0,0,0,0.2);
        transition: transform 0.2s;
      }

      .card:hover {
        transform: translateY(-8px);
      }

      /* TODO: Style .card-header */
      .card-header {
        background: linear-gradient(135deg, #667eea, #764ba2);
        height: 100px;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        padding-bottom: 0;
      }

      /* TODO: Style .avatar */
      .avatar {
        width: 80px;
        height: 80px;
        border-radius: 50%;
        background: white;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 36px;
        border: 4px solid white;
        margin-bottom: -40px;
      }

      /* TODO: Style .card-body */
      .card-body {
        padding: 50px 24px 24px;
        text-align: center;
      }

      .card-body h2 { color: #2d3748; margin-bottom: 4px; }
      .card-body .role { color: #718096; font-size: 14px; margin-bottom: 16px; }

      /* TODO: Style .badges */
      .badges { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }

      .badge {
        padding: 4px 12px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 600;
      }

      .badge.html  { background: #fff5f5; color: #c53030; }
      .badge.css   { background: #ebf8ff; color: #2b6cb0; }
      .badge.js    { background: #fffff0; color: #744210; }
    </style>
  </head>
  <body>
    <div class="card">
      <div class="card-header">
        <div class="avatar">👨‍💻</div>
      </div>
      <div class="card-body">
        <h2>Thabo Mokoena</h2>
        <p class="role">Junior Web Developer</p>
        <div class="badges">
          <span class="badge html">HTML</span>
          <span class="badge css">CSS</span>
          <span class="badge js">JavaScript</span>
        </div>
      </div>
    </div>
  </body>
</html>`,
    },
  ],

  javascript: [
    {
      id: 'js-1',
      title: 'What is JavaScript?',
      type: 'lesson',
      language: 'html',
      content: `## What is JavaScript?

JavaScript is the **programming language of the web**. It makes pages interactive and dynamic.

- **HTML** = structure (skeleton)
- **CSS** = style (appearance)
- **JavaScript** = behaviour (what things *do*)

### What Can JavaScript Do?

✓ Respond to clicks, typing, scrolling
✓ Change HTML content on the fly
✓ Validate forms before submitting
✓ Fetch data from the internet
✓ Create animations and effects
✓ Build entire applications (React, Vue)

### Your First JavaScript

\`\`\`javascript
// This is a comment — JS ignores it

console.log("Hello, World!");   // Print to console (F12)
alert("Hello!");                 // Show a popup
\`\`\`

### Where to Write It

Inside a \`<script>\` tag at the end of \`<body>\`:
\`\`\`html
<body>
  <h1>My Page</h1>

  <script>
    console.log("JS is running!");
  </script>
</body>
\`\`\`

Open **DevTools** with \`F12\` → Console tab to see \`console.log()\` output.

### Changing the Page

\`\`\`javascript
// Select an element by ID
let heading = document.getElementById("title");

// Change its text
heading.textContent = "Changed by JavaScript!";

// Change its style
heading.style.color = "red";
\`\`\``,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>JavaScript Intro</title>
    <style>
      body { font-family: sans-serif; padding: 20px; }
      #output {
        background: #f0f4f8;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        padding: 20px;
        margin-top: 20px;
      }
      button {
        padding: 10px 20px;
        background: #4299e1;
        color: white;
        border: none;
        border-radius: 6px;
        cursor: pointer;
        font-size: 16px;
      }
      button:hover { background: #2b6cb0; }
    </style>
  </head>
  <body>
    <h1 id="title">JavaScript in Action</h1>
    <button onclick="changeText()">Click Me!</button>
    <div id="output">Output will appear here...</div>

    <script>
      // Log a message to the console (F12 to see it)
      console.log("JavaScript loaded!");

      // Count how many times the button was clicked
      let count = 0;

      function changeText() {
        count++;
        let output = document.getElementById("output");
        output.innerHTML = \`
          <strong>Button clicked \${count} time(s)!</strong>
          <p>The time is: \${new Date().toLocaleTimeString()}</p>
        \`;
      }
    </script>
  </body>
</html>`,
    },
    {
      id: 'js-2',
      title: 'Variables & Data Types',
      type: 'lesson',
      language: 'html',
      content: `## Variables & Data Types

Variables store data that your program can use later.

### Declaring Variables

\`\`\`javascript
let name = "Thabo";        // Can change later
const PI = 3.14159;        // Cannot change (constant)
var old = "avoid this";    // Old way — use let/const instead
\`\`\`

### Data Types

\`\`\`javascript
// String (text) — use quotes
let greeting = "Hello!";
let city = 'Cape Town';
let template = \`Hi \${greeting}\`;  // Template literal

// Number
let age = 25;
let price = 99.99;
let negative = -10;

// Boolean (true or false)
let isLoggedIn = true;
let hasPermission = false;

// Null (intentionally empty)
let nothing = null;

// Undefined (declared but not set)
let future;
console.log(future);  // undefined

// Array (list of values)
let colours = ["red", "green", "blue"];

// Object (key-value pairs)
let person = { name: "Amara", age: 22, city: "Lagos" };
\`\`\`

### Template Literals (Backticks)

Embed expressions inside strings using \`\${}\`:

\`\`\`javascript
let name = "Sipho";
let age = 20;

console.log(\`My name is \${name} and I am \${age} years old.\`);
console.log(\`Next year I'll be \${age + 1}.\`);
\`\`\`

### typeof

Check what type a value is:
\`\`\`javascript
typeof "hello"    // "string"
typeof 42         // "number"
typeof true       // "boolean"
typeof undefined  // "undefined"
\`\`\``,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Variables</title>
    <style>
      body { font-family: sans-serif; padding: 20px; }
      .card { background: #f7fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 12px 0; }
      .type { color: #718096; font-size: 13px; }
      .value { font-weight: bold; color: #2d3748; }
    </style>
  </head>
  <body>
    <h1>Variable Explorer</h1>
    <div id="output"></div>

    <script>
      // Different data types
      let name = "Thabo Mokoena";
      let age = 22;
      let height = 1.78;
      let isStudent = true;
      let hobby = null;
      let future;

      let languages = ["HTML", "CSS", "JavaScript", "Python"];

      let profile = {
        name: name,
        age: age,
        country: "South Africa"
      };

      // Display everything
      let output = document.getElementById("output");
      output.innerHTML = \`
        <div class="card">
          <div class="type">String (typeof: \${typeof name})</div>
          <div class="value">name = "\${name}"</div>
        </div>
        <div class="card">
          <div class="type">Number (typeof: \${typeof age})</div>
          <div class="value">age = \${age}, height = \${height}m</div>
        </div>
        <div class="card">
          <div class="type">Boolean (typeof: \${typeof isStudent})</div>
          <div class="value">isStudent = \${isStudent}</div>
        </div>
        <div class="card">
          <div class="type">Array (\${languages.length} items)</div>
          <div class="value">languages = [\${languages.join(", ")}]</div>
        </div>
        <div class="card">
          <div class="type">Object</div>
          <div class="value">profile = { name: "\${profile.name}", age: \${profile.age}, country: "\${profile.country}" }</div>
        </div>
        <div class="card">
          <div class="type">Template literal result</div>
          <div class="value">"\${name} is \${age} years old. In 5 years, they'll be \${age + 5}."</div>
        </div>
      \`;
    </script>
  </body>
</html>`,
    },
    {
      id: 'js-3',
      title: 'Functions',
      type: 'lesson',
      language: 'html',
      content: `## Functions

Functions are **reusable blocks of code**. Define once, use many times.

### Function Declaration

\`\`\`javascript
function greet(name) {
  return "Hello, " + name + "!";
}

let message = greet("Thabo");
console.log(message);  // "Hello, Thabo!"
\`\`\`

### Arrow Functions (Modern)

\`\`\`javascript
// Shorthand syntax
const greet = (name) => "Hello, " + name + "!";

// Multiple lines need curly braces and return
const add = (a, b) => {
  let result = a + b;
  return result;
};

console.log(add(3, 4));  // 7
\`\`\`

### Parameters & Arguments

\`\`\`javascript
// Parameters = variables in the definition
function introduce(name, age, city = "Unknown") {
  return \`I'm \${name}, \${age} years old, from \${city}.\`;
}

// Arguments = values passed when calling
console.log(introduce("Amara", 22, "Lagos"));
console.log(introduce("Sipho", 19));  // city defaults to "Unknown"
\`\`\`

### Calling Functions

\`\`\`javascript
// Call on a button click
function sayHi() {
  alert("Hi there!");
}
\`\`\`
\`\`\`html
<button onclick="sayHi()">Say Hi</button>
\`\`\``,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Functions</title>
    <style>
      body { font-family: sans-serif; padding: 20px; }
      input, button { padding: 8px 14px; font-size: 16px; border-radius: 6px; border: 1px solid #ccc; }
      button { background: #4299e1; color: white; border: none; cursor: pointer; margin-left: 8px; }
      button:hover { background: #2b6cb0; }
      #result {
        margin-top: 20px;
        padding: 20px;
        background: #f0f9ff;
        border: 1px solid #bfdbfe;
        border-radius: 8px;
        min-height: 60px;
      }
    </style>
  </head>
  <body>
    <h1>Function Calculator</h1>
    <p>Enter your name and age:</p>
    <input type="text" id="nameInput" placeholder="Your name">
    <input type="number" id="ageInput" placeholder="Your age">
    <button onclick="generateProfile()">Create Profile</button>

    <div id="result">Results will appear here...</div>

    <script>
      // Arrow function: calculate retirement age
      const yearsToRetirement = (age, retirementAge = 65) => {
        return retirementAge - age;
      };

      // Function with default parameter
      function generateGreeting(name, timeOfDay = "day") {
        const greetings = {
          morning: "Good morning",
          afternoon: "Good afternoon",
          evening: "Good evening",
          day: "Hello"
        };
        return \`\${greetings[timeOfDay]}, \${name}!\`;
      }

      // Main function called by button
      function generateProfile() {
        const name = document.getElementById("nameInput").value || "Friend";
        const age = parseInt(document.getElementById("ageInput").value) || 0;

        const hour = new Date().getHours();
        const timeOfDay = hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";

        const result = document.getElementById("result");
        result.innerHTML = \`
          <p><strong>\${generateGreeting(name, timeOfDay)}</strong></p>
          <p>You are \${age} years old.</p>
          <p>You have \${yearsToRetirement(age)} years until retirement.</p>
          <p>In 10 years, you'll be \${age + 10} years old.</p>
        \`;
      }
    </script>
  </body>
</html>`,
    },
    {
      id: 'js-4',
      title: 'Conditionals & Loops',
      type: 'lesson',
      language: 'html',
      content: `## Conditionals & Loops

### If / Else If / Else

\`\`\`javascript
let score = 75;

if (score >= 80) {
  console.log("Distinction");
} else if (score >= 70) {
  console.log("Merit");
} else if (score >= 50) {
  console.log("Pass");
} else {
  console.log("Fail");
}
\`\`\`

### Ternary Operator (Shorthand)

\`\`\`javascript
let age = 20;
let status = age >= 18 ? "Adult" : "Minor";
// Same as: if (age >= 18) { "Adult" } else { "Minor" }
\`\`\`

### for Loop

\`\`\`javascript
for (let i = 0; i < 5; i++) {
  console.log("Count:", i);
}
// Count: 0, 1, 2, 3, 4
\`\`\`

### for...of (Looping Arrays)

\`\`\`javascript
let fruits = ["apple", "mango", "pear"];

for (let fruit of fruits) {
  console.log(fruit);
}
\`\`\`

### while Loop

\`\`\`javascript
let count = 0;
while (count < 3) {
  console.log("Loop", count);
  count++;
}
\`\`\`

### Comparison Operators

\`\`\`javascript
===  // strictly equal (use this, not ==)
!==  // not equal
>    // greater than
<    // less than
>=   // greater than or equal
<=   // less than or equal
&&   // AND
||   // OR
!    // NOT
\`\`\``,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Conditionals & Loops</title>
    <style>
      body { font-family: sans-serif; padding: 20px; }
      .grade { padding: 20px; border-radius: 8px; margin: 12px 0; font-size: 20px; }
      .distinction { background: #f0fff4; border: 2px solid #38a169; color: #276749; }
      .merit { background: #ebf8ff; border: 2px solid #3182ce; color: #2c5282; }
      .pass { background: #fffaf0; border: 2px solid #dd6b20; color: #7b341e; }
      .fail { background: #fff5f5; border: 2px solid #e53e3e; color: #742a2a; }
      input[type=range] { width: 300px; margin: 10px 0; }
      .table-row { display: flex; gap: 10px; padding: 6px; border-bottom: 1px solid #e2e8f0; }
    </style>
  </head>
  <body>
    <h1>Grade Calculator</h1>

    <label>Score: <strong id="scoreDisplay">75</strong>%</label><br>
    <input type="range" min="0" max="100" value="75" oninput="updateGrade(this.value)">

    <div id="gradeResult"></div>

    <h2>Times Tables (1–5)</h2>
    <div id="timesTable"></div>

    <script>
      function updateGrade(score) {
        document.getElementById("scoreDisplay").textContent = score;
        const result = document.getElementById("gradeResult");

        // Conditional logic
        let grade, className, emoji;
        if (score >= 80) {
          grade = "Distinction"; className = "distinction"; emoji = "🏆";
        } else if (score >= 70) {
          grade = "Merit"; className = "merit"; emoji = "⭐";
        } else if (score >= 50) {
          grade = "Pass"; className = "pass"; emoji = "✅";
        } else {
          grade = "Fail"; className = "fail"; emoji = "📚";
        }

        result.innerHTML = \`<div class="grade \${className}">\${emoji} \${grade} — \${score}%</div>\`;
      }

      // Generate times table using loops
      const subjects = ["Maths", "Science", "English", "History", "Art"];
      let tableHTML = "";
      for (let i = 1; i <= 5; i++) {
        let row = \`<div class="table-row"><strong>\${i}:</strong>\`;
        for (let j = 1; j <= 5; j++) {
          row += \` \${i}×\${j}=\${i*j}\`;
        }
        row += "</div>";
        tableHTML += row;
      }
      document.getElementById("timesTable").innerHTML = tableHTML;

      updateGrade(75); // Initial render
    </script>
  </body>
</html>`,
    },
    {
      id: 'js-ex-1',
      title: 'Exercise: Interactive Quiz',
      type: 'exercise',
      language: 'html',
      content: `## Exercise: Build a Mini Quiz

Create a JavaScript-powered quiz with at least 3 questions.

**Requirements:**
1. Store questions as an **array of objects**, e.g.:
\`\`\`javascript
const questions = [
  {
    question: "What does HTML stand for?",
    options: ["HyperText Markup Language", "High Tech Modern Language", "HyperTransfer Markup Links"],
    correct: 0  // index of correct answer
  },
  // add more...
];
\`\`\`

2. Display one question at a time
3. Let the user click an answer button
4. Show if they were **correct** or **wrong** (green/red)
5. Track and display the **final score** at the end

**Bonus:**
- Add a "Try Again" button to restart
- Show the correct answer when they get it wrong
- Add a timer using \`setInterval\`

**Tip:** Think about the flow:
1. Show question
2. User clicks answer
3. Check answer, update score
4. Move to next question
5. Show final score`,
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Quiz App</title>
    <style>
      * { box-sizing: border-box; }
      body { font-family: Arial, sans-serif; background: #f0f4f8; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; }
      .quiz { background: white; border-radius: 16px; padding: 32px; max-width: 500px; width: 100%; box-shadow: 0 8px 24px rgba(0,0,0,0.1); }
      .progress { background: #e2e8f0; border-radius: 8px; height: 8px; margin-bottom: 24px; }
      .progress-bar { background: #4299e1; height: 100%; border-radius: 8px; transition: width 0.3s; }
      h2 { color: #2d3748; margin-bottom: 20px; font-size: 20px; }
      .options { display: flex; flex-direction: column; gap: 10px; }
      .option {
        padding: 14px 18px;
        border: 2px solid #e2e8f0;
        border-radius: 8px;
        cursor: pointer;
        background: white;
        text-align: left;
        font-size: 15px;
        transition: all 0.15s;
      }
      .option:hover { border-color: #4299e1; background: #ebf8ff; }
      .option.correct { border-color: #38a169; background: #f0fff4; color: #276749; }
      .option.wrong   { border-color: #e53e3e; background: #fff5f5; color: #742a2a; }
      .feedback { margin-top: 16px; padding: 12px; border-radius: 8px; font-weight: bold; }
      .btn { margin-top: 16px; padding: 12px 24px; background: #4299e1; color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 16px; width: 100%; }
      .score { text-align: center; }
      .score .num { font-size: 64px; font-weight: bold; color: #4299e1; }
    </style>
  </head>
  <body>
    <div class="quiz" id="quiz">
      <div class="progress"><div class="progress-bar" id="progressBar"></div></div>
      <div id="quizContent"></div>
    </div>

    <script>
      const questions = [
        {
          question: "What does HTML stand for?",
          options: [
            "HyperText Markup Language",
            "High Tech Modern Language",
            "HyperTransfer Markup Links"
          ],
          correct: 0
        },
        {
          question: "Which CSS property changes text colour?",
          options: ["background-color", "text-color", "color"],
          correct: 2
        },
        {
          question: "How do you print to the console in JavaScript?",
          options: ["print()", "console.log()", "log.console()"],
          correct: 1
        }
      ];

      let currentQ = 0;
      let score = 0;
      let answered = false;

      function showQuestion() {
        const q = questions[currentQ];
        const progress = ((currentQ) / questions.length) * 100;
        document.getElementById("progressBar").style.width = progress + "%";

        document.getElementById("quizContent").innerHTML = \`
          <p style="color:#718096;font-size:14px">Question \${currentQ+1} of \${questions.length}</p>
          <h2>\${q.question}</h2>
          <div class="options">
            \${q.options.map((opt, i) =>
              \`<button class="option" onclick="checkAnswer(\${i})">\${opt}</button>\`
            ).join("")}
          </div>
          <div id="feedback"></div>
        \`;
        answered = false;
      }

      function checkAnswer(selected) {
        if (answered) return;
        answered = true;

        const q = questions[currentQ];
        const buttons = document.querySelectorAll(".option");

        buttons[q.correct].classList.add("correct");

        if (selected === q.correct) {
          score++;
          document.getElementById("feedback").innerHTML =
            \`<div class="feedback" style="background:#f0fff4;color:#276749">✅ Correct!</div>
            <button class="btn" onclick="nextQuestion()">Next →</button>\`;
        } else {
          buttons[selected].classList.add("wrong");
          document.getElementById("feedback").innerHTML =
            \`<div class="feedback" style="background:#fff5f5;color:#742a2a">❌ Wrong! The answer was: \${q.options[q.correct]}</div>
            <button class="btn" onclick="nextQuestion()">Next →</button>\`;
        }
      }

      function nextQuestion() {
        currentQ++;
        if (currentQ < questions.length) {
          showQuestion();
        } else {
          showScore();
        }
      }

      function showScore() {
        document.getElementById("progressBar").style.width = "100%";
        const pct = Math.round((score / questions.length) * 100);
        document.getElementById("quizContent").innerHTML = \`
          <div class="score">
            <p>Quiz Complete! 🎉</p>
            <div class="num">\${score}/\${questions.length}</div>
            <p>\${pct}% — \${pct >= 80 ? "Excellent! 🏆" : pct >= 60 ? "Good job! ⭐" : "Keep practising! 📚"}</p>
            <button class="btn" onclick="restart()">Try Again</button>
          </div>
        \`;
      }

      function restart() {
        currentQ = 0;
        score = 0;
        showQuestion();
      }

      showQuestion();
    </script>
  </body>
</html>`,
    },
  ],

  python: [
    {
      id: 'py-1',
      title: 'What is Python?',
      type: 'lesson',
      language: 'python',
      content: `## What is Python?

Python is a **powerful, beginner-friendly** programming language. It's used by:
- **Google, Netflix, Instagram, Spotify**
- Data scientists at every major company
- AI researchers at Anthropic, OpenAI, DeepMind
- Scientists at NASA

### Why Python?

✓ Reads like plain English — very little punctuation
✓ No curly braces \`{}\` — uses indentation instead
✓ Interactive — great for experimenting
✓ Huge library of tools (pandas, numpy, Flask, Django)

### Your First Python Program

\`\`\`python
print("Hello, World!")
\`\`\`

That's it! No semicolons, no curly braces, no \`public static void main\`.

### print() Function

\`\`\`python
print("Text")              # A string
print(42)                  # A number
print(3.14)                # A decimal
print("Age:", 25)          # Multiple items
print("Sum:", 10 + 5)      # With math
print()                    # Blank line
\`\`\`

### Comments

\`\`\`python
# This is a comment — Python ignores it
print("This runs")  # Inline comment

"""
This is a multi-line
string used as a docstring
"""
\`\`\`

### Python vs JavaScript

| | Python | JavaScript |
|---|---|---|
| Print | \`print("hi")\` | \`console.log("hi")\` |
| Comment | \`# comment\` | \`// comment\` |
| Strings | \`"hello"\` or \`'hello'\` | Same |
| Blocks | Indentation | \`{ }\` |`,
      starterCode: `# My First Python Program

print("Hello, World!")
print("I am learning Python!")

# Python can do math
print("10 + 5 =", 10 + 5)
print("20 * 4 =", 20 * 4)
print("15 / 4 =", 15 / 4)
print("15 // 4 =", 15 // 4)  # Floor division
print("15 % 4 =", 15 % 4)   # Remainder
print("2 ** 10 =", 2 ** 10) # Power

# Printing different types
print()
print("--- Types ---")
print(type("hello"))   # <class 'str'>
print(type(42))        # <class 'int'>
print(type(3.14))      # <class 'float'>
print(type(True))      # <class 'bool'>`,
    },
    {
      id: 'py-2',
      title: 'Variables & Types',
      type: 'lesson',
      language: 'python',
      content: `## Variables & Data Types

In Python, you don't declare a type — Python detects it automatically.

### Variables

\`\`\`python
name = "Amara"           # str (string/text)
age = 22                 # int (whole number)
height = 1.75            # float (decimal)
is_student = True        # bool (True or False)
nothing = None           # NoneType (like null)
\`\`\`

### Checking Types

\`\`\`python
print(type(name))        # <class 'str'>
print(type(age))         # <class 'int'>
print(type(height))      # <class 'float'>
print(type(is_student))  # <class 'bool'>
\`\`\`

### F-Strings (Best Way to Format)

\`\`\`python
name = "Amara"
age = 22
# Prefix the string with f
print(f"My name is {name} and I am {age} years old.")
print(f"Next year I'll be {age + 1}!")
print(f"Height in cm: {height * 100:.1f}cm")  # .1f = 1 decimal place
\`\`\`

### Type Conversion

\`\`\`python
# String → Number
num = int("42")           # 42
decimal = float("3.14")   # 3.14

# Number → String
text = str(100)           # "100"

# Input from user (always returns string!)
age_str = input("How old are you? ")
age_int = int(age_str)    # Convert to use in math
\`\`\`

### Multiple Assignment

\`\`\`python
x, y, z = 10, 20, 30
a = b = c = 0       # All equal 0
name, age = "Sipho", 19
\`\`\``,
      starterCode: `# Variables and Data Types in Python

name = "Amara Osei"
age = 22
height = 1.75
is_student = True
country = "Ghana"

# Display with f-strings
print("=== Personal Profile ===")
print(f"Name:    {name}")
print(f"Age:     {age}")
print(f"Height:  {height}m ({height * 100:.0f}cm)")
print(f"Student: {is_student}")
print(f"Country: {country}")

# Calculations
print()
print("=== Calculations ===")
print(f"In 5 years: {age + 5} years old")
print(f"In 10 years: {age + 10} years old")
print(f"Birth year: {2025 - age}")

# Type conversion
print()
print("=== Types ===")
print(type(name), type(age), type(height), type(is_student))

# Multiple assignment
x, y, z = 10, 20, 30
print(f"x={x}, y={y}, z={z}, sum={x+y+z}")`,
    },
    {
      id: 'py-3',
      title: 'Lists & Dictionaries',
      type: 'lesson',
      language: 'python',
      content: `## Lists & Dictionaries

### Lists (like arrays)

An ordered collection of items:

\`\`\`python
fruits = ["apple", "mango", "orange", "grape"]

# Access by index (starts at 0)
print(fruits[0])    # "apple"
print(fruits[-1])   # "grape" (last item)

# Slicing
print(fruits[1:3])  # ["mango", "orange"]

# Length
print(len(fruits))  # 4

# Add / Remove
fruits.append("pear")       # Add to end
fruits.insert(0, "banana")  # Add at position
fruits.remove("mango")      # Remove by value
fruits.pop()                # Remove last item
\`\`\`

### Looping Lists

\`\`\`python
for fruit in fruits:
    print(fruit)

# With index
for i, fruit in enumerate(fruits):
    print(f"{i}: {fruit}")
\`\`\`

### Dictionaries (key-value pairs)

Like a real dictionary — look up a value by its key:

\`\`\`python
person = {
    "name": "Thabo",
    "age": 25,
    "city": "Johannesburg",
    "languages": ["Python", "JavaScript"]
}

# Access
print(person["name"])          # "Thabo"
print(person.get("age"))       # 25 (safe access)
print(person["languages"][0])  # "Python"

# Add / Update
person["email"] = "thabo@example.com"
person["age"] = 26

# Keys, Values, Items
for key, value in person.items():
    print(f"{key}: {value}")
\`\`\``,
      starterCode: `# Lists and Dictionaries

# --- LISTS ---
students = ["Thabo", "Amara", "Sipho", "Kefilwe", "Lola"]

print("=== Student List ===")
print(f"Total students: {len(students)}")
print(f"First: {students[0]}")
print(f"Last: {students[-1]}")
print()

# Loop through list
print("All students:")
for i, student in enumerate(students, 1):
    print(f"  {i}. {student}")

print()

# List operations
students.append("Ntombi")
students.sort()
print(f"After adding and sorting: {students}")

# --- DICTIONARIES ---
print()
print("=== Student Record ===")

record = {
    "name": "Amara Osei",
    "age": 22,
    "grade": "A",
    "subjects": ["Python", "Maths", "Science"],
    "passed": True
}

for key, value in record.items():
    print(f"  {key}: {value}")

# Nested access
print()
print(f"First subject: {record['subjects'][0]}")
print(f"Grade: {record['grade']}")`,
    },
    {
      id: 'py-4',
      title: 'Functions',
      type: 'lesson',
      language: 'python',
      content: `## Functions

Functions let you write code once and reuse it many times.

### Defining a Function

\`\`\`python
def greet(name):
    message = f"Hello, {name}!"
    return message

result = greet("Thabo")
print(result)  # "Hello, Thabo!"
\`\`\`

### Default Parameters

\`\`\`python
def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

print(greet("Amara"))            # "Hello, Amara!"
print(greet("Sipho", "Sawubona")) # "Sawubona, Sipho!"
\`\`\`

### Multiple Return Values

\`\`\`python
def min_max(numbers):
    return min(numbers), max(numbers)

low, high = min_max([5, 2, 8, 1, 9, 3])
print(f"Min: {low}, Max: {high}")  # Min: 1, Max: 9
\`\`\`

### Lambda (Anonymous Functions)

\`\`\`python
# Short, one-line functions
square = lambda x: x ** 2
add = lambda a, b: a + b

print(square(5))   # 25
print(add(3, 4))   # 7
\`\`\`

### Docstrings

\`\`\`python
def calculate_bmi(weight_kg, height_m):
    """
    Calculate Body Mass Index.
    weight_kg: weight in kilograms
    height_m: height in metres
    Returns: BMI as a float
    """
    return weight_kg / (height_m ** 2)
\`\`\``,
      starterCode: `# Python Functions

def greet(name, language="English"):
    """Greet someone in different languages."""
    greetings = {
        "English": "Hello",
        "Zulu": "Sawubona",
        "Xhosa": "Molo",
        "Sotho": "Dumela",
        "French": "Bonjour"
    }
    word = greetings.get(language, "Hello")
    return f"{word}, {name}!"


def calculate_grade(score):
    """Return a letter grade for a percentage score."""
    if score >= 80:
        return "Distinction", "🏆"
    elif score >= 70:
        return "Merit", "⭐"
    elif score >= 50:
        return "Pass", "✅"
    else:
        return "Fail", "📚"


def average(numbers):
    """Calculate the average of a list of numbers."""
    if not numbers:
        return 0
    return sum(numbers) / len(numbers)


# Test the functions
print(greet("Thabo"))
print(greet("Amara", "Zulu"))
print(greet("Sipho", "French"))

print()

scores = [78, 91, 65, 88, 72, 55, 94]
for score in scores:
    grade, emoji = calculate_grade(score)
    print(f"  {score}% → {grade} {emoji}")

print()
print(f"Class average: {average(scores):.1f}%")
print(f"Highest: {max(scores)}%")
print(f"Lowest: {min(scores)}%")`,
    },
    {
      id: 'py-5',
      title: 'Conditionals & Loops',
      type: 'lesson',
      language: 'python',
      content: `## Conditionals & Loops

### if / elif / else

\`\`\`python
age = 18

if age < 13:
    print("Child")
elif age < 18:
    print("Teenager")
elif age == 18:
    print("Just turned adult!")
else:
    print("Adult")
\`\`\`

Note: Python uses **indentation** (4 spaces) instead of \`{}\`!

### Comparison Operators

\`\`\`python
x == y    # Equal
x != y    # Not equal
x > y     # Greater than
x >= y    # Greater than or equal
x < y     # Less than
x in list # Is in list

# Combine with and / or / not
if age >= 18 and has_id:
    print("Can enter")
if name == "Admin" or is_superuser:
    print("Full access")
\`\`\`

### for Loop

\`\`\`python
# Loop over a list
for name in ["Thabo", "Amara", "Sipho"]:
    print(f"Hello, {name}!")

# Loop a number of times
for i in range(5):     # 0, 1, 2, 3, 4
    print(i)

for i in range(1, 6):  # 1, 2, 3, 4, 5
    print(i)

for i in range(0, 10, 2):  # 0, 2, 4, 6, 8
    print(i)
\`\`\`

### while Loop

\`\`\`python
count = 1
while count <= 5:
    print(f"Count: {count}")
    count += 1
\`\`\`

### List Comprehension (Python Special!)

\`\`\`python
# Traditional way
squares = []
for n in range(1, 6):
    squares.append(n ** 2)

# List comprehension (shorter!)
squares = [n ** 2 for n in range(1, 6)]
print(squares)  # [1, 4, 9, 16, 25]
\`\`\``,
      starterCode: `# Conditionals and Loops in Python

# --- CONDITIONALS ---
print("=== Grade Calculator ===")
scores = [92, 73, 45, 68, 81, 55, 88, 39]

for score in scores:
    if score >= 80:
        grade = "Distinction 🏆"
    elif score >= 70:
        grade = "Merit ⭐"
    elif score >= 50:
        grade = "Pass ✅"
    else:
        grade = "Fail ❌"
    print(f"  {score}% → {grade}")

# --- LOOPS ---
print()
print("=== Multiplication Table (3×) ===")
for i in range(1, 11):
    print(f"  3 × {i:2} = {3 * i}")

print()
print("=== Even Numbers 1-20 ===")
evens = [n for n in range(1, 21) if n % 2 == 0]
print(evens)

print()
print("=== FizzBuzz ===")
for i in range(1, 21):
    if i % 15 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)`,
    },
    {
      id: 'py-ex-1',
      title: 'Exercise: Number Guessing Game',
      type: 'exercise',
      language: 'python',
      content: `## Exercise: Number Guessing Game

Build a number guessing game in Python!

**Requirements:**

1. Generate a **random number** between 1 and 100:
\`\`\`python
import random
secret = random.randint(1, 100)
\`\`\`

2. Give the player **7 attempts** to guess it

3. After each wrong guess, tell them:
   - "Too high!" if guess > secret
   - "Too low!" if guess < secret

4. Show **how many attempts** were used

5. If they don't guess in 7 tries, reveal the answer

6. Count a **score**: fewer guesses = higher score

**Bonus:**
- Track their **best score** across multiple games
- Add difficulty levels (Easy: 10 tries, Hard: 5 tries)
- Give hints like "Very close!" (within 5) or "Getting warmer" (within 20)

**Start with the starter code and fill in the logic!**`,
      starterCode: `import random

def play_game(max_attempts=7, max_number=100):
    """Play one round of the guessing game."""
    secret = random.randint(1, max_number)
    attempts = 0

    print(f"I'm thinking of a number between 1 and {max_number}.")
    print(f"You have {max_attempts} attempts. Good luck!")
    print()

    while attempts < max_attempts:
        attempts += 1
        remaining = max_attempts - attempts + 1

        # TODO: Get input from user
        # In browser Python, we'll simulate input
        # Replace this with: guess = int(input(f"Attempt {attempts}: Your guess? "))
        guess = random.randint(1, max_number)  # Simulated - replace with input()
        print(f"Attempt {attempts}: Guessing {guess}")

        # TODO: Check the guess
        if guess == secret:
            print(f"🎉 Correct! You got it in {attempts} attempt(s)!")
            score = max(0, (max_attempts - attempts + 1) * 10)
            print(f"Score: {score} points")
            return score
        elif guess < secret:
            print(f"  Too low! ({remaining - 1} attempts left)")
        else:
            print(f"  Too high! ({remaining - 1} attempts left)")

    print(f"💀 Game over! The number was {secret}.")
    return 0


# Play the game
print("=== NUMBER GUESSING GAME ===")
print()
final_score = play_game()
print()
print(f"Final score: {final_score}")`,
    },
  ],
};
