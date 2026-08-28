import { useState } from "react";
import {
  Phone,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  Briefcase,
  MessageSquare,
  Plus,
  X,
  Save,
} from "lucide-react";

import Sidebar from "../components/Sidebar";

function FollowUpManager() {
  const [followUps, setFollowUps] = useState([
    {
      id: 1,
      trainee: "Rahul Kumar",
      reason: "Not placed",
      priority: "High",
      lastContact: "2 days ago",
      action: "React skill bridge programme",
      status: "Pending",
    },
    {
      id: 2,
      trainee: "Ananya Sharma",
      reason: "Interview readiness",
      priority: "Medium",
      lastContact: "5 days ago",
      action: "Schedule mock interview",
      status: "In Progress",
    },
    {
      id: 3,
      trainee: "Arjun Patel",
      reason: "Apprenticeship follow-up",
      priority: "Medium",
      lastContact: "12 days ago",
      action: "Contact apprenticeship employer",
      status: "Pending",
    },
  ]);

  const [showModal, setShowModal] = useState(false);

  const [newFollowUp, setNewFollowUp] = useState({
    trainee: "",
    reason: "",
    priority: "Medium",
    action: "",
  });

  const markCompleted = (id) => {
    setFollowUps(
      followUps.map((item) =>
        item.id === id
          ? {
              ...item,
              status: "Completed",
              lastContact: "Just now",
            }
          : item
      )
    );
  };

  const addFollowUp = () => {
    if (
      !newFollowUp.trainee ||
      !newFollowUp.reason ||
      !newFollowUp.action
    ) {
      return;
    }

    const followUp = {
      id: Date.now(),
      trainee: newFollowUp.trainee,
      reason: newFollowUp.reason,
      priority: newFollowUp.priority,
      action: newFollowUp.action,
      lastContact: "Not contacted yet",
      status: "Pending",
    };

    setFollowUps([followUp, ...followUps]);

    setNewFollowUp({
      trainee: "",
      reason: "",
      priority: "Medium",
      action: "",
    });

    setShowModal(false);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <main className="flex-1 p-8 overflow-auto">
        {/* HEADER */}

        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-blue-600 mb-2">
              OUTCOME FOLLOW-UP ENGINE
            </p>

            <h1 className="text-3xl font-bold text-slate-900">
              Follow-up & Intervention Manager
            </h1>

            <p className="text-slate-500 mt-2">
              Convert AI outcome insights into targeted actions.
            </p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold transition"
          >
            <Plus size={20} />
            Create Follow-up
          </button>
        </div>

        {/* SUMMARY */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          <SummaryCard
            title="Pending Follow-ups"
            value={followUps.filter(
              (item) => item.status === "Pending"
            ).length}
            icon={Phone}
            color="text-orange-600 bg-orange-100"
          />

          <SummaryCard
            title="In Progress"
            value={followUps.filter(
              (item) => item.status === "In Progress"
            ).length}
            icon={MessageSquare}
            color="text-blue-600 bg-blue-100"
          />

          <SummaryCard
            title="Completed"
            value={followUps.filter(
              (item) => item.status === "Completed"
            ).length}
            icon={CheckCircle2}
            color="text-emerald-600 bg-emerald-100"
          />
        </div>

        {/* FOLLOW-UP LIST */}

        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm">
          <div className="p-6 border-b border-slate-200">
            <h2 className="font-bold text-lg text-slate-900">
              Priority Intervention Queue
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Trainees requiring assisted follow-up.
            </p>
          </div>

          <div className="divide-y divide-slate-100">
            {followUps.map((item) => (
              <div
                key={item.id}
                className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`p-3 rounded-xl ${
                      item.priority === "High"
                        ? "bg-red-100 text-red-600"
                        : "bg-orange-100 text-orange-600"
                    }`}
                  >
                    {item.priority === "High" ? (
                      <AlertTriangle size={22} />
                    ) : (
                      <Briefcase size={22} />
                    )}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-bold text-slate-900">
                        {item.trainee}
                      </h3>

                      <span
                        className={`text-xs px-3 py-1 rounded-full ${
                          item.priority === "High"
                            ? "bg-red-100 text-red-600"
                            : "bg-orange-100 text-orange-600"
                        }`}
                      >
                        {item.priority} Priority
                      </span>

                      <span
                        className={`text-xs px-3 py-1 rounded-full ${
                          item.status === "Completed"
                            ? "bg-emerald-100 text-emerald-600"
                            : item.status === "In Progress"
                            ? "bg-blue-100 text-blue-600"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>

                    <p className="text-sm text-slate-500 mt-2">
                      <strong>Reason:</strong> {item.reason}
                    </p>

                    <p className="text-sm text-blue-600 mt-1">
                      Recommended: {item.action}
                    </p>

                    <div className="flex items-center gap-2 text-xs text-slate-400 mt-3">
                      <Calendar size={14} />
                      Last contact: {item.lastContact}
                    </div>
                  </div>
                </div>

                {item.status !== "Completed" && (
                  <button
                    onClick={() => markCompleted(item.id)}
                    className="flex items-center justify-center gap-2 border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 px-4 py-2 rounded-xl font-semibold transition"
                  >
                    <CheckCircle2 size={18} />
                    Mark Completed
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CREATE FOLLOW-UP MODAL */}

        {showModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/40 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl">
              <div className="flex items-center justify-between p-6 border-b border-slate-200">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Create Follow-up
                  </h2>

                  <p className="text-sm text-slate-500 mt-1">
                    Add a new intervention or assisted follow-up.
                  </p>
                </div>

                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 hover:bg-slate-100 rounded-lg"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 space-y-5">
                <InputField
                  label="Trainee Name"
                  value={newFollowUp.trainee}
                  onChange={(value) =>
                    setNewFollowUp({
                      ...newFollowUp,
                      trainee: value,
                    })
                  }
                  placeholder="Enter trainee name"
                />

                <InputField
                  label="Reason"
                  value={newFollowUp.reason}
                  onChange={(value) =>
                    setNewFollowUp({
                      ...newFollowUp,
                      reason: value,
                    })
                  }
                  placeholder="Example: Not placed after certification"
                />

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Priority
                  </label>

                  <select
                    value={newFollowUp.priority}
                    onChange={(e) =>
                      setNewFollowUp({
                        ...newFollowUp,
                        priority: e.target.value,
                      })
                    }
                    className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>

                <InputField
                  label="Recommended Action"
                  value={newFollowUp.action}
                  onChange={(value) =>
                    setNewFollowUp({
                      ...newFollowUp,
                      action: value,
                    })
                  }
                  placeholder="Example: Schedule skill bridge programme"
                />
              </div>

              <div className="p-6 border-t border-slate-200 flex justify-end gap-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  onClick={addFollowUp}
                  className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold"
                >
                  <Save size={18} />
                  Save Follow-up
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function SummaryCard({ title, value, icon: Icon, color }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>

          <p className="text-3xl font-bold text-slate-900 mt-2">
            {value}
          </p>
        </div>

        <div className={`p-3 rounded-xl ${color}`}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  );
}

function InputField({
  label,
  value,
  onChange,
  placeholder,
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-2">
        {label}
      </label>

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
      />
    </div>
  );
}

export default FollowUpManager;