import { Link } from "react-router-dom"

const PlanDetails = ({ plan, index }) => {
  return (
    <div
      className={`w-full text-[#0D1E56] flex flex-col justify-center items-center gap-5 md:gap-15 
    ${index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"}`}
    >
      {/* Text Section */}
      <div className="flex flex-col gap-4 items-center md:items-start px-4 sm:px-0 max-w-[90%] sm:max-w-[50%] text-center md:text-left">
        <h1 className="text-4xl break-words">{plan.title}</h1>
        <p className="text-lg max-w-120 break-words">{plan.tagline}</p>
        
        <Link to={`/coworkingplans/${plan.id}`}>
          <button className="text-[#0D1E56] border-2 border-[#0D1E56] rounded-lg text-xs md:text-sm py-2 px-2 hover:bg-[#13D37E] hover:border-[#13D37E]
          hover:text-white active:bg-[#13D37E] active:border-[#13D37E] active:text-white cursor-pointer transition-all duration-200 ease-in w-max">View {plan.title}
          </button>
        </Link>

      </div>

      {/* Image Section */}
      <div className="w-full sm:w-110 md:w-120 rounded-2xl overflow-hidden">
        <img
          src={plan.image}
          alt={plan.title}
          className="w-full h-auto object-cover"
        />
      </div>
    </div>
  );
};

export default PlanDetails;
