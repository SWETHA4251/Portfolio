import React from 'react';
import './Home.css';
import profileImg from '../assets/profile.png'; // Add your profile image as profile.png in assets
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import Typewriter from 'typewriter-effect';

const Home = () => {
  return (
    <div className="home-container">
      <div className="home-left">
        <h1>Hi, I'm <span className="home-name">K Swetha</span></h1>
        <h2 className="home-role">
          <Typewriter
            options={{
              strings: [
                'AI & ML',
                'Full Stack Developer',
                'Open Source Enthusiast',
                'Tech Explorer',
                'Problem Solver'
              ],
              autoStart: true,
              loop: true,
              delay: 60,
              deleteSpeed: 40,
              pauseFor: 2000,
              wrapperClassName: 'typewriter-highlight',
              cursorClassName: 'typewriter-highlight'
            }}
          />
        </h2>
        <p className="home-bio">
          Passionate Computer Science (AI/ML) student at GITAM University, Bengaluru.<br/>
          I create intuitive and visually appealing digital experiences. I love building real-world projects and collaborating with global teams.
        </p>
        <div className="home-buttons">
          <a href="#projects" className="btn-main">My Projects</a>
          <a href="/KSwetha_Resume.pdf" className="btn-outline" download>Download CV</a>
        </div>
        <div className="home-socials">
          <a href="https://github.com/SWETHA4251" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/k-swetha-0036b6261" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
          <a href="mailto:kamalaswetha9@gmail.com"><FaEnvelope /></a>
        </div>
      </div>
      <div className="home-right">
        <div className="profile-frame">
          <img src={profileImg} alt="K Swetha" className="profile-img" />
        </div>
      </div>
    </div>
  );
};

export default Home; 