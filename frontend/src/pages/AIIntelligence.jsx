import {
  BrainCircuit,
  AlertTriangle,
  TrendingUp,
  Target,
  Lightbulb,
  Users,
  BriefcaseBusiness,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import Sidebar from "../components/Sidebar";

function AIIntelligence() {
  const skillData = [
    {
      skill: "React",
      traineeSupply: 58,
      marketDemand: 86,
      gap: 28,
      severity: "Critical",
    },
    {
      skill: "SQL",
      traineeSupply: 69,
      marketDemand: 82,
      gap: 13,
      severity: "High",
    },
    {
      skill: "Python",
      traineeSupply: 72,
      marketDemand: 78,
      gap: 6,
      severity: "Medium",
    },
    {
      skill: "Git",
      traineeSupply: 64,
      marketDemand: 70,
      gap: 6,
      severity: "Medium",
    },
    {
      skill: "Communication",
      traineeSupply: 81,
      marketDemand: 76,
      gap: -5,
      severity: "Aligned",
    },
  ];

  const criticalSkills = skillData.filter(
    (item) => item.gap >= 20
  );

  const highRiskSkills = skillData.filter(
    (item) => item.gap >= 10
  );

  const totalGap = skillData.reduce(
    (total, item) => total + Math.max(item.gap, 0),
    0
  );

  const averageGap = Math.round(
    totalGap / skillData.length
  );

  const highestGap = skillData.reduce(
    (highest, item) =>
      item.gap > highest.gap ? item : highest
  );

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <main className="flex-1 p-8 overflow-auto">

        {/* HEADER */}

        <div className="mb-8">
          <p className="text-sm font-semibold text-blue-600 mb-2">
            AI SKILL INTELLIGENCE
          </p>

          <h1 className="text-3xl font-bold text-slate-900">
            Demand vs Supply Intelligence
          </h1>

          <p className="text-slate-500 mt-2 max-w-3xl">
            Identify whether current training programmes are
            producing skills that match employment market needs.
          </p>
        </div>

        {/* SUMMARY CARDS */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

          <InsightCard
            title="Skills Analysed"
            value={skillData.length}
            subtitle="Across active programmes"
            icon={BrainCircuit}
            color="bg-blue-100 text-blue-600"
          />

          <InsightCard
            title="Critical Skill Gaps"
            value={criticalSkills.length}
            subtitle="Immediate intervention needed"
            icon={AlertTriangle}
            color="bg-red-100 text-red-600"
          />

          <InsightCard
            title="High Risk Skills"
            value={highRiskSkills.length}
            subtitle="Below market demand"
            icon={TrendingUp}
            color="bg-orange-100 text-orange-600"
          />

          <InsightCard
            title="Average Skill Gap"
            value={`${averageGap}%`}
            subtitle="Demand vs trainee supply"
            icon={Target}
            color="bg-violet-100 text-violet-600"
          />

        </div>

        {/* MAIN SKILL GAP ANALYSIS */}

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          {/* SKILL COMPARISON */}

          <div className="xl:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

            <div className="flex items-center gap-3 mb-8">

              <div className="p-3 bg-blue-50 rounded-xl">
                <BrainCircuit className="text-blue-600" />
              </div>

              <div>
                <h2 className="font-bold text-lg text-slate-900">
                  Skill Demand vs Trainee Supply
                </h2>

                <p className="text-sm text-slate-500">
                  Compare workforce capability against market requirements
                </p>
              </div>

            </div>

            <div className="space-y-7">

              {skillData.map((item) => (

                <div key={item.skill}>

                  <div className="flex justify-between items-center mb-3">

                    <div className="flex items-center gap-3">

                      <p className="font-semibold text-slate-800">
                        {item.skill}
                      </p>

                      <span
                        className={`text-xs px-3 py-1 rounded-full ${
                          item.severity === "Critical"
                            ? "bg-red-100 text-red-600"
                            : item.severity === "High"
                            ? "bg-orange-100 text-orange-600"
                            : item.severity === "Medium"
                            ? "bg-amber-100 text-amber-600"
                            : "bg-emerald-100 text-emerald-600"
                        }`}
                      >
                        {item.severity}
                      </span>

                    </div>

                    <span className="font-bold text-slate-900">
                      {item.gap > 0
                        ? `${item.gap}% gap`
                        : "Aligned"}
                    </span>

                  </div>

                  {/* TRAINEE SUPPLY */}

                  <div className="mb-2">

                    <div className="flex justify-between text-xs text-slate-500 mb-1">

                      <span>Trainee Supply</span>

                      <span>
                        {item.traineeSupply}%
                      </span>

                    </div>

                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">

                      <div
                        className="h-full bg-blue-500 rounded-full"
                        style={{
                          width: `${item.traineeSupply}%`,
                        }}
                      />

                    </div>

                  </div>

                  {/* MARKET DEMAND */}

                  <div>

                    <div className="flex justify-between text-xs text-slate-500 mb-1">

                      <span>Market Demand</span>

                      <span>
                        {item.marketDemand}%
                      </span>

                    </div>

                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">

                      <div
                        className="h-full bg-violet-500 rounded-full"
                        style={{
                          width: `${item.marketDemand}%`,
                        }}
                      />

                    </div>

                  </div>

                </div>

              ))}

            </div>

          </div>

          {/* AI INSIGHT PANEL */}

          <div className="bg-slate-950 rounded-2xl p-6 text-white">

            <div className="p-3 bg-slate-800 rounded-xl w-fit">
              <Lightbulb className="text-yellow-400" />
            </div>

            <p className="text-xs font-semibold text-blue-400 mt-6">
              AI WORKFORCE INSIGHT
            </p>

            <h2 className="text-2xl font-bold mt-2">
              React is the largest workforce bottleneck
            </h2>

            <p className="text-slate-400 text-sm mt-4 leading-6">
              Market demand for React is significantly higher than
              the current trainee capability. This gap may directly
              reduce placement outcomes for software development
              programmes.
            </p>

            <div className="mt-6 border-t border-slate-800 pt-6">

              <p className="text-sm text-slate-400">
                Highest Demand-Supply Gap
              </p>

              <p className="text-4xl font-bold text-red-400 mt-2">
                {highestGap.gap}%
              </p>

              <p className="text-sm text-slate-400 mt-1">
                {highestGap.skill}
              </p>

            </div>

            <div className="mt-6 bg-slate-800 rounded-xl p-4">

              <div className="flex items-center gap-2">
                <AlertTriangle
                  size={17}
                  className="text-orange-400"
                />

                <p className="font-semibold text-sm">
                  Recommended Action
                </p>
              </div>

              <p className="text-sm text-slate-400 mt-3">
                Increase practical training hours and introduce
                project-based React assessments before certification.
              </p>

            </div>

          </div>

        </div>

        {/* AI RECOMMENDATIONS */}

        <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

          <div className="flex items-center gap-3 mb-6">

            <div className="p-3 bg-emerald-50 rounded-xl">
              <CheckCircle2 className="text-emerald-600" />
            </div>

            <div>
              <h2 className="font-bold text-lg text-slate-900">
                AI Programme Improvement Recommendations
              </h2>

              <p className="text-sm text-slate-500">
                Data-driven interventions to improve employment outcomes
              </p>
            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            <Recommendation
              number="01"
              title="Launch Skill Bridge"
              description={`Prioritize ${highestGap.skill} training for trainees with the largest demand-supply gap.`}
              icon={BrainCircuit}
            />

            <Recommendation
              number="02"
              title="Increase Industry Exposure"
              description="Introduce internships, apprenticeships and employer-led projects before final certification."
              icon={BriefcaseBusiness}
            />

            <Recommendation
              number="03"
              title="Continuous Curriculum Update"
              description="Use employment outcome data to continuously adjust course content and training priorities."
              icon={ArrowUpRight}
            />

          </div>

        </div>

        {/* FUTURE WORKFORCE SIGNAL */}

        <div className="mt-6 bg-blue-600 rounded-2xl p-6 text-white">

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">

            <div className="flex items-start gap-4">

              <div className="p-3 bg-white/10 rounded-xl">
                <Users size={26} />
              </div>

              <div>
                <p className="text-blue-200 text-xs font-semibold">
                  FUTURE WORKFORCE SIGNAL
                </p>

                <h2 className="text-xl font-bold mt-2">
                  Training supply is not fully aligned with
                  emerging employment demand.
                </h2>

                <p className="text-blue-100 text-sm mt-2 max-w-3xl">
                  SKILLTRACE detects this mismatch before trainees
                  enter the job market, allowing providers to
                  intervene proactively instead of discovering
                  failure only after non-placement.
                </p>
              </div>

            </div>

            <div className="bg-white/10 rounded-xl p-5 min-w-[180px]">

              <p className="text-sm text-blue-200">
                Predicted Impact
              </p>

              <p className="text-3xl font-bold mt-2">
                +18%
              </p>

              <p className="text-sm text-blue-200 mt-1">
                Potential placement improvement
              </p>

            </div>

          </div>

        </div>

      </main>
    </div>
  );
}

function InsightCard({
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

function Recommendation({
  number,
  title,
  description,
  icon: Icon,
}) {
  return (
    <div className="border border-slate-200 rounded-2xl p-5">

      <div className="flex items-center justify-between mb-5">

        <span className="text-sm font-bold text-blue-600">
          {number}
        </span>

        <div className="p-2 bg-blue-50 rounded-lg">
          <Icon
            size={20}
            className="text-blue-600"
          />
        </div>

      </div>

      <h3 className="font-bold text-slate-900">
        {title}
      </h3>

      <p className="text-sm text-slate-500 mt-2 leading-6">
        {description}
      </p>

    </div>
  );
}

export default AIIntelligence;