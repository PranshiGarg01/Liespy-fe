import React from "react";
import "./AboutUs.css";

const teamMembers = [
  {
    name: "Pranshi Garg",
    role: "Frontend Developer",
    github: "https://github.com/PranshiGarg01",
    linkedin: "https://www.linkedin.com/in/pranshi-garg-75172932b/",
  }
];

const AboutUs = () => {
  return (
    <div className="aboutus_bg">
      <div className="aboutus">
        <div className="aboutus_heading">
          About Us
        </div>
        <hr className="about-line"></hr>
        <div className="aboutus_content">
          <div className="aboutus_content_container">
            <p>
              <span className="content_ls">LieSpy</span> is a simple tool designed to help you verify whether a news article, claim, or headline is real or fake. In a world where misinformation spreads rapidly across social media and digital platforms, it can often be difficult to separate facts from fabricated stories. LieSpy aims to simplify this process and make fact-checking accessible to everyone.
            </p>

            <p>
              Using machine learning models and carefully curated datasets, the platform analyzes news content and detects patterns commonly associated with misinformation. Instead of overwhelming users with technical details, LieSpy focuses on providing <b>clear, understandable results</b> so that anyone can quickly evaluate the credibility of the information they encounter online.
            </p>

            <p>
              Our goal is not just detection, but <b>awareness</b>. By encouraging users to verify information before sharing it, LieSpy promotes responsible digital behavior and helps reduce the spread of misleading content across the internet.
            </p>
          </div>
        </div>
        <div className="team">
          <div className="team_heading">
            Built & Developed By
          </div>
          <hr className="team-line"></hr>
          <div className="team-container">
            {teamMembers.map((member, index) => (
              <div className="card" key={index}>
                <div className="card-content">
                  <div className="member-info">
                    <h2 className="name">{member.name}</h2>
                    <p className="role">{member.role}</p>
                  </div>
                  <div className="social-icons">
                    <a href={member.github} target="_blank" rel="noreferrer">
                      <img src="/images/github_black.png" alt="GitHub" className="icon github" />
                    </a>
                    <a href={member.linkedin} target="_blank" rel="noreferrer">
                      <img src="/images/linkedin_black.png" alt="LinkedIn" className="icon linkedin" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;




