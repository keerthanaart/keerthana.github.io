<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Keerthana M | Creative Portfolio</title>
  <link rel="stylesheet" href="index.css">
</head>

<body>

  <!-- DARK MODE TOGGLE -->
  <div class="theme-toggle" onclick="toggleTheme()">
    <span>🌙</span>
  </div>

  <!-- NAVBAR -->
  <nav class="navbar">
    <div class="logo">Keerthana<span>.</span></div>

    <ul class="nav-links" id="navLinks">
      <li><a href="#home">Home</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#skills">Skills</a></li>
      <li><a href="#projects">Projects</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>

    <!-- HAMBURGER MENU -->
    <div class="hamburger" onclick="openMenu()">
      ☰
    </div>
  </nav>

  <!-- HERO SECTION -->
  <section id="home" class="hero-section">
    <div class="hero-content">

      <!-- Profile Photo -->
      <div class="hero-img">
        <img src="./photo.jpeg" alt="Keerthana"> 
      </div>

      <div class="hero-text">
        <h1>Hello, I'm <span>Keerthana</span></h1>

        <!-- Typing Animation -->
        <h2 class="typing-text">
          <span id="typing"></span>
        </h2>

        <!-- Buttons -->
        <a href="#projects" class="btn">View Projects</a>
        <a href="./RESUME.pdf" download class="btn-outline">Download Resume</a>
      </div>

    </div>
  </section>

  <!-- ABOUT -->
  <section id="about" class="section">
    <h2>About Me</h2>
    <p>
      I'm an aspiring frontend developer skilled in React.js, JavaScript, and UI design.
      I enjoy building creative, responsive, interactive websites with modern interfaces.
    </p>
  </section>

  <!-- SKILLS -->
  <section id="skills" class="section">
    <h2>Skills</h2>
    <div class="skills-container">
      <span>HTML</span> <span>CSS</span> <span>JavaScript</span> <span>React.js</span>
      <span>React Hooks</span> <span>Java</span> <span>MySQL</span> <span>Oracle</span>
      <span>Git</span> <span>GitHub</span> <span>VS Code</span>
    </div>
  </section>

  <!-- PROJECTS -->
  <section id="projects" class="section">
    <h2>Projects</h2>

    <div class="project-grid">

      <div class="project-card">
   
        <h3>Calculator (React.js)</h3>
        <p>Interactive calculator built using React.js and Hooks with responsive UI.</p>
      </div>

      <div class="project-card">
        
        <h3>Movie Application</h3>
        <p>React-based movie browser with API integration, search, and filters.</p>
      </div>

      <div class="project-card">
       
        <h3>Secure Data Sharing (Blockchain)</h3>
        <p>Blockchain-based data sharing scheme with smart contracts and cryptography.</p>
      </div>

      <div class="project-card">
      
        <h3>Student Management System</h3>
        <p>Java console application using OOP + ArrayList to manage students.</p>
      </div>

    </div>
  </section>

  <!-- CONTACT -->
  <section id="contact" class="section contact-section">
    <h2>Contact Me</h2>
    <p>Email: <a href="mailto:mkeerthana376@gmail.com">mkeerthana376@gmail.com</a></p>
    <p>Phone: 9361447497</p>
    <p>LinkedIn: <a href="https://linkedin.com/in/keerthana5" target="_blank">keerthana5</a></p>
  </section>

  <footer>
    <p>© 2025 Keerthana M – Creative Portfolio</p>
  </footer>

  <script src="scri[pt.js"></script>
</body>
</html>


index.css

@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Poppins", sans-serif;
}

body {
  background: #f5f7ff;
  color: #222;
  transition: 0.3s ease;
}

/* DARK MODE */
body.dark {
  background: #111;
  color: #eee;
}

body.dark .navbar,
body.dark footer {
  background: #222;
}

.theme-toggle {
  position: fixed;
  top: 20px;
  right: 25px;
  background: #fff;
  padding: 10px 12px;
  border-radius: 50%;
  cursor: pointer;
  box-shadow: 0 0 10px #bbb;
}

