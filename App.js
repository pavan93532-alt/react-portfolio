import React from "react";
import "./App.css";
import myself from "./assets/myself.jpeg";

function App() {
  return (
    <div>
      <header>
        <nav>
          <div className="logo">Pavan C</div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#education">Education</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Hey there, I am Pavan C</h1>
          <p>
            I am a passionate student and aspiring full-stack developer with a love for creating interactive web applications.
          </p>
        
          <div className="profile-image">
            <img
              src={myself}
              alt="Portrait of Pavan C"
              style={{ width: "120px", height: "120px", borderRadius: "50%" }}
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <p>
            Hello! I'm Pavan C, a recent Diploma in Computer Science Engineer with a passion for programming and technology. 
            I enjoy building efficient applications, solving problems, and continuously learning new tools to create impactful solutions. 
            I am a motivated and enthusiastic learner with a strong interest in computer science and programming. 
            I am currently building my skills in Python, HTML, databases, and software fundamentals, and I enjoy learning how technology can solve real-world problems.
            I am passionate about coding, logical thinking, and continuous learning. I like working on small projects such as portfolios and practice programs, 
            which help me improve my problem-solving and technical skills. I am eager to gain hands-on experience, grow as a developer, and contribute positively to any team or organization I work with.
          </p>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills">
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          <div className="skill-item"><h3>Java</h3></div>
          <div className="skill-item"><h3>HTML</h3></div>
          <div className="skill-item"><h3>CSS</h3></div>
          <div className="skill-item"><h3>JavaScript</h3></div>
          <div className="skill-item"><h3>SQL</h3></div>
          <div className="skill-item"><h3>Python</h3></div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education">
        <h2 className="section-title">Education</h2>
        <div className="education-container">
          <p><strong>Diploma in Computer Science</strong></p>
          <p>Acharya Polytechnic</p>
          <p>2022 – 2025</p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact">
        <h2 className="section-title">Contact</h2>
        <div className="contact-container">
          <p>📧 pavan9353@gmail.com</p>
          <p>📱 +91 7019042090</p>
        </div>
      </section>

      <footer>
        <p>&copy; 2024 Pavan C Portfolio. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;