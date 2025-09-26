import React from 'react'
import styles from './Hero.module.css'
import darkArrow from "../../assets/darkArrow.png";


export const Hero = () => {
  return (
    <div className={styles.hero} id='Hero'>
      <div className={styles.heroText}> 
<div className={styles.heading}><h1>Explore the world of books....</h1></div>
        <div className={styles.card}><p className={styles.heroH1}>Education is the foundation of growth and opportunity. Our platform is designed to make learning accessible, engaging, and effective for students of all ages. With carefully structured courses, expert guidance, and interactive resources, we aim to empower learners to build knowledge, develop skills, and achieve their goals. Whether you are preparing for exams, exploring new subjects, or advancing your career, our site is here to support your journey every step of the way.</p></div>
        {/* <button className={styles.btn} <img src={dark-arrow}   alt=""/>More information</button> */}
        <button className={styles.btn}>
  More information <img src={darkArrow}  className={styles.moreinfobtn} alt="arrow" />
</button>

      </div>
    </div>
  )
}
