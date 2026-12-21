import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { PLAY_STORE_URL } from '../components/PlayStoreButton';

const FIELD =
  'w-full rounded-xl border border-line-strong bg-raised px-4 py-3 text-white placeholder:text-faint transition-colors duration-150 focus:border-glow focus:outline-none disabled:opacity-60';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in all fields');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('https://formspree.io/f/xjkzkdpp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setFormData({ name: '', email: '', message: '' });
        }, 5000);
      } else {
        setError('Failed to send message. Please try again.');
      }
    } catch {
      setError('Network error. Please check your connection.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-page px-5 pt-16 sm:px-7">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <h1 className="text-[40px] font-semibold leading-[1.04] tracking-display sm:text-[60px]">Contact us</h1>
          <p className="mt-5 max-w-[440px] text-lg text-dim sm:text-[19px]">
            Have questions or feedback? We&apos;d love to hear from you.
          </p>

          <dl className="mt-12 max-w-[440px] border-t border-line">
            <div className="border-b border-line py-5">
              <dt className="text-sm text-dim">Email</dt>
              <dd className="mt-1">
                <a href="mailto:alimakhloufj.apps@gmail.com" className="link">
                  alimakhloufj.apps@gmail.com
                </a>
              </dd>
            </div>
            <div className="border-b border-line py-5">
              <dt className="text-sm text-dim">Support</dt>
              <dd className="mt-1 text-white">We typically respond within 24 hours</dd>
            </div>
            <div className="border-b border-line py-5">
              <dt className="text-sm text-dim">Quick links</dt>
              <dd className="mt-2 flex flex-col items-start gap-2">
                <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="link">
                  Download on Google Play
                </a>
                <Link to="/fix" className="link">
                  Try the Fix Tool
                </Link>
                <Link to="/privacy-policy" className="link">
                  Privacy Policy
                </Link>
              </dd>
            </div>
          </dl>
        </div>

        <section aria-labelledby="contact-form" className="rounded-3xl border border-line bg-panel p-6 sm:p-10">
          <h2 id="contact-form" className="text-2xl font-semibold tracking-heading">
            Send us a message
          </h2>

          {submitted ? (
            <div role="status" className="mt-8 rounded-2xl border border-line-strong bg-raised p-8 text-center">
              <CheckCircle aria-hidden="true" className="mx-auto h-10 w-10 text-glow" />
              <h3 className="mt-4 text-xl font-semibold">Message sent</h3>
              <p className="mt-2 text-dim">We&apos;ll get back to you as soon as possible.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
              {error && (
                <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  {error}
                </p>
              )}
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-white">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={FIELD}
                  placeholder="Your name"
                  disabled={submitting}
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-white">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={FIELD}
                  placeholder="your.email@example.com"
                  disabled={submitting}
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-white">
                  Message
                </label>
                <textarea
                  id="message"
                  rows="6"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={`${FIELD} resize-none`}
                  placeholder="How can we help you?"
                  disabled={submitting}
                />
              </div>
              <button type="submit" disabled={submitting} className="btn btn-primary h-[54px] w-full text-[17px]">
                {submitting ? 'Sending…' : 'Send message'}
              </button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
};

export default Contact;
