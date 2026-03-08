import office from "../assets/office.jpg"

const AboutPage = () => {
  return (
    <div className="flex flex-col justify-center items-center w-[85vw] mx-auto gap-3 md:gap-8 text-[#0D1E56] py-10">

      <h1 className="text-5xl font-bold">About Us</h1>

      <div className="flex flex-col justify-center items-center w-full md:w-[75%] text-center text-lg md:text-xl gap-3 md:gap-8">
        <div>Welcome to <span className="text-[#13D37E]">Hubspace</span> – Where Ideas Take Root and Businesses Grow.</div>
        <div>We are the vibrant coworking arm of <span className="text-[#13D37E]">Talent Trellis</span>, designed to fuel creativity, collaboration, and growth.</div>
        <div>We believe that great work happens when passionate people come together in the right environment. That is why we have built more than just office space – we have created a community. Whether you're a startup founder, freelancer, remote team, or creative professional, Hubspace offers the resources, flexibility, and atmosphere to help you thrive.</div>
        <div>With two branches designed for accessibility and inspiration, Hubspace offers modern workspaces, meeting rooms, high-speed internet, and networking opportunities – all backed by Talent Trellis’s commitment to professional development and innovation.</div>
        <div>Join a space that is as ambitious as you are.</div>
        <div>Work smart. Collaborate freely. Grow together.</div>
      </div>

      <div className="flex gap-5 justify-center items-center">
        <img src={office} alt="img" className="h-full rounded-2xl" />
      </div>
    </div>
  )
}

export default AboutPage
