'use client';

import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import NextHead from "../components/NextHead";
import { buildDonasjonerLenke } from "../utils/donasjonerLenke";

const TakkFadder = () => {
  const router = useRouter();
  const [vippsLenke, setVippsLenke] = useState("");

  const ref = typeof router.query.ref === "string" ? router.query.ref : "";
  const type = typeof router.query.type === "string" ? router.query.type : "";
  const erFastGiver = type === "fastgiver";

  useEffect(() => {
    if (ref) setVippsLenke(buildDonasjonerLenke(ref));
  }, [ref]);

  return (
    <>
      <NextHead
        title="Nesten i mål - Helping Hands"
        description="Fullfør den faste donasjonen i Vipps."
      />
      <div className="kontakt">
        <div className="confirmation kontakt--padding">
          {!router.isReady ? (
            <p>Laster...</p>
          ) : ref ? (
            <>
              <h2>Nesten i mål</h2>
              <p>
                Siste steg er å sette opp den faste donasjonen i Vipps. Der velger
                du selv beløp og trekkdato.{" "}
                {erFastGiver
                  ? "Takk for at du blir fast giver!"
                  : "Takk for at du blir fadder!"}
              </p>
              <a
                className="btn btn--orange"
                href={vippsLenke}
                target="_blank"
                rel="noopener noreferrer"
              >
                Åpne Vipps og fullfør
              </a>
              <p style={{ marginTop: "1.5rem" }}>
                {erFastGiver
                  ? "Når avtalen er på plass, holder vi deg oppdatert om arbeidet vårt."
                  : "Når avtalen er på plass, matcher vi deg med en familie eller et barn og tar kontakt med informasjon til deg."}
              </p>
              <a href="/" className="sponsor-link sunshinelink buttonlink">
                Tilbake til forsiden
              </a>
            </>
          ) : (
            <>
              <h2>Noe mangler</h2>
              <p>Vi fant ingen registrering å fullføre. Prøv å bli fadder på nytt.</p>
              <a href="/fadderordning" className="sponsor-link sunshinelink buttonlink">
                Til fadderordningen
              </a>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default TakkFadder;