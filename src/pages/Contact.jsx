export default function Contact() {
  return (
    <main className="page container">
      <h1>Contact Us</h1>
      <p>We would love to hear from you. Reach out with your questions.</p>

      <div className="contact-grid">
        <div className="contact-info">
          <h2>Address</h2>
          <p>
            VAISHNAVI OLYMPIAD SCHOOL<br />
            Shapur Nagar, Hyderabad, Telangana, India
          </p>
          <h2>Get in touch</h2>
          <p>
            Phone:{" "}
            <a href="tel:+919030706928">+91 91543 63599</a>
            <br />
            Email:{" "}
            <a href="mailto:vaishnaviolympiadschoolshapur@gmail.com">
              vaishnaviolympiadschoolshapur@gmail.com
            </a>
          </p>
          <p>Office Timings: Mon–Sat, 9:00 AM – 4:00 PM</p>
        </div>
        <div className="contact-map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3616.593683710187!2d78.44277807493778!3d17.514446983394535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9026eaaaaabb%3A0xbb9404847df9556c!2sVaishnavi%20Olympiad%20School!5e1!3m2!1sen!2sin!4v1758428267997!5m2!1sen!2sin"
            width="600"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Vaishnavi Olympiad School Location"
          ></iframe>
        </div>
      </div>
    </main>
  )
}
