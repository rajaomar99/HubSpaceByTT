import PlanDetails from "../components/PlanDetails.jsx"
import { coworkingplans } from "../data/coworkingplans.js"

const CoworkingPlansPage = () => {
  return (
    <div className="w-[90vw] mx-auto py-10 text-[#0D1E56] flex flex-col items-center">

      <div className="text-center mb-12 flex flex-col justify-center items-center md:w-[75%]">
        <h2 className="text-5xl font-bold mb-3">Coworking Plans</h2>
        <p className="text-lg md:text-xl">
          Discover flexible coworking plans designed to suit every need - from solo freelancers to growing teams. 
        Choose the perfect workspace, enjoy high-speed internet, and access meeting rooms, gaming zones, and more. 
        Connect, Collaborate and Grow - all under one roof.
        </p>
      </div>

      <div className="w-full flex flex-col items-center gap-20">
        {coworkingplans.map((plan, index) => (
          <PlanDetails key={index} plan={plan} index={index} />
        ))}
      </div>

    </div>
  )
}

export default CoworkingPlansPage
