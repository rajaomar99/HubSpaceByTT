import { sendEmail } from "../lib/sendEmail.js";
import { formatDateFunc } from "../lib/dateTimeFuncs.js";

export const sendContactMail = async (req, res) => {
  const { firstName, lastName, email, phone, membershipPlan, moveInDate } = req.body;

  const htmlContent = `
  <h2>New Contact Form Submission</h2>
  <p><strong>First Name:</strong> ${firstName}</p>
  <p><strong>Last Name:</strong> ${lastName}</p>
  <p><strong>Email:</strong> ${email}</p>
  <p><strong>Phone:</strong> ${phone}</p>
  <p><strong>Membership Plan:</strong> ${membershipPlan}</p>
  <p><strong>Move-in Date:</strong> ${formatDateFunc(moveInDate)}</p>
`;

  try {
    // Notify admin and send an acknowledgment to the user.

    await sendEmail({
      to: process.env.ADMIN_EMAIL,
      subject: `New Contact form received from ${firstName}`,
      text: `New Contact Form Submission. First Name: ${firstName}, Last Name: ${lastName}, Email: ${email} 
      Phone: ${phone} MembershipPlan: ${membershipPlan} MoveInDate: ${moveInDate}`,
      html: htmlContent,
    });

    await sendEmail({
      to: email,
      subject: `Thankyou for contacting HUBSPACEBYTT`,
      text: `Hi ${firstName}, Thanks for contacting us. We'll get back to you soon.`,
      html: `<p>Hi ${firstName}, Thanks for contacting us. We'll get back to you soon.</p>`,
    });

    res.json({ message: "Contact form submitted." });
  } catch (err) {
    console.error('SendGrid Error:', err.response?.body || err);
    res.status(500).json({ message: "Failed to send email." });
  }
}
