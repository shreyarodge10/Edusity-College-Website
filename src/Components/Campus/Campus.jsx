import React from 'react'
import styles from './Campus.module.css'
import gallery1 from '../../assets/gallery1.png'
import gallery2 from '../../assets/gallery2.png'
import gallery3 from '../../assets/gallery3.png'
import gallery4 from '../../assets/gallery4.png'
 
const Campus = () => {
  
  return (
    <div className={styles.campus} id='Campus'>
      <h1 className={styles.h1C}>Campus Diaries</h1>
      <div className={styles.gallery}>

        <div className={styles.card}>
          <div className={styles.cardInner}>
            <div className={styles.cardFront}>
              <img src={gallery1} alt="Gallery 1" />
            </div>
            <div className={styles.cardBack}>
              <p>Library </p>
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardInner}>
            <div className={styles.cardFront}>
              <img src={gallery2} alt="Gallery 2" />
            </div>
            <div className={styles.cardBack}>
              <p> Study Spaces</p>
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardInner}>
            <div className={styles.cardFront}>
              <img src={gallery3} alt="Gallery 3" />
            </div>
            <div className={styles.cardBack}>
              <p>Campus Life</p>
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardInner}>
            <div className={styles.cardFront}>
              <img src={gallery4} alt="Gallery 4" />
            </div>
            <div className={styles.cardBack}>
              <p>Graduate</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Campus
