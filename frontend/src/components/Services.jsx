import { services } from "../data/services.js"
import ServiceCard from "../components/ServiceCard.jsx"
import hall from "../assets/hall.jpg"
import { Link } from "react-router-dom"

const Services = () => {
  return (
    <div className="py-14">
      <div className="flex justify-between items-center w-[80vw] mx-auto">
        <div className="text-3xl text-[#0D1E56]">Coworking Plans</div>
        <Link to="/coworkingplans">
          <button className="text-xs sm:text-sm border-2 text-[#0D1E56] p-1.5 rounded-lg cursor-pointer hover:bg-[#13D37E] hover:text-white
            hover:border-[#13D37E] active:bg-[#13D37E] active:text-white active:border-[#13D37E] transition-all duration-200 ease-in">View All Plans
          </button>
        </Link>
      </div>

      <div className="flex flex-col items-center justify-center gap-8 pt-7 sm:gap-14 lg:flex-row">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 place-items-center">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>

        <img src={hall} alt="pic" className="w-80 rounded-2xl sm:w-100 md:w-110 xl:w-130" />
      </div>
    </div>
  )
}

export default Services
