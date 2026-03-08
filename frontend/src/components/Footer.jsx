import logo1 from "../assets/logo1.png"
import { Link } from "react-router-dom"

const Footer = () => {
  return (
    <footer className="bg-[#0D1E56]">
      <div className="w-full max-w-7xl mx-auto p-4 md:py-8">
        <div className="sm:flex sm:items-center sm:justify-between">

          <div
            className="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse"
          >
            <img
              src={logo1}
              className="h-8"
              alt="HubSpaceByTT Logo"
            />
            <span className="self-center text-xl text-gray-200 font-semibold whitespace-nowrap">
              HubSpaceByTT
            </span>
          </div>

          <ul className="flex flex-wrap items-center mb-6 text-sm font-medium text-gray-200 sm:mb-0">
            <li>
              <Link to="/coworkingplans" className="hover:underline active:underline me-4 md:me-6">
                Coworking Plans
              </Link>
            </li>
            <li>
              <Link to="/booking" className="hover:underline active:underline me-4 md:me-6">
                Booking
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:underline active:underline me-4 md:me-6">
                About
              </Link>
            </li>
            <li>
              <Link to="/contactus" className="hover:underline active:underline">
                Contact Us
              </Link>
            </li>
          </ul>

        </div>
        <hr className="my-6 border-gray-700 sm:mx-aut lg:my-8" />
        <span className="block text-sm text-gray-200 text-center">
          © {new Date().getFullYear()} HubSpaceByTT™. All Rights Reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
