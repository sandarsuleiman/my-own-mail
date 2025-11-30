import nodemailer from "nodemailer";

export const config = { api: { bodyParser: true } };

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });

  const { name, ser, us, emails = [], workerEmail } = req.body;

  const all = [...emails];
  if (workerEmail) all.push(workerEmail);

  const transporter = nodemailer.createTransporter({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: "mehtabalii67890@gmail.com",
      pass: "ukjg ysyu ping bpvx"   // ← yahan apna 16-digit app password daal dena
    },
  });

  try {
    await transporter.sendMail({
      from: "Form <mehtabalii67890@gmail.com>",
      to: all,
      subject: `New Form – ${name}`,
      html: `<h3>New Submission</h3>
             <p><b>Name:</b> ${name}</p>
             <p><b>Service:</b> ${ser}</p>
             <p><b>Use:</b> ${us}</p>`,
    });

    res.status(200).json({ success: true });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
}
