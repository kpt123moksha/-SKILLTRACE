import {
  Users,
  BriefcaseBusiness,
  TrendingUp,
  HeartPulse,
  BrainCircuit,
  MapPin,
  Lightbulb,
  AlertTriangle,
  ArrowUpRight,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import AIInsights from "../components/AIInsights";

function Dashboard() {
  // =================================
  // STEP 10: OUTCOME INTELLIGENCE DATA
  // =================================

  const skillGaps = [
    {
      skill: "React",
      affected: 42,
      severity: "Critical",
      description: "Largest technical gap among Full Stack trainees",
    },
    {
      skill: "SQL",
      affected: 31,
      severity: "High",
      description: "Common gap affecting employment readiness",
    },
    {
      skill: "Git",
      affected: 27,
      severity: "High",
      description: "Practical workflow skill needs improvement",
    },
    {
      skill: "Interview Skills",
      affected: 22,
      severity: "Medium",
      description: "Soft-skill intervention recommended",
    },
  ];

  const districtOutcomes = [
    {
      district: "Bengaluru",
      employment: 82,
      retention: 78,
      trend: "+8%",
    },
    {
      district: "Mysuru",
      employment: 61,
      retention: 66,
      trend: "+3%",
    },
    {
      district: "Mangaluru",
      employment: 54,
      retention: 59,
      trend: "-4%",
    },
  ];

  const highestGap = skillGaps[0];
  const lowestDistrict = districtOutcomes.reduce(
    (lowest, district) =>
      district.employment < lowest.employment
        ? district
        : lowest
  );

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <main className="flex-1 p-8 overflow-auto">
        {/* HEADER */}

        <div className="flex justify-between items-start mb-8">
          <div>
            <p className="text-sm text-blue-600 font-semibold mb-2">
              OVERVIEW
            </p>

            <h1 className="text-3xl font-bold text-slate-900">
              Skilling Outcomes Dashboard
            </h1>

            <p className="text-slate-500 mt-2">
              Track employment outcomes, skill gaps and programme impact.
            </p>
          </div>

          <div className="bg-white border border-slate-200 px-4 py-3 rounded-xl shadow-sm">
            <p className="text-sm text-slate-500">
              Active Cohort
            </p>

            <p className="font-bold text-slate-900">
              2026
            </p>
          </div>
        </div>

        {/* STAT CARDS */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
          <StatCard
            title="Total Trainees"
            value="2,450"
            change="+12.4% vs last cohort"
            icon={Users}
            color="bg-blue-100 text-blue-600"
          />

          <StatCard
            title="Employment Rate"
            value="68%"
            change="+6.2% improvement"
            icon={BriefcaseBusiness}
            color="bg-emerald-100 text-emerald-600"
          />

          <StatCard
            title="Average Wage Growth"
            value="+31%"
            change="+₹8,500 average increase"
            icon={TrendingUp}
            color="bg-violet-100 text-violet-600"
          />

          <StatCard
            title="6-Month Retention"
            value="74%"
            change="+4.8% improvement"
            icon={HeartPulse}
            color="bg-orange-100 text-orange-600"
          />
        </div>

        {/* EXISTING DASHBOARD SECTION */}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <AIInsights />

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="font-bold text-slate-900 text-lg">
              🚨 Trainees Requiring Intervention
            </h2>

            <p className="text-sm text-slate-500 mt-1 mb-6">
              AI has identified trainees at high employment risk.
            </p>

            <div className="space-y-4">
              {[
                {
                  name: "Rahul Kumar",
                  risk: "High Risk",
                  reason: "React skill gap + no internship",
                },
                {
                  name: "Ananya Sharma",
                  risk: "High Risk",
                  reason: "Low interview readiness",
                },
                {
                  name: "Arjun Patel",
                  risk: "Medium Risk",
                  reason: "Low job demand in current location",
                },
              ].map((trainee, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between border border-slate-200 rounded-xl p-4"
                >
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {trainee.name}
                    </h3>

                    <p className="text-sm text-slate-500 mt-1">
                      {trainee.reason}
                    </p>
                  </div>

                  <span
                    className={`text-xs px-3 py-1 rounded-full ${
                      trainee.risk === "High Risk"
                        ? "bg-red-100 text-red-600"
                        : "bg-amber-100 text-amber-600"
                    }`}
                  >
                    {trainee.risk}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ================================= */}
        {/* STEP 10: SKILL GAP INTELLIGENCE */}
        {/* ================================= */}

        <div className="mt-6 grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* TOP SKILL GAPS */}

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-red-50 rounded-xl">
                <BrainCircuit className="text-red-500" />
              </div>

              <div>
                <h2 className="font-bold text-slate-900 text-lg">
                  Skill Gap Intelligence
                </h2>

                <p className="text-sm text-slate-500">
                  Most common gaps affecting employment outcomes
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {skillGaps.map((item) => (
                <div key={item.skill}>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-slate-800">
                          {item.skill}
                        </p>

                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            item.severity === "Critical"
                              ? "bg-red-100 text-red-600"
                              : item.severity === "High"
                              ? "bg-orange-100 text-orange-600"
                              : "bg-amber-100 text-amber-600"
                          }`}
                        >
                          {item.severity}
                        </span>
                      </div>

                      <p className="text-xs text-slate-500 mt-1">
                        {item.description}
                      </p>
                    </div>

                    <span className="font-bold text-slate-800">
                      {item.affected}%
                    </span>
                  </div>

                  <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        item.severity === "Critical"
                          ? "bg-red-500"
                          : item.severity === "High"
                          ? "bg-orange-500"
                          : "bg-amber-500"
                      }`}
                      style={{
                        width: `${item.affected * 2}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* DISTRICT OUTCOME INTELLIGENCE */}

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-50 rounded-xl">
                <MapPin className="text-blue-600" />
              </div>

              <div>
                <h2 className="font-bold text-slate-900 text-lg">
                  District Outcome Intelligence
                </h2>

                <p className="text-sm text-slate-500">
                  Compare employment and retention outcomes by district
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {districtOutcomes.map((district) => (
                <div
                  key={district.district}
                  className="border border-slate-200 rounded-xl p-4"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-slate-800">
                      {district.district}
                    </h3>

                    <span
                      className={`flex items-center gap-1 text-sm font-semibold ${
                        district.trend.startsWith("+")
                          ? "text-emerald-600"
                          : "text-red-500"
                      }`}
                    >
                      <ArrowUpRight size={16} />
                      {district.trend}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-slate-500">
                        Employment
                      </p>

                      <p className="text-xl font-bold text-slate-900 mt-1">
                        {district.employment}%
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">
                        Retention
                      </p>

                      <p className="text-xl font-bold text-slate-900 mt-1">
                        {district.retention}%
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ================================= */}
        {/* AI POLICY RECOMMENDATION */}
        {/* ================================= */}

        <div className="mt-6 bg-slate-950 rounded-2xl p-6 text-white shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-slate-800 rounded-xl">
                <Lightbulb className="text-yellow-400" />
              </div>

              <div>
                <p className="text-xs font-semibold text-blue-400 mb-2">
                  AI POLICY RECOMMENDATION
                </p>

                <h2 className="text-xl font-bold">
                  Prioritize intervention in {lowestDistrict.district}
                </h2>

                <p className="text-slate-400 text-sm mt-2 max-w-3xl">
                  Employment outcomes are lowest in{" "}
                  {lowestDistrict.district}. The largest cross-cohort
                  skill gap is {highestGap.skill}, affecting{" "}
                  {highestGap.affected}% of analyzed trainees.
                  A targeted {highestGap.skill} bridge programme,
                  practical project support and employer engagement
                  could improve placement outcomes.
                </p>
              </div>
            </div>

            <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 min-w-[180px]">
              <div className="flex items-center gap-2 text-orange-400">
                <AlertTriangle size={18} />
                <span className="text-sm font-semibold">
                  Priority Action
                </span>
              </div>

              <p className="text-white font-bold mt-3">
                Skill Bridge Programme
              </p>

              <p className="text-xs text-slate-400 mt-1">
                Focus: {highestGap.skill}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;