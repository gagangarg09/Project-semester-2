import React from "react";
import "./App.css";

function App() {
  const skills = ["HTML", "CSS", "JavaScript", "React"];

  return (
    <div className="App">
      <header>
        <h1>Student Portfolio</h1>
        <p>GAGAN GARG</p>
        <p>B.Tech CSE | Web Developer</p>
      </header>

      <section className="about">
        <h2>About Me</h2>
        <p>
          I am a Computer Science student passionate about web development and
          programming.
        </p>
      </section>

      <section className="skills">
        <h2>Skills</h2>
        <div className="skill-cards">
          {skills.map((skill, index) => (
            <div key={index} className="card">
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section className="contact">
        <h2>Contact</h2>
        <p>Email: portfolio@gmail.com</p>
        <p>Phone: +91 6397432017</p>
      </section>
    </div>
  );
}

export default App;