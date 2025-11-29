import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Contact() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  return (
    <section className="bg-gradient-to-b from-blue-50 to-white text-center py-20 px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl font-extrabold text-blue-950 mb-6">Contact Us</h2>

        <p className="text-lg text-gray-700 leading-relaxed mb-10">
          Have questions, feedback, or collaboration ideas? We’d love to hear from you!
          Whether you’re a student, admin, or partner, your input helps us improve and grow.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mt-10">
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition duration-300 flex flex-col justify-center">
            <h3 className="text-xl font-semibold text-blue-950 mb-3">Get in Touch</h3>
            <p className="text-gray-600">
              Reach out to our support team for any platform-related queries, 
              feature requests, or assistance with your account.  
              We respond within 24 hours on working days.
            </p>
            <div className="mt-5 text-gray-700">
              <p><strong>Email:</strong> support@aceit.com</p>
              <p><strong>Phone:</strong> +92 300 1234567</p>
              <p><strong>Location:</strong> Islamabad, Pakistan</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition duration-300">
            <h3 className="text-xl font-semibold text-blue-950 mb-4">Send a Message</h3>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <textarea
                placeholder="Your Message"
                className="w-full border border-gray-300 rounded-lg p-3 h-28 resize-none focus:outline-none focus:ring-2 focus:ring-blue-600"
              ></textarea>
              <button
                type="submit"
                className="w-full bg-blue-950 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
