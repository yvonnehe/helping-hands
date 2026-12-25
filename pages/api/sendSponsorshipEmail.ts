// Brukes av Vipps-fadder/støttemedlem-skjemaene (RecurringPaymentForm, Støttemedlem)
// og på nytt fra /redirect etter retur fra Vipps.
import type { NextApiRequest, NextApiResponse } from "next";
import nodemailer from "nodemailer";
import * as yup from "yup";
import {
    NO_NEWLINES,
    isHoneypotFilled,
    isSubmittedTooFast,
    requirePost,
} from "../../lib/formGuard";

export const config = {
    api: {
        bodyParser: {
            sizeLimit: "10kb",
        },
    },
};

const requestSchema = yup
    .object({
        // Navn havner i e-postemnet, så linjeskift er ikke tillatt.
        name: yup.string().trim().min(1).max(100).matches(NO_NEWLINES, "Ugyldig navn").required(),
        email: yup.string().trim().email().max(254).required(),
        phoneNumber: yup.string().trim().matches(/^\+?\d{8,15}$/).required(),
        address: yup.string().trim().min(1).max(200).required(),
        zipCode: yup.string().trim().matches(/^\d{4,6}$/).required(),
        city: yup.string().trim().min(1).max(100).required(),
        child: yup.string().trim().min(1).max(200).required(),
        // Skjemaene sender tall; aksepter også tall som tekst.
        amount: yup.number().positive().max(100000000).required(),
        // Informasjon fra skjemaet; brukes ikke i e-posten.
        reference: yup.string().trim().max(200),
        website: yup.string().max(500).default(""),
        // Tidspunktet skjemaet ble åpnet. /redirect sender den lagrede verdien fra
        // localStorage, så sjekken gjelder også der (tiden mellom skjema og retur fra
        // Vipps er alltid > 2 s).
        formStartedAt: yup.number().integer().positive().required(),
    })
    .required();

async function sendSponsorshipEmailHandler(req: NextApiRequest, res: NextApiResponse) {
    if (!requirePost(req, res)) {
        return;
    }

    let body: yup.InferType<typeof requestSchema>;

    try {
        body = await requestSchema.validate(req.body, {
            abortEarly: false,
            stripUnknown: true,
        });
    } catch (error) {
        console.warn("Fadder-e-post avvist: ugyldig request-body", error);

        return res.status(400).json({ error: "Ugyldig forespørsel" });
    }

    // Honeypot: returner success så enkle boter ikke får vite hvorfor de ble blokkert.
    if (isHoneypotFilled(body.website)) {
        console.warn("Fadder-e-post blokkert av honeypot");

        return res.status(200).json({ message: "Sponsorship email sent successfully" });
    }

    if (isSubmittedTooFast(body.formStartedAt)) {
        console.warn("Fadder-e-post avvist: skjema sendt inn for raskt");

        return res.status(429).json({ error: "Ugyldig forespørsel" });
    }

    try {
        const { name, email, phoneNumber, address, zipCode, city, child, amount } = body;

        // Configure Nodemailer transporter for Office 365
        const transporter = nodemailer.createTransport({
            host: "smtp.office365.com",
            port: 587,
            secure: false,
            auth: {
                user: process.env.INFO_EMAIL, // Your email
                pass: process.env.INFO_PASSWORD, // Your password or app password
            },
        });

        const mailOptions = {
            from: process.env.INFO_EMAIL,
            to: process.env.INFO_EMAIL, // Internal email (sent to yourself)
            subject: `Ny fadder registrering - ${name}`,
            text: `
        🔹 Ny fadderregistrering via Vipps 🔹
        
        👤 Navn: ${name}
        📧 E-post: ${email}
        📱 Telefonnummer: ${phoneNumber}
        🏠 Adresse: ${address}
        📍 Poststed: ${zipCode}, ${city}

        👶 Fadderbarn: ${child}
        💰 Månedlig beløp: ${amount} NOK

        ----------------------------
        Sjekk Vipps for bekreftelse av betalingsavtale.
      `,
        };

        // Send email
        await transporter.sendMail(mailOptions);

        // Success response
        res.status(200).json({ message: "Sponsorship email sent successfully" });
    } catch (error: any) {
        console.error("Failed to send sponsorship email:", error);
        res.status(500).json({ error: "Failed to send email" });
    }
}

export default sendSponsorshipEmailHandler;
