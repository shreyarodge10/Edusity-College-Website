import React from 'react';
import styles from './Program.module.css';
import program1 from "../../assets/program1.png";
import program2 from "../../assets/program2.png";
import program3 from "../../assets/program3.png";
import programicon1 from "../../assets/programicon1.png";
import programicon2 from "../../assets/programicon2.png";
import programicon3 from "../../assets/programicon3.png";
import { Title } from '../Title/Title.jsx'; 


export const Program = () => {
  return (
    <div className={styles.container} id ='Program'>
      <Title text="Our Programs" />  
    <div className={styles.programsWrapper}>
      <div className={styles.programs}>
        <img src={program1} alt="Program 1" />
        <div className={styles.caption}>
        <img src= {programicon1} alt=""/>
        <p>Graduation Degree</p></div>

      </div>

      <div className={styles.programs}>
        <img src={program2} alt="Program 2" />
        <div className={styles.caption}>
        <img src= {programicon2} alt=""/>
        <p>Masters Degree</p></div>
      </div>

      <div className={styles.programs}>
        <img src={program3} alt="Program 3" />
        <div className={styles.caption}>
        <img src= {programicon3} alt=""/>
        <p>Post Graduation</p></div>
      </div>
    </div>
    </div>
  );
};
