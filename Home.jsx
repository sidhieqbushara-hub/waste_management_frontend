import React, { useEffect, useState } from "react";
import wasteImage from "../assets/waste_banner.png";
import { useSearchParams } from "react-router-dom";
import AuthPanel from "./AuthPanel";

const Home = () => {
  const [searchParams] = useSearchParams();
  const [showAuth, setShowAuth] = useState(false);
  const [initialMode, setInitialMode] = useState("login");

  useEffect(() => {
    const auth = searchParams.get("auth");
    if (auth === "login" || auth === "signup") {
      setInitialMode(auth);
      setShowAuth(true);
    }
  }, [searchParams]);
  return (
    <div className="bg-gradient-to-br from-slate-50 via-emerald-50 to-white min-h-screen text-slate-900">
      <section className="relative overflow-hidden pb-16">
        <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.18),_transparent_55%)]" />
        <div className="max-w-7xl mx-auto px-6 py-16 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="space-y-8">
              <span className="inline-flex items-center rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700 shadow-sm">
                <span className="mr-2 text-lg">🌿</span>
                Smart waste pickup for every home
              </span>

              <div>
                <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl">
                  Waste management made
                  <span className="block text-emerald-700">simple, fast, and beautiful.</span>
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-8 text-slate-700">
                  WasteWise helps you schedule pickups, monitor requests, and keep your community clean with one polished interface.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href="/pickup"
                  className="inline-flex items-center justify-center rounded-full bg-emerald-700 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-emerald-700/30 transition hover:bg-emerald-800"
                >
                  Book a Pickup
                </a>
                <a
                  href="#features"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-8 py-3 text-base font-semibold text-slate-800 transition hover:border-emerald-700 hover:text-emerald-700"
                >
                  Learn More
                </a>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/50 ring-1 ring-slate-200">
                  <p className="text-3xl font-bold text-emerald-700">1.2k+</p>
                  <p className="mt-2 text-sm text-slate-500">Pickups completed</p>
                </div>
                <div className="rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/50 ring-1 ring-slate-200">
                  <p className="text-3xl font-bold text-slate-900">98%</p>
                  <p className="mt-2 text-sm text-slate-500">Customer satisfaction</p>
                </div>
                <div className="rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/50 ring-1 ring-slate-200">
                  <p className="text-3xl font-bold text-emerald-700">24/7</p>
                  <p className="mt-2 text-sm text-slate-500">Support availability</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-12 top-6 hidden h-36 w-36 rounded-full bg-emerald-200/70 blur-3xl lg:block" />
              <div className="relative overflow-hidden rounded-[40px] border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-200/40">
                <img
                  src={wasteImage}
                  alt="Waste Management"
                  className="h-full w-full rounded-[32px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="max-w-7xl mx-auto px-6 pb-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="rounded-[32px] bg-white p-8 shadow-2xl shadow-slate-200/40 ring-1 ring-slate-200">
            <h2 className="text-3xl font-bold text-slate-900">Why choose WasteWise?</h2>
            <p className="mt-4 text-slate-600 leading-7">
              Enjoy a polished waste management experience built for speed, transparency, and environmental responsibility.
            </p>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl bg-emerald-700 p-6 text-white shadow-xl shadow-emerald-700/20">
              <h3 className="text-xl font-semibold">Quick pickup scheduling</h3>
              <p className="mt-3 text-slate-100">Request waste collection in seconds with our clean, intuitive form.</p>
            </div>
            <div className="rounded-3xl bg-slate-900 p-6 text-white shadow-xl shadow-slate-900/20">
              <h3 className="text-xl font-semibold">Real-time status tracking</h3>
              <p className="mt-3 text-slate-200">Know exactly when your request is pending, dispatched, or completed.</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/40 ring-1 ring-slate-200">
              <h3 className="text-xl font-semibold text-slate-900">Eco-friendly goals</h3>
              <p className="mt-3 text-slate-600">Help reduce waste and support sustainable disposal practices across your community.</p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/40 ring-1 ring-slate-200">
              <h3 className="text-xl font-semibold text-slate-900">Trusted local service</h3>
              <p className="mt-3 text-slate-600">Reliable pickups and friendly support whenever you need it.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <span className="inline-flex rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-200">
                How it works
              </span>
              <h2 className="mt-6 text-4xl font-bold tracking-tight">From request to pickup in 3 easy steps</h2>
              <p className="mt-4 max-w-xl text-slate-300 leading-7">
                WasteWise simplifies every step of your waste disposal process so you can keep your space clean without the hassle.
              </p>
            </div>

            <div className="space-y-5">
              <div className="rounded-3xl bg-slate-900/95 p-6 ring-1 ring-slate-700">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">Step 1</p>
                <h3 className="mt-3 text-2xl font-semibold">Schedule your pickup</h3>
                <p className="mt-2 text-slate-400">Enter your details and preferred collection date in a few clicks.</p>
              </div>
              <div className="rounded-3xl bg-slate-900/95 p-6 ring-1 ring-slate-700">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">Step 2</p>
                <h3 className="mt-3 text-2xl font-semibold">Track progress</h3>
                <p className="mt-2 text-slate-400">Follow your request status from pending to completed.</p>
              </div>
              <div className="rounded-3xl bg-slate-900/95 p-6 ring-1 ring-slate-700">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">Step 3</p>
                <h3 className="mt-3 text-2xl font-semibold">Enjoy a cleaner space</h3>
                <p className="mt-2 text-slate-400">Your pickup is handled reliably so you can relax.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 lg:px-8">
        <div className="rounded-[38px] bg-gradient-to-r from-emerald-700 via-slate-900 to-slate-700 px-8 py-12 text-white shadow-2xl shadow-emerald-700/20">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-4xl font-bold">Need help or want to partner with us?</h2>
              <p className="mt-4 max-w-2xl text-slate-200 leading-7">
                Reach out anytime for support, business inquiries, or to explore recycling and waste pickup solutions for your area.
              </p>
            </div>
            <div className="space-y-3 text-sm text-slate-200">
              <p>📍 EcoWaste Management, Kochi, Kerala, India</p>
              <p>📞 +91 98765 43210</p>
              <p>📧 support@wastewise.com</p>
              <p>🕒 Monday - Saturday: 9:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>
      </section>
      {showAuth && <AuthPanel initial={initialMode} onClose={() => setShowAuth(false)} />}
    </div>
  );
};

export default Home;