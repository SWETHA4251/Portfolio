import React, { useRef, useContext } from 'react';
import './Contact.css';
import { FaPaperPlane, FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';
import { DarkModeContext } from '../App';

const Contact = () => {
  const formRef = useRef();
  const { darkMode } = useContext(DarkModeContext);

  // Simple mailto handler
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = formRef.current;
    const name = form.name.value;
    const email = form.email.value;
    const title = form.title.value;
    const message = form.message.value;
    const mailtoLink = `mailto:kamalaswetha9@gmail.com?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.location.href = mailtoLink;
  };

  return (
    <div className={`contact-main-container${darkMode ? ' dark' : ' light'}`}>
      <div className="contact-left">
        <h2 className="contact-heading"><FaPaperPlane className="icon" /> Get in Touch</h2>
        <p className="contact-subtitle">
          I welcome opportunities for collaboration, mentorship, and new challenges.<br/>
          Feel free to reach out to discuss projects, ideas, or career opportunities.
        </p>
        <div className="contact-socials">
          <a href="https://github.com/SWETHA4251" target="_blank" rel="noopener noreferrer" className="contact-social-btn github"><FaGithub /> GITHUB</a>
          <a href="https://www.linkedin.com/in/k-swetha-0036b6261" target="_blank" rel="noopener noreferrer" className="contact-social-btn linkedin"><FaLinkedin /> LINKEDIN</a>
          <a href="mailto:kamalaswetha9@gmail.com" className="contact-social-btn email"><FaEnvelope /> EMAIL</a>
        </div>
      </div>
      <form className="contact-form-modern" ref={formRef} onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name *" required />
        <input type="email" name="email" placeholder="Email *" required />
        <input type="text" name="title" placeholder="Subject *" required />
        <textarea name="message" placeholder="Message *" rows={5} required />
        <button type="submit" className="send-btn-modern">SEND MESSAGE</button>
      </form>
    </div>
  );
};

export default Contact; 