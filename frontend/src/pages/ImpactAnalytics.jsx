import {
  BarChart3,
  TrendingUp,
  BriefcaseBusiness,
  CircleDollarSign,
  Clock3,
  MapPin,
  Building2,
  AlertTriangle,
  Trophy,
  Target,
  Lightbulb,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import Sidebar from "../components/Sidebar";

function ImpactAnalytics() {
  // =====================================
  // PROVIDER PERFORMANCE DATA
  // =====================================

  const providerData = [
    {
      name: "FutureSkills Academy",
      employment: 82,
      wageGrowth: 36,
      retention: 84,
      trainees: 820,
    },
    {
      name: "TechEdge Institute",
      employment: 74,
      wageGrowth: 29,
      retention: 78,
      trainees: 760,
    },
    {
      name: "Digital Career Hub",
      employment: 61,
      wageGrowth: 21,
      retention: 68,
      trainees: 540,
    },
  ];

  // =====================================
  // DISTRICT OUTCOME DATA
  // =====================================

  const districtData = [
    {
      district: "Bengaluru",
      employment: 81,
      trainees: 980,
      growth: 34,
    },
    {
      district: "Mysuru",
      employment: 66,
      trainees: 740,
      growth: 24,
    },
    {
      district: "Mangaluru",
      employment: 73,
      trainees: 730,
      growth: 29,
    },
  ];

  // =====================================
  // COURSE IMPACT DATA
  // =====================================

  const courseData = [
    {
      course: "Data Analytics",
      employment: 86,
      wageGrowth: 38,
      retention: 82,
    },
    {
      course: "Full Stack Development",
      employment: 74,
      wageGrowth: 31,
      retention: 76,
    },
    {
      course: "Frontend Development",
      employment: 62,
      wageGrowth: 22,
      retention: 69,
    },
  ];

  // =====================================
  // PROVIDER CALCULATIONS
  // =====================================

  const bestProvider = providerData.reduce(
    (best, provider) =>
      provider.employment > best.employment
        ? provider
        : best
  );

  const lowestProvider = providerData.reduce(
    (lowest, provider) =>
      provider.employment < lowest.employment
        ? provider
        : lowest
  );

  // =====================================
  // COURSE CALCULATIONS
  // =====================================

  const bestCourse = courseData.reduce(
    (best, course) =>
      course.employment > best.employment
        ? course
        : best
  );

  const lowestCourse = courseData.reduce(
    (lowest, course) =>
      course.employment < lowest.employment
        ? course
        : lowest
  );

  // =====================================
  // DISTRICT CALCULATIONS
  // =====================================

  const highestDistrict = districtData.reduce(
    (best, district) =>
      district.employment > best.employment
        ? district
        : best
  );

  const lowestDistrict = districtData.reduce(
    (lowest, district) =>
      district.employment < lowest.employment
        ? district
        : lowest
  );

  // =====================================
  // OVERALL IMPACT CALCULATIONS
  // =====================================

  const totalTrainees = providerData.reduce(
    (total, provider) =>
      total + provider.trainees,
    0
  );

  const averageEmployment = Math.round(
    providerData.reduce(
      (total, provider) =>
        total + provider.employment,
      0
    ) / providerData.length
  );

  const averageWageGrowth = Math.round(
    providerData.reduce(
      (total, provider) =>
        total + provider.wageGrowth,
      0
    ) / providerData.length
  );

  const averageRetention = Math.round(
    providerData.reduce(
      (total, provider) =>
        total + provider.retention,
      0
    ) / providerData.length
  );

  // =====================================
  // STEP 16
  // AI POLICY RECOMMENDATION ENGINE
  // =====================================

  const policyRecommendations = [
    {
      priority: "EXPAND",
      title: `Scale ${bestCourse.course}`,
      description: `${bestCourse.course} has the strongest employment outcome at ${bestCourse.employment}%. Expand this programme into additional districts, especially high-performing markets like ${highestDistrict.district}.`,
      impact: "High Outcome Potential",
      icon: TrendingUp,
      type: "expand",
    },
    {
      priority: "INTERVENE",
      title: `Improve ${lowestProvider.name}`,
      description: `${lowestProvider.name} has the lowest provider employment outcome at ${lowestProvider.employment}%. Review curriculum alignment, placement support and employer partnerships before expanding funding.`,
      impact: "High Intervention Priority",
      icon: AlertTriangle,
      type: "intervene",
    },
    {
      priority: "TARGET",
      title: `Support ${lowestDistrict.district}`,
      description: `${lowestDistrict.district} has the lowest district employment rate at ${lowestDistrict.employment}%. Investigate local labour demand and introduce targeted employer partnerships.`,
      impact: "Geographic Priority",
      icon: MapPin,
      type: "target",
    },
    {
      priority: "REVIEW",
      title: `Redesign ${lowestCourse.course}`,
      description: `${lowestCourse.course} has the weakest course employment outcome at ${lowestCourse.employment}%. Analyse skill gaps and update the curriculum to improve market alignment.`,
      impact: "Curriculum Improvement",
      icon: Target,
      type: "review",
    },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <main className="flex-1 p-8 overflow-auto">
        {/* HEADER */}

        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-8">
          <div>
            <p className="text-sm font-semibold text-blue-600 mb-2">
              PROGRAMME IMPACT INTELLIGENCE
            </p>

            <h1 className="text-3xl font-bold text-slate-900">
              Impact Analytics
            </h1>

            <p className="text-slate-500 mt-2 max-w-3xl">
              Compare providers, districts and courses to understand
              which skilling investments create the strongest
              employment and livelihood outcomes.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl px-5 py-4 shadow-sm">
            <p className="text-xs text-slate-500">
              ACTIVE COHORT
            </p>

            <p className="text-xl font-bold text-slate-900 mt-1">
              2026
            </p>
          </div>
        </div>

        {/* ===================================== */}
        {/* IMPACT SUMMARY */}
        {/* ===================================== */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
          <ImpactCard
            title="Trainees Analysed"
            value={totalTrainees.toLocaleString()}
            subtitle="Across all providers"
            icon={BriefcaseBusiness}
            color="bg-blue-100 text-blue-600"
          />

          <ImpactCard
            title="Employment Rate"
            value={`${averageEmployment}%`}
            subtitle="Average programme outcome"
            icon={TrendingUp}
            color="bg-emerald-100 text-emerald-600"
          />

          <ImpactCard
            title="Wage Growth"
            value={`+${averageWageGrowth}%`}
            subtitle="Average income progression"
            icon={CircleDollarSign}
            color="bg-violet-100 text-violet-600"
          />

          <ImpactCard
            title="Retention Rate"
            value={`${averageRetention}%`}
            subtitle="Longitudinal employment stability"
            icon={Clock3}
            color="bg-orange-100 text-orange-600"
          />
        </div>

        {/* ===================================== */}
        {/* PROVIDER PERFORMANCE */}
        {/* ===================================== */}

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-blue-50 rounded-xl">
              <Building2 className="text-blue-600" />
            </div>

            <div>
              <h2 className="font-bold text-lg text-slate-900">
                Provider Performance Comparison
              </h2>

              <p className="text-sm text-slate-500">
                Compare employment outcomes and programme effectiveness
              </p>
            </div>
          </div>

          <div className="space-y-5">
            {providerData.map((provider) => {
              const isBest =
                provider.name === bestProvider.name;

              return (
                <div
                  key={provider.name}
                  className={`border rounded-2xl p-5 ${
                    isBest
                      ? "border-emerald-200 bg-emerald-50/40"
                      : "border-slate-200"
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                    <div className="flex items-start gap-4">
                      <div
                        className={`p-3 rounded-xl ${
                          isBest
                            ? "bg-emerald-100 text-emerald-600"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {isBest ? (
                          <Trophy size={22} />
                        ) : (
                          <Building2 size={22} />
                        )}
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="font-bold text-slate-900">
                            {provider.name}
                          </h3>

                          {isBest && (
                            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-100 text-emerald-700">
                              TOP PERFORMER
                            </span>
                          )}
                        </div>

                        <p className="text-sm text-slate-500 mt-2">
                          {provider.trainees} trainees tracked
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-6">
                      <Metric
                        label="Employment"
                        value={`${provider.employment}%`}
                      />

                      <Metric
                        label="Wage Growth"
                        value={`+${provider.wageGrowth}%`}
                      />

                      <Metric
                        label="Retention"
                        value={`${provider.retention}%`}
                      />
                    </div>
                  </div>

                  <div className="mt-5 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        isBest
                          ? "bg-emerald-500"
                          : "bg-blue-500"
                      }`}
                      style={{
                        width: `${provider.employment}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ===================================== */}
        {/* DISTRICT + COURSE ANALYTICS */}
        {/* ===================================== */}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* DISTRICT OUTCOMES */}

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-orange-50 rounded-xl">
                <MapPin className="text-orange-600" />
              </div>

              <div>
                <h2 className="font-bold text-lg text-slate-900">
                  District Outcome Comparison
                </h2>

                <p className="text-sm text-slate-500">
                  Geographic employment intelligence
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {districtData.map((district) => {
                const isHighest =
                  district.district ===
                  highestDistrict.district;

                const isLowest =
                  district.district ===
                  lowestDistrict.district;

                return (
                  <div key={district.district}>
                    <div className="flex justify-between items-center mb-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-slate-800">
                            {district.district}
                          </p>

                          {isHighest && (
                            <span className="text-xs text-emerald-600">
                              Best outcome
                            </span>
                          )}

                          {isLowest && (
                            <span className="text-xs text-orange-600">
                              Needs attention
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-slate-500 mt-1">
                          {district.trainees} trainees
                        </p>
                      </div>

                      <p className="font-bold text-slate-900">
                        {district.employment}%
                      </p>
                    </div>

                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          isHighest
                            ? "bg-emerald-500"
                            : isLowest
                            ? "bg-orange-500"
                            : "bg-blue-500"
                        }`}
                        style={{
                          width: `${district.employment}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* COURSE IMPACT */}

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-violet-50 rounded-xl">
                <BarChart3 className="text-violet-600" />
              </div>

              <div>
                <h2 className="font-bold text-lg text-slate-900">
                  Course Impact Comparison
                </h2>

                <p className="text-sm text-slate-500">
                  Which courses generate the strongest outcomes?
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {courseData.map((course) => {
                const isBest =
                  course.course === bestCourse.course;

                return (
                  <div
                    key={course.course}
                    className={`p-4 rounded-xl border ${
                      isBest
                        ? "border-emerald-200 bg-emerald-50"
                        : "border-slate-200"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-slate-800">
                          {course.course}
                        </p>

                        <p className="text-xs text-slate-500 mt-1">
                          Wage growth +{course.wageGrowth}% •
                          Retention {course.retention}%
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-2xl font-bold text-slate-900">
                          {course.employment}%
                        </p>

                        <p className="text-xs text-slate-500">
                          employment
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ===================================== */}
        {/* AI POLICY INSIGHT */}
        {/* ===================================== */}

        <div className="mt-6 grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-50 rounded-xl">
                <Lightbulb className="text-blue-600" />
              </div>

              <div>
                <h2 className="font-bold text-lg text-slate-900">
                  AI Policy Insight
                </h2>

                <p className="text-sm text-slate-500">
                  Evidence-based programme observation
                </p>
              </div>
            </div>

            <div className="p-5 bg-blue-50 rounded-2xl">
              <p className="font-semibold text-blue-900">
                Scale what works.
              </p>

              <p className="text-sm text-blue-700 leading-6 mt-2">
                {bestProvider.name} and{" "}
                {bestCourse.course} demonstrate the strongest
                employment outcomes. These models can be analysed
                and replicated in districts with lower employment
                performance.
              </p>
            </div>
          </div>

          {/* INTERVENTION PRIORITY */}

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-red-50 rounded-xl">
                <AlertTriangle className="text-red-600" />
              </div>

              <div>
                <h2 className="font-bold text-lg text-slate-900">
                  Intervention Priority Engine
                </h2>

                <p className="text-sm text-slate-500">
                  Areas requiring immediate attention
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <PriorityItem
                title={lowestProvider.name}
                description={`Lowest provider employment rate: ${lowestProvider.employment}%`}
                priority="HIGH"
                icon={Building2}
              />

              <PriorityItem
                title={lowestDistrict.district}
                description={`Lowest district employment rate: ${lowestDistrict.employment}%`}
                priority="HIGH"
                icon={MapPin}
              />

              <PriorityItem
                title={lowestCourse.course}
                description={`Lowest course employment rate: ${lowestCourse.employment}%`}
                priority="MEDIUM"
                icon={Target}
              />
            </div>
          </div>
        </div>

        {/* ===================================== */}
        {/* EVIDENCE-BASED RESOURCE ALLOCATION */}
        {/* ===================================== */}

        <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-emerald-50 rounded-xl">
                <CircleDollarSign className="text-emerald-600" />
              </div>

              <div>
                <h2 className="font-bold text-lg text-slate-900">
                  Evidence-Based Resource Allocation
                </h2>

                <p className="text-sm text-slate-500 mt-2 max-w-3xl">
                  Funding decisions can be guided by verified
                  employment outcomes, wage progression, retention,
                  provider performance and regional labour-market
                  signals.
                </p>
              </div>
            </div>

            <button className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition">
              View Allocation Strategy
              <ArrowUpRight size={18} />
            </button>
          </div>
        </div>

        {/* ===================================== */}
        {/* STEP 16.3 */}
        {/* AI POLICY RECOMMENDATION ENGINE */}
        {/* ===================================== */}

        <div className="mt-6 bg-slate-950 rounded-2xl p-6 text-white">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-slate-800 rounded-xl">
                <Sparkles
                  className="text-blue-400"
                  size={26}
                />
              </div>

              <div>
                <p className="text-xs font-semibold text-blue-400">
                  AI DECISION SUPPORT ENGINE
                </p>

                <h2 className="text-2xl font-bold mt-2">
                  Recommended Policy Actions
                </h2>

                <p className="text-sm text-slate-400 mt-2 max-w-3xl">
                  SKILLTRACE analyses provider, course and district
                  outcomes to recommend where programmes should be
                  expanded, improved, targeted or redesigned.
                </p>
              </div>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl px-5 py-4">
              <p className="text-xs text-slate-400">
                ACTIONS IDENTIFIED
              </p>

              <p className="text-3xl font-bold text-blue-400 mt-1">
                {policyRecommendations.length}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {policyRecommendations.map(
              (recommendation) => {
                const Icon = recommendation.icon;

                const styles = {
                  expand: {
                    badge:
                      "bg-emerald-500/20 text-emerald-400",
                    icon:
                      "bg-emerald-500/20 text-emerald-400",
                    border:
                      "border-emerald-500/20",
                  },

                  intervene: {
                    badge:
                      "bg-red-500/20 text-red-400",
                    icon:
                      "bg-red-500/20 text-red-400",
                    border:
                      "border-red-500/20",
                  },

                  target: {
                    badge:
                      "bg-blue-500/20 text-blue-400",
                    icon:
                      "bg-blue-500/20 text-blue-400",
                    border:
                      "border-blue-500/20",
                  },

                  review: {
                    badge:
                      "bg-orange-500/20 text-orange-400",
                    icon:
                      "bg-orange-500/20 text-orange-400",
                    border:
                      "border-orange-500/20",
                  },
                };

                const style =
                  styles[recommendation.type];

                return (
                  <div
                    key={recommendation.title}
                    className={`bg-slate-900 border ${style.border} rounded-2xl p-5`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div
                        className={`p-3 rounded-xl ${style.icon}`}
                      >
                        <Icon size={22} />
                      </div>

                      <span
                        className={`text-xs font-bold px-3 py-1 rounded-full ${style.badge}`}
                      >
                        {recommendation.priority}
                      </span>
                    </div>

                    <h3 className="font-bold text-lg mt-5">
                      {recommendation.title}
                    </h3>

                    <p className="text-sm text-slate-400 leading-6 mt-3">
                      {recommendation.description}
                    </p>

                    <div className="mt-5 pt-4 border-t border-slate-800">
                      <p className="text-xs text-slate-500">
                        EXPECTED ACTION
                      </p>

                      <p className="text-sm font-semibold text-white mt-1">
                        {recommendation.impact}
                      </p>
                    </div>
                  </div>
                );
              }
            )}
          </div>
        </div>

        {/* ===================================== */}
        {/* FINAL POLICY SIGNAL */}
        {/* ===================================== */}

        <div className="mt-6 bg-blue-600 rounded-2xl p-6 text-white">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/10 rounded-xl">
                <Target size={26} />
              </div>

              <div>
                <p className="text-xs font-semibold text-blue-200">
                  FINAL POLICY SIGNAL
                </p>

                <h2 className="text-xl font-bold mt-2">
                  Invest more in programmes that create verified,
                  sustained livelihood outcomes.
                </h2>

                <p className="text-sm text-blue-100 mt-2 max-w-3xl">
                  SKILLTRACE connects trainee-level evidence with
                  provider, course and district analytics to support
                  better funding decisions and targeted interventions.
                </p>
              </div>
            </div>

            <div className="bg-white/10 rounded-xl px-6 py-5">
              <p className="text-xs text-blue-200">
                TOP COURSE
              </p>

              <p className="text-lg font-bold mt-1">
                {bestCourse.course}
              </p>

              <p className="text-sm text-blue-200 mt-1">
                {bestCourse.employment}% employment
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// =====================================
// IMPACT CARD COMPONENT
// =====================================

function ImpactCard({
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

// =====================================
// METRIC COMPONENT
// =====================================

function Metric({ label, value }) {
  return (
    <div className="text-right">
      <p className="text-xs text-slate-500">
        {label}
      </p>

      <p className="font-bold text-slate-900 mt-1">
        {value}
      </p>
    </div>
  );
}

// =====================================
// PRIORITY ITEM COMPONENT
// =====================================

function PriorityItem({
  title,
  description,
  priority,
  icon: Icon,
}) {
  return (
    <div className="flex items-center gap-4 p-4 border border-slate-200 rounded-xl">
      <div className="p-3 bg-slate-100 rounded-xl text-slate-600">
        <Icon size={20} />
      </div>

      <div className="flex-1">
        <p className="font-semibold text-slate-800">
          {title}
        </p>

        <p className="text-xs text-slate-500 mt-1">
          {description}
        </p>
      </div>

      <span
        className={`text-xs font-bold px-3 py-1 rounded-full ${
          priority === "HIGH"
            ? "bg-red-100 text-red-600"
            : "bg-orange-100 text-orange-600"
        }`}
      >
        {priority}
      </span>
    </div>
  );
}

export default ImpactAnalytics;