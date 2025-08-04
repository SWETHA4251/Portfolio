import React from 'react';
import './Certificates.css';
import aiAzure from '../assets/ai-azure.jpg';
import smartIndia from '../assets/smart-india-hackathon.jpg';
import plantPathology from '../assets/plant-pathology-knowledge-series.jpg';
import webFullStack from '../assets/web-full-stack-developer-certificate.jpg';
import androidDev from '../assets/Android-developer-virtual-certificate.jpg';
import cloudIntern from '../assets/cloud-virtual-internship-certificate.jpg';
import aiMlVirtual from '../assets/ai-ml-virtual-certificate.jpg';

const certificates = [
  {
    title: 'Plant Pathology Knowledge Series',
    issuer: 'Plant Pathology Society',
    date: '2025',
    desc: 'Comprehensive knowledge series on plant pathology and disease management.',
    tags: ['Agriculture', 'Plant Pathology', 'Disease Management'],
    image: plantPathology,
    link: plantPathology
  },
  {
    title: 'Microsoft Azure AI Fundamentals',
    issuer: 'Microsoft',
    date: '2025',
    desc: 'Fundamentals of AI/ML using Microsoft Azure.',
    tags: ['AI', 'Azure', 'Cloud'],
    image: aiAzure,
    link: aiAzure
  },
  {
    title: 'AI/ML Virtual Internship – Google for Developers',
    issuer: 'Google for Developers',
    date: '2025',
    desc: 'Virtual internship focused on AI/ML projects.',
    tags: ['AI', 'ML', 'Internship'],
    image: aiMlVirtual,
    link: aiMlVirtual
  },
  {
    title: 'Web Full Stack Developer – EduSkills',
    issuer: 'EduSkills',
    date: '2024',
    desc: 'Full stack web development training and certification.',
    tags: ['Web', 'Full Stack', 'Certification'],
    image: webFullStack,
    link: webFullStack
  },
  {
    title: 'AWS Cloud Virtual Internship – EduSkills Academy',
    issuer: 'AWS/EduSkills',
    date: '2023',
    desc: 'Virtual internship on AWS Cloud technologies.',
    tags: ['Cloud', 'AWS', 'Internship'],
    image: cloudIntern,
    link: cloudIntern
  },
];

const Certificates = () => {
  return (
    <div className="certs-container">
      <h2>Certificates</h2>
      <div className="certs-list">
        {certificates.map((cert, idx) => (
          <div className="cert-card" key={idx}>
            <img src={cert.image} alt={cert.title} className="cert-img" />
            <div className="cert-info">
              <h3>{cert.title}</h3>
              <div className="cert-issuer">{cert.issuer} &middot; {cert.date}</div>
              <div className="cert-tags">{cert.tags.map((tag, i) => <span key={i} className="cert-tag">{tag}</span>)}</div>
              <p className="cert-desc">{cert.desc}</p>
              <a href={cert.link} className="cert-link" target="_blank" rel="noopener noreferrer">View</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Certificates; 