import nodemailer from 'nodemailer';
import * as yup from 'yup';
import {
  NO_NEWLINES,
  isHoneypotFilled,
  isSubmittedTooFast,
  requirePost,
} from '../../lib/formGuard';

// Skjemaet sender kun noen få korte felt, så 10 kB er rikelig.
export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10kb',
    },
  },
};

const requestSchema = yup
  .object({
    // Navn og e-post havner i e-postemnet, så linjeskift er ikke tillatt.
    name: yup.string().trim().min(1).max(100).matches(NO_NEWLINES, 'Ugyldig navn').required(),
    email: yup.string().trim().email().max(254).matches(NO_NEWLINES).required(),
    fadderbarn: yup.string().trim().min(1).max(100).required(),
    // Skjemaet sender et tall, men aksepter også tall som tekst.
    amount: yup.number().positive().max(100000000).required(),
    comment: yup.string().max(5000).default(''),
    fasttrekk: yup.boolean().default(false),
    avtalegiro: yup.boolean().default(false),
    website: yup.string().max(500).default(''),
    formStartedAt: yup.number().integer().positive().required(),
  })
  .required();

async function sendEmailHandler(req, res) {
  if (!requirePost(req, res)) {
    return;
  }

  let body;

  try {
    body = await requestSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });
  } catch (error) {
    console.warn('Melding avvist: ugyldig request-body', error);

    return res.status(400).json({ error: 'Ugyldig forespørsel' });
  }

  // Honeypot: returner success så enkle boter ikke får vite hvorfor de ble blokkert.
  if (isHoneypotFilled(body.website)) {
    console.warn('Melding blokkert av honeypot');

    return res.status(200).json({ message: 'Email sent' });
  }

  if (isSubmittedTooFast(body.formStartedAt)) {
    console.warn('Melding avvist: skjema sendt inn for raskt');

    return res.status(429).json({ error: 'Ugyldig forespørsel' });
  }

  try {
    const { email, name, fadderbarn, amount, comment, fasttrekk, avtalegiro } = body;

    // Configure the transporter for Office 365
    const transporter = nodemailer.createTransport({
      host: "smtp.office365.com", // Office 365 server
      port: 587, // SMTP port
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.INFO_EMAIL, // Your email address
        pass: process.env.INFO_PASSWORD, // Your password or app password if 2FA is enabled
      },
    });

    const mailOptions = {
      from: process.env.INFO_EMAIL,
      to: process.env.INFO_EMAIL,
      subject: `Melding fra ${name} (${email})`,
      text: `
        Navn: ${name},
        E-post: ${email},
        Fadderbarn: ${fadderbarn},
        Beløp: ${amount},
        Kommentar: ${comment},
        Fast trekk: ${fasttrekk},
        AvtaleGiro: ${avtalegiro}`,
    };

    // Sending email and awaiting the response
    await transporter.sendMail(mailOptions);

    res.status(200).json({ message: 'Email sent' });
  } catch (err) {
    console.error("Failed to send email:", err);
    res.status(500).json({ error: "Failed to send email" });
  }
}

export default sendEmailHandler;
