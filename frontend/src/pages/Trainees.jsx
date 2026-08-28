import { useState, useEffect } from "react";
import { Plus, Search, UserPlus, X } from "lucide-react";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";

function Trainees() {
  const [showForm, setShowForm] = useState(false);
  const navigate = useNavigate();

  // EXISTING HARDCODED TRAINEES - NOT CHANGED
  const [trainees, setTrainees] = useState([
    {
      id: 1,
      name: "Rahul Kumar",
      course: "Full Stack Development",
      district: "Mysuru",
      status: "At Risk",
      readiness: 42,
    },
    {
      id: 2,
      name: "Ananya Sharma",
      course: "Data Analytics",
      district: "Bengaluru",
      status: "Employed",
      readiness: 88,
    },
    {
      id: 3,
      name: "Arjun Patel",
      course: "Frontend Development",
      district: "Mangaluru",
      status: "Seeking Job",
      readiness: 67,
    },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    course: "",
    district: "",
    skills: "",
  });

  // NEW: loading state while saving
  const [loading, setLoading] = useState(false);

  // NEW: LOAD TRAINEES SAVED IN POSTGRESQL
  useEffect(() => {
    fetchTrainees();
  }, []);

  const fetchTrainees = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/trainees"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch trainees");
      }

      const data = await response.json();

      // Convert PostgreSQL data to your existing frontend format
      const backendTrainees = data.map((trainee) => ({
        id: trainee.id,
        name: trainee.full_name,
        course: trainee.training_course,
        district: trainee.district,
        skills: trainee.skills,
        status: "New",
        readiness: 50,
      }));

      // Keep existing hardcoded trainees and add database trainees
      setTrainees((prevTrainees) => {
        return [...backendTrainees, ...prevTrainees];
      });
    } catch (error) {
      console.error(
        "Error loading trainees from backend:",
        error.message
      );
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // UPDATED: SAVE TO POSTGRESQL
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/trainees",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            full_name: formData.name,
            training_course: formData.course,
            district: formData.district,
            skills: formData.skills,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to save trainee"
        );
      }

      // Add the saved PostgreSQL trainee immediately to frontend
      const newTrainee = {
        id: data.trainee.id,
        name: data.trainee.full_name,
        course: data.trainee.training_course,
        district: data.trainee.district,
        skills: data.trainee.skills,
        status: "New",
        readiness: 50,
      };

      setTrainees((prevTrainees) => [
        newTrainee,
        ...prevTrainees,
      ]);

      // Clear form
      setFormData({
        name: "",
        course: "",
        district: "",
        skills: "",
      });

      // Close popup
      setShowForm(false);

      alert("Trainee saved successfully!");
    } catch (error) {
      console.error(
        "Error saving trainee:",
        error.message
      );

      alert(
        "Failed to save trainee. Make sure backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <main className="flex-1 p-8 overflow-auto">

        <div className="flex justify-between items-start mb-8">
          <div>
            <p className="text-sm text-blue-600 font-semibold mb-2">
              TRAINEE MANAGEMENT
            </p>

            <h1 className="text-3xl font-bold text-slate-900">
              Trainees
            </h1>

            <p className="text-slate-500 mt-2">
              Track trainee journeys and employment readiness.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-medium transition cursor-pointer"
          >
            <Plus size={20} />
            Add Trainee
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 mb-6">
          <div className="flex items-center gap-3">
            <Search className="text-slate-400" size={20} />

            <input
              type="text"
              placeholder="Search trainees..."
              className="outline-none w-full text-slate-700"
            />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">

          <div className="grid grid-cols-5 gap-4 p-5 border-b border-slate-200 text-sm font-semibold text-slate-500">
            <div>Trainee</div>
            <div>Course</div>
            <div>District</div>
            <div>Status</div>
            <div>Career Readiness</div>
          </div>

          {trainees.map((trainee) => (
            <div
              key={trainee.id}
              onClick={() => navigate(`/trainee/${trainee.id}`)}
              className="grid grid-cols-5 gap-4 p-5 border-b border-slate-100 items-center cursor-pointer hover:bg-blue-50 transition"
            >
              <div className="font-semibold text-slate-900">
                {trainee.name}
              </div>

              <div className="text-sm text-slate-600">
                {trainee.course}
              </div>

              <div className="text-sm text-slate-600">
                {trainee.district}
              </div>

              <div>
                <span
                  className={`text-xs px-3 py-1 rounded-full ${
                    trainee.status === "Employed"
                      ? "bg-emerald-100 text-emerald-700"
                      : trainee.status === "At Risk"
                      ? "bg-red-100 text-red-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {trainee.status}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 rounded-full"
                    style={{
                      width: `${trainee.readiness}%`,
                    }}
                  />
                </div>

                <span className="text-sm font-semibold">
                  {trainee.readiness}%
                </span>
              </div>
            </div>
          ))}
        </div>

        {showForm && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

            <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-2xl">

              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Add New Trainee
                  </h2>

                  <p className="text-sm text-slate-500 mt-1">
                    Start building their Skill Passport.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X size={22} />
                </button>
              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  required
                  className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
                />

                <input
                  type="text"
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  placeholder="Training Course"
                  required
                  className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
                />

                <input
                  type="text"
                  name="district"
                  value={formData.district}
                  onChange={handleChange}
                  placeholder="District"
                  required
                  className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
                />

                <textarea
                  name="skills"
                  value={formData.skills}
                  onChange={handleChange}
                  placeholder="Skills: JavaScript, React, HTML, CSS"
                  rows="4"
                  required
                  className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500 resize-none"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 rounded-xl font-semibold transition cursor-pointer flex justify-center items-center gap-2"
                >
                  <UserPlus size={20} />

                  {loading
                    ? "Saving..."
                    : "Create Skill Passport"}
                </button>
              </form>

            </div>
          </div>
        )}

      </main>
    </div>
  );
}

export default Trainees;