export const PROJECTS = {
  html: [
    {
      id: 'html-project-1',
      title: 'Personal Profile Page',
      language: 'html',
      description: 'Build a complete personal profile page with a bio, skills, and contact links.',
      icon: '👤',
      steps: [
        {
          title: 'Page Structure',
          instruction: `Start with the basic HTML structure for your profile page.

We'll add:
• A <header> with your name and title
• A <main> section for content
• A <footer> at the bottom

The page skeleton is ready — look at how the semantic tags divide the page into clear sections.`,
          code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Profile</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 0; background: #f5f5f5; color: #333; }
    header { background: #2c3e50; color: white; padding: 40px 20px; text-align: center; }
    main { max-width: 700px; margin: 30px auto; padding: 0 20px; }
    footer { text-align: center; padding: 20px; color: #888; font-size: 14px; margin-top: 40px; }
  </style>
</head>
<body>

  <header>
    <h1>Your Name</h1>
    <p>Web Developer | Learner | Creator</p>
  </header>

  <main>
    <p>Main content goes here...</p>
  </main>

  <footer>
    <p>© 2025 Your Name</p>
  </footer>

</body>
</html>`,
          hints: ['Change "Your Name" to your actual name', 'Update the tagline under your name', 'The <header>, <main>, <footer> tags tell browsers about the page structure'],
        },
        {
          title: 'About Me Section',
          instruction: `Add an "About Me" section with a profile photo placeholder and a short bio.

We use:
• <section> to group related content
• <img> for the profile photo (with alt text!)
• <p> tags for the bio paragraphs`,
          code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Profile</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 0; background: #f5f5f5; color: #333; }
    header { background: #2c3e50; color: white; padding: 40px 20px; text-align: center; }
    main { max-width: 700px; margin: 30px auto; padding: 0 20px; }
    footer { text-align: center; padding: 20px; color: #888; font-size: 14px; margin-top: 40px; }
    section { background: white; border-radius: 8px; padding: 24px; margin-bottom: 20px; box-shadow: 0 2px 4px rgba(0,0,0,0.08); }
    h2 { color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 8px; }
    .about-grid { display: flex; gap: 20px; align-items: flex-start; }
    .avatar { width: 100px; height: 100px; border-radius: 50%; background: #3498db; display: flex; align-items: center; justify-content: center; font-size: 40px; flex-shrink: 0; }
  </style>
</head>
<body>

  <header>
    <h1>Thabo Mokoena</h1>
    <p>Web Developer | Learner | Creator</p>
  </header>

  <main>

    <section>
      <h2>About Me</h2>
      <div class="about-grid">
        <div class="avatar">👨‍💻</div>
        <div>
          <p>Hi! I'm Thabo, a passionate learner based in Johannesburg, South Africa.</p>
          <p>I'm currently learning web development and enjoy building things that live on the internet. When I'm not coding, I love music and hiking.</p>
        </div>
      </div>
    </section>

  </main>

  <footer>
    <p>© 2025 Thabo Mokoena</p>
  </footer>

</body>
</html>`,
          hints: ['Replace "Thabo Mokoena" with your name throughout', 'Edit the bio paragraphs to describe yourself', 'The .about-grid uses flexbox to put the avatar beside the text'],
        },
        {
          title: 'Skills Section',
          instruction: `Add a skills section showing what you know using a styled list.

We'll use:
• An unordered list <ul> for skills
• Inline styles with <span> to create coloured badges
• CSS to make the list horizontal`,
          code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Profile</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 0; background: #f5f5f5; color: #333; }
    header { background: #2c3e50; color: white; padding: 40px 20px; text-align: center; }
    main { max-width: 700px; margin: 30px auto; padding: 0 20px; }
    footer { text-align: center; padding: 20px; color: #888; font-size: 14px; margin-top: 40px; }
    section { background: white; border-radius: 8px; padding: 24px; margin-bottom: 20px; box-shadow: 0 2px 4px rgba(0,0,0,0.08); }
    h2 { color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 8px; }
    .about-grid { display: flex; gap: 20px; align-items: flex-start; }
    .avatar { width: 100px; height: 100px; border-radius: 50%; background: #3498db; display: flex; align-items: center; justify-content: center; font-size: 40px; flex-shrink: 0; }
    .skills-list { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 10px; margin: 0; }
    .skill-badge { background: #eaf4fb; color: #2980b9; padding: 6px 14px; border-radius: 20px; font-size: 14px; font-weight: 600; border: 1px solid #aed6f1; }
  </style>
</head>
<body>

  <header>
    <h1>Thabo Mokoena</h1>
    <p>Web Developer | Learner | Creator</p>
  </header>

  <main>

    <section>
      <h2>About Me</h2>
      <div class="about-grid">
        <div class="avatar">👨‍💻</div>
        <div>
          <p>Hi! I'm Thabo, a passionate learner based in Johannesburg, South Africa.</p>
          <p>I'm currently learning web development and enjoy building things that live on the internet.</p>
        </div>
      </div>
    </section>

    <section>
      <h2>My Skills</h2>
      <ul class="skills-list">
        <li><span class="skill-badge">HTML</span></li>
        <li><span class="skill-badge">CSS</span></li>
        <li><span class="skill-badge">JavaScript</span></li>
        <li><span class="skill-badge">Python</span></li>
        <li><span class="skill-badge">Problem Solving</span></li>
      </ul>
    </section>

  </main>

  <footer>
    <p>© 2025 Thabo Mokoena</p>
  </footer>

</body>
</html>`,
          hints: ['Add your own skills to the list by copying a <li> line', 'Change the badge colours by editing the background and color in .skill-badge', 'flex-wrap: wrap makes badges wrap to the next line when there are too many'],
        },
        {
          title: 'Projects & Contact',
          instruction: `Add a projects showcase and a contact section to complete your profile page.

This step adds:
• A project card grid using CSS flexbox
• Clickable links with <a href="...">
• A contact section with email and social links`,
          code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thabo Mokoena — Profile</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: Arial, sans-serif; margin: 0; background: #f5f5f5; color: #333; }
    header { background: #2c3e50; color: white; padding: 40px 20px; text-align: center; }
    header h1 { margin: 0 0 8px; font-size: 32px; }
    header p { margin: 0; opacity: 0.8; }
    main { max-width: 700px; margin: 30px auto; padding: 0 20px; }
    footer { text-align: center; padding: 20px; color: #888; font-size: 14px; margin-top: 20px; }
    section { background: white; border-radius: 8px; padding: 24px; margin-bottom: 20px; box-shadow: 0 2px 4px rgba(0,0,0,0.08); }
    h2 { color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 8px; margin-top: 0; }
    .about-grid { display: flex; gap: 20px; align-items: flex-start; }
    .avatar { width: 100px; height: 100px; border-radius: 50%; background: #3498db; display: flex; align-items: center; justify-content: center; font-size: 40px; flex-shrink: 0; }
    .skills-list { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 10px; margin: 0; }
    .skill-badge { background: #eaf4fb; color: #2980b9; padding: 6px 14px; border-radius: 20px; font-size: 14px; font-weight: 600; border: 1px solid #aed6f1; }
    .projects-grid { display: flex; flex-wrap: wrap; gap: 14px; }
    .project-card { background: #f8f9fa; border: 1px solid #e0e0e0; border-radius: 8px; padding: 16px; flex: 1 1 200px; }
    .project-card h3 { margin: 0 0 6px; font-size: 15px; color: #2c3e50; }
    .project-card p { margin: 0 0 10px; font-size: 13px; color: #666; }
    .project-card a { color: #3498db; font-size: 13px; text-decoration: none; font-weight: 600; }
    .project-card a:hover { text-decoration: underline; }
    .contact-links { display: flex; gap: 12px; flex-wrap: wrap; }
    .contact-link { display: flex; align-items: center; gap: 6px; padding: 10px 18px; background: #2c3e50; color: white; border-radius: 6px; text-decoration: none; font-size: 14px; transition: background 0.2s; }
    .contact-link:hover { background: #3498db; }
  </style>
</head>
<body>

  <header>
    <h1>Thabo Mokoena</h1>
    <p>Web Developer | Learner | Creator</p>
  </header>

  <main>

    <section>
      <h2>About Me</h2>
      <div class="about-grid">
        <div class="avatar">👨‍💻</div>
        <div>
          <p>Hi! I'm Thabo, a passionate learner based in Johannesburg, South Africa.</p>
          <p>I'm currently learning web development and enjoy building things that live on the internet.</p>
        </div>
      </div>
    </section>

    <section>
      <h2>My Skills</h2>
      <ul class="skills-list">
        <li><span class="skill-badge">HTML</span></li>
        <li><span class="skill-badge">CSS</span></li>
        <li><span class="skill-badge">JavaScript</span></li>
        <li><span class="skill-badge">Python</span></li>
      </ul>
    </section>

    <section>
      <h2>My Projects</h2>
      <div class="projects-grid">
        <div class="project-card">
          <h3>Profile Page</h3>
          <p>My first HTML project — a personal profile page built from scratch.</p>
          <a href="#">View Project →</a>
        </div>
        <div class="project-card">
          <h3>CSS Card</h3>
          <p>A stylish card component with hover effects built with pure CSS.</p>
          <a href="#">View Project →</a>
        </div>
        <div class="project-card">
          <h3>To-Do App</h3>
          <p>An interactive to-do list built with JavaScript DOM manipulation.</p>
          <a href="#">View Project →</a>
        </div>
      </div>
    </section>

    <section>
      <h2>Contact Me</h2>
      <div class="contact-links">
        <a class="contact-link" href="mailto:thabo@example.com">📧 Email Me</a>
        <a class="contact-link" href="#">💼 LinkedIn</a>
        <a class="contact-link" href="#">🐙 GitHub</a>
      </div>
    </section>

  </main>

  <footer>
    <p>© 2025 Thabo Mokoena · Built with HTML & CSS</p>
  </footer>

</body>
</html>`,
          hints: ['Update the email link: href="mailto:your@email.com"', 'Add your real GitHub/LinkedIn URLs to the contact links', 'Add more project cards by copying the <div class="project-card"> block'],
        },
      ],
    },
  ],

  css: [
    {
      id: 'css-project-1',
      title: 'Animated Product Card',
      language: 'css',
      description: 'Design a polished product card with hover animations, gradients, and transitions.',
      icon: '🎨',
      steps: [
        {
          title: 'Card Base',
          instruction: `Start with the card's HTML structure and basic layout.

A good card has:
• An image area at the top
• A content area with title and description
• A price and action button at the bottom

We use flexbox on the card to stack these sections vertically.`,
          code: `<!DOCTYPE html>
<html>
<head>
  <title>Product Card</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f0f4f8;
      font-family: 'Segoe UI', Arial, sans-serif;
    }

    .card {
      width: 280px;
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }

    .card-image {
      height: 200px;
      background: #ccc;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 64px;
    }

    .card-body {
      padding: 20px;
    }

    .card-title {
      font-size: 18px;
      font-weight: 700;
      color: #1a202c;
      margin-bottom: 8px;
    }

    .card-desc {
      font-size: 14px;
      color: #718096;
      line-height: 1.5;
      margin-bottom: 16px;
    }

    .card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .price {
      font-size: 22px;
      font-weight: 800;
      color: #2d3748;
    }

    .btn {
      padding: 10px 20px;
      background: #4299e1;
      color: white;
      border-radius: 8px;
      font-weight: 600;
      font-size: 14px;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="card-image">🎧</div>
    <div class="card-body">
      <div class="card-title">Wireless Headphones</div>
      <div class="card-desc">Premium sound quality with 30-hour battery life and active noise cancellation.</div>
      <div class="card-footer">
        <span class="price">R1,299</span>
        <button class="btn">Add to Cart</button>
      </div>
    </div>
  </div>
</body>
</html>`,
          hints: ['The card uses overflow: hidden so the image corners match the card corners', 'box-shadow adds depth — try changing the values', 'Change the emoji in .card-image to represent a different product'],
        },
        {
          title: 'Gradient & Badge',
          instruction: `Replace the grey image placeholder with a colourful gradient and add a "Sale" badge.

New techniques:
• linear-gradient() for the image background
• position: relative + position: absolute for the badge overlay
• CSS transforms for a slight badge rotation`,
          code: `<!DOCTYPE html>
<html>
<head>
  <title>Product Card</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f0f4f8;
      font-family: 'Segoe UI', Arial, sans-serif;
    }

    .card {
      width: 280px;
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      position: relative;
    }

    .card-image {
      height: 200px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 72px;
      position: relative;
    }

    .badge {
      position: absolute;
      top: 14px;
      right: -8px;
      background: #fc8181;
      color: white;
      font-size: 11px;
      font-weight: 800;
      padding: 4px 12px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    .card-body { padding: 20px; }

    .card-title {
      font-size: 18px;
      font-weight: 700;
      color: #1a202c;
      margin-bottom: 8px;
    }

    .card-desc {
      font-size: 14px;
      color: #718096;
      line-height: 1.5;
      margin-bottom: 16px;
    }

    .card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .price-wrap { display: flex; flex-direction: column; }
    .price { font-size: 22px; font-weight: 800; color: #2d3748; }
    .old-price { font-size: 13px; color: #a0aec0; text-decoration: line-through; }

    .btn {
      padding: 10px 20px;
      background: #667eea;
      color: white;
      border-radius: 8px;
      font-weight: 600;
      font-size: 14px;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="card-image">
      🎧
      <span class="badge">Sale</span>
    </div>
    <div class="card-body">
      <div class="card-title">Wireless Headphones</div>
      <div class="card-desc">Premium sound quality with 30-hour battery life and active noise cancellation.</div>
      <div class="card-footer">
        <div class="price-wrap">
          <span class="price">R1,299</span>
          <span class="old-price">R1,899</span>
        </div>
        <button class="btn">Add to Cart</button>
      </div>
    </div>
  </div>
</body>
</html>`,
          hints: ['Try different gradient angles: 45deg, 90deg, 180deg', 'Change the gradient colours to match your product', 'The badge uses position: absolute to float over the image'],
        },
        {
          title: 'Hover Animations',
          instruction: `Add smooth hover effects that bring the card to life.

We'll use CSS transitions and transforms:
• Card lifts up on hover (translateY)
• Button changes colour with a smooth transition
• Image emoji scales up slightly on hover
• Box shadow deepens on hover`,
          code: `<!DOCTYPE html>
<html>
<head>
  <title>Product Card</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f0f4f8;
      font-family: 'Segoe UI', Arial, sans-serif;
    }

    .card {
      width: 280px;
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      position: relative;
      transition: transform 0.25s ease, box-shadow 0.25s ease;
      cursor: pointer;
    }

    .card:hover {
      transform: translateY(-8px);
      box-shadow: 0 16px 32px rgba(0,0,0,0.15);
    }

    .card-image {
      height: 200px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 72px;
      position: relative;
      transition: font-size 0.25s ease;
    }

    .card:hover .card-image { font-size: 88px; }

    .badge {
      position: absolute;
      top: 14px;
      right: -8px;
      background: #fc8181;
      color: white;
      font-size: 11px;
      font-weight: 800;
      padding: 4px 12px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    .card-body { padding: 20px; }

    .card-title {
      font-size: 18px;
      font-weight: 700;
      color: #1a202c;
      margin-bottom: 8px;
    }

    .card-desc {
      font-size: 14px;
      color: #718096;
      line-height: 1.5;
      margin-bottom: 16px;
    }

    .card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .price-wrap { display: flex; flex-direction: column; }
    .price { font-size: 22px; font-weight: 800; color: #2d3748; }
    .old-price { font-size: 13px; color: #a0aec0; text-decoration: line-through; }

    .btn {
      padding: 10px 20px;
      background: #667eea;
      color: white;
      border-radius: 8px;
      font-weight: 600;
      font-size: 14px;
      cursor: pointer;
      transition: background 0.2s ease, transform 0.1s ease;
    }

    .btn:hover {
      background: #5a67d8;
      transform: scale(1.05);
    }

    .btn:active { transform: scale(0.97); }
  </style>
</head>
<body>
  <div class="card">
    <div class="card-image">
      🎧
      <span class="badge">Sale</span>
    </div>
    <div class="card-body">
      <div class="card-title">Wireless Headphones</div>
      <div class="card-desc">Premium sound quality with 30-hour battery life and active noise cancellation.</div>
      <div class="card-footer">
        <div class="price-wrap">
          <span class="price">R1,299</span>
          <span class="old-price">R1,899</span>
        </div>
        <button class="btn">Add to Cart</button>
      </div>
    </div>
  </div>
</body>
</html>`,
          hints: ['Hover over the card in the preview to see the animation', 'Change translateY(-8px) to a larger number for a more dramatic lift', 'transition: all 0.25s ease would animate every property — but that can be slow'],
        },
        {
          title: 'Card Grid',
          instruction: `Display three different product cards side by side using CSS Grid.

This is the finished product — a responsive grid of animated cards. Try resizing the preview panel to see how the grid adapts.

Key concepts:
• CSS Grid with repeat(auto-fit, minmax(...)) for responsiveness
• Each card is completely self-contained
• The background has a subtle pattern`,
          code: `<!DOCTYPE html>
<html>
<head>
  <title>Product Cards</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      padding: 40px 20px;
      background: #edf2f7;
      font-family: 'Segoe UI', Arial, sans-serif;
    }

    h1 {
      text-align: center;
      font-size: 28px;
      color: #2d3748;
      margin-bottom: 32px;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 24px;
      max-width: 900px;
      margin: 0 auto;
    }

    .card {
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(0,0,0,0.08);
      position: relative;
      transition: transform 0.25s ease, box-shadow 0.25s ease;
      cursor: pointer;
    }

    .card:hover {
      transform: translateY(-8px);
      box-shadow: 0 16px 32px rgba(0,0,0,0.14);
    }

    .card-image {
      height: 180px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 64px;
      transition: font-size 0.25s ease;
    }

    .card:hover .card-image { font-size: 80px; }

    .card-image.blue { background: linear-gradient(135deg, #667eea, #764ba2); }
    .card-image.green { background: linear-gradient(135deg, #38f9d7, #43b89c); }
    .card-image.orange { background: linear-gradient(135deg, #f7971e, #ffd200); }

    .badge {
      position: absolute;
      top: 12px;
      right: 0;
      background: #fc8181;
      color: white;
      font-size: 10px;
      font-weight: 800;
      padding: 3px 10px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    .card-body { padding: 18px; }

    .card-title {
      font-size: 16px;
      font-weight: 700;
      color: #1a202c;
      margin-bottom: 6px;
    }

    .card-desc {
      font-size: 13px;
      color: #718096;
      line-height: 1.5;
      margin-bottom: 14px;
    }

    .card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .price { font-size: 20px; font-weight: 800; color: #2d3748; }

    .btn {
      padding: 8px 16px;
      background: #667eea;
      color: white;
      border-radius: 6px;
      font-weight: 600;
      font-size: 13px;
      cursor: pointer;
      transition: background 0.2s, transform 0.1s;
    }
    .btn:hover { background: #5a67d8; transform: scale(1.05); }
    .btn:active { transform: scale(0.97); }
  </style>
</head>
<body>
  <h1>Featured Products</h1>
  <div class="grid">

    <div class="card">
      <div class="card-image blue">🎧 <span class="badge">Sale</span></div>
      <div class="card-body">
        <div class="card-title">Wireless Headphones</div>
        <div class="card-desc">30-hour battery, noise cancellation, premium sound.</div>
        <div class="card-footer">
          <span class="price">R1,299</span>
          <button class="btn">Add to Cart</button>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-image green">⌚</div>
      <div class="card-body">
        <div class="card-title">Smart Watch</div>
        <div class="card-desc">Track fitness, heart rate, sleep and notifications.</div>
        <div class="card-footer">
          <span class="price">R2,499</span>
          <button class="btn">Add to Cart</button>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-image orange">📸</div>
      <div class="card-body">
        <div class="card-title">Instant Camera</div>
        <div class="card-desc">Capture memories instantly with Fuji film prints.</div>
        <div class="card-footer">
          <span class="price">R899</span>
          <button class="btn">Add to Cart</button>
        </div>
      </div>
    </div>

  </div>
</body>
</html>`,
          hints: ['Try adding a 4th card — copy one of the existing card blocks', 'Change the gradient colours using the .blue, .green, .orange classes', 'auto-fit + minmax makes the grid automatically wrap on smaller screens'],
        },
      ],
    },
  ],

  javascript: [
    {
      id: 'js-project-1',
      title: 'Interactive To-Do List',
      language: 'javascript',
      description: 'Build a fully functional to-do list app with add, complete, and delete features.',
      icon: '✅',
      steps: [
        {
          title: 'HTML Structure',
          instruction: `Set up the HTML and basic styles for the to-do app.

The layout includes:
• An input field + "Add" button at the top
• An empty list (<ul>) where tasks will appear
• A stats bar showing how many tasks are done

We'll add the JavaScript in the next steps.`,
          code: `<!DOCTYPE html>
<html>
<head>
  <title>To-Do List</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Segoe UI', Arial, sans-serif;
      background: #f0f4f8;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      padding: 40px 16px;
      min-height: 100vh;
    }
    .app {
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
      width: 100%;
      max-width: 480px;
      overflow: hidden;
    }
    .app-header {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      padding: 24px 20px;
    }
    .app-header h1 { font-size: 22px; margin-bottom: 4px; }
    .app-header p { font-size: 13px; opacity: 0.8; }
    .input-row {
      display: flex;
      gap: 8px;
      padding: 16px;
      border-bottom: 1px solid #e2e8f0;
    }
    .input-row input {
      flex: 1;
      padding: 10px 14px;
      border: 2px solid #e2e8f0;
      border-radius: 8px;
      font-size: 14px;
      outline: none;
      transition: border-color 0.2s;
    }
    .input-row input:focus { border-color: #667eea; }
    .add-btn {
      padding: 10px 18px;
      background: #667eea;
      color: white;
      border-radius: 8px;
      font-weight: 600;
      font-size: 14px;
      cursor: pointer;
      transition: background 0.2s;
    }
    .add-btn:hover { background: #5a67d8; }
    .todo-list { list-style: none; padding: 8px 0; min-height: 60px; }
    .empty-state { text-align: center; color: #a0aec0; font-size: 14px; padding: 30px; }
    .stats { padding: 12px 16px; background: #f7fafc; border-top: 1px solid #e2e8f0; font-size: 13px; color: #718096; }
  </style>
</head>
<body>
  <div class="app">
    <div class="app-header">
      <h1>📝 My To-Do List</h1>
      <p>Stay organised and get things done!</p>
    </div>

    <div class="input-row">
      <input type="text" id="taskInput" placeholder="What needs to be done?" />
      <button class="add-btn" onclick="addTask()">Add</button>
    </div>

    <ul class="todo-list" id="todoList">
      <li class="empty-state">No tasks yet — add one above!</li>
    </ul>

    <div class="stats" id="stats">0 tasks</div>
  </div>

  <script>
    // JavaScript coming in the next step!
    function addTask() {
      alert('JavaScript coming soon!');
    }
  </script>
</body>
</html>`,
          hints: ['Notice the id attributes on the input, list, and stats — JavaScript uses these to find elements', 'The onclick="addTask()" on the button calls our JS function', 'Try clicking "Add" to see the placeholder alert'],
        },
        {
          title: 'Add Tasks',
          instruction: `Write the JavaScript to add tasks to the list.

Key concepts used:
• document.getElementById() to find elements
• createElement() to build new list items
• appendChild() to add them to the list
• Clearing the input after adding`,
          code: `<!DOCTYPE html>
<html>
<head>
  <title>To-Do List</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Segoe UI', Arial, sans-serif; background: #f0f4f8; display: flex; align-items: flex-start; justify-content: center; padding: 40px 16px; min-height: 100vh; }
    .app { background: white; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); width: 100%; max-width: 480px; overflow: hidden; }
    .app-header { background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 24px 20px; }
    .app-header h1 { font-size: 22px; margin-bottom: 4px; }
    .app-header p { font-size: 13px; opacity: 0.8; }
    .input-row { display: flex; gap: 8px; padding: 16px; border-bottom: 1px solid #e2e8f0; }
    .input-row input { flex: 1; padding: 10px 14px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 14px; outline: none; transition: border-color 0.2s; }
    .input-row input:focus { border-color: #667eea; }
    .add-btn { padding: 10px 18px; background: #667eea; color: white; border-radius: 8px; font-weight: 600; font-size: 14px; cursor: pointer; transition: background 0.2s; }
    .add-btn:hover { background: #5a67d8; }
    .todo-list { list-style: none; padding: 8px 0; min-height: 60px; }
    .empty-state { text-align: center; color: #a0aec0; font-size: 14px; padding: 30px; }
    .todo-item { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-bottom: 1px solid #f0f0f0; font-size: 15px; color: #2d3748; }
    .stats { padding: 12px 16px; background: #f7fafc; border-top: 1px solid #e2e8f0; font-size: 13px; color: #718096; }
  </style>
</head>
<body>
  <div class="app">
    <div class="app-header">
      <h1>📝 My To-Do List</h1>
      <p>Stay organised and get things done!</p>
    </div>
    <div class="input-row">
      <input type="text" id="taskInput" placeholder="What needs to be done?" />
      <button class="add-btn" onclick="addTask()">Add</button>
    </div>
    <ul class="todo-list" id="todoList">
      <li class="empty-state" id="emptyState">No tasks yet — add one above!</li>
    </ul>
    <div class="stats" id="stats">0 tasks</div>
  </div>

  <script>
    let tasks = [];

    function addTask() {
      const input = document.getElementById('taskInput');
      const text = input.value.trim();

      if (!text) return; // don't add empty tasks

      // Add to our tasks array
      tasks.push({ text: text, done: false });

      // Clear the input
      input.value = '';
      input.focus();

      // Re-render the list
      renderList();
    }

    function renderList() {
      const list = document.getElementById('todoList');
      const emptyState = document.getElementById('emptyState');

      // Show/hide empty state
      emptyState.style.display = tasks.length === 0 ? 'block' : 'none';

      // Remove old task items (keep emptyState)
      const oldItems = list.querySelectorAll('.todo-item');
      oldItems.forEach(item => item.remove());

      // Create a list item for each task
      tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = 'todo-item';
        li.textContent = task.text;
        list.appendChild(li);
      });

      // Update the stats
      document.getElementById('stats').textContent =
        tasks.length + ' task' + (tasks.length !== 1 ? 's' : '');
    }

    // Allow pressing Enter to add a task
    document.getElementById('taskInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') addTask();
    });
  </script>
</body>
</html>`,
          hints: ['Type a task and press Enter or click Add', '.trim() removes spaces from the start/end of the text', 'The tasks array stores all tasks — renderList() always reads from it'],
        },
        {
          title: 'Complete & Delete',
          instruction: `Add the ability to mark tasks as done (strikethrough) and delete them.

New techniques:
• Toggling a CSS class with classList.toggle()
• Using event listeners on dynamically created buttons
• Array .filter() to remove items
• Array .findIndex() to locate a task`,
          code: `<!DOCTYPE html>
<html>
<head>
  <title>To-Do List</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Segoe UI', Arial, sans-serif; background: #f0f4f8; display: flex; align-items: flex-start; justify-content: center; padding: 40px 16px; min-height: 100vh; }
    .app { background: white; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); width: 100%; max-width: 480px; overflow: hidden; }
    .app-header { background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 24px 20px; }
    .app-header h1 { font-size: 22px; margin-bottom: 4px; }
    .app-header p { font-size: 13px; opacity: 0.8; }
    .input-row { display: flex; gap: 8px; padding: 16px; border-bottom: 1px solid #e2e8f0; }
    .input-row input { flex: 1; padding: 10px 14px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 14px; outline: none; transition: border-color 0.2s; }
    .input-row input:focus { border-color: #667eea; }
    .add-btn { padding: 10px 18px; background: #667eea; color: white; border-radius: 8px; font-weight: 600; font-size: 14px; cursor: pointer; }
    .add-btn:hover { background: #5a67d8; }
    .todo-list { list-style: none; padding: 8px 0; min-height: 60px; }
    .empty-state { text-align: center; color: #a0aec0; font-size: 14px; padding: 30px; }
    .todo-item { display: flex; align-items: center; gap: 10px; padding: 12px 16px; border-bottom: 1px solid #f0f0f0; }
    .todo-check { width: 20px; height: 20px; border-radius: 50%; border: 2px solid #cbd5e0; cursor: pointer; flex-shrink: 0; transition: all 0.2s; display: flex; align-items: center; justify-content: center; font-size: 11px; }
    .todo-check.done { background: #48bb78; border-color: #48bb78; color: white; }
    .todo-text { flex: 1; font-size: 15px; color: #2d3748; transition: all 0.2s; }
    .todo-text.done { text-decoration: line-through; color: #a0aec0; }
    .delete-btn { color: #fc8181; font-size: 18px; cursor: pointer; padding: 2px 6px; border-radius: 4px; line-height: 1; transition: background 0.15s; }
    .delete-btn:hover { background: #fff5f5; }
    .stats { padding: 12px 16px; background: #f7fafc; border-top: 1px solid #e2e8f0; font-size: 13px; color: #718096; }
  </style>
</head>
<body>
  <div class="app">
    <div class="app-header">
      <h1>📝 My To-Do List</h1>
      <p>Stay organised and get things done!</p>
    </div>
    <div class="input-row">
      <input type="text" id="taskInput" placeholder="What needs to be done?" />
      <button class="add-btn" onclick="addTask()">Add</button>
    </div>
    <ul class="todo-list" id="todoList">
      <li class="empty-state" id="emptyState">No tasks yet — add one above!</li>
    </ul>
    <div class="stats" id="stats">0 tasks</div>
  </div>

  <script>
    let tasks = [];

    function addTask() {
      const input = document.getElementById('taskInput');
      const text = input.value.trim();
      if (!text) return;
      tasks.push({ id: Date.now(), text, done: false });
      input.value = '';
      input.focus();
      renderList();
    }

    function toggleTask(id) {
      const task = tasks.find(t => t.id === id);
      if (task) task.done = !task.done;
      renderList();
    }

    function deleteTask(id) {
      tasks = tasks.filter(t => t.id !== id);
      renderList();
    }

    function renderList() {
      const list = document.getElementById('todoList');
      document.getElementById('emptyState').style.display = tasks.length === 0 ? 'block' : 'none';
      list.querySelectorAll('.todo-item').forEach(el => el.remove());

      tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = 'todo-item';
        li.innerHTML =
          '<div class="todo-check ' + (task.done ? 'done' : '') + '" onclick="toggleTask(' + task.id + ')">' +
            (task.done ? '✓' : '') +
          '</div>' +
          '<span class="todo-text ' + (task.done ? 'done' : '') + '">' + task.text + '</span>' +
          '<button class="delete-btn" onclick="deleteTask(' + task.id + ')">×</button>';
        list.appendChild(li);
      });

      const done = tasks.filter(t => t.done).length;
      document.getElementById('stats').textContent =
        tasks.length === 0
          ? '0 tasks'
          : done + '/' + tasks.length + ' done';
    }

    document.getElementById('taskInput').addEventListener('keydown', e => {
      if (e.key === 'Enter') addTask();
    });
  </script>
</body>
</html>`,
          hints: ['Click the circle to mark a task done — click again to undo', 'The × button deletes the task using .filter() to remove it from the array', 'Date.now() gives each task a unique numeric ID based on the current timestamp'],
        },
        {
          title: 'Filters & Local Storage',
          instruction: `Add filter buttons (All / Active / Done) and save tasks to localStorage so they survive a page refresh.

This is the complete, production-ready to-do app!

New concepts:
• localStorage.setItem() / getItem() to persist data
• JSON.stringify() / JSON.parse() to convert arrays for storage
• Filtering an array to show only matching tasks`,
          code: `<!DOCTYPE html>
<html>
<head>
  <title>To-Do List</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Segoe UI', Arial, sans-serif; background: #f0f4f8; display: flex; align-items: flex-start; justify-content: center; padding: 40px 16px; min-height: 100vh; }
    .app { background: white; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); width: 100%; max-width: 480px; overflow: hidden; }
    .app-header { background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 24px 20px; }
    .app-header h1 { font-size: 22px; margin-bottom: 4px; }
    .app-header p { font-size: 13px; opacity: 0.8; }
    .input-row { display: flex; gap: 8px; padding: 16px; border-bottom: 1px solid #e2e8f0; }
    .input-row input { flex: 1; padding: 10px 14px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 14px; outline: none; transition: border-color 0.2s; }
    .input-row input:focus { border-color: #667eea; }
    .add-btn { padding: 10px 18px; background: #667eea; color: white; border-radius: 8px; font-weight: 600; font-size: 14px; cursor: pointer; }
    .add-btn:hover { background: #5a67d8; }
    .filter-row { display: flex; gap: 6px; padding: 10px 16px; border-bottom: 1px solid #e2e8f0; }
    .filter-btn { padding: 5px 14px; border-radius: 20px; font-size: 12px; font-weight: 600; cursor: pointer; color: #718096; border: 1px solid #e2e8f0; transition: all 0.15s; }
    .filter-btn.active { background: #667eea; color: white; border-color: #667eea; }
    .todo-list { list-style: none; padding: 8px 0; min-height: 80px; }
    .empty-state { text-align: center; color: #a0aec0; font-size: 14px; padding: 30px; }
    .todo-item { display: flex; align-items: center; gap: 10px; padding: 12px 16px; border-bottom: 1px solid #f0f0f0; animation: slideIn 0.2s ease; }
    @keyframes slideIn { from { opacity: 0; transform: translateX(-10px); } to { opacity: 1; transform: none; } }
    .todo-check { width: 20px; height: 20px; border-radius: 50%; border: 2px solid #cbd5e0; cursor: pointer; flex-shrink: 0; transition: all 0.2s; display: flex; align-items: center; justify-content: center; font-size: 11px; }
    .todo-check.done { background: #48bb78; border-color: #48bb78; color: white; }
    .todo-text { flex: 1; font-size: 15px; color: #2d3748; }
    .todo-text.done { text-decoration: line-through; color: #a0aec0; }
    .delete-btn { color: #fc8181; font-size: 18px; cursor: pointer; padding: 2px 6px; border-radius: 4px; line-height: 1; opacity: 0; transition: opacity 0.15s; }
    .todo-item:hover .delete-btn { opacity: 1; }
    .stats { padding: 12px 16px; background: #f7fafc; border-top: 1px solid #e2e8f0; font-size: 13px; color: #718096; display: flex; justify-content: space-between; align-items: center; }
    .clear-btn { font-size: 12px; color: #fc8181; cursor: pointer; }
    .clear-btn:hover { text-decoration: underline; }
  </style>
</head>
<body>
  <div class="app">
    <div class="app-header">
      <h1>📝 My To-Do List</h1>
      <p>Stay organised and get things done!</p>
    </div>
    <div class="input-row">
      <input type="text" id="taskInput" placeholder="What needs to be done?" />
      <button class="add-btn" onclick="addTask()">Add</button>
    </div>
    <div class="filter-row">
      <button class="filter-btn active" onclick="setFilter('all', this)">All</button>
      <button class="filter-btn" onclick="setFilter('active', this)">Active</button>
      <button class="filter-btn" onclick="setFilter('done', this)">Done</button>
    </div>
    <ul class="todo-list" id="todoList">
      <li class="empty-state" id="emptyState">No tasks yet — add one above!</li>
    </ul>
    <div class="stats">
      <span id="statsText">0 tasks</span>
      <span class="clear-btn" onclick="clearDone()">Clear done</span>
    </div>
  </div>

  <script>
    let tasks = JSON.parse(localStorage.getItem('thuto-todos') || '[]');
    let filter = 'all';

    function save() {
      localStorage.setItem('thuto-todos', JSON.stringify(tasks));
    }

    function addTask() {
      const input = document.getElementById('taskInput');
      const text = input.value.trim();
      if (!text) return;
      tasks.push({ id: Date.now(), text, done: false });
      input.value = '';
      input.focus();
      save();
      renderList();
    }

    function toggleTask(id) {
      const task = tasks.find(t => t.id === id);
      if (task) task.done = !task.done;
      save();
      renderList();
    }

    function deleteTask(id) {
      tasks = tasks.filter(t => t.id !== id);
      save();
      renderList();
    }

    function clearDone() {
      tasks = tasks.filter(t => !t.done);
      save();
      renderList();
    }

    function setFilter(f, btn) {
      filter = f;
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderList();
    }

    function renderList() {
      const visible = tasks.filter(t =>
        filter === 'all' ? true : filter === 'done' ? t.done : !t.done
      );

      const list = document.getElementById('todoList');
      document.getElementById('emptyState').style.display = visible.length === 0 ? 'block' : 'none';
      list.querySelectorAll('.todo-item').forEach(el => el.remove());

      visible.forEach(task => {
        const li = document.createElement('li');
        li.className = 'todo-item';
        li.innerHTML =
          '<div class="todo-check ' + (task.done ? 'done' : '') + '" onclick="toggleTask(' + task.id + ')">' +
            (task.done ? '✓' : '') +
          '</div>' +
          '<span class="todo-text ' + (task.done ? 'done' : '') + '">' + task.text + '</span>' +
          '<button class="delete-btn" onclick="deleteTask(' + task.id + ')">×</button>';
        list.appendChild(li);
      });

      const done = tasks.filter(t => t.done).length;
      document.getElementById('statsText').textContent =
        tasks.length === 0 ? '0 tasks' : done + '/' + tasks.length + ' done';
    }

    document.getElementById('taskInput').addEventListener('keydown', e => {
      if (e.key === 'Enter') addTask();
    });

    renderList();
  </script>
</body>
</html>`,
          hints: ['Add some tasks, then refresh the page — they persist thanks to localStorage', 'Use the All / Active / Done buttons to filter your view', '"Clear done" removes all completed tasks at once'],
        },
      ],
    },
  ],

  python: [
    {
      id: 'py-project-1',
      title: 'Number Guessing Game',
      language: 'python',
      description: 'Build a complete number guessing game with score tracking and difficulty levels.',
      icon: '🎮',
      steps: [
        {
          title: 'Basic Guess Loop',
          instruction: `Start with the core game mechanic: pick a random number and loop until the player guesses it.

Key Python concepts:
• random.randint() to generate a random number
• A while loop that keeps running until the player wins
• input() to get the player's guess
• int() to convert the string to a number`,
          code: `import random

# Pick a random number between 1 and 100
secret = random.randint(1, 100)
attempts = 0

print("🎮 Welcome to the Number Guessing Game!")
print("I'm thinking of a number between 1 and 100.")
print()

while True:
    guess = int(input("Your guess: "))
    attempts += 1

    if guess < secret:
        print("📉 Too low! Try higher.")
    elif guess > secret:
        print("📈 Too high! Try lower.")
    else:
        print(f"🎉 Correct! You got it in {attempts} attempts!")
        break`,
          hints: ['Run the code and try guessing the number', 'random.randint(1, 100) picks a number including both 1 and 100', 'break exits the while loop when the player wins'],
        },
        {
          title: 'Difficulty Levels',
          instruction: `Add difficulty levels that change the range and the number of allowed attempts.

We use a dictionary to store each difficulty's settings — this is cleaner than separate variables for each level.`,
          code: `import random

DIFFICULTIES = {
    '1': {'name': 'Easy',   'max': 50,  'attempts': 15},
    '2': {'name': 'Medium', 'max': 100, 'attempts': 10},
    '3': {'name': 'Hard',   'max': 200, 'attempts': 7},
}

print("🎮 Number Guessing Game")
print()
print("Choose difficulty:")
for key, d in DIFFICULTIES.items():
    print(f"  {key}. {d['name']} (1–{d['max']}, {d['attempts']} attempts)")

choice = input("\\nEnter 1, 2 or 3: ").strip()
diff = DIFFICULTIES.get(choice, DIFFICULTIES['2'])

secret = random.randint(1, diff['max'])
max_attempts = diff['attempts']
attempts = 0

print(f"\\n{diff['name']} mode! Guess a number between 1 and {diff['max']}.")
print(f"You have {max_attempts} attempts.\\n")

while attempts < max_attempts:
    remaining = max_attempts - attempts
    guess = int(input(f"Guess ({remaining} left): "))
    attempts += 1

    if guess < secret:
        print("📉 Too low!")
    elif guess > secret:
        print("📈 Too high!")
    else:
        print(f"\\n🎉 Correct! You won in {attempts} attempt{'s' if attempts != 1 else ''}!")
        break
else:
    print(f"\\n💀 Game over! The number was {secret}.")`,
          hints: ['Try all three difficulty levels', 'The .get() method on a dict returns a default if the key is not found', 'The else on a while loop runs only when the loop ends naturally (no break)'],
        },
        {
          title: 'Score System',
          instruction: `Add a scoring system and wrap the game in a function so it can be played multiple times.

Scoring logic:
• Base score depends on difficulty
• Bonus for guessing quickly (fewer attempts = more points)
• Track best score across multiple rounds`,
          code: `import random

DIFFICULTIES = {
    '1': {'name': 'Easy',   'max': 50,  'attempts': 15, 'base_score': 100},
    '2': {'name': 'Medium', 'max': 100, 'attempts': 10, 'base_score': 250},
    '3': {'name': 'Hard',   'max': 200, 'attempts': 7,  'base_score': 500},
}

def calculate_score(base, attempts_used, max_attempts):
    efficiency = (max_attempts - attempts_used + 1) / max_attempts
    return int(base * efficiency)

def play_round():
    print("\\nChoose difficulty:")
    for key, d in DIFFICULTIES.items():
        print(f"  {key}. {d['name']} (1–{d['max']}, {d['attempts']} attempts, up to {d['base_score']} pts)")

    choice = input("\\nEnter 1, 2 or 3: ").strip()
    diff = DIFFICULTIES.get(choice, DIFFICULTIES['2'])

    secret = random.randint(1, diff['max'])
    max_attempts = diff['attempts']
    attempts = 0

    print(f"\\n{diff['name']} mode! Guess 1–{diff['max']} in {max_attempts} attempts.\\n")

    while attempts < max_attempts:
        remaining = max_attempts - attempts
        try:
            guess = int(input(f"Guess ({remaining} left): "))
        except ValueError:
            print("Please enter a number!")
            continue

        attempts += 1

        if guess < secret:
            print("📉 Too low!")
        elif guess > secret:
            print("📈 Too high!")
        else:
            score = calculate_score(diff['base_score'], attempts, max_attempts)
            print(f"\\n🎉 Correct in {attempts} attempt{'s' if attempts != 1 else ''}!")
            print(f"⭐ Score: {score} points")
            return score
    else:
        print(f"\\n💀 Game over! The number was {secret}.")
        return 0

# Main game loop
print("🎮 Number Guessing Game")
best_score = 0
total_score = 0
rounds = 0

while True:
    score = play_round()
    rounds += 1
    total_score += score
    if score > best_score:
        best_score = score
        print("🏆 New best score!")

    print(f"\\nTotal: {total_score} pts | Best: {best_score} pts | Rounds: {rounds}")

    again = input("\\nPlay again? (y/n): ").strip().lower()
    if again != 'y':
        print(f"\\nFinal Stats — Rounds: {rounds} | Total: {total_score} | Best: {best_score}")
        print("Thanks for playing! 🎮")
        break`,
          hints: ['The try/except around int() prevents a crash if the player types letters', 'Functions make the code reusable — play_round() can be called in a loop', 'Notice how best_score and total_score persist across rounds'],
        },
        {
          title: 'Hints & Polish',
          instruction: `Add smart hints (hot/warm/cold feedback based on distance) and a high-score leaderboard stored as a list.

This is the final, complete version of the game!`,
          code: `import random

DIFFICULTIES = {
    '1': {'name': 'Easy',   'max': 50,  'attempts': 15, 'base_score': 100},
    '2': {'name': 'Medium', 'max': 100, 'attempts': 10, 'base_score': 250},
    '3': {'name': 'Hard',   'max': 200, 'attempts': 7,  'base_score': 500},
}

def get_hint(guess, secret, max_val):
    diff = abs(guess - secret)
    direction = "📉 Too low" if guess < secret else "📈 Too high"
    pct = diff / max_val

    if pct < 0.05:
        temp = "🔥 BOILING HOT"
    elif pct < 0.15:
        temp = "♨️  Very warm"
    elif pct < 0.30:
        temp = "🌡️  Warm"
    elif pct < 0.50:
        temp = "❄️  Cold"
    else:
        temp = "🧊 ICE COLD"

    return f"{direction} — {temp}!"

def calculate_score(base, attempts_used, max_attempts):
    efficiency = (max_attempts - attempts_used + 1) / max_attempts
    return int(base * efficiency)

def play_round():
    print("\\nChoose difficulty:")
    for key, d in DIFFICULTIES.items():
        print(f"  {key}. {d['name']} (1–{d['max']}, {d['attempts']} attempts)")

    choice = input("\\nEnter 1, 2 or 3: ").strip()
    diff = DIFFICULTIES.get(choice, DIFFICULTIES['2'])

    secret = random.randint(1, diff['max'])
    max_attempts = diff['attempts']
    attempts = 0

    print(f"\\n{diff['name']} mode! Guess 1–{diff['max']} in {max_attempts} attempts.\\n")

    while attempts < max_attempts:
        remaining = max_attempts - attempts
        try:
            guess = int(input(f"Guess ({remaining} left): "))
        except ValueError:
            print("Please enter a whole number!")
            continue

        if not (1 <= guess <= diff['max']):
            print(f"Please guess between 1 and {diff['max']}!")
            continue

        attempts += 1

        if guess == secret:
            score = calculate_score(diff['base_score'], attempts, max_attempts)
            print(f"\\n🎉 Correct in {attempts} attempt{'s' if attempts != 1 else ''}!")
            print(f"⭐ Score: {score} points")
            return score, diff['name']
        else:
            print(get_hint(guess, secret, diff['max']))
    else:
        print(f"\\n💀 Game over! The number was {secret}.")
        return 0, diff['name']

# Main
print("=" * 40)
print("   🎮 NUMBER GUESSING GAME 🎮")
print("=" * 40)

name = input("Enter your name: ").strip() or "Player"
leaderboard = []
best_score = 0

while True:
    score, difficulty = play_round()

    if score > 0:
        leaderboard.append({'name': name, 'score': score, 'diff': difficulty})
        leaderboard.sort(key=lambda x: x['score'], reverse=True)
        if score > best_score:
            best_score = score
            print("🏆 New personal best!")

    if leaderboard:
        print("\\n📊 Top Scores:")
        for i, entry in enumerate(leaderboard[:3], 1):
            print(f"  {i}. {entry['name']} — {entry['score']} pts ({entry['diff']})")

    again = input("\\nPlay again? (y/n): ").strip().lower()
    if again != 'y':
        print(f"\\nThanks for playing, {name}! Best score: {best_score} 🎮")
        break`,
          hints: ['The hot/warm/cold hints use the distance as a % of the max range', 'The leaderboard uses .sort() with a lambda to sort by score descending', 'input validation (1 <= guess <= max) prevents out-of-range guesses'],
        },
      ],
    },
  ],
};
