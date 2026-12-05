/** @format */

import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

const skills = [
  {
    skill: "HTML+CSS",
    level: "advanced",
  },
  {
    skill: "JavaScript",
    level: "intermediate",
  },
  {
    skill: "React",
    level: "beginner",
  },
  {
    skill: "Web Design",
    level: "intermediate",
  },
  {
    skill: "Git and Github",
    level: "intermediate",
  },
  {
    skill: "Bash Scripting",
    level: "beginner",
  },
];

function App() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
        <SkillList />
      </div>
    </div>
  );
}

function Avatar() {
  return <img className="avatar" src={reactLogo} alt="david ojenike" />;
}

function Intro() {
  return (
    <div className="intro">
      <h1>David "DZA" Ojenike</h1>
      <p>
        Junior software developer focused on DevOps. When I'm not coding, I'm
        watching football, listening to my world class playlists (I say so
        myself) or I'm binging YouTube videos about EV's and the latest
        happenings around the world.
      </p>
    </div>
  );
}

function SkillList() {
  return (
    <div class="skill-list">
      {skills.map((skill) => (
        <p
          key={skill}
          style={{
            backgroundColor:
              skill.level === "beginner"
                ? "#00d8ff"
                : skill.level === "intermediate"
                  ? "#FFD300"
                  : "lightgreen",
          }}
        >
          {skill.skill}
        </p>
      ))}
    </div>
  );
}

export default App;
