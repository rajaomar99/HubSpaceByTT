import explorehubspace from "../assets/explorehubspace.jpg"
import findyourfit from "../assets/findyourfit.jpg"
import movein from "../assets/movein.jpg"

const ThreeSteps = () => {
  return (
    <div className="flex flex-col md:flex-row gap-5 flex-wrap justify-center items-center text-[#0D1E56]">

      {/* Step 1 */}
      <div className="card h-90 w-70 md:w-80 lg:w-90 shadow-sm hover:shadow-md active:shadow-md hover:-translate-y-1 transition-transform">
        <figure>
          <img
            src={explorehubspace}
            alt="explorehubspace"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title text-xl">Explore HubSpace</h2>
          <p>
            Visit our centrally located spaces, connect with our team through the contact us form or book your room right away using our website.
          </p>
        </div>
      </div>

      {/* Step 2 */}
      <div className="card h-90 w-70 md:w-80 lg:w-90 shadow-sm hover:shadow-md active:shadow-md hover:-translate-y-1 transition-transform">
        <figure>
          <img
            src={findyourfit}
            alt="findyourfit"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title text-xl">Find Your Fit</h2>
          <p>
            Select from our range of flexible coworking plans to perfectly match your professional needs.
          </p>
        </div>
      </div>

      {/* Step 3 */}
      <div className="card h-90 w-70 md:w-80 lg:w-90 shadow-sm hover:shadow-md active:shadow-md hover:-translate-y-1 transition-transform">
        <figure>
          <img
            src={movein}
            alt="movein"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title text-xl">Move In</h2>
          <p>
            Start working immediately in a fully equipped office with all essentials in place and ready to use.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ThreeSteps;