/* NAVBAR */
.navbar {
  display: flex;
  justify-content: space-between;
  padding: 20px 50px;
  position: sticky;
  top: 0;
  align-items: center;
  background: #ffffffcc;
  backdrop-filter: blur(10px);
}

.logo {
  font-size: 1.8rem;
  font-weight: 700;
}

.logo span {
  color: #ff4da6;
}

.nav-links {
  display: flex;
  list-style: none;
  gap: 25px;
}

.nav-links li a {
  text-decoration: none;
  font-weight: 500;
  color: inherit;
}

/* HAMBURGER MENU */
.hamburger {
  display: none;
  font-size: 28px;
  cursor: pointer;
}

/* HERO SECTION */
.hero-section {
  height: 90vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(140deg, #ff4da6, #6f6dff);
  color: #fff;
  padding: 20px;
}

.hero-content {
  display: flex;
  align-items: center;
  gap: 50px;
  flex-wrap: wrap;
  text-align: center;
  justify-content: center;
}

.hero-img img {
  width: 180px;
  height: 180px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 10px 25px rgba(0,0,0,0.3);
}

.typing-text {
  margin: 10px 0;
  font-size: 1.4rem;
  height: 35px;
  color: #ffeb3b;
}

/* BUTTONS */
.btn, .btn-outline {
  display: inline-block;
  padding: 10px 25px;
  margin-top: 15px;
  border-radius: 30px;
  text-decoration: none;
  font-weight: 600;
}

.btn {
  background: #fff;
  color: #6f6dff;
}

.btn-outline {
  border: 2px solid #fff;
  color: #fff;
}

/* SECTIONS */
.section {
  padding: 70px 60px;
  text-align: center;
}

.section h2 {
  font-size: 2.3rem;
  margin-bottom: 30px;
}

/* SKILLS */
.skills-container {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  justify-content: center;
}

.skills-container span {
  padding: 10px 20px;
  border-radius: 50px;
  background: #fff;
  box-shadow: 0 5px 20px rgba(0,0,0,0.08);
}

/* PROJECT CARDS */
.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px,1fr));
  gap: 25px;
}

.project-card {
  background: #fff;
  border-radius: 15px;
  padding: 20px;
  box-shadow: 0 5px 20px rgba(0,0,0,0.1);
  transition: 0.3s;
}

.project-card:hover {
  transform: translateY(-10px);
}

.project-card img {
  width: 100%;
  height: 150px;
  border-radius: 10px;
  object-fit: cover;
  margin-bottom: 15px;
}

/* FOOTER */
footer {
  text-align: center;
  background: #fff;
  padding: 20px;
  margin-top: 40px;
}

/* MOBILE */
@media(max-width: 780px) {
  .nav-links {
    display: none;
    flex-direction: column;
    gap: 20px;
    background: #fff;
    padding: 20px;
    position: absolute;
    right: 30px;
    top: 70px;
    border-radius: 15px;
    box-shadow: 0 0 20px #ccc;
  }
  .hamburger {
    display: block;
  }
}
script.js

// Typing Text Animation
const roles = [
  "Frontend Developer",
  "React.js Developer",
  "UI/UX Designer",
  "Creative Web Developer"
];

let i = 0;
let j = 0;

function typingEffect() {
  if (j < roles[i].length) {
    document.getElementById("typing").innerHTML += roles[i].charAt(j);
    j++;
    setTimeout(typingEffect, 80);
  } else {
    setTimeout(eraseEffect, 1200);
  }
}

function eraseEffect() {
  if (j > 0) {
    document.getElementById("typing").innerHTML = roles[i].substring(0, j - 1);
    j--;
    setTimeout(eraseEffect, 40);
  } else {
    i = (i + 1) % roles.length;
    setTimeout(typingEffect, 300);
  }
}

typingEffect();

// Toggle Theme
function toggleTheme() {
  document.body.classList.toggle("dark");
}

// Hamburger Menu
function openMenu() {
  const nav = document.getElementById("navLinks");
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
}








