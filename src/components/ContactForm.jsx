import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Instagram, User, Phone, MessageSquare, Send, Check, LoaderCircle } from 'lucide-react';

/* ------------------------------------------------------------------
   FORM DELIVERY SETTINGS
   Option A (recommended): create a free form at formspree.io or
   web3forms.com and paste the endpoint below.
     Formspree  : FORM_ENDPOINT = 'https://formspree.io/f/xxxxxxx'
     Web3Forms  : FORM_ENDPOINT = 'https://api.web3forms.com/submit'
                  and FORM_ACCESS_KEY = 'your-access-key'
   Option B: leave FORM_ENDPOINT empty. On submit, the visitor's email
   app opens with the enquiry pre-filled, addressed to your email.
------------------------------------------------------------------- */
const FORM_ENDPOINT = '';
const FORM_ACCESS_KEY = '';

const initial = { name: '', email: '', phone: '', message: '', website: '' };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid email address.';
  const digits = v.phone.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) e.phone = 'Enter a valid contact number.';
  if (v.message.trim().length < 10) e.message = 'Tell me a little about your project (10+ characters).';
  return e;
}

export default function ContactSection({ socials }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | mailto | error

  const set = (k) => (ev) => {
    setValues((p) => ({ ...p, [k]: ev.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (values.website) return; // honeypot: bots fill this
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const payload = { name: values.name.trim(), email: values.email.trim(), phone: values.phone.trim(), message: values.message.trim() };

    if (!FORM_ENDPOINT) {
      const body = `Name: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone}\n\n${payload.message}`;
      window.location.href = `mailto:${socials.email}?subject=${encodeURIComponent('Project enquiry from ' + payload.name)}&body=${encodeURIComponent(body)}`;
      setStatus('mailto');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...payload, subject: 'New portfolio enquiry', ...(FORM_ACCESS_KEY ? { access_key: FORM_ACCESS_KEY } : {}) }),
      });
      if (!res.ok) throw new Error('bad response');
      setStatus('success');
      setValues(initial);
    } catch {
      setStatus('error');
    }
  };

  const done = status === 'success' || status === 'mailto';

  return (
    <section className="enquiry-section" id="contact">
      <div className="enquiry-glow" />
      <div className="enquiry-copy">
        <p className="eyebrow">06 / HAVE A PROJECT?</p>
        <h2>Let's make it<br /><em>impossible to skip.</em></h2>
        <p className="enquiry-text">Have a story, a brand or an idea that needs a little motion? Fill in the form and I'll get back to you. The more detail you share, the better I can shape the edit.</p>
        <ul className="enquiry-points">
          <li><span>01</span>Tell me about your project</li>
          <li><span>02</span>I review it and reach out to you</li>
          <li><span>03</span>We plan the edit together</li>
        </ul>
        <div className="contact-social">
          <a href={`mailto:${socials.email}`}><Mail size={16} /> {socials.email}</a>
          <a href={socials.instagram} target="_blank" rel="noreferrer"><Instagram size={16} /> @bn7fx</a>
        </div>
      </div>

      <motion.div className="enquiry-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.65 }}>
        {done ? (
          <div className="enquiry-done">
            <span className="done-icon"><Check size={30} /></span>
            <h3>{status === 'success' ? 'Message sent!' : 'Almost there!'}</h3>
            <p>{status === 'success' ? "Thanks for reaching out. I'll get back to you soon." : "Your email app should have opened with your enquiry ready to send. Just press send there. If nothing opened, email me directly at the address on the left."}</p>
            <button type="button" className="done-reset" onClick={() => { setStatus('idle'); setValues(initial); }}>Send another enquiry</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="enquiry-head"><b>Project enquiry</b><span>ALL FIELDS REQUIRED</span></div>

            <label className={`field ${errors.name ? 'has-error' : ''}`}>
              <span className="field-label">Your name</span>
              <span className="field-box"><User size={16} /><input type="text" name="name" autoComplete="name" placeholder="Nandha Babu" value={values.name} onChange={set('name')} /></span>
              {errors.name && <small>{errors.name}</small>}
            </label>

            <div className="field-row">
              <label className={`field ${errors.email ? 'has-error' : ''}`}>
                <span className="field-label">Email address</span>
                <span className="field-box"><Mail size={16} /><input type="email" name="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={set('email')} /></span>
                {errors.email && <small>{errors.email}</small>}
              </label>
              <label className={`field ${errors.phone ? 'has-error' : ''}`}>
                <span className="field-label">Contact number</span>
                <span className="field-box"><Phone size={16} /><input type="tel" name="phone" autoComplete="tel" inputMode="tel" placeholder="+91 98765 43210" value={values.phone} onChange={set('phone')} /></span>
                {errors.phone && <small>{errors.phone}</small>}
              </label>
            </div>

            <label className={`field ${errors.message ? 'has-error' : ''}`}>
              <span className="field-label">Your message</span>
              <span className="field-box area"><MessageSquare size={16} /><textarea name="message" rows="5" placeholder="Tell me about your project: type of video, platform, references, deadline..." value={values.message} onChange={set('message')} /></span>
              {errors.message && <small>{errors.message}</small>}
            </label>

            {/* honeypot */}
            <input className="hp-field" type="text" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" value={values.website} onChange={set('website')} />

            {status === 'error' && <p className="form-error">Something went wrong while sending. Please try again, or email me directly.</p>}

            <button className="enquiry-submit" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? <><LoaderCircle size={17} className="spin" /> Sending...</> : <>Send enquiry <Send size={16} /></>}
            </button>
          </form>
        )}
      </motion.div>
    </section>
  );
}
