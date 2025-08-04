import React from 'react';
import './Projects.css';
import SDVImage from '../assets/SDV-project-image.jpeg';
import CropImage from '../assets/crop rotation advisor.png';
import IntelUnnatiImage from '../assets/intel-unnati-project-image.jpg';
import EcommerceImage from '../assets/ecommerce-project.png';

const projects = [
  {
    title: 'Real-Time Gesture and Facial Authentication for SDVs',
    tech: 'Python, OpenCV, MySQL, Face Recognition, pyttsx3, Speech Recognition',
    desc: 'Developed a multimodal authentication system for software-defined vehicles using gesture, voice, and face recognition. Enabled secure driver validation and real-time alerts via a Tkinter-based GUI.',
    view: '', // Add your GitHub or live link here
    ongoing: true,
    image: SDVImage
  },
  {
    title: 'Crop Suitability Predictor – ANN Web App',
    tech: 'Python, Keras, Flask, HTML, CSS',
    desc: 'Created and deployed an ANN-powered web app for crop recommendation. Users input soil, climate, and previous crop data to receive optimal crop suggestions for sustainable farming.',
    view: 'https://github.com/SWETHA4251/Crop_Recommendation_System',
    image: CropImage
  },
  {
    title: 'Intel Unnati Virtual Internship – AI/ML for Networking (Network Security)',
    tech: 'Python, Random Forest, XGBoost, pandas, scikit-learn, Linux (WSL)',
    desc: 'Built an AI-based intrusion detection system for network security using CICIDS 2017 data. Used Random Forest and XGBoost for real-time attack classification and automated traffic analysis.',
    view: 'https://github.com/SWETHA4251/NetworkTrafficAnalyser',
    image: IntelUnnatiImage
  },
  {
    title: 'E-Commerce Platform – Full Stack',
    tech: 'React.js, Node.js, Express.js, MySQL',
    desc: 'Developed a full-stack e-commerce web app with user authentication, cart, and checkout. Focused on responsive UI, secure backend integration, and seamless shopping experience.',
    view: 'https://github.com/SWETHA4251/Ecommerece_shopping_website', // Add your GitHub or live link here
    image: EcommerceImage
  },
];

const Projects = () => {
  return (
    <div className="projects-container">
      <h2>Projects</h2>
      <div className="projects-list">
        {projects.map((proj, idx) => (
          <div className="project-card" key={idx}>
            {proj.image && (
              <img src={proj.image} alt={proj.title} className="project-img" />
            )}
            <h3>{proj.title} {proj.ongoing && <span className="ongoing">(Ongoing)</span>}</h3>
            <div className="project-tech-stack-spacer">
            <div className="project-tech">{proj.tech}</div>
            </div>
            <div className="project-desc">{proj.desc}</div>
            <div className="project-link-row">
            <a
              href={proj.view || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View
            </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects; 