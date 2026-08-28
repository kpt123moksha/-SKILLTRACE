import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  BrainCircuit,
  BriefcaseBusiness,
  AlertTriangle,
  TrendingUp,
  CheckCircle2,
  Target,
  ShieldAlert,
  Lightbulb,
  Calendar,
  GraduationCap,
  Award,
  Briefcase,
  CircleDollarSign,
  Clock3,
} from "lucide-react";

import Sidebar from "../components/Sidebar";

function SkillPassport() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Dynamic trainee loaded from PostgreSQL for newly added profiles
  const [backendTrainee, setBackendTrainee] = useState(null);
  const [loadingTrainee, setLoadingTrainee] = useState(false);

  // ======================================
  // SELECTED TARGET JOB
  // ======================================

  const [selectedJob, setSelectedJob] = useState(
    "Full Stack Developer"
  );
  // ======================================
// STEP 19.5.1 - ACTION PLAN STATUS STATE
// ======================================

const [actionStatuses, setActionStatuses] = useState({});

const actionPlan = [
  { step: "Skill Sprint", title: "Close critical skill gaps" },
  { step: "Portfolio", title: "Build a portfolio project" },
  { step: "Career Support", title: "Complete career readiness activities" },
];

// ======================================
// STEP 19.5.2 - UPDATE ACTION STATUS
// ======================================

const updateActionStatus = (step, status) => {
  setActionStatuses((previous) => ({
    ...previous,
    [step]: status,
  }));
};

// ======================================
// STEP 19.5.4 - ACTION PLAN PROGRESS
// ======================================

const completedActions = actionPlan.filter(
  (action) => actionStatuses[action.step] === "Completed"
).length;

const inProgressActions = actionPlan.filter(
  (action) => actionStatuses[action.step] === "In Progress"
).length;

const pendingActions =
  actionPlan.length - completedActions - inProgressActions;

