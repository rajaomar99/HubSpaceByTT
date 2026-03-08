import office from "../assets/office.jpg";
import room from "../assets/room.jpg";
import Services from "../components/Services";
import Amenities from "../components/Amenities";
import FAQs from "../components/FAQs";
import { Link } from "react-router-dom";
import ThreeSteps from "../components/ThreeSteps.jsx";
import ContactUsForm from "../components/ContactUsForm.jsx"

const HomePage = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="w-[80vw] mx-auto text-[#0D1E56] flex flex-col lg:flex-row gap-10 lg:gap-0 items-center justify-between pt-10 lg:pt-15 pb-10 lg:pb-25">
        <div className="flex flex-col gap-5">
          <div className="text-4xl md:text-6xl flex flex-col gap-1">
            <div>
              Welcome To <span className="text-[#13D37E]">HubSpace</span>
            </div>
            <div>
              <span className="text-[#13D37E]">Connect</span> with driven
              individuals
            </div>
            <div>
              <span className="text-[#13D37E]">Collaborate</span> on bold ideas
              and
            </div>
            <div>
              <span className="text-[#13D37E]">Grow</span> towards success
            </div>
          </div>

          <div className="max-w-[700px] text-[1.1rem] pt-5">
            Modern coworking space in Lahore - designed for professionals, freelancers, and startups. 
            Enjoy high-speed internet, sleek workstations, meeting rooms, and a community that fosters networking, collaboration, and growth.
          </div>
        </div>

        <Link to="/booking">
          <button
            className="text-[#0D1E56] border-2 border-[#0D1E56] rounded-lg py-2 px-3 text-lg sm:text-xl hover:bg-[#13D37E] hover:border-[#13D37E]
            hover:text-white active:bg-[#13D37E] active:border-[#13D37E] active:text-white transition-all duration-200 ease-in cursor-pointer"
          >
            Book a Room
          </button>
        </Link>
      </div>

      {/* Find your perfect workspace */}
      <div className="w-[90vw] max-w-[1200px] mx-auto text-[#0D1E56] flex flex-col lg:flex-row items-center justify-center relative md:py-10 gap-10">
        <div className="w-full lg:w-3/5 rounded-2xl overflow-hidden z-0">
          <img
            src={room}
            alt="workspace"
            className="w-full h-full object-cover max-h-[600px]"
          />
        </div>

        <div
          className="w-full lg:w-2/5 bg-[#13D37E] p-8 md:p-10 rounded-2xl text-white flex flex-col justify-center gap-6 opacity-95 z-10
         lg:-ml-20 lg:mr-auto lg:relative"
        >
          <div className="text-3xl md:text-4xl font-bold leading-tight">
            Find your perfect workspace
          </div>
          <div className="text-base md:text-lg">
            Explore our range of plans and find the ideal plan tailored to your needs.
          </div>
          <Link to="/coworkingplans">
            <button className="bg-white text-[#0D1E56] font-semibold px-6 py-2 cursor-pointer rounded-md hover:bg-[#0D1E56]
             hover:text-white active:bg-[#0D1E56] active:text-white transition duration-200 ease-in w-fit">
              Discover
            </button>
          </Link>
        </div>
      </div>

      {/* Services Component */}
      <Services />

      <div className="h-px w-[90vw] mx-auto bg-neutral-700/80"></div>

      {/* Why Choose Us */}
      <div className="text-[#0D1E56] text-center pb-10 pt-10 text-4xl sm:pb-15 sm:text-6xl font-semibold">
        Why Choose Us?
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-center gap-15 lg:gap-25 w-full pb-15">
        <div className="flex flex-col justify-center items-center gap-10">
          <div className="flex items-center gap-2">
            <div className="text-[#13D37E] text-6xl md:text-8xl font-bold">
              150
            </div>
            <div className="text-[#0D1E56] text-2xl font-semibold">
              <div>Seating</div>
              <div>Capacity</div>
            </div>
          </div>

          <div className="text-3xl md:text-5xl text-[#0D1E56] text-center">
            <div>Prime Locations</div>
            <div className="font-bold">- MM ALAM Gulberg -</div>
            <div className="font-bold">- Johar Town -</div>
          </div>
        </div>

        {/* Amenities Component */}
        <Amenities />
      </div>

      {/* Get started in three steps */}
      <div className="w-[80vw] mx-auto py-5 md:py-15 flex flex-col gap-10">
        <div className="text-[#0D1E56] text-center text-4xl">
          Coworking, Simplified: 3 Steps to Get Started
        </div>
        <ThreeSteps />
      </div>

      {/* Trusted Space */}
      <div className="relative h-[80vh]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${office})` }}
        />
        <div className="absolute inset-0 bg-black opacity-70" />

        <div className="absolute inset-0 text-white text-center font-semibold text-[24px] sm:text-5xl lg:text-7xl flex flex-col justify-center items-center">
          <div className="text-[#13D37E]">Trusted & Comfortable Space</div>
          <div>For Creative People</div>
        </div>
      </div>

      {/* FAQs Component */}
      <FAQs />

      {/* Contact Us Form */}
      <div className="w-[80%] sm:w-[70%] md:w-[60%] lg:w-[50%] mx-auto py-10">
        <div className="text-center mb-8">
          <h2 className="text-5xl text-[#0D1E56] font-bold mb-2">Contact Us</h2>
          <p className="text-[#0D1E56] text-lg">
            Our support team will reach out shortly after you fill out the form.
          </p>
        </div>

        <ContactUsForm />
      </div>

    </div>
  );
};

export default HomePage;
