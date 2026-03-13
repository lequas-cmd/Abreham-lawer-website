import React from 'react'
import '../styles/Contact.css'

function Contact() {
  return (
    <div className='contact-container'>
      <h1>Contact</h1>
      <p>Fill out the form below or reach us via email to schedule a consultation.</p>
      <form action="">
        <input type="text" placeholder='Your Name' required />
        <input type="email" placeholder='Your Email' required />
        <textarea placeholder='Your Message' required></textarea>
        <button type='submit'>Send Message</button>
      </form>
    </div>
  )
}

export default Contact