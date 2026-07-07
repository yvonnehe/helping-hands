import type { NextApiRequest, NextApiResponse } from "next";
import nodemailer from "nodemailer";
import * as yup from "yup";

// Gi funksjonen mer tid på Vercel, så den ikke kuttes ved 10 sekunder.
// Request-bodyen er svært liten, så det er ingen grunn til å tillate store payloads.
export const config = {
    maxDuration: 30,
    api: {
        bodyParser: {
            sizeLimit: "10kb",
        },
    },
};

const MIN_FORM_COMPLETION_TIME_MS = 2000;

type RegistrationType = "fadder" | "fastgiver";

type Body = {
    name: string;
    email: string;
    type: RegistrationType;
    reference: string;
    consent: true;
    website: string;
    formStartedAt: number;
};

const requestSchema = yup
    .object({
        name: yup
            .string()
            .trim()
            .min(2)
            .max(100)
            .matches(/^[^\r\n]+$/, "Ugyldig navn")
            .required(),
        email: yup
            .string()
            .trim()
            .lowercase()
            .email()
            .max(254)
            .required(),
        type: yup
            .mixed<RegistrationType>()
            .oneOf(["fadder", "fastgiver"])
            .required(),
        reference: yup
            .string()
            .matches(
                /^(fadder|fastgiver)-[a-z0-9]{6}$/,
                "Ugyldig referanse",
            )
            .required(),
        consent: yup.boolean().oneOf([true]).required(),
        website: yup.string().max(500).default(""),
        formStartedAt: yup.number().integer().positive().required(),
    })
    .required();

const FROM = `Helping Hands <${process.env.INFO_EMAIL}>`;

async function registerSponsorHandler(
    req: NextApiRequest,
    res: NextApiResponse,
) {
    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");

        return res.status(405).json({
            message: "Method Not Allowed",
        });
    }

    let body: Body;

    try {
        body = (await requestSchema.validate(req.body, {
            abortEarly: false,
            stripUnknown: true,
        })) as Body;
    } catch (error) {
        console.warn(
            "Fadderregistrering avvist: ugyldig request-body",
            error,
        );

        return res.status(400).json({
            error: "Ugyldig registrering",
        });
    }

    // Honeypot. Ekte brukere ser eller fyller aldri ut dette feltet.
    // Returner success slik at enkle boter ikke får vite hvorfor de ble blokkert.
    if (body.website) {
        console.warn("Fadderregistrering blokkert av honeypot");

        return res.status(200).json({
            message: "Registrering mottatt",
        });
    }

    const completionTime = Date.now() - body.formStartedAt;

    if (
        completionTime < MIN_FORM_COMPLETION_TIME_MS ||
        completionTime < 0
    ) {
        console.warn(
            "Fadderregistrering avvist: skjema sendt inn for raskt",
            {
                completionTime,
            },
        );

        return res.status(429).json({
            error: "Ugyldig registrering",
        });
    }

    const expectedReferencePrefix = `${body.type}-`;

    if (!body.reference.startsWith(expectedReferencePrefix)) {
        console.warn(
            "Fadderregistrering avvist: type og referanse matcher ikke",
            {
                type: body.type,
                reference: body.reference,
            },
        );

        return res.status(400).json({
            error: "Ugyldig registrering",
        });
    }

    const erFastGiver = body.type === "fastgiver";
    const consentAt = new Date().toISOString();

    const consentText = erFastGiver
        ? "Jeg samtykker til at Helping Hands kan kontakte meg på e-post om arbeidet vårt."
        : "Jeg samtykker til at Helping Hands kan kontakte meg på e-post med informasjon om familien eller barnet mitt og arbeidet vårt.";

    const internType = erFastGiver
        ? "Fast giver (der behovet er størst)"
        : "Fadder (matches manuelt)";

    const giverTakk = erFastGiver
        ? "Tusen takk for at du vil støtte der behovet er størst."
        : "Tusen takk for at du vil bli fadder.";

    const giverOppfolging = erFastGiver
        ? "Vi holder deg oppdatert om arbeidet vårt."
        : "Vi matcher deg med en familie eller et barn der behovet er størst, og tar kontakt med informasjon til deg.";

    const emneGiver = erFastGiver
        ? "Takk for at du vil bli fast giver - Helping Hands"
        : "Takk for at du vil bli fadder - Helping Hands";

    try {
        const transporter = nodemailer.createTransport({
            host: "smtp.office365.com",
            port: 587,
            secure: false,
            auth: {
                user: process.env.INFO_EMAIL,
                pass: process.env.INFO_PASSWORD,
            },
            tls: {
                ciphers: "SSLv3",
            },
            connectionTimeout: 8000,
            greetingTimeout: 8000,
            socketTimeout: 8000,
        });

        // Intern e-post til teamet.
        const intern = transporter.sendMail({
            from: FROM,
            to: process.env.INFO_EMAIL,
            subject: `Ny registrering - ${body.name} (${body.reference})`,
            text: `
Ny registrering via Vipps Donasjoner

Navn: ${body.name}
E-post: ${body.email}

Type: ${internType}
Referanse: ${body.reference}

Samtykke: ${consentText}
Samtykket: ${consentAt}

----------------------------
Avtalen opprettes av giveren i Vipps. Avstem den faktiske
donasjonen mot referansen via Vipps Report-API.
${erFastGiver ? "" : "Husk å matche denne giveren med en familie eller et barn."}
            `.trim(),
        });

        // Bekreftelse til giveren.
        const bekreftelse = transporter.sendMail({
            from: FROM,
            to: body.email,
            subject: emneGiver,
            text: `Hei ${body.name},

${giverTakk}

Fullfør den faste donasjonen i Vipps for å sette avtalen i gang. Du velger selv beløp og trekkdato der.

${giverOppfolging}

Varme hilsener
Helping Hands`,
        });

        // Send begge parallelt, så ventetiden halveres.
        await Promise.all([intern, bekreftelse]);

        return res.status(200).json({
            message: "Registrering mottatt",
        });
    } catch (error: any) {
        console.error("registerSponsor feilet:", error);

        return res.status(500).json({
            error: `Kunne ikke registrere: ${error.message}`,
        });
    }
}

export default registerSponsorHandler;