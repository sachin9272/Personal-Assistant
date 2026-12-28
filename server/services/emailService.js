import nodemailer from "nodemailer";

let transporter = null;

export const getTransporter = () => {
  if (transporter) return transporter;

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (user && pass) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user,
        pass,
      },
    });
    console.log(`✉️ Gmail SMTP Transporter initialized for: ${user}`);
  } else {
    // Development / Simulator transporter
    transporter = {
      sendMail: async (mailOptions) => {
        console.log("------------------------------------------");
        console.log(`✉️ [EMAIL SIMULATED DISPATCH]`);
        console.log(`To: ${mailOptions.to}`);
        console.log(`Subject: ${mailOptions.subject}`);
        console.log(`Snippet: ${mailOptions.text?.slice(0, 100)}...`);
        console.log(`(Configure GMAIL_USER & GMAIL_APP_PASSWORD in server/.env for live SMTP delivery)`);
        console.log("------------------------------------------");
        return { messageId: `simulated-${Date.now()}`, simulated: true };
      },
    };
  }

  return transporter;
};

export const sendLiveEmail = async ({ to, subject, body }) => {
  const mailer = getTransporter();
  const fromAddress = process.env.GMAIL_USER || "outreach@antigravity.pa";

  const mailOptions = {
    from: `"Engineering Candidate" <${fromAddress}>`,
    to,
    subject,
    text: body,
    html: `<div style="font-family: sans-serif; line-height: 1.6; color: #1e293b; white-space: pre-line;">${body}</div>`,
  };

  return await mailer.sendMail(mailOptions);
};
