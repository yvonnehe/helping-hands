import type { NextApiRequest, NextApiResponse } from "next";

// Felles beskyttelse for skjema-API-ene: kun POST, honeypot og tidssjekk.

export const MIN_FORM_COMPLETION_TIME_MS = 2000;

// Brukes i yup-schemaer for felt som havner i e-postemnet: ingen linjeskift.
export const NO_NEWLINES = /^[^\r\n]+$/;

/** Svarer 405 med Allow-header og returnerer false hvis metoden ikke er POST. */
export function requirePost(
    req: NextApiRequest,
    res: NextApiResponse,
): boolean {
    if (req.method === "POST") {
        return true;
    }

    res.setHeader("Allow", "POST");
    res.status(405).json({ message: "Method Not Allowed" });

    return false;
}

/** Ekte brukere ser eller fyller aldri ut honeypot-feltet. */
export function isHoneypotFilled(website: unknown): boolean {
    return typeof website === "string" && website.length > 0;
}

/** True hvis skjemaet ble sendt inn for raskt, eller tidsstempelet er i fremtiden. */
export function isSubmittedTooFast(
    formStartedAt: number,
    now: number = Date.now(),
): boolean {
    const completionTime = now - formStartedAt;

    return completionTime < MIN_FORM_COMPLETION_TIME_MS || completionTime < 0;
}