const actionProgress =
  actionPlan.length > 0
    ? Math.round((completedActions / actionPlan.length) * 100)
    : 0;
  // ======================================
  // STEP 19.2 - WHAT-IF SIMULATOR STATE
  // ======================================

  const [simulationSkill, setSimulationSkill] =
    useState("React");

  const [simulationScore, setSimulationScore] =
    useState(75);

  // ======================================
  // JOB REQUIREMENTS DATABASE
  // ======================================

  const jobRequirements = {
    "Full Stack Developer": {
      skills: {
        JavaScript: 80,
        React: 75,
        Git: 70,
        SQL: 70,
      },
    },

    "Frontend Developer": {
      skills: {
        HTML: 85,
        CSS: 80,
        JavaScript: 75,
        React: 70,
        Git: 65,
      },
    },

    "Data Analyst": {
      skills: {
        Excel: 80,
        SQL: 75,
        Python: 70,
        Statistics: 70,
        PowerBI: 75,
      },
    },
  };

  // ======================================
  // DEMO TRAINEE DATA
  // ======================================

  const traineeData = {
    1: {
      name: "Rahul Kumar",
      course: "Full Stack Development",
      district: "Mysuru",
      readiness: 42,
      skills: {
        JavaScript: 85,
        HTML: 90,
        CSS: 82,
        React: 35,
        Git: 40,
        SQL: 55,
      },
    },

    2: {
      name: "Ananya Sharma",
      course: "Data Analytics",
      district: "Bengaluru",
      readiness: 88,
      skills: {
        Excel: 92,
        SQL: 88,
        Python: 82,
        PowerBI: 85,
        Statistics: 78,
      },
    },

    3: {
      name: "Arjun Patel",
      course: "Frontend Development",
      district: "Mangaluru",
      readiness: 67,
      skills: {
        HTML: 90,
        CSS: 85,
        JavaScript: 70,
        React: 55,
        Git: 60,
      },
    },
  };

  // ======================================
  // OUTCOME TIMELINE
  // ======================================

  const outcomeTimeline = {
    1: [
      {
        title: "Enrolled",
        date: "Jan 2025",
        description:
          "Joined Full Stack Development programme",
        status: "completed",
        icon: Calendar,
      },
      {
        title: "Training Completed",
        date: "Jun 2025",
        description:
          "Completed 480 hours of training",
        status: "completed",
        icon: GraduationCap,
      },
      {
        title: "Certified",
        date: "Jun 2025",
        description:
          "Successfully achieved programme certification",
        status: "completed",
        icon: Award,
      },
      {
        title: "Employment Seeking",
        date: "Current",
        description:
          "No verified placement yet — intervention recommended",
        status: "risk",
        icon: Briefcase,
      },
    ],

    2: [
      {
        title: "Enrolled",
        date: "Jan 2025",
        description:
          "Joined Data Analytics programme",
        status: "completed",
        icon: Calendar,
      },
      {
        title: "Training Completed",
        date: "Jun 2025",
        description:
          "Completed 500 hours of training",
        status: "completed",
        icon: GraduationCap,
      },
      {
        title: "Certified",
        date: "Jun 2025",
        description:
          "Successfully achieved programme certification",
        status: "completed",
        icon: Award,
      },
      {
        title: "Placed",
        date: "Jul 2025",
        description:
          "Placed as Junior Data Analyst",
        status: "completed",
        icon: Briefcase,
      },
      {
        title: "3-Month Retention",
        date: "Oct 2025",
        description:
          "Employment successfully retained",
        status: "completed",
        icon: Clock3,
      },
      {
        title: "Wage Progression",
        date: "Current",
        description:
          "Salary increased from ₹25,000 to ₹32,000 per month",
        status: "completed",
        icon: CircleDollarSign,
      },
    ],

    3: [
      {
        title: "Enrolled",
        date: "Feb 2025",
        description:
          "Joined Frontend Development programme",
        status: "completed",
        icon: Calendar,
      },
      {
        title: "Training Completed",
        date: "Jul 2025",
        description:
          "Completed 450 hours of training",
        status: "completed",
        icon: GraduationCap,
      },
      {
        title: "Certified",
        date: "Jul 2025",
        description:
          "Successfully achieved programme certification",
        status: "completed",
        icon: Award,
      },
      {
        title: "Apprenticeship",
        date: "Current",
        description:
          "Currently completing a frontend apprenticeship",
        status: "progress",
        icon: Briefcase,
      },
    ],
  };

  // ======================================
  // LOAD NEW TRAINEE FROM POSTGRESQL
  // ======================================

  useEffect(() => {
    const loadBackendTrainee = async () => {
      // Existing demo trainees keep their complete original profiles.
      if (traineeData[id]) {
        setBackendTrainee(null);
        setLoadingTrainee(false);
        return;
      }

      try {
        setLoadingTrainee(true);

        const response = await fetch(
          `http://localhost:5000/api/trainees/${id}`
        );

        if (!response.ok) {
          throw new Error("Trainee not found");
        }

        const payload = await response.json();
        const data = payload.trainee || payload;

        const skillsObject = {};

        if (data.skills) {
          String(data.skills)
            .split(",")
            .map((skill) => skill.trim())
            .filter(Boolean)
            .forEach((skill, index) => {
              // Give entered skills a starter competency score so every
              // new trainee can use the same analytics dashboard.
              skillsObject[skill] = Math.max(40, 70 - index * 3);
            });
        }

        if (Object.keys(skillsObject).length === 0) {
          skillsObject["General Skills"] = 50;
        }

        setBackendTrainee({
          id: data.id,
          name: data.full_name,
          course: data.training_course,
          district: data.district || "Not specified",
          readiness: 50,
          skills: skillsObject,
        });
      } catch (error) {
        console.error("Error loading trainee:", error.message);
        setBackendTrainee(null);
      } finally {
        setLoadingTrainee(false);
      }
    };

    loadBackendTrainee();
  }, [id]);

  // ======================================
  // GET CURRENT TRAINEE
  // ======================================

  const trainee = traineeData[id] || backendTrainee;

  const defaultTimeline = [
    {
      title: "Enrolled",
      date: "Current",
      description: "Trainee profile and Skill Passport created.",
      status: "completed",
      icon: Calendar,
    },
    {
      title: "Training Journey",
      date: "Current",
      description: "Training course information has been registered.",
      status: "progress",
      icon: GraduationCap,
    },
    {
      title: "Skills Registered",
      date: "Current",
      description: "Skills have been added to the Skill Passport.",
      status: "progress",
      icon: Award,
    },
    {
      title: "Career Development",
      date: "Next Step",
      description: "Career readiness and employment outcomes will be tracked.",
      status: "progress",
      icon: Briefcase,
    },
  ];

  const timeline = outcomeTimeline[id] || defaultTimeline;

  if (loadingTrainee) {
    return (
      <div className="flex min-h-screen bg-slate-50">
        <Sidebar />
        <main className="flex-1 p-8 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4" />
            <p className="text-slate-600 font-medium">
              Loading Skill Passport...
            </p>
          </div>
        </main>
      </div>
    );
  }

  if (!trainee) {
    return (
      <div className="flex min-h-screen bg-slate-50">
        <Sidebar />
        <main className="flex-1 p-8 flex flex-col items-center justify-center">
          <h2 className="text-2xl font-bold text-slate-900">
            Trainee not found
          </h2>
          <p className="text-slate-500 mt-2">
            This trainee profile could not be loaded.
          </p>
          <button
            onClick={() => navigate("/trainees")}
            className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-medium"
          >
            Back to Trainees
          </button>
        </main>
      </div>
    );
  }

  // ======================================
  // JOB SKILL ANALYSIS
  // ======================================

  const targetSkills =
    jobRequirements[selectedJob].skills;

  const skillGap = Object.entries(targetSkills).filter(
    ([skill, requiredScore]) => {
      const traineeScore =
        trainee.skills[skill] || 0;

      return traineeScore < requiredScore;
    }
  );

  const totalRequiredSkills =
    Object.keys(targetSkills).length;

  const matchedSkills =
    totalRequiredSkills - skillGap.length;

  const skillMatchPercentage = Math.round(
    (matchedSkills / totalRequiredSkills) * 100
  );

  const employmentProbability = Math.min(
    95,
    Math.round(
      trainee.readiness * 0.4 +
        skillMatchPercentage * 0.6
    )
  );

  // ======================================
  // STEP 19.2 - SIMULATION CALCULATIONS
  // ======================================

  const simulatedSkills = {
    ...trainee.skills,
    [simulationSkill]: Number(simulationScore),
  };

  const simulatedSkillGap =
    Object.entries(targetSkills).filter(
      ([skill, requiredScore]) => {
        const simulatedTraineeScore =
          simulatedSkills[skill] || 0;

        return simulatedTraineeScore < requiredScore;
      }
    );

  const simulatedMatchedSkills =
    totalRequiredSkills -
    simulatedSkillGap.length;

  const simulatedSkillMatchPercentage =
    Math.round(
      (simulatedMatchedSkills /
        totalRequiredSkills) *
        100
    );

  const simulatedEmploymentProbability =
    Math.min(
      95,
      Math.round(
        trainee.readiness * 0.4 +
          simulatedSkillMatchPercentage * 0.6
      )
    );

  const employmentImprovement =
    simulatedEmploymentProbability -
    employmentProbability;

  // ======================================
  // SIMULATED RISK CALCULATION
  // ======================================

  const simulatedSkillGapRisk =
    Math.round(
      (simulatedSkillGap.length /
        totalRequiredSkills) *
        45
    );

  const simulatedReadinessRisk =
    Math.round(
      ((100 - trainee.readiness) / 100) *
        25
    );

  const simulatedExperienceRisk =
    trainee.readiness < 70 ? 20 : 10;

  const simulatedMarketRisk = 10;

  const simulatedRiskScore =
    Math.min(
      100,
      simulatedSkillGapRisk +
        simulatedReadinessRisk +
        simulatedExperienceRisk +
        simulatedMarketRisk
    );

  // ======================================
  // AI RISK ENGINE
  // ======================================

  const skillGapRisk = Math.round(
    (skillGap.length / totalRequiredSkills) *
      45
  );

  const readinessRisk = Math.round(
    ((100 - trainee.readiness) / 100) *
      25
  );

  const experienceRisk =
    trainee.readiness < 70 ? 20 : 10;

  const marketRisk = 10;

  const riskScore = Math.min(
    100,
    skillGapRisk +
      readinessRisk +
      experienceRisk +
      marketRisk
  );

  const riskImprovement =
    riskScore - simulatedRiskScore;

  // ======================================
  // STEP 19.3.1 - SIMULATION IMPACT
  // ======================================

  const simulationImpact =
    employmentImprovement >= 15
      ? "HIGH"
      : employmentImprovement >= 5
      ? "MEDIUM"
      : "LOW";

  // ======================================
  // STEP 19.3.3 - CRITICAL SKILL DETECTION
  // ======================================

  const criticalSkill = Object.entries(targetSkills)
    .map(([skill, requiredScore]) => {
      const currentScore =
        trainee.skills[skill] || 0;

      return {
        skill,
        requiredScore,
        currentScore,
        gap: Math.max(
          0,
          requiredScore - currentScore
        ),
      };
    })
    .sort((a, b) => b.gap - a.gap)[0];

  let riskLevel = "LOW";

  if (riskScore >= 60) {
    riskLevel = "HIGH";
  } else if (riskScore >= 35) {
    riskLevel = "MEDIUM";
  }

  const riskFactors = [
    {
      name: "Skill Gaps",
      score: skillGapRisk,
      description:
        skillGap.length > 0
          ? `${skillGap.length} critical skill gaps detected`
          : "No critical skill gaps detected",
    },
    {
      name: "Career Readiness",
      score: readinessRisk,
      description: `Current readiness score is ${trainee.readiness}%`,
    },
    {
      name: "Practical Experience",
      score: experienceRisk,
      description:
        trainee.readiness < 70
          ? "Needs more practical project experience"
          : "Good practical readiness indicators",
    },
    {
      name: "Market Alignment",
      score: marketRisk,
      description: `Based on alignment with ${selectedJob} requirements`,
    },
  ];

  // ======================================
  // STEP 18.3 - INTERVENTION SIMULATOR
  // ======================================

  const interventions = [
    {
      id: "skill",
      title: "Targeted Skill Sprint",
      description:
        "Intensive training focused on critical missing skills.",
      improvement: 14,
      cost: 5000,
    },
    {
      id: "internship",
      title: "Industry Internship",
      description:
        "Practical work experience with an employer.",
      improvement: 22,
      cost: 10000,
    },
    {
      id: "interview",
      title: "Interview Preparation",
      description:
        "Mock interviews and communication training.",
      improvement: 10,
      cost: 3000,
    },
    {
      id: "mentorship",
      title: "Career Mentorship",
      description:
        "Personalized career guidance and job support.",
      improvement: 8,
      cost: 2000,
    },
  ];

  const [
    selectedInterventions,
    setSelectedInterventions,
  ] = useState([]);

  const toggleIntervention = (
    intervention
  ) => {
    setSelectedInterventions((previous) => {
      const alreadySelected = previous.find(
        (item) =>
          item.id === intervention.id
      );

      if (alreadySelected) {
        return previous.filter(
          (item) =>
            item.id !== intervention.id
        );
      }

      return [
        ...previous,
        intervention,
      ];
    });
  };

  const totalImprovement =
    selectedInterventions.reduce(
      (total, intervention) =>
        total + intervention.improvement,
      0
    );

  const totalInterventionCost =
    selectedInterventions.reduce(
      (total, intervention) =>
        total + intervention.cost,
      0
    );

  const interventionEmploymentProbability =
    Math.min(
      95,
      employmentProbability +
        totalImprovement
    );

  const probabilityIncrease =
    interventionEmploymentProbability -
    employmentProbability;

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <main className="flex-1 p-8 overflow-auto">

        <button
          onClick={() => navigate("/trainees")}
          className="flex items-center gap-2 text-slate-500 hover:text-blue-600 mb-6 transition"
        >
          <ArrowLeft size={20} />
          Back to Trainees
        </button>

        {/* TARGET JOB SELECTOR */}

        <div className="bg-white border border-slate-200 rounded-2xl p-5 mb-6 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-slate-900">
                🎯 Target Career Path
              </p>

              <p className="text-sm text-slate-500 mt-1">
                Compare this trainee against job-specific
                skill requirements.
              </p>
            </div>

            <select
              value={selectedJob}
              onChange={(e) =>
                setSelectedJob(e.target.value)
              }
              className="border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500 bg-white font-medium text-slate-700"
            >
              {Object.keys(jobRequirements).map(
                (job) => (
                  <option
                    key={job}
                    value={job}
                  >
                    {job}
                  </option>
                )
              )}
            </select>
          </div>
        </div>

        {/* HEADER */}

        <div className="flex justify-between items-start mb-8">
          <div>
            <p className="text-sm font-semibold text-blue-600">
              LIVING SKILL PASSPORT
            </p>

            <h1 className="text-3xl font-bold text-slate-900 mt-2">
              {trainee.name}
            </h1>

            <p className="text-slate-500 mt-2">
              {trainee.course} • {trainee.district}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl px-6 py-4 shadow-sm">
            <p className="text-sm text-slate-500">
              Career Readiness
            </p>

            <p className="text-3xl font-bold text-blue-600">
              {trainee.readiness}%
            </p>
          </div>
        </div>

        {/* TOP SECTION */}

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          <div className="xl:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <BrainCircuit className="text-blue-600" />

              <div>
                <h2 className="font-bold text-lg text-slate-900">
                  Verified Skills
                </h2>

                <p className="text-sm text-slate-500">
                  Current competency profile
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {Object.entries(trainee.skills).map(
                ([skill, score]) => (
                  <div key={skill}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-slate-700">
                        {skill}
                      </span>

                      <span className="font-semibold text-slate-900">
                        {score}%
                      </span>
                    </div>

                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600 rounded-full transition-all duration-500"
                        style={{
                          width: `${score}%`,
                        }}
                      />
                    </div>
                  </div>
                )
              )}
            </div>
          </div>

          <div className="bg-slate-950 rounded-2xl p-6 text-white shadow-sm">
            <BriefcaseBusiness
              className="text-blue-400 mb-6"
              size={28}
            />

            <div className="mb-6">
              <p className="text-sm text-slate-400">
                Job Skill Match
              </p>

              <p className="text-3xl font-bold text-emerald-400 mt-1">
                {skillMatchPercentage}%
              </p>
            </div>

            <p className="text-slate-400">
              AI Employment Probability
            </p>

            <h2 className="text-5xl font-bold mt-3">
              {employmentProbability}%
            </h2>

            <div className="mt-6 h-3 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full transition-all duration-500"
                style={{
                  width: `${employmentProbability}%`,
                }}
              />
            </div>

            <p className="text-sm text-slate-400 mt-6">
              Based on career readiness and skill
              compatibility with the selected target job.
            </p>
          </div>
        </div>

        {/* SKILL GAP + INTERVENTION */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <Target className="text-red-500" />

              <div>
                <h2 className="font-bold text-lg text-slate-900">
                  AI Skill Gap Radar
                </h2>

                <p className="text-sm text-slate-500">
                  Comparing skills against {selectedJob} requirements
                </p>
              </div>
            </div>

            {skillGap.length > 0 ? (
              <div className="space-y-3">
                {skillGap.map(
                  ([skill, requiredScore]) => (
                    <div
                      key={skill}
                      className="flex justify-between items-center p-4 bg-red-50 border border-red-100 rounded-xl"
                    >
                      <div>
                        <p className="font-semibold text-red-700">
                          {skill}
                        </p>

                        <p className="text-sm text-red-500 mt-1">
                          Current: {trainee.skills[skill] || 0}% •
                          Required: {requiredScore}%
                        </p>
                      </div>

                      <AlertTriangle className="text-red-500" />
                    </div>
                  )
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3 p-5 bg-emerald-50 rounded-xl text-emerald-700">
                <CheckCircle2 />

                <span>
                  No significant skill gaps detected.
                </span>
              </div>
            )}
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="text-emerald-600" />

              <div>
                <h2 className="font-bold text-lg text-slate-900">
                  AI Recommended Intervention
                </h2>

                <p className="text-sm text-slate-500">
                  Fastest path to improve employability
                </p>
              </div>
            </div>
            

            <div className="space-y-4">
              {skillGap.length > 0 ? (
                <>
                  <div className="p-4 bg-blue-50 rounded-xl">
                    <p className="font-semibold text-blue-800">
                      1. Targeted Skill Sprint
                    </p>

                    <p className="text-sm text-blue-600 mt-1">
                      Focus on{" "}
                      {skillGap
                        .map(([skill]) => skill)
                        .join(", ")}{" "}
                      through practical projects.
                    </p>
                  </div>

                  <div className="p-4 bg-violet-50 rounded-xl">
                    <p className="font-semibold text-violet-800">
                      2. Build Portfolio Project
                    </p>

                    <p className="text-sm text-violet-600 mt-1">
                      Complete one industry-style project
                      demonstrating the missing skills required
                      for {selectedJob}.
                    </p>
                  </div>

                  <div className="p-4 bg-emerald-50 rounded-xl">
                    <p className="font-semibold text-emerald-800">
                      3. Expected Outcome
                    </p>

                    <p className="text-sm text-emerald-600 mt-1">
                      Career readiness could improve from{" "}
                      {trainee.readiness}% to{" "}
                      {Math.min(
                        95,
                        trainee.readiness + 25
                      )}
                      % after completing the recommended
                      intervention.
                    </p>
                  </div>
                </>
              ) : (
                <div className="p-5 bg-emerald-50 rounded-xl text-emerald-700 flex items-center gap-3">
                  <CheckCircle2 />

                  <div>
                    <p className="font-semibold">
                      Job Ready
                    </p>

                    <p className="text-sm mt-1">
                      This trainee meets the major skill
                      requirements for {selectedJob}.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ================================= */}
        {/* STEP 19.2.5 - WHAT-IF OUTCOME SIMULATOR */}
        {/* ================================= */}

        <div className="mt-6 bg-gradient-to-br from-slate-950 to-slate-800 rounded-2xl p-6 text-white">

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-500/20 rounded-xl">
                <BrainCircuit className="text-blue-400" />
              </div>

              <div>
                <h2 className="text-xl font-bold">
                  What-If Outcome Simulator
                </h2>

                <p className="text-sm text-slate-400 mt-1">
                  Improve a skill and instantly predict
                  the employment impact.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <select
                value={simulationSkill}
                onChange={(e) => {
                  const skill = e.target.value;

                  setSimulationSkill(skill);
                  setSimulationScore(
                    trainee.skills[skill] || 0
                  );
                }}
                className="bg-slate-800 border border-slate-600 rounded-xl px-4 py-3 text-white outline-none"
              >
                {Object.keys(trainee.skills).map(
                  (skill) => (
                    <option
                      key={skill}
                      value={skill}
                    >
                      {skill}
                    </option>
                  )
                )}
              </select>

              <input
                type="range"
                min="0"
                max="100"
                value={simulationScore}
                onChange={(e) =>
                  setSimulationScore(
                    Number(e.target.value)
                  )
                }
                className="w-full sm:w-40"
              />

              <div className="bg-blue-600 rounded-xl px-4 py-3 font-bold text-center">
                {simulationScore}%
              </div>
            </div>
          </div>

          {/* SIMULATION RESULTS */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">

            <div className="bg-white/10 border border-white/10 rounded-2xl p-5">
              <p className="text-sm text-slate-400">
                Employment Probability
              </p>

              <div className="flex items-end gap-3 mt-3">
                <span className="text-2xl text-slate-400 line-through">
                  {employmentProbability}%
                </span>

                <span className="text-4xl font-bold text-emerald-400">
                  {simulatedEmploymentProbability}%
                </span>
              </div>

              <p className="text-sm text-emerald-400 mt-3">
                {employmentImprovement >= 0 ? "+" : ""}
                {employmentImprovement}% predicted change
              </p>
            </div>

            <div className="bg-white/10 border border-white/10 rounded-2xl p-5">
              <p className="text-sm text-slate-400">
                Employment Risk
              </p>

              <div className="flex items-end gap-3 mt-3">
                <span className="text-2xl text-slate-400 line-through">
                  {riskScore}
                </span>

                <span className="text-4xl font-bold text-blue-400">
                  {simulatedRiskScore}
                </span>
              </div>

              <p className="text-sm text-emerald-400 mt-3">
                {riskImprovement >= 0 ? "-" : "+"}
                {Math.abs(riskImprovement)}
                {" "}points predicted change
              </p>
            </div>

            <div className="bg-white/10 border border-white/10 rounded-2xl p-5">
              <p className="text-sm text-slate-400">
                Job Skill Match
              </p>

              <div className="flex items-end gap-3 mt-3">
                <span className="text-2xl text-slate-400 line-through">
                  {skillMatchPercentage}%
                </span>

                <span className="text-4xl font-bold text-violet-400">
                  {simulatedSkillMatchPercentage}%
                </span>
              </div>

              <p className="text-sm text-violet-300 mt-3">
                Based on {selectedJob} requirements
              </p>
            </div>
          </div>

          {/* AI SIMULATION INSIGHT */}

          <div className="mt-6 bg-blue-500/10 border border-blue-400/20 rounded-xl p-5">
            <p className="text-xs font-semibold text-blue-400">
              AI SIMULATION INSIGHT
            </p>

            <p className="text-sm text-slate-200 mt-2">
              If {trainee.name} improves{" "}

              <span className="font-bold text-white">
                {simulationSkill}
              </span>

              {" "}from{" "}

              <span className="font-bold text-white">
                {trainee.skills[simulationSkill] || 0}%
              </span>

              {" "}to{" "}

              <span className="font-bold text-emerald-400">
                {simulationScore}%
              </span>

              , the model predicts an employment
              probability change of{" "}

              <span className="font-bold text-emerald-400">
                {employmentImprovement >= 0 ? "+" : ""}
                {employmentImprovement}%
              </span>.
            </p>

            {/* STEP 19.3.2 - IMPACT RECOMMENDATION */}

            <div className="mt-4 border-t border-blue-400/20 pt-4">
              {simulationImpact === "HIGH" && (
                <p className="text-sm text-emerald-400">
                  🚀{" "}
                  <span className="font-bold">
                    High-impact intervention:
                  </span>{" "}
                  Improving {simulationSkill} is predicted
                  to significantly improve this trainee's
                  employment outcome.
                </p>
              )}

              {simulationImpact === "MEDIUM" && (
                <p className="text-sm text-yellow-400">
                  💡{" "}
                  <span className="font-bold">
                    Moderate impact:
                  </span>{" "}
                  Improving {simulationSkill} could help,
                  but additional interventions may further
                  improve employment outcomes.
                </p>
              )}

              {simulationImpact === "LOW" && (
                <p className="text-sm text-orange-400">
                  ⚠️{" "}
                  <span className="font-bold">
                    Low impact:
                  </span>{" "}
                  Improving {simulationSkill} alone may not
                  significantly change the employment
                  outcome. Consider focusing on a critical
                  skill gap instead.
                </p>
              )}
            </div>

            {/* STEP 19.3.4 - PRIORITY SKILL RECOMMENDATION */}

            {criticalSkill && criticalSkill.gap > 0 && (
              <div className="mt-5 bg-amber-400/10 border border-amber-400/20 rounded-xl p-5">
                <p className="text-xs font-semibold text-amber-400">
                  🎯 PRIORITY SKILL RECOMMENDATION
                </p>

                <p className="text-sm text-slate-200 mt-2">
                  The most important skill to improve is{" "}

                  <span className="font-bold text-amber-300">
                    {criticalSkill.skill}
                  </span>

                  . Current level:{" "}

                  <span className="font-bold text-white">
                    {criticalSkill.currentScore}%
                  </span>

                  {" "}• Required for {selectedJob}:{" "}

                  <span className="font-bold text-white">
                    {criticalSkill.requiredScore}%
                  </span>

                  {" "}• Skill gap:{" "}

                  <span className="font-bold text-amber-300">
                    {criticalSkill.gap}%
                  </span>
                </p>
              </div>
            )}
          </div>
        </div>

        {/* ================================= */}
        {/* AI RISK EXPLANATION ENGINE */}
        {/* ================================= */}

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">

          <div className="bg-slate-950 rounded-2xl p-6 text-white">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-slate-800 rounded-xl">
                  <ShieldAlert className="text-orange-400" />
                </div>

                <div>
                  <h2 className="text-lg font-bold">
                    Explainable Employment Risk
                  </h2>

                  <p className="text-sm text-slate-400">
                    Why this trainee may struggle to get placed
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-xs text-slate-400">
                  RISK LEVEL
                </p>

                <p
                  className={`font-bold text-lg ${
                    riskLevel === "HIGH"
                      ? "text-red-400"
                      : riskLevel === "MEDIUM"
                      ? "text-orange-400"
                      : "text-emerald-400"
                  }`}
                >
                  {riskLevel}
                </p>
              </div>
            </div>

            <div className="flex items-end gap-3 mb-6">
              <span className="text-5xl font-bold">
                {riskScore}
              </span>

              <span className="text-slate-400 mb-2">
                / 100 risk score
              </span>
            </div>

            <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  riskLevel === "HIGH"
                    ? "bg-red-500"
                    : riskLevel === "MEDIUM"
                    ? "bg-orange-500"
                    : "bg-emerald-500"
                }`}
                style={{
                  width: `${riskScore}%`,
                }}
              />
            </div>

            <p className="text-sm text-slate-400 mt-5">
              This score is generated from skill gaps,
              career readiness, practical experience,
              and market alignment.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-orange-50 rounded-xl">
                <Lightbulb className="text-orange-500" />
              </div>

              <div>
                <h2 className="font-bold text-lg text-slate-900">
                  Why is this trainee at risk?
                </h2>

                <p className="text-sm text-slate-500">
                  AI-generated explanation
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {riskFactors.map((factor) => (
                <div key={factor.name}>
                  <div className="flex justify-between items-center mb-2">
                    <div>
                      <p className="font-semibold text-slate-800">
                        {factor.name}
                      </p>

                      <p className="text-xs text-slate-500 mt-1">
                        {factor.description}
                      </p>
                    </div>

                    <span className="font-bold text-slate-900">
                      {factor.score}%
                    </span>
                  </div>

                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.min(
                          100,
                          factor.score * 2
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ================================= */}
        {/* LONGITUDINAL OUTCOME JOURNEY */}
        {/* ================================= */}

        <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-blue-50 rounded-xl">
              <TrendingUp className="text-blue-600" />
            </div>

            <div>
              <h2 className="font-bold text-lg text-slate-900">
                Longitudinal Outcome Journey
              </h2>

              <p className="text-sm text-slate-500">
                Tracking outcomes beyond training and certification
              </p>
            </div>
          </div>

          <div className="space-y-0">
            {timeline.map((event, index) => {
              const Icon = event.icon;

              const isCompleted =
                event.status === "completed";

              const isRisk =
                event.status === "risk";

              return (
                <div
                  key={index}
                  className="flex gap-5"
                >
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        isCompleted
                          ? "bg-emerald-100 text-emerald-600"
                          : isRisk
                          ? "bg-red-100 text-red-600"
                          : "bg-blue-100 text-blue-600"
                      }`}
                    >
                      <Icon size={20} />
                    </div>

                    {index < timeline.length - 1 && (
                      <div className="w-0.5 flex-1 min-h-12 bg-slate-200" />
                    )}
                  </div>

                  <div className="pb-8 pt-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-semibold text-slate-900">
                        {event.title}
                      </h3>

                      <span className="text-xs px-3 py-1 rounded-full bg-slate-100 text-slate-500">
                        {event.date}
                      </span>
                    </div>

                    <p className="text-sm text-slate-500 mt-2">
                      {event.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================================= */}
        {/* STEP 18.3 - INTERVENTION SIMULATOR */}
        {/* ================================= */}

        <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-violet-50 rounded-xl">
              <TrendingUp className="text-violet-600" />
            </div>

            <div>
              <h2 className="font-bold text-lg text-slate-900">
                AI What-If Intervention Simulator
              </h2>

              <p className="text-sm text-slate-500">
                Select interventions and simulate their
                predicted employment impact.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {interventions.map((intervention) => {
              const isSelected =
                selectedInterventions.some(
                  (item) =>
                    item.id === intervention.id
                );

              return (
                <button
                  key={intervention.id}
                  onClick={() =>
                    toggleIntervention(intervention)
                  }
                  className={`text-left border rounded-2xl p-5 transition ${
                    isSelected
                      ? "border-violet-500 bg-violet-50"
                      : "border-slate-200 hover:border-violet-300"
                  }`}
                >
                  <h3 className="font-bold text-slate-900">
                    {intervention.title}
                  </h3>

                  <p className="text-sm text-slate-500 mt-2">
                    {intervention.description}
                  </p>

                  <div className="mt-4 flex justify-between text-sm">
                    <span className="text-emerald-600 font-semibold">
                      +{intervention.improvement}% impact
                    </span>

                    <span className="text-slate-500">
                      ₹{intervention.cost.toLocaleString()}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
            <div className="bg-slate-50 rounded-2xl p-5">
              <p className="text-sm text-slate-500">
                Current Probability
              </p>

              <p className="text-3xl font-bold text-slate-900 mt-2">
                {employmentProbability}%
              </p>
            </div>

            <div className="bg-emerald-50 rounded-2xl p-5">
              <p className="text-sm text-emerald-700">
                Predicted Probability
              </p>

              <p className="text-3xl font-bold text-emerald-700 mt-2">
                {interventionEmploymentProbability}%
              </p>

              <p className="text-sm text-emerald-600 mt-2">
                +{probabilityIncrease}% improvement
              </p>
            </div>

            <div className="bg-violet-50 rounded-2xl p-5">
              <p className="text-sm text-violet-700">
                Intervention Cost
              </p>

              <p className="text-3xl font-bold text-violet-700 mt-2">
                ₹{totalInterventionCost.toLocaleString()}
              </p>

              <p className="text-sm text-violet-600 mt-2">
                {selectedInterventions.length} selected
              </p>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}

export default SkillPassport;