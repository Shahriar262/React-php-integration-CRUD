import { Link } from "react-router";
import {
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiMail,
  FiPhone,
  FiMapPin,
} from "react-icons/fi";

function Footer() {
  return (
    <footer id="footer" className="bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-8">
        {/* Footer Main Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 sm:gap-9 lg:gap-10 py-8 sm:py-10 lg:py-12">
          {/* Brand */}
          <div>
            <Link to="/" className="text-xl sm:text-2xl font-bold text-white">
              Product<span className="text-blue-500">Zone</span>
            </Link>

            <p className="text-xs sm:text-sm text-gray-300 leading-5 sm:leading-6 mt-3 sm:mt-4 max-w-xs">
              Your trusted destination for quality products. Explore
              the latest gadgets and accessories at great prices.
            </p>

            <div className="flex items-center gap-4 mt-4 sm:mt-5">
              <a
                href="#"
                aria-label="Facebook"
                className="hover:text-blue-500 transition"
              >
                <FiFacebook className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="hover:text-blue-500 transition"
              >
                <FiInstagram className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>

              <a
                href="#"
                aria-label="Twitter"
                className="hover:text-blue-500 transition"
              >
                <FiTwitter className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-5">
              Quick Links
            </h3>

            <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm">
              <li>
                <Link to="/" className="hover:text-blue-500 transition">
                  Home
                </Link>
              </li>

              <li>
                <a href="/#products" className="hover:text-blue-500 transition">
                  Products
                </a>
              </li>

              <li>
                <a
                  href="/#categories"
                  className="hover:text-blue-500 transition"
                >
                  Categories
                </a>
              </li>

              <li>
                <a href="/#footer" className="hover:text-blue-500 transition">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-5">
              Customer Support
            </h3>

            <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm">
              <li>
                <a href="#" className="hover:text-blue-500 transition">
                  Contact Us
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-blue-500 transition">
                  FAQ
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-blue-500 transition">
                  Privacy Policy
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-blue-500 transition">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-5">
              Get In Touch
            </h3>

            <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm">
              <li className="flex items-start gap-2 sm:gap-3">
                <FiMapPin className="text-blue-500 mt-0.5 shrink-0 w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                <span>Dhaka, Bangladesh</span>
              </li>

              <li className="flex items-center gap-2 sm:gap-3">
                <FiPhone className="text-blue-500 shrink-0 w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                <span>+880 1234-567890</span>
              </li>

              <li className="flex items-center gap-2 sm:gap-3">
                <FiMail className="text-blue-500 shrink-0 w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                <span className="break-all">support@productzone.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 py-4 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3 text-center sm:text-left">
          <p className="text-[11px] sm:text-xs lg:text-sm text-gray-400">
            © {new Date().getFullYear()} ProductZone. All rights reserved.
          </p>

          <p className="text-[11px] sm:text-xs lg:text-sm text-gray-400">
            Designed with care for a better shopping experience.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
