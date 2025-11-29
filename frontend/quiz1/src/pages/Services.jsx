import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Brain, Trophy, BarChart3, Lock, CheckCircle } from "lucide-react";
import ServiceCard from "../components/ServiceCard";

const services = [
  { title: "Smart Quiz Creation", desc: "Admins can create, edit, and manage MCQ-based quizzes with ease.", icon: Brain },
  { title: "Real-Time Leaderboard", desc: "Students can view live rankings and score updates instantly.", icon: Trophy },
  { title: "Performance Analytics", desc: "Get insights into student progress and question-level analysis.", icon: BarChart3 },
  { title: "Secure Role-Based Login", desc: "Separate dashboards for admins and students ensure privacy and security.", icon: Lock },
  { title: "Instant Result Evaluation", desc: "Automatic scoring gives students immediate feedback after test submission.", icon: CheckCircle },
];

export default function Services() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
  }, [navigate]);

  return (
    <section className="py-16 px-8 bg-gradient-to-b from-blue-50 to-white text-center min-h-screen">
      <h2 className="text-4xl md:text-5xl font-extrabold text-blue-950 mb-6">
        Our Services
      </h2>
      <p className="text-gray-600 max-w-2xl mx-auto mb-12 text-base md:text-lg">
        At AceIT, we’re committed to providing cutting-edge solutions that make test preparation smarter, faster, and more effective.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {services.map((s, index) => (
          <ServiceCard key={index} title={s.title} desc={s.desc} Icon={s.icon} />
        ))}
      </div>
    </section>
  );
}
