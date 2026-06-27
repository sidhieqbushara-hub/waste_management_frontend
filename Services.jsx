const Services = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 px-6 py-10 lg:px-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="rounded-[32px] bg-white p-10 shadow-xl shadow-slate-200/50">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-emerald-700">Our services</p>
              <h1 className="mt-4 text-4xl font-bold text-slate-900">Built for reliable waste pickup and smart reporting.</h1>
              <p className="mt-4 max-w-2xl text-slate-600">WasteWise connects customers with pickup crews, manages schedules, and helps teams act faster using clear service pipelines.</p>
            </div>
            <div className="rounded-3xl bg-emerald-700 px-6 py-4 text-white shadow-2xl shadow-emerald-700/20">
              <p className="text-sm uppercase tracking-[0.3em]">Fast access</p>
              <p className="mt-2 text-3xl font-semibold">24/7 scheduling</p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-[28px] bg-white p-8 shadow-lg shadow-slate-200/40 border border-slate-100">
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-700">Pickup</p>
            <h2 className="mt-4 text-2xl font-bold text-slate-900">Scheduled collection</h2>
            <p className="mt-3 text-slate-600">Book one-time or recurring pickups for any waste type, with clear status updates every step of the way.</p>
          </div>
          <div className="rounded-[28px] bg-white p-8 shadow-lg shadow-slate-200/40 border border-slate-100">
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-700">Reporting</p>
            <h2 className="mt-4 text-2xl font-bold text-slate-900">Impact analytics</h2>
            <p className="mt-3 text-slate-600">Track waste collected, carbon saved, and neighbourhood performance in a single dashboard.</p>
          </div>
          <div className="rounded-[28px] bg-white p-8 shadow-lg shadow-slate-200/40 border border-slate-100">
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-700">Support</p>
            <h2 className="mt-4 text-2xl font-bold text-slate-900">Help & guidance</h2>
            <p className="mt-3 text-slate-600">Submit requests, access knowledge articles, or chat with a coordinator anytime from your profile.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
