import { axiosInstance } from "../lib/axios.js"
import { toast } from "react-hot-toast";
import { useState } from "react"

const ContactUsForm = () => {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;

    // Build payload from form inputs.
    const data = {
      firstName: form.firstName.value,
      lastName: form.lastName.value,
      email: form.email.value,
      phone: form.phone.value,
      membershipPlan: form.plan.value,
      moveInDate: form.moveInDate.value,
    };

    try {
      setSubmitting(true);
      await axiosInstance.post("/contactform", data);
      toast.success("Message received successsfully");
      form.reset();
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-4">
        {/* First Name */}
        <div className="form-control w-full">
          <label className="label text-sm font-medium text-[#0D1E56]">
            First Name
          </label>
          <input
            style={{ zIndex: 10, position: "relative" }}
            required
            type="text"
            name="firstName"
            className="input input-bordered w-full bg-white text-[#0D1E56] caret-[#0D1E56] placeholder-[#0D1E56] border-2 border-black"
            placeholder="e.g. John"
          />
        </div>

        {/* Last Name */}
        <div className="form-control w-full">
          <label className="label text-sm font-medium text-[#0D1E56]">
            Last Name
          </label>
          <input
            required
            type="text"
            name="lastName"
            className="input input-bordered w-full bg-white text-[#0D1E56] caret-[#0D1E56] placeholder-[#0D1E56] border-2 border-black"
            placeholder="e.g. Doe"
          />
        </div>

        {/* Email */}
        <div className="form-control w-full">
          <label className="label text-sm font-medium text-[#0D1E56]">
            Email Address
          </label>
          <input
            name="email"
            type="email"
            required
            placeholder="mail@site.com"
            className="input input-bordered w-full bg-white text-[#0D1E56] caret-[#0D1E56] placeholder-[#0D1E56] border-2 border-black"
          />
        </div>

        {/* Phone Number */}
        <div className="form-control w-full">
          <label className="label text-sm font-medium text-[#0D1E56]">
            Phone Number
          </label>
          <input
            name="phone"
            type="tel"
            placeholder="Phone number"
            required
            className="input input-bordered w-full bg-white text-[#0D1E56] caret-[#0D1E56] placeholder-[#0D1E56] border-2 border-black tabular-nums"
          />
        </div>

        {/* Membership Plan */}
        <div className="form-control w-full">
          <label className="label text-sm font-medium text-[#0D1E56]">
            Membership Plan
          </label>
          <select
            name="plan"
            required
            className="select select-bordered w-full bg-white border-2 border-black text-[#0D1E56]"
            defaultValue=""
          >
            <option value="" disabled className="text-[#0D1E56]">
              Pick a plan
            </option>
            <option className="text-[#0D1E56]">Flexible Desk</option>
            <option className="text-[#0D1E56]">Dedicated Desk</option>
            <option className="text-[#0D1E56]">Cabin</option>
            <option className="text-[#0D1E56]">Private Office</option>
            <option className="text-[#0D1E56]">
              Conference & Meeting Room
            </option>
            <option className="text-[#0D1E56]">Studio Room</option>
            <option className="text-[#0D1E56]">Gaming Room</option>
          </select>
        </div>

        {/* Move-In Date */}
        <div className="form-control w-full">
          <label className="label text-sm text-[#0D1E56] font-medium">
            Move-In Date
          </label>
          <input
            name="moveInDate"
            type="date"
            required
            className="input input-bordered w-full bg-white text-[#0D1E56] border-2 border-black"
          />
        </div>
      </div>

      {/* Submit button */}
      <button
        disabled={submitting}
        className="text-xs sm:text-sm border-2 border-[#0D1E56] text-white bg-[#0D1E56] p-1.5 rounded-lg cursor-pointer hover:bg-[#13D37E] hover:text-white
            hover:border-[#13D37E] active:bg-[#13D37E] active:text-white active:border-[#13D37E] transition-all duration-200 ease-in w-full"
      >
        {submitting ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
};

export default ContactUsForm;
