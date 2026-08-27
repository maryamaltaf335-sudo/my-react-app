import Navbar from "../components/Navbar";
import "./Contact.css";

function Contact() {
  return (
    <>
      <Navbar />

      <div className="contact-page">

        <h1>Contact Us</h1>

        <form>

          <input 
            type="text" 
            placeholder="Your Name"
          />

          <input 
            type="email" 
            placeholder="Your Email"
          />

          <textarea 
            placeholder="Your Message"
          ></textarea>

          <button>
            Send Message
          </button>

        </form>

        <div className="contact-info">
          <p>📍 Location: Fashion Street</p>
          <p>📞 Phone: +123 456 789</p>
          <p>✉ Email: stylenest@gmail.com</p>
        </div>

      </div>
    </>
  );
}

export default Contact;