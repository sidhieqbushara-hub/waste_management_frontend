const Reports = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 px-6 py-10 lg:px-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="rounded-[32px] bg-gradient-to-r from-emerald-600 to-slate-900 p-10 text-white shadow-2xl shadow-emerald-700/30">
          <p className="text-sm uppercase tracking-[0.4em] text-emerald-200">Performance reports</p>
          <h1 className="mt-4 text-4xl font-bold">Insights that help your operations move faster.</h1>
          <p className="mt-4 max-w-2xl text-slate-100">Monitor request volumes, completion rates, and environmental impact at a glance with easy-to-read charts and progress summaries.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[32px] bg-white p-8 shadow-xl shadow-slate-200/40 border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-900">Pickup performance</h2>
            <p className="mt-3 text-slate-600">View completed, in-progress, and pending requests to optimize crew assignments and customer responsiveness.</p>
          </div>
          <div className="rounded-[32px] bg-white p-8 shadow-xl shadow-slate-200/40 border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-900">Sustainability metrics</h2>
            <p className="mt-3 text-slate-600">Understand the carbon reduction and waste diverted from landfills by using WasteWise scheduling and pickup tools.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
