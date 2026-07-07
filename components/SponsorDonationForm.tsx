'use client';

import React, { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import NextHead from "../components/NextHead";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";

// Kort, unik token per registrering. a-z og 0-9, trygt i referansen.
const lagToken = () => Math.random().toString(36).slice(2, 8);

const schema = yup
    .object({
        name: yup
            .string()
            .trim()
            .max(100, "Navnet er for langt")
            .required("Navn er påkrevd"),
        email: yup
            .string()
            .trim()
            .email("Ugyldig e-post")
            .max(254, "E-postadressen er for lang")
            .required("E-post er påkrevd"),
        consent: yup
            .boolean()
            .oneOf([true], "Du må samtykke for å fortsette")
            .required(),
        website: yup.string().default(""),
    })
    .required();

type FormValues = yup.InferType<typeof schema>;

const SponsorDonationForm = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const formStartedAt = useRef(Date.now());

    const searchParams = useSearchParams();
    const erFastGiver = searchParams.get("type") === "fastgiver";

    // All tekst og oppsett som skiller de to, på ett sted.
    const innhold = erFastGiver
        ? {
            type: "fastgiver" as const,
            refPrefiks: "fastgiver",
            tittel: "Bli fast giver",
            intro: "Fyll inn opplysningene dine, så setter du opp den faste donasjonen i Vipps.",
            consentText:
                "Jeg samtykker til at Helping Hands kan kontakte meg på e-post om arbeidet vårt.",
            knapp: "Bli fast giver med Vipps",
        }
        : {
            type: "fadder" as const,
            refPrefiks: "fadder",
            tittel: "Bli fadder",
            intro: "Fyll inn opplysningene dine, så setter du opp fadderavtalen i Vipps.",
            consentText:
                "Jeg samtykker til at Helping Hands kan kontakte meg på e-post med informasjon om familien eller barnet mitt og arbeidet vårt.",
            knapp: "Bli fadder med Vipps",
        };

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormValues>({
        resolver: yupResolver(schema),
        defaultValues: {
            name: "",
            email: "",
            consent: false,
            website: "",
        },
    });

    const onSubmit = async (data: FormValues) => {
        setIsSubmitting(true);
        setErrorMessage("");

        try {
            const token = lagToken();
            const reference = `${innhold.refPrefiks}-${token}`;

            await axios.post("/api/registerSponsor", {
                name: data.name,
                email: data.email,
                type: innhold.type,
                reference,
                consent: data.consent,
                website: data.website,
                formStartedAt: formStartedAt.current,
            });

            const params = new URLSearchParams({
                ref: reference,
                type: innhold.type,
            });

            window.location.href = `/takk-fadder?${params.toString()}`;
        } catch (error) {
            console.error("Feil ved registrering:", error);
            setErrorMessage("En feil oppstod. Vennligst prøv igjen.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <NextHead
                title={`${innhold.tittel} - Helping Hands`}
                description="Støtt et barn eller en familie i Tanzania gjennom Helping Hands."
            />

            <div className="kontakt">
                <div className="container-fluid">
                    <div className="row kontakt--padding">
                        <div className="col-md-6">
                            <form
                                onSubmit={handleSubmit(onSubmit)}
                                aria-labelledby="form-heading"
                            >
                                <h2 id="form-heading" tabIndex={0}>
                                    {innhold.tittel}
                                </h2>

                                <p className="fadderp">{innhold.intro}</p>

                                <div className="form-group">
                                    <label htmlFor="name">Navn</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="name"
                                        placeholder="Navn Navnesen"
                                        {...register("name")}
                                        autoComplete="name"
                                        aria-describedby={
                                            errors.name
                                                ? "name-error"
                                                : undefined
                                        }
                                    />

                                    {errors.name && (
                                        <p
                                            id="name-error"
                                            className="errorMessage"
                                        >
                                            {errors.name.message}
                                        </p>
                                    )}
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">E-post</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        id="email"
                                        placeholder="dittnavn@epost.no"
                                        {...register("email")}
                                        autoComplete="email"
                                        aria-describedby={
                                            errors.email
                                                ? "email-error"
                                                : undefined
                                        }
                                    />

                                    {errors.email && (
                                        <p
                                            id="email-error"
                                            className="errorMessage"
                                        >
                                            {errors.email.message}
                                        </p>
                                    )}
                                </div>

                                <div
                                    aria-hidden="true"
                                    style={{
                                        position: "absolute",
                                        left: "-9999px",
                                        width: "1px",
                                        height: "1px",
                                        overflow: "hidden",
                                    }}
                                >
                                    <label htmlFor="website">Nettside</label>
                                    <input
                                        type="text"
                                        id="website"
                                        {...register("website")}
                                        tabIndex={-1}
                                        autoComplete="off"
                                    />
                                </div>

                                <div className="form-group form-check">
                                    <input
                                        type="checkbox"
                                        id="consent"
                                        className="form-check-input"
                                        {...register("consent")}
                                        aria-describedby={
                                            errors.consent
                                                ? "consent-error"
                                                : undefined
                                        }
                                    />

                                    <label
                                        htmlFor="consent"
                                        className="form-check-label"
                                    >
                                        {innhold.consentText}
                                    </label>

                                    {errors.consent && (
                                        <p
                                            id="consent-error"
                                            className="errorMessage"
                                        >
                                            {errors.consent.message}
                                        </p>
                                    )}
                                </div>

                                {errorMessage && (
                                    <p
                                        className="errorMessage"
                                        aria-live="assertive"
                                    >
                                        {errorMessage}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    className="btn btn--form"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting
                                        ? "Behandler..."
                                        : innhold.knapp}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SponsorDonationForm;