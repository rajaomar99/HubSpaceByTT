import contactus from "../assets/contactus.jpg";
import ContactUsForm from "../components/ContactUsForm"

const ContactUsPage = () => {
  return (
    <div className="px-4 py-10 w-[90vw] mx-auto">
      {/* Page Heading */}
      <div className="text-center mb-8">
        <h2 className="text-5xl text-[#0D1E56] font-bold mb-2">Contact Us</h2>
        <p className="text-[#0D1E56] text-lg">
          Our support team will reach out shortly after you fill out the form.
        </p>
      </div>

      {/* Grid layout: form + image */}
      <div className="grid md:grid-cols-2 gap-8 items-center">
        {/* Contact Form */}
        <ContactUsForm />

        {/* Image */}
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img
            src={contactus}
            alt="Contact"
            className="w-full h-full object-cover max-h-[500px]"
          />
        </div>
      </div>
    </div>
  );
};

export default ContactUsPage;
