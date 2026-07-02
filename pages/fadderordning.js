import NextHead from "../components/NextHead";

// Sett tilbake til null når placeholderen skal skjules.
const sponsorQuote = null;

// Når dere har et ekte sitat, kan sponsorQuote for eksempel se slik ut:
//
// const sponsorQuote = {
//   image: "/PORTRETT.jpg",
//   imageAlt: "Portrett av navn",
//   quote: "Sitat her.",
//   name: "Navn",
//   role: "Rolle eller kort forklaring",
// };

// const sponsorQuote = {
//   image: "/PHOTO-2024-07-29-14-24-30.jpg",
//   imageAlt: "Midlertidig placeholder-bilde",
//   quote:
//     "Støtten har betydd mye for familien vår. Det har gitt barna mulighet til å gå på skole og gjort hverdagen litt tryggere.",
//   name: "Navn kommer",
//   role: "Tanzania",
// };


const Fadderordning = () => {
  return (
    <>
      <NextHead
        title="Fadderordning - Helping Hands"
        description="Bli fadder for et barn eller en familie i Tanzania, og støtt dem over tid."
      />

      {/* Stripe 1, beige: intro, matching, CTA og bilder */}
      <div className="omfadder">
        <div className="con omfadder--padding">
          <h2>Fadderordning</h2>
          <h3>Bli fadder for en familie eller et barn</h3>

          <p className="fadderp">
            Som fadder støtter du et barn eller en familie i Tanzania over tid. Bidraget
            ditt går til det de trenger mest i hverdagen, enten det handler om skolegang,
            helse eller andre viktige ting. Akkurat nå venter flere familier på en fadder.
          </p>

          <p className="fadderp">
            Vi kobler deg med en familie eller et barn der støtten trengs mest. Underveis
            får du personlige oppdateringer fra Tanzania, slik at du får se hvem du hjelper
            og hva støtten din betyr.
          </p>

          <a href="/vipps-fadder?type=fadder" className="btn btn--sponsor">
            Bli fadder
          </a>

          <div className="img-grid">
            <div className="img-wrap">
              <img
                src="/PHOTO-2024-07-29-14-24-30.jpg"
                alt="Barn med hendene i været på en skole i Tanzania"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="img-wrap">
              <img
                src="/PHOTO-2024-07-29-14-24-27.jpg"
                alt="Barn som løper og smiler på en skole i Tanzania"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="img-wrap">
              <img
                src="/PHOTO-2024-07-29-14-24-30 2.jpg"
                alt="Barn i uniform som smiler på en skole i Tanzania"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stripe 2, hvit: hva fadderskapet betyr, med sitat */}
      <div className="omfadder2 con">
        <h3>Hva du er med på</h3>

        <p className="fadderp">
          Når barna får gå på skole, får de mer enn kunnskap. De får en fast hverdag,
          venner å vokse opp med og ferdigheter de kan ta med seg videre i livet.
        </p>

        <p className="fadderp">
          Er du fadder for et barn, følger du barnets skolegang over tid. Er du fadder
          for en familie, støtter du hele hjemmet, slik at familien kan bruke bidraget
          på det som er viktigst for dem.
        </p>

        {sponsorQuote && (
          <div className="fadder-sitat">
            <img
              className="fadder-sitat__bilde"
              src={sponsorQuote.image}
              alt={sponsorQuote.imageAlt}
              loading="lazy"
              decoding="async"
            />

            <blockquote className="fadder-sitat__tekst">
              <p>«{sponsorQuote.quote}»</p>
              <footer>
                {sponsorQuote.name}
                {sponsorQuote.role && <span>, {sponsorQuote.role}</span>}
              </footer>
            </blockquote>
          </div>
        )}
      </div>

      {/* Stripe 3, beige: oppfølging, tillit og avslutning */}
      <div className="omfadder">
        <div className="con omfadder--padding">
          <h3>Slik følger vi opp</h3>

          <p className="fadderp">
            På bakken i Tanzania er det Gladness som følger opp familiene. Hun
            kjenner dem, snakker språket, og er innom for å se hvordan det går både
            hjemme og på skolen.
          </p>

          <p className="fadderp">
            Barnas personvern er viktig for oss. Som fadder får du oppdateringene privat,
            direkte fra oss. På den måten kan du følge med på det du er med på, samtidig
            som vi tar vare på barnas historier og personvern.
          </p>

          <p className="fadderp">
            Arbeidet vårt i Tanzania er tildelt Barn av Jorden-prisen, og vi følger
            tett opp for å sikre at hjelpen kommer fram dit den skal.
          </p>

          <a href="/vipps-fadder?type=fadder" className="btn btn--sponsor fadder-cta">
            Bli fadder
          </a>

          <p className="fadderp">
            Du kan også gi fast hver måned, og la oss bruke bidraget der det trengs
            mest.{" "}
            <a className="sunshinelink buttonlink" href="/vipps-fadder?type=fastgiver">
              Bli fast giver.
            </a>
          </p>
        </div>
      </div>
    </>
  );
};

export default Fadderordning;