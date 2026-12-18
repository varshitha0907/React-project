import React from 'react'
import './Contact.css'
function Contact() {
  return (
    <>
    <div id='main'>
      <div id='head'>
        <h1>CONTACT US</h1>
        <p>We'd love to hear from you! Get in touch with us for orders and enquiries.</p>
      </div>
      <div id='contact'>
        <h1>Contact Details</h1>
        <p><b>Address:</b>Hyderabad, Telangana</p>
        <p><b>📞Phone:</b>+91 98765 43210</p>
        <p><b>✉Email:</b>sweettreats@gmail.com</p>
      </div>
      <div id='form'>
        <form action="">
          <label htmlFor="name">Your Name</label>
          <input type="text" id='name' placeholder='Enter your name' />
          <label htmlFor="email">Your Email</label>
          <input type="email" id='email' placeholder='Enter your Email' />
          <label htmlFor="subject">Subject</label>
          <input type="text" id='subject' placeholder='Enter Subject'/>
          <label htmlFor="message">Your Message</label>
          <textarea id='message' placeholder='enter the Message'></textarea>
          <button>Send Message</button>

        </form>
      </div>
       
<div id="map">
  <h1>Find Us Here</h1>

  <iframe
    src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d63126302.62099615!2d90.01718618642579!3d-15.05233352785111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1796738348411!5m2!1sen!2sin"
    width="100%"
    height="300"
    style={{ border: 0 }}
    loading="lazy"
    title="Bakery Location">
  </iframe>
</div>

    </div>
    </>
  )
}

export default Contact
