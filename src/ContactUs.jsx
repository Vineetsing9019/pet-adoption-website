import { useState } from 'react'

export default function ContactUs() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  // One function for all 4 inputs: uses the input's name
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function sendMessage(event) {
    event.preventDefault();
    // No backend: save the message in the browser and show a thank-you
    const messages = JSON.parse(localStorage.getItem('messages') || '[]');
    localStorage.setItem('messages', JSON.stringify([...messages, { ...form, date: new Date().toISOString().slice(0, 10) }]));
    setSent(true);
  }

  function sendAnother() {
    setForm({ name: '', email: '', subject: '', message: '' });
    setSent(false);
  }

  return (
    <div className="container">
      <div className="text-center my-5">
        <h1>Contact Paw Friends</h1>
        <p className="lead">We'd love to hear from you!</p>
      </div>

      <div className="row g-4 mb-5">
        <div className="col-md-7">
          <div className="pf-box h-100">
            {sent ?
              <div className="text-center py-5">
                <div className="fs-1">🐾</div>
                <h4>Thank you, {form.name}!</h4>
                <p>Your message has been sent. We will reply to {form.email} soon.</p>
                <button className="btn btn-outline-primary" onClick={sendAnother}>Send another message</button>
              </div>
              :
              <form onSubmit={sendMessage}>
                <h3 className="mb-4">Send a Message</h3>
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input name="name" className="form-control" value={form.name} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input name="email" type="email" className="form-control" value={form.email} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Subject</label>
                  <input name="subject" className="form-control" value={form.subject} onChange={handleChange} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea name="message" className="form-control" rows="5" value={form.message} onChange={handleChange} required></textarea>
                </div>
                <button type="submit" className="btn btn-primary">Send Message</button>
              </form>
            }
          </div>
        </div>

        <div className="col-md-5">
          <div className="pf-box h-100">
            <h3>Contact Information</h3>
            <hr />
            <p><strong>📍 Address:</strong><br />MITU Shelter Animal Care Center,<br />Badlapur, Maharashtra, India</p>
            <p><strong>📞 Phone:</strong><br /><a href="tel:+919876543210">+91 98765 43210</a></p>
            <p><strong>📧 Email:</strong><br /><a href="mailto:info@pawfriends.com">info@pawfriends.com</a></p>
            <p className="mb-0"><strong>🕒 Working Hours:</strong><br />Monday - Saturday<br />9:00 AM to 6:00 PM</p>
          </div>
        </div>
      </div>

      <h3 className="text-center mb-3">Find Us</h3>
      <iframe title="Map of Badlapur" className="pf-map"
        src="https://maps.google.com/maps?q=Badlapur&t=&z=13&ie=UTF8&iwloc=&output=embed"
        loading="lazy" allowFullScreen></iframe>
    </div>
  )
}
