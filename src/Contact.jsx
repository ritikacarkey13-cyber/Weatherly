import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <span className="contact-label">GET IN TOUCH</span>

        <h1>
          We'd love to <span>hear from you.</span>
        </h1>

        <p>
          Have a question, suggestion, or feedback about Weatherly?
          Send us a message.
        </p>
      </section>

      <section className="contact-layout">
        <div className="contact-info">
          <h2>Let's connect.</h2>

          <p>
            Your feedback helps us make Weatherly better.
            Feel free to reach out with any questions or suggestions.
          </p>

          <div className="contact-info-card">
            <span>🌤️</span>
            <div>
              <strong>Weatherly</strong>
              <p>Your weather, at a glance.</p>
            </div>
          </div>

          <div className="contact-info-card">
            <span>💬</span>
            <div>
              <strong>Have feedback?</strong>
              <p>We appreciate your ideas and suggestions.</p>
            </div>
          </div>
        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >
          <h2>Send us a message</h2>

          <label htmlFor="name">Your name</label>
          <input
            id="name"
            type="text"
            placeholder="Enter your name"
            required
          />

          <label htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            required
          />

          <label htmlFor="subject">Subject</label>
          <input
            id="subject"
            type="text"
            placeholder="What is this about?"
            required
          />

          <label htmlFor="message">Your message</label>
          <textarea
            id="message"
            rows="5"
            placeholder="Write your message here..."
            required
          />

          <button type="submit" className="contact-submit">
            Send Message <span>→</span>
          </button>

          {submitted && (
            <p className="success-message">
              Thank you! Your message has been received in this demo.
              Please note that a backend or email service is needed
              to actually deliver messages.
            </p>
          )}
        </form>
      </section>
    </main>
  );
}