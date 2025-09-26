import React from 'react';
import styles from './Title.module.css';  // import CSS module

export const Title = () => {
  return (
    <div className={styles.titleContainer}>
      <div className={styles.offer}></div> {/* decorative line */}
      <h2>What We Offer</h2>
      <p>Our Program</p>
    </div>
    
    
  );
};
