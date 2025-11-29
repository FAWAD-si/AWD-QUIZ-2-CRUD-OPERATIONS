import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function About() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  return (
    <section className="bg-gradient-to-b from-blue-50 to-white text-center py-20 px-8 h-">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl font-extrabold text-blue-950 mb-6">About AceIT</h2>

        <p className="text-lg text-gray-700 leading-relaxed mb-10">
          AceIT is a cutting-edge online testing and learning platform built using the MERN stack.
          Our goal is to help students enhance their preparation through interactive MCQ-based
          assessments while providing admins with a seamless way to manage exams and analyze
          performance in real-time.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-10">
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition duration-300">
            <h3 className="text-xl font-semibold text-blue-950 mb-3">For Students</h3>
            <p className="text-gray-600">
              Access a wide range of topic-wise MCQs, track your progress, and
              prepare smarter with instant feedback and performance analytics.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition duration-300">
            <h3 className="text-xl font-semibold text-blue-950 mb-3">For Admins</h3>
            <p className="text-gray-600">
              Create, manage, and monitor online tests with ease. Analyze student results,
              gain insights, and make data-driven improvements effortlessly.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition duration-300">
            <h3 className="text-xl font-semibold text-blue-950 mb-3">Our Mission</h3>
            <p className="text-gray-600">
              To make digital learning efficient, reliable, and engaging — bridging
              the gap between preparation and performance through modern technology.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
