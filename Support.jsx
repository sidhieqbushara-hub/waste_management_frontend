import React, { useState } from "react";
import axios from "axios";

const Support = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert("Please fill name, email and message.");
      return;
    }

    setLoading(true);
    try {
      // Try backend support endpoint; fallback to mailto when not available
      await axios.post("http://localhost:5000/api/support", form, { timeout: 4000 });
      setSuccess("Support request submitted. We'll contact you soon.");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      // fallback: open mail client with prefilled content
      const subject = encodeURIComponent(form.subject || `Support request from ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\nContact: ${form.phone || "N/A"}`);
      window.location.href = `mailto:support@wastewise.com?subject=${subject}&body=${body}`;
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 px-6 py-10 lg:px-12">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="rounded-[32px] bg-white p-10 shadow-xl shadow-slate-200/40 border border-slate-100">
          <p className="text-sm uppercase tracking-[0.4em] text-emerald-700">Customer support</p>
          <h1 className="mt-4 text-4xl font-bold text-slate-900">Need help? We’re here for you.</h1>
          <p className="mt-4 text-slate-600">Get fast answers on pickup scheduling, account questions, and waste type guidance from our support team.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-[28px] bg-emerald-700 p-8 text-white shadow-2xl shadow-emerald-700/20">
            <h2 className="text-xl font-bold">Live help</h2>
            <p className="mt-3 text-slate-100">Reach a coordinator for urgent pickup and service issues.</p>
            <p className="mt-4 text-sm opacity-90">Phone: +91 98765 43210</p>
            <p className="text-sm opacity-90">Email: support@wastewise.com</p>
          </div>

          <div className="lg:col-span-2 rounded-[28px] bg-white p-8 shadow-lg shadow-slate-200/40 border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-900">Contact support</h2>
            <p className="mt-2 text-slate-600">Submit your question and our team will respond within 24 hours.</p>

            {success && <div className="mt-4 p-3 rounded bg-emerald-50 text-emerald-700">{success}</div>}

            <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200"
                />

                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone (optional)"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200"
                />

                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Subject (optional)"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200"
                />
              </div>

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="How can we help you?"
                rows={6}
                className="w-full px-4 py-3 rounded-lg border border-slate-200"
              />

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-emerald-700 transition disabled:opacity-50"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
                    setSuccess("");
                  }}
                  className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
