import { useState } from "react";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";
import { IoMenu } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";

const Navbar = () => {
  const [hamburgerButtonOpen, setHamburgerButtonOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Coworking Plans", href: "/coworkingplans" },
    { label: "Booking", href: "/booking" },
    { label: "About", href: "/about" }
  ];

  const toggleNavbar = () => {
    setHamburgerButtonOpen(!hamburgerButtonOpen);
  };

  return (
    <nav className="z-50 sticky py-2 backdrop-blur-lg bg-white text-[#0D1E56] w-full top-0 left-0">
      <div className="w-[90vw] md:w-[80vw] mx-auto flex justify-between items-center py-1">

        {/* Logo and nav */}
        <div className="flex justify-center items-center gap-8">

          <img className="h-15" src={logo} alt="logo" />

          {/* Desktop Nav */}
          <ul className="hidden lg:flex gap-8">
            {navItems.map((item, index) => (
              <li
                key={index}
                className="text-[1.1rem] hover:-translate-y-1 active:-translate-y-1 hover:underline active:underline underline-offset-5 decoration-[#13D37E] decoration-2 transition-transform duration-300 ease-in-out"
              >
                <Link to={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Desktop Contact */}
        <div className="hidden lg:flex justify-center space-x-12 items-center">
          <Link to="/contactus">
            <button className="text-[#0D1E56] border-2 border-[#0D1E56] rounded-lg cursor-pointer py-2 px-3 text-lg hover:text-white hover:bg-[#13D37E] hover:border-[#13D37E] active:text-white active:bg-[#13D37E] active:border-[#13D37E] transition-all duration-200 ease-in">
              Contact Us
            </button>
          </Link>
        </div>

        {/* Hamburger Menu */}
        <div className="lg:hidden z-9999">
          <button onClick={toggleNavbar}>
            {hamburgerButtonOpen ? <RxCross2 color="white" className="size-8"/> : <IoMenu className="size-8"/>}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <div
        className={`lg:hidden fixed left-0 right-0 top-0 py-10 bg-[#0D1E56] text-white text-center transition-all duration-300 ease-in-out z-50 ${
          hamburgerButtonOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col gap-6 py-6">
          {navItems.map((item, index) => (
            <li key={index} className="text-lg font-semibold active:-translate-y-1 active:underline underline-offset-5 decoration-[#13D37E] decoration-2 transition-transform duration-300 ease-in-out">
              <Link to={item.href} onClick={toggleNavbar}>
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/contactus" onClick={toggleNavbar}>
              <button className="text-white border-2 border-white rounded-lg py-2 px-4 text-base hover:bg-[#13D37E] hover:border-[#13D37E] active:bg-[#13D37E] active:border-[#13D37E] transition-all duration-200 ease-in">
                Contact Us
              </button>
            </Link>
          </li>
        </ul>
      </div>

    </nav>
  );
};

export default Navbar;
