import nodemailer from "nodemailer";

const canSendEmail = () => {
  return Boolean(
    process.env.EMAIL_HOST &&
      process.env.EMAIL_PORT &&
      process.env.EMAIL_USER &&
      process.env.EMAIL_PASS
  );
};

const getTransporter = () => {
  if (!canSendEmail()) {
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT),
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

export const sendEmail = async ({ to, subject, html, text }) => {
  const transporter = getTransporter();
  if (!transporter) {
    return { skipped: true };
  }

  const from = `PJ.Evo Technologies <${process.env.EMAIL_USER}>`;
  await transporter.sendMail({ from, to, subject, html, text });
  return { skipped: false };
};
