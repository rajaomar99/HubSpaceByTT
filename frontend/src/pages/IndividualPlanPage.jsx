import { useParams } from "react-router-dom";
import { coworkingplans } from "../data/coworkingplans.js";
import { commonAmenities, planAmenities } from "../data/planfacilities.js";
import { LuUser } from "react-icons/lu";
import privateoffice6 from "../assets/privateoffice-6.jpeg";
import privateoffice8 from "../assets/privateoffice-8.jpg";
import privateoffice8_2 from "../assets/privateoffice8_2.jpeg";

const IndividualPlanPage = () => {
  const { planid } = useParams();
  const selectedPlan = coworkingplans.find((plan) => plan.id === planid);

  const amenities = [...commonAmenities, ...(planAmenities[planid] || [])];

  return (
    <div className="text-[#0D1E56] py-10">
      <h1 className="text-5xl text-center mb-15">{selectedPlan.title}</h1>

      <div className="w-full flex flex-col justify-center items-center gap-5 lg:gap-15 lg:flex-row">
        {/* Text Section */}
        <div className="flex flex-col gap-6 items-center md:items-start px-4 sm:px-0 max-w-[90%] sm:max-w-[50%] text-center md:text-left">
          {selectedPlan.capacity && (
            <div className="flex justify-center items-center gap-5">
              <LuUser color="#13D37E" className="size-8" />
              <p className="text-2xl max-w-120 break-words">
                {selectedPlan.capacity}
              </p>
            </div>
          )}

          <p className="text-2xl max-w-120 break-words">
            {selectedPlan.tagline}
          </p>
          <p className="text-xl max-w-120 break-words">
            {selectedPlan.description}
          </p>
          <p className="text-xl max-w-120 break-words">
            <span className="text-[#13D37E]">Perfect for: </span>
            {selectedPlan.suitableFor}
          </p>
        </div>

        {/* Image Section */}
        <div className="w-[90%] sm:w-110 md:w-120 lg:w-140 rounded-2xl overflow-hidden">
          <img
            src={selectedPlan.image}
            alt={selectedPlan.title}
            className="w-full h-auto object-cover"
          />
        </div>
      </div>

      {selectedPlan.id === "private-office" && (
        <div className="flex flex-col lg:flex-row w-[90vw] mx-auto items-center justify-center gap-5 py-10"> 
          <img className="w-100 rounded-2xl overflow-hidden" src={privateoffice6} alt="privateoffice6" />
          <img className="w-100 rounded-2xl overflow-hidden" src={privateoffice8} alt="privateoffice8" />
          <img className="w-100 rounded-2xl overflow-hidden" src={privateoffice8_2} alt="privateoffice8_2" />
        </div>
      )}

      {/* Facilities */}
      <div className="mt-16">
        <h2 className="text-3xl font-semibold mb-8 text-center">
          Facilities & Amenities
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto px-4">
          {amenities.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center justify-center text-center bg-white shadow-sm rounded-xl p-5 w-full h-36 transition-transform transform hover:-translate-y-1 hover:shadow-md active:-translate-y-1 active:shadow-md"
              >
                <Icon className="text-[#13D37E] text-3xl mb-3 flex-shrink-0" />
                <span className="text-sm font-medium leading-snug max-w-[8rem]">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default IndividualPlanPage;
