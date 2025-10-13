import React, { useState } from 'react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Name is required';
    if (!form.email.trim()) nextErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Enter a valid email';
    if (!form.message.trim()) nextErrors.message = 'Message is required';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    // Dummy submit handler
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#e6f0ff] via-white to-[#e6ffe6]">
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">Contact Us</h1>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="bg-white/90 backdrop-blur rounded-2xl shadow p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-3">Reach us</h2>
            <ul className="text-slate-700 space-y-2">
              <li><strong>Email:</strong> <a className="text-blue-600 hover:underline" href="mailto:contact@nirmaan.org">contact@nirmaan.org</a></li>
              <li><strong>Phone:</strong> +91 738-222-5698, +91 4048552071</li>
              <li><strong>Address:</strong> H.No. 1-98/9/3, Flat No. 401, Plot No. 3, Jaihind Enclave, Madhapur, Hyderabad – 500081.</li>
            </ul>
          </div>

          <form onSubmit={handleSubmit} noValidate className="bg-white/90 backdrop-blur rounded-2xl shadow p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-3">Send a message</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="name">Name</label>
                <input id="name" name="name" value={form.name} onChange={handleChange} className={`w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 ${errors.name ? 'border-red-400' : 'border-slate-300'}`} />
                {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="email">Email</label>
                <input id="email" name="email" type="email" value={form.email} onChange={handleChange} className={`w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 ${errors.email ? 'border-red-400' : 'border-slate-300'}`} />
                {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="4" value={form.message} onChange={handleChange} className={`w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 ${errors.message ? 'border-red-400' : 'border-slate-300'}`}></textarea>
                {errors.message && <p className="text-red-600 text-sm mt-1">{errors.message}</p>}
              </div>
              <button type="submit" className="inline-flex items-center justify-center rounded-full bg-blue-600 text-white px-6 py-2.5 shadow-md hover:shadow-lg hover:bg-blue-700 transition">
                Submit
              </button>
              {submitted && <p className="text-green-700 text-sm">Thanks! Your message has been recorded.</p>}
            </div>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Contact;


