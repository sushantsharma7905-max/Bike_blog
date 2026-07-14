import "../css/Contact.css";

function Contact() {
  return (
    <section className="contact">
      <h2>Contact Us</h2>

      <div className="contact-container">
        <div className="contact-info">
          <h3>Get In Touch</h3>

          <p>📍 Lucknow, Uttar Pradesh, India</p>
          <p>📧 support@bikeblog.com</p>
          <p>📞 +91 7275925977</p>

          <p>
            Have questions about bikes, riding gear, or collaborations?
            We'd love to hear from you.
          </p>
        </div>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea
            rows="5"
            placeholder="Your Message"
          ></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;