import sgMail from "@sendgrid/mail"
import dotenv from 'dotenv';
dotenv.config();

// Use SendGrid key from environment variables.
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export const sendEmail = async ({ to, subject, text, html }) => {
  // Keep a small wrapper to standardize email payloads.
  const msg = {
    to,
    from: process.env.ADMIN_EMAIL,
    subject,
    text,
    html,
  };

  try {
    console.log('Sending email to:', to);
    await sgMail.send(msg);
    console.log('Email sent');
  } catch (err) {
    console.error('SendGrid Error:', err.response?.body || err);
    throw err;
  }
};
