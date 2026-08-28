import {
  AlertTriangle,
  BrainCircuit,
  Zap,
  ArrowUpRight,
  Target,
  Users,
} from "lucide-react";

import Sidebar from "../components/Sidebar";

function InterventionCenter() {
  const trainees = [
    {
      id: 1,
      name: "Rahul Kumar",
      course: "Full Stack Development",
      risk: 82,
      employmentProbability: 42,
      impactPotential: 35,
      urgency: 95,
      recommendation: "React + Git skill sprint and portfolio project",
    },
    {
      id: 2,
      name: "Arjun Patel",
      course: "Frontend Development",
      risk: 61,
      employmentProbability: 58,
      impactPotential: 22,
      urgency: 72,
      recommendation: "Location-aware job matching and apprenticeship",
    },
    {
      id: 3,
      name: "Ananya Sharma",
      course: "Data Analytics",
      risk: 35,
      employmentProbability: 78,
      impactPotential: 8,
      urgency: 40,
      recommendation: "Interview preparation and employer connection",
    },
  ];

  const prioritizedTrainees = trainees
    .map((trainee) => {
      const priorityScore = Math.min(
        100,
        Math.round(
          trainee.risk * 0.4 +
            trainee.impactPotential * 1.2 +
            trainee.urgency * 0.3
        )
      );

      return {
        ...trainee,
        priorityScore,
      };
    })
    .sort((a, b) => b.priorityScore - a.priorityScore);

  const getPriorityStyle = (score) => {
    if (score >= 80) {
      return {
        label: "CRITICAL",
        className: "bg-red-100 text-red-700 border-red-200",
      };
    }

    if (score >= 60) {
      return {
        label: "HIGH",
        className: "bg-orange-100 text-orange-700 border-orange-200",
      };
    }

    return {
      label: "MONITOR",
      className: "bg-emerald-100 text-emerald-700 border-emerald-200",
    };
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <main className="flex-1 p-8 overflow-auto">
        {/* Header */}

        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
          <div>
            <p className="text-sm font-semibold text-blue-600 mb-2">
              AI RESOURCE OPTIMIZATION
            </p>

            <h1 className="text-3xl font-bold text-slate-900">
              Intervention Priority Center
            </h1>

            <p className="text-slate-500 mt-2 max-w-2xl">
              Identify which trainees should receive intervention first
              based on employment risk, urgency and expected intervention
              impact.
            </p>
          </div>

          <div className="bg-slate-950 text-white rounded-2xl px-6 py-4 shadow-sm">
            <p className="text-sm text-slate-400">
              AI Decision Engine
            </p>

            <div className="flex items-center gap-2 mt-1">
              <BrainCircuit className="text-blue-400" size={20} />

              <p className="font-bold">
                Resource Optimization Active
              </p>
            </div>
          </div>
        </div>

        {/* Summary Cards */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-red-50 rounded-xl">
                <AlertTriangle className="text-red-500" />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Critical Interventions
                </p>

                <p className="text-2xl font-bold text-slate-900">
                  {
                    prioritizedTrainees.filter(
                      (trainee) =>
                        trainee.priorityScore >= 80
                    ).length
                  }
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-50 rounded-xl">
                <Zap className="text-blue-600" />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Potential Employment Gain
                </p>

                <p className="text-2xl font-bold text-slate-900">
                  +
                  {prioritizedTrainees.reduce(
                    (total, trainee) =>
                      total + trainee.impactPotential,
                    0
                  )}
                  %
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-violet-50 rounded-xl">
                <Users className="text-violet-600" />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Trainees Analyzed
                </p>

                <p className="text-2xl font-bold text-slate-900">
                  {prioritizedTrainees.length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Priority Engine Explanation */}

        <div className="bg-gradient-to-r from-slate-950 to-slate-800 rounded-2xl p-6 text-white mb-8">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/10 rounded-xl">
              <Target className="text-blue-400" />
            </div>

            <div>
              <h2 className="font-bold text-lg">
                How the AI Prioritizes Interventions
              </h2>

              <p className="text-slate-400 text-sm mt-2">
                Priority Score combines employment risk, intervention
                impact potential and urgency. This helps programme
                managers allocate limited mentoring, training and
                placement resources where they can create the greatest
                measurable outcome.
              </p>

              <div className="flex flex-wrap gap-3 mt-4">
                <span className="px-3 py-1 rounded-full bg-white/10 text-sm">
                  40% Employment Risk
                </span>

                <span className="px-3 py-1 rounded-full bg-white/10 text-sm">
                  30% Urgency
                </span>

                <span className="px-3 py-1 rounded-full bg-white/10 text-sm">
                  30% Intervention Impact
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Priority List */}

        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="p-6 border-b border-slate-200">
            <h2 className="font-bold text-lg text-slate-900">
              AI-Prioritized Intervention Queue
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Trainees ranked by where intervention can generate the
              highest employment outcome.
            </p>
          </div>

          <div className="divide-y divide-slate-100">
            {prioritizedTrainees.map(
              (trainee, index) => {
                const priority =
                  getPriorityStyle(
                    trainee.priorityScore
                  );

                return (
                  <div
                    key={trainee.id}
                    className="p-6 hover:bg-slate-50 transition"
                  >
                    <div className="flex flex-col xl:flex-row xl:items-center gap-6">
                      {/* Rank */}

                      <div className="flex items-center gap-4 min-w-[180px]">
                        <div className="w-12 h-12 rounded-xl bg-slate-950 text-white flex items-center justify-center font-bold text-lg">
                          #{index + 1}
                        </div>

                        <div>
                          <h3 className="font-bold text-slate-900">
                            {trainee.name}
                          </h3>

                          <p className="text-sm text-slate-500">
                            {trainee.course}
                          </p>
                        </div>
                      </div>

                      {/* Metrics */}

                      <div className="grid grid-cols-3 gap-4 flex-1">
                        <div>
                          <p className="text-xs text-slate-500">
                            Employment Risk
                          </p>

                          <p className="font-bold text-red-600 mt-1">
                            {trainee.risk}%
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-slate-500">
                            Employment Gain
                          </p>

                          <p className="font-bold text-emerald-600 mt-1">
                            +{trainee.impactPotential}%
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-slate-500">
                            Urgency
                          </p>

                          <p className="font-bold text-orange-600 mt-1">
                            {trainee.urgency}/100
                          </p>
                        </div>
                      </div>

                      {/* Priority */}

                      <div className="min-w-[150px]">
                        <p className="text-xs text-slate-500 mb-2">
                          AI PRIORITY SCORE
                        </p>

                        <div className="flex items-center gap-3">
                          <span className="text-2xl font-bold text-slate-900">
                            {trainee.priorityScore}
                          </span>

                          <span
                            className={`text-xs px-2 py-1 rounded-full border font-semibold ${priority.className}`}
                          >
                            {priority.label}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Recommendation */}

                    <div className="mt-5 ml-0 xl:ml-[196px] bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold text-blue-600">
                          RECOMMENDED ACTION
                        </p>

                        <p className="text-sm text-slate-700 mt-1">
                          {trainee.recommendation}
                        </p>
                      </div>

                      <ArrowUpRight
                        className="text-blue-600 shrink-0"
                        size={20}
                      />
                    </div>
                  </div>
                );
              }
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default InterventionCenter;