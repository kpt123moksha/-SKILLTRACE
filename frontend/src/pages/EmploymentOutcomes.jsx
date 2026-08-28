import {
  BriefcaseBusiness,
  TrendingUp,
  Clock3,
  CircleDollarSign,
  Building2,
  BadgeCheck,
  ShieldAlert,
  ShieldCheck,
  Phone,
  GraduationCap,
  Store,
  CheckCircle2,
  FileCheck2,
  AlertTriangle,
  BrainCircuit,
} from "lucide-react";

import Sidebar from "../components/Sidebar";

function EmploymentOutcomes() {
  const outcomes = [
    {
      id: 1,
      name: "Ananya Sharma",
      role: "Junior Data Analyst",
      company: "TechNova Solutions",
      type: "Employment",
      wage: "₹32,000/month",
      previousWage: "₹25,000",
      retention: "6 months",
      verified: true,
      status: "Active",
    },
    {
      id: 2,
      name: "Arjun Patel",
      role: "Frontend Developer Apprentice",
      company: "DigitalCraft Labs",
      type: "Apprenticeship",
      wage: "₹18,000/month",
      previousWage: "₹0",
      retention: "3 months",
      verified: true,
      status: "Active",
    },
    {
      id: 3,
      name: "Rahul Kumar",
      role: "Freelance Web Developer",
      company: "Self-employed",
      type: "Self Employment",
      wage: "₹12,000/month",
      previousWage: "₹0",
      retention: "2 months",
      verified: false,
      status: "Needs Verification",
    },
    {
      id: 4,
      name: "Priya Singh",
      role: "Support Executive",
      company: "CustomerFirst Pvt Ltd",
      type: "Employment",
      wage: "₹24,000/month",
      previousWage: "₹19,000",
      retention: "4 months",
      verified: true,
      status: "Active",
    },
  ];

  const employedCount = outcomes.filter(
    (item) => item.type === "Employment"
  ).length;

  const apprenticeshipCount = outcomes.filter(
    (item) => item.type === "Apprenticeship"
  ).length;

  const selfEmploymentCount = outcomes.filter(
    (item) => item.type === "Self Employment"
  ).length;

  const verifiedCount = outcomes.filter(
    (item) => item.verified
  ).length;

  const verificationRate = Math.round(
    (verifiedCount / outcomes.length) * 100
  );

  // =====================================
  // STEP 15: OUTCOME CONFIDENCE ENGINE
  // =====================================

  const outcomeEvidence = [
    {
      source: "Employer Verification",
      verified: true,
      weight: 35,
      icon: Building2,
    },
    {
      source: "Trainee Follow-up",
      verified: true,
      weight: 25,
      icon: Phone,
    },
    {
      source: "Salary / Employment Evidence",
      verified: true,
      weight: 25,
      icon: FileCheck2,
    },
    {
      source: "Recent Outcome Update",
      verified: false,
      weight: 15,
      icon: AlertTriangle,
    },
  ];

  const outcomeConfidence = outcomeEvidence.reduce(
    (total, evidence) =>
      evidence.verified
        ? total + evidence.weight
        : total,
    0
  );

  let confidenceLevel = "Low";

  if (outcomeConfidence >= 80) {
    confidenceLevel = "High";
  } else if (outcomeConfidence >= 50) {
    confidenceLevel = "Medium";
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <main className="flex-1 p-8 overflow-auto">

        {/* HEADER */}

        <div className="mb-8">
          <p className="text-sm font-semibold text-blue-600 mb-2">
            LONGITUDINAL OUTCOME TRACKING
          </p>

          <h1 className="text-3xl font-bold text-slate-900">
            Employment Outcomes Intelligence
          </h1>

          <p className="text-slate-500 mt-2 max-w-3xl">
            Track employment, self-employment, apprenticeships,
            wage progression and retention beyond training completion.
          </p>
        </div>

        {/* ===================================== */}
        {/* STEP 15.3 - OUTCOME CONFIDENCE ENGINE */}
        {/* ===================================== */}

        <div className="bg-slate-950 rounded-2xl p-6 text-white mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">

            <div>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-slate-800 rounded-xl">
                  <ShieldCheck className="text-emerald-400" />
                </div>

                <div>
                  <p className="text-xs font-semibold text-blue-400">
                    TRUST & VERIFICATION ENGINE
                  </p>

                  <h2 className="text-xl font-bold mt-1">
                    Outcome Confidence Score
                  </h2>

                  <p className="text-sm text-slate-400 mt-1">
                    Measures how reliable the reported employment
                    outcome is using multiple independent evidence signals.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-slate-400">
                  Confidence Level
                </p>

                <p
                  className={`text-xl font-bold ${
                    confidenceLevel === "High"
                      ? "text-emerald-400"
                      : confidenceLevel === "Medium"
                      ? "text-orange-400"
                      : "text-red-400"
                  }`}
                >
                  {confidenceLevel}
                </p>
              </div>

              <div
                className={`w-20 h-20 rounded-full border-4 flex items-center justify-center ${
                  confidenceLevel === "High"
                    ? "border-emerald-400"
                    : confidenceLevel === "Medium"
                    ? "border-orange-400"
                    : "border-red-400"
                }`}
              >
                <span className="text-xl font-bold">
                  {outcomeConfidence}%
                </span>
              </div>
            </div>

          </div>

          {/* EVIDENCE SOURCES */}

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mt-8">
            {outcomeEvidence.map((evidence) => {
              const Icon = evidence.icon;

              return (
                <div
                  key={evidence.source}
                  className="bg-slate-900 border border-slate-800 rounded-xl p-4"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      size={20}
                      className={
                        evidence.verified
                          ? "text-emerald-400"
                          : "text-orange-400"
                      }
                    />

                    {evidence.verified ? (
                      <CheckCircle2
                        size={18}
                        className="text-emerald-400"
                      />
                    ) : (
                      <AlertTriangle
                        size={18}
                        className="text-orange-400"
                      />
                    )}
                  </div>

                  <p className="text-sm font-semibold mt-4">
                    {evidence.source}
                  </p>

                  <p
                    className={`text-xs mt-2 ${
                      evidence.verified
                        ? "text-emerald-400"
                        : "text-orange-400"
                    }`}
                  >
                    {evidence.verified
                      ? `Verified • +${evidence.weight}%`
                      : `Missing • +${evidence.weight}%`}
                  </p>
                </div>
              );
            })}
          </div>

          {/* CONFIDENCE PROGRESS BAR */}

          <div className="mt-6">
            <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  confidenceLevel === "High"
                    ? "bg-emerald-500"
                    : confidenceLevel === "Medium"
                    ? "bg-orange-500"
                    : "bg-red-500"
                }`}
                style={{
                  width: `${outcomeConfidence}%`,
                }}
              />
            </div>

            <p className="text-xs text-slate-500 mt-3">
              Confidence is calculated from independent evidence sources,
              reducing dependence on self-reported employment data.
            </p>
          </div>
        </div>

        {/* SUMMARY CARDS */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

          <OutcomeCard
            title="Employment Outcomes"
            value={employedCount}
            subtitle="Verified formal employment"
            icon={BriefcaseBusiness}
            color="bg-blue-100 text-blue-600"
          />

          <OutcomeCard
            title="Apprenticeships"
            value={apprenticeshipCount}
            subtitle="Industry learning pathways"
            icon={GraduationCap}
            color="bg-violet-100 text-violet-600"
          />

          <OutcomeCard
            title="Self Employment"
            value={selfEmploymentCount}
            subtitle="Independent livelihoods tracked"
            icon={Store}
            color="bg-orange-100 text-orange-600"
          />

          <OutcomeCard
            title="Verification Rate"
            value={`${verificationRate}%`}
            subtitle={`${verifiedCount} outcomes independently verified`}
            icon={BadgeCheck}
            color="bg-emerald-100 text-emerald-600"
          />

        </div>

        {/* OUTCOME OVERVIEW */}

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          {/* WAGE & RETENTION */}

          <div className="xl:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-emerald-50 rounded-xl">
                <TrendingUp className="text-emerald-600" />
              </div>

              <div>
                <h2 className="font-bold text-lg text-slate-900">
                  Wage & Retention Progression
                </h2>

                <p className="text-sm text-slate-500">
                  Measuring livelihood improvement over time
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {outcomes.map((item) => (
                <div
                  key={item.id}
                  className="border border-slate-200 rounded-xl p-5"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-bold text-slate-900">
                          {item.name}
                        </h3>

                        <span
                          className={`text-xs px-3 py-1 rounded-full ${
                            item.type === "Employment"
                              ? "bg-blue-100 text-blue-600"
                              : item.type === "Apprenticeship"
                              ? "bg-violet-100 text-violet-600"
                              : "bg-orange-100 text-orange-600"
                          }`}
                        >
                          {item.type}
                        </span>
                      </div>

                      <p className="text-sm text-slate-600 mt-2">
                        {item.role}
                      </p>

                      <div className="flex items-center gap-2 text-sm text-slate-400 mt-2">
                        <Building2 size={15} />
                        {item.company}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">

                      <div>
                        <p className="text-xs text-slate-500">
                          Current Wage
                        </p>

                        <p className="font-bold text-slate-900 mt-1">
                          {item.wage}
                        </p>

                        <p className="text-xs text-emerald-600 mt-1">
                          Previous: {item.previousWage}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-slate-500">
                          Retention
                        </p>

                        <div className="flex items-center gap-1 mt-1">
                          <Clock3
                            size={15}
                            className="text-blue-500"
                          />

                          <p className="font-bold text-slate-900">
                            {item.retention}
                          </p>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* AI OUTCOME INTELLIGENCE */}

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-50 rounded-xl">
                <BrainCircuit className="text-blue-600" />
              </div>

              <div>
                <h2 className="font-bold text-lg text-slate-900">
                  Outcome Intelligence
                </h2>

                <p className="text-sm text-slate-500">
                  AI-generated programme signals
                </p>
              </div>
            </div>

            <div className="space-y-4">

              <div className="p-4 bg-emerald-50 rounded-xl">
                <p className="text-sm font-semibold text-emerald-800">
                  Strong Retention Signal
                </p>

                <p className="text-sm text-emerald-600 mt-1">
                  Most verified trainees remain active after placement.
                </p>
              </div>

              <div className="p-4 bg-blue-50 rounded-xl">
                <p className="text-sm font-semibold text-blue-800">
                  Wage Progression Detected
                </p>

                <p className="text-sm text-blue-600 mt-1">
                  Tracked outcomes show meaningful income improvement
                  after training.
                </p>
              </div>

              <div className="p-4 bg-orange-50 rounded-xl">
                <div className="flex items-center gap-2">
                  <ShieldAlert
                    size={18}
                    className="text-orange-600"
                  />

                  <p className="text-sm font-semibold text-orange-800">
                    Verification Required
                  </p>
                </div>

                <p className="text-sm text-orange-600 mt-2">
                  Rahul Kumar's self-employment outcome requires
                  additional evidence before it is counted as fully verified.
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* EMPLOYER VERIFICATION */}

        <div className="mt-6 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

          <div className="p-6 border-b border-slate-200">

            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-50 rounded-xl">
                <Building2 className="text-blue-600" />
              </div>

              <div>
                <h2 className="font-bold text-lg text-slate-900">
                  Employer & Outcome Verification
                </h2>

                <p className="text-sm text-slate-500">
                  Cross-check employment claims using independent signals
                </p>
              </div>
            </div>

          </div>

          <div className="divide-y divide-slate-100">

            {outcomes.map((item) => (
              <div
                key={item.id}
                className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >

                <div>
                  <div className="flex items-center gap-3">

                    <h3 className="font-semibold text-slate-900">
                      {item.name}
                    </h3>

                    {item.verified ? (
                      <span className="flex items-center gap-1 text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full">
                        <BadgeCheck size={14} />
                        Verified
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-xs bg-orange-100 text-orange-700 px-3 py-1 rounded-full">
                        <ShieldAlert size={14} />
                        Pending Verification
                      </span>
                    )}

                  </div>

                  <p className="text-sm text-slate-500 mt-2">
                    {item.role} • {item.company}
                  </p>
                </div>

                <div className="flex items-center gap-3">

                  <span
                    className={`text-xs px-3 py-2 rounded-lg ${
                      item.status === "Active"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-orange-50 text-orange-700"
                    }`}
                  >
                    {item.status}
                  </span>

                  <button className="text-sm font-semibold text-blue-600 hover:text-blue-700">
                    View Evidence
                  </button>

                </div>

              </div>
            ))}

          </div>

        </div>

        {/* LONGITUDINAL IMPACT */}

        <div className="mt-6 bg-blue-600 rounded-2xl p-6 text-white">

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">

            <div className="flex items-start gap-4">

              <div className="p-3 bg-white/10 rounded-xl">
                <CircleDollarSign size={26} />
              </div>

              <div>

                <p className="text-xs font-semibold text-blue-200">
                  LONGITUDINAL IMPACT SIGNAL
                </p>

                <h2 className="text-xl font-bold mt-2">
                  Outcome tracking continues after placement.
                </h2>

                <p className="text-blue-100 text-sm mt-2 max-w-3xl">
                  SKILLTRACE measures whether trainees remain employed,
                  increase their wages, transition into better roles,
                  or move into self-employment over time.
                </p>

              </div>

            </div>

            <div className="bg-white/10 rounded-xl p-5 min-w-[180px]">

              <p className="text-sm text-blue-200">
                Average Wage Growth
              </p>

              <p className="text-3xl font-bold mt-2">
                +31%
              </p>

              <p className="text-sm text-blue-200 mt-1">
                Across tracked outcomes
              </p>

            </div>

          </div>

        </div>

      </main>
    </div>
  );
}

function OutcomeCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color,
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm text-slate-500">
            {title}
          </p>

          <p className="text-3xl font-bold text-slate-900 mt-2">
            {value}
          </p>

          <p className="text-xs text-slate-400 mt-2">
            {subtitle}
          </p>
        </div>

        <div className={`p-3 rounded-xl ${color}`}>
          <Icon size={24} />
        </div>

      </div>

    </div>
  );
}

export default EmploymentOutcomes;