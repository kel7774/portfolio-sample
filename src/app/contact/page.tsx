'use client';

import { useState, FormEvent } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="min-h-screen py-16 px-6 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center">
          <div className="text-6xl mb-6">✅</div>
          <h1 className="text-3xl font-cabinet font-bold mb-4 text-frog-green">
            Message Sent Successfully!
          </h1>
          <p className="font-geist text-lg mb-8">
            Thank you for reaching out! I&apos;ll get back to you shortly.
          </p>
          <button
            onClick={() => setStatus('idle')}
            className="px-6 py-3 bg-black-forest text-white font-cabinet font-bold rounded-lg hover:bg-sage-dark transition-colors"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16 px-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-cabinet font-bold mb-4 text-center">
          Get in <span className="text-frog-green">Touch</span>
        </h1>
        <p className="text-center font-geist text-lg mb-12 opacity-80">
          Have a question or want to work together? Drop me a message!
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block font-cabinet font-bold mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border-2 border-frog-green/30 focus:border-frog-green focus:outline-none transition-colors font-geist"
              style={{ backgroundColor: 'var(--card-bg)', color: 'var(--foreground)' }}
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block font-cabinet font-bold mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border-2 border-frog-green/30 focus:border-frog-green focus:outline-none transition-colors font-geist"
              style={{ backgroundColor: 'var(--card-bg)', color: 'var(--foreground)' }}
              placeholder="your.email@example.com"
            />
          </div>

          <div>
            <label htmlFor="message" className="block font-cabinet font-bold mb-2">
              Message
            </label>
            <textarea
              id="message"
              required
              rows={6}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border-2 border-frog-green/30 focus:border-frog-green focus:outline-none transition-colors font-geist resize-none"
              style={{ backgroundColor: 'var(--card-bg)', color: 'var(--foreground)' }}
              placeholder="Your message..."
            />
          </div>

          {status === 'error' && (
            <div className="p-4 rounded-lg bg-red-500/10 border border-red-500 text-red-600 font-geist">
              Something went wrong. Please try again or email me directly at landry.kel@gmail.com
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full py-4 bg-black-forest text-white font-cabinet font-bold text-lg rounded-lg hover:bg-frog-green hover:text-black-forest transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === 'submitting' ? 'Sending...' : 'Send Message'}
          </button>
        </form>

        <div className="mt-12 text-center">
          <p className="font-geist opacity-70">
            Or reach me directly at{' '}
            <a href="mailto:landry.kel@gmail.com" className="text-frog-green hover:text-sage-dark transition-colors underline">
              landry.kel@gmail.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
