import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: parseInt(process.env.MAIL_PORT),
  secure: process.env.MAIL_PORT === '465', 
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASSWORD,
  },
});

export const sendMail = async ({ to, subject, html }) => {
  const info = await transporter.sendMail({
    from: `"Job Portal" <${process.env.MAIL_USER}>`,
    to,
    subject,
    html,
  });

  console.log(`[Mailer] Email sent to ${to}: ${info.messageId}`);
  return info;
};