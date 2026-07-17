import { Link } from "react-router-dom";
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Logo & Description */}
          <div>
            <h2 className="text-3xl font-bold text-blue-500">
              JobNest
            </h2>

            <p className="mt-4 text-gray-300 leading-7">
              Find your dream job and build your career with
              JobNest. Explore thousands of opportunities and
              connect with top companies.
            </p>

            {/* Social Links */}
            <div className="flex gap-5 mt-6 text-2xl">

              <a
                href="https://github.com/Prity-CSE"
                target="_blank"
                rel="noreferrer"
                className="text-gray-300 hover:text-blue-500 transition duration-300"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/prima-sultana-prity-70780b32a/"
                target="_blank"
                rel="noreferrer"
                className="text-gray-300 hover:text-blue-500 transition duration-300"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://www.facebook.com/shopnomoyee.prity"
                target="_blank"
                rel="noreferrer"
                className="text-gray-300 hover:text-blue-500 transition duration-300"
              >
                <FaFacebook />
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-2xl font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>
                <Link
                  to="/"
                  className="hover:text-blue-500 transition"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/jobs"
                  className="hover:text-blue-500 transition"
                >
                  Jobs
                </Link>
              </li>

              <li>
                <a
                  href="#categories"
                  className="hover:text-blue-500 transition"
                >
                  Categories
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="hover:text-blue-500 transition"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-2xl font-semibold mb-5">
              Contact
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>📍 Chattogram, Bangladesh</li>
              <li>📧 pritychy012@gmail.com</li>
              <li>📞 +880 1860938014</li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-slate-700 mt-10 pt-6 text-center text-gray-400">
          © 2026 JobNest. Built with ❤️ by Prima Sultana Prity.
        </div>
      </div>
    </footer>
  );
};

export default Footer;