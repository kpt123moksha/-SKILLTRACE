import { Sparkles, AlertTriangle, TrendingUp } from "lucide-react";

function AIInsights() {
  const insights = [
    {
      icon: AlertTriangle,
      title: "Skill Gap Detected",
      description:
        "31% of Full Stack trainees show a significant React skill gap.",
      type: "warning",
    },
    {
      icon: TrendingUp,
      title: "Employment Opportunity",
      description:
        "Frontend Developer roles show high demand in your district.",
      type: "success",
    },
    {
      icon: Sparkles,
      title: "AI Recommendation",
      description:
        "Add a 2-week React project module to improve placement readiness.",
      type: "ai",
    },
  ];

  const styles = {
    warning: "bg-amber-50 border-amber-200 text-amber-700",
    success: "bg-emerald-50 border-emerald-200 text-emerald-700",
    ai: "bg-blue-50 border-blue-200 text-blue-700",
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="text-blue-600" size={22} />

        <div>
          <h2 className="font-bold text-slate-900">
            AI Intelligence Center
          </h2>

          <p className="text-sm text-slate-500">
            Insights generated from trainee outcomes
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {insights.map((insight, index) => {
          const Icon = insight.icon;

          return (
            <div
              key={index}
              className={`border rounded-xl p-4 ${styles[insight.type]}`}
            >
              <div className="flex gap-3">
                <Icon size={20} className="shrink-0 mt-1" />

                <div>
                  <h3 className="font-semibold">
                    {insight.title}
                  </h3>

                  <p className="text-sm mt-1 opacity-90">
                    {insight.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AIInsights;