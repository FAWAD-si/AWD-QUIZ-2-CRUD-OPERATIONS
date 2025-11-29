import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className=" bg-blue-950 text-white ">
      <div className="container mx-auto py-10 px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-center md:text-left">
        <div>
          <h3 className="text-xl font-bold mb-3">AceIT</h3>
          <p className="text-sm text-blue-100">
            Empowering students to prepare smarter for their entry tests through
            interactive and adaptive MCQ-based learning.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-blue-100">
            <li><a href="/" className="hover:text-white transition">Home</a></li>
            <li><a href="/services" className="hover:text-white transition">Services</a></li>
            <li><a href="/about" className="hover:text-white transition">About</a></li>
            <li><a href="/contact" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
          <div className="flex justify-center md:justify-start space-x-4">
            <a href="#" className="hover:text-blue-200"><Facebook /></a>
            <a href="#" className="hover:text-blue-200"><Twitter /></a>
            <a href="#" className="hover:text-blue-200"><Instagram /></a>
            <a href="#" className="hover:text-blue-200"><Linkedin /></a>
          </div>
        </div>
      </div>

      <div className="bg-blue-950 py-4 text-center text-sm text-blue-200">
        &copy; {new Date().getFullYear()} AceIT. All rights reserved.
      </div>
    </footer>
  );
}
