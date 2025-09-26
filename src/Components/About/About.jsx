

import React from 'react';
import styles from './About.module.css';
import about from '../../assets/about.png';
import playicon from '../../assets/playicon.png';

const About = () => {
  return (
    <div className={styles.about} id='About'>
      {/* Left section: image + play icon */}
      <div className={styles.aboutLeft}>
        <img src={about} alt="About" className={styles.aboutImg} />
        <img src={playicon} alt="Play Icon" className={styles.playIcon} />
      </div>

      {/* Right section: text content */}
      <div className={styles.aboutRight}>
        <h3>About Global University</h3>
        <p>
          Global University is dedicated to academic excellence and innovation. With a diverse community of students and faculty from around the world, we offer programs that foster knowledge, critical thinking, and leadership. Our goal is to empower learners to achieve their potential and make a meaningful impact globally.
        </p>
      </div>
    </div>
  );
};

export default About;
