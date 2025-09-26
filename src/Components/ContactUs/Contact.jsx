import React from 'react'
import styles from './Contact.module.css'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'

const Contact = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "86797bfe-af8e-405a-9546-392ec46feb83");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div className={styles.contact} id='Contact'>
      <div className={styles.contact}> 
        <h3 className={styles.contactHeader}>
          <img src={msg_icon} alt="message icon" className={styles.icon} />
          Send us a message
        </h3>
        <p>Have questions or need guidance? Our team at Global University is here to help you with admissions, programs, or any other inquiries. Reach out to us anytime—we’re committed to supporting your academic journey.</p>
        <ul>
          <img src={mail_icon} className={styles.micon} /> <span className={styles.span}>@shreyarodge1006gmail.com</span>
          <img src={phone_icon} className={styles.picon} alt="" /> <span className={styles.span1}>+91 1234567890</span>
          <img src={location_icon} className={styles.licon} alt="" /> <span className={styles.span2}>123 University Ave, Amravati, India</span>
        </ul>

        {/* ====================== FORM ====================== */}
        <form className={styles.contactForm} onSubmit={onSubmit}>
          <input 
            type="text" 
            name="name" 
            placeholder="Your Name" 
            required 
            className={styles.inputField} 
          />
          <input 
            type="tel" 
            name="phone" 
            placeholder="Phone Number" 
            required 
            className={styles.inputField} 
          />
          <textarea 
            name="message" 
            placeholder="Your Message" 
            required 
            className={styles.textArea} 
          />
          <button type="submit" className={styles.submitButton}>Send Message</button>
          <p className={styles.resultMessage}>{result}</p>
        </form>

      </div> 
      <div className={styles.contact}> </div>
    </div>
  )
}

export default Contact
