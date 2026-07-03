import NextHead from "../components/NextHead";

const HvordanHjelpe = () => {
  return (
    <>
      <NextHead
        title="Hvordan hjelpe - Helping Hands"
        description="Se hvordan du kan bidra til Helping Hands, enten som fadder, fast giver, samarbeidspartner eller gjennom en innsamling."
      />

      <div className="hvordanhjelpe">
        <div className="container-fluid">
          <div className="row hvordanhjelpe--padding">
            <div className="col-md-6">
              <h2>Hvordan hjelpe</h2>
              <h3>Ulike måter å bidra på</h3>

              <p>
                Vi får mange henvendelser fra mennesker som ønsker å bidra til
                arbeidet vårt, og det setter vi enormt stor pris på. Her har vi
                samlet noen måter du kan engasjere deg på.
              </p>

              <p>
                Du kan{" "}
                <a className="buttonlink sunshinelink" href="/vipps-fadder?type=fadder">
                  bli fadder
                </a>{" "}
                eller{" "}
                <a className="buttonlink sunshinelink" href="/vipps-fadder?type=fastgiver">
                  fast giver
                </a>{" "}
                direkte her på nettsiden. Du velger selv beløpet.
              </p>

              <h4 className="h4-questions">Ta gjerne kontakt med oss dersom:</h4>
              <ul>
                <li>
                  Arbeidsplassen eller bedriften din ønsker å samarbeide med oss
                  eller støtte arbeidet vårt.
                </li>
                <li>
                  Skolen, klassen eller gruppen din har lyst til å bidra til en
                  god sak, for eksempel gjennom loddsalg, innsamling eller andre
                  aktiviteter.
                </li>
                <li>
                  Du har en idé til en aktivitet eller innsamling som kan støtte
                  arbeidet vårt.
                </li>
                <li>
                  Du har spørsmål eller en annen idé du vil dele med oss.
                </li>
              </ul>
            </div>

            <div className="col-md-6 my-auto">
              <img
                src="/helping-hands-woman-and-child.jpg"
                alt="Tanzaniansk kvinne holder barnet sitt"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid">
        <div className="hvordanhjelpe2 row flex-column-reverse flex-md-row">
          <div className="col-md-6 my-auto">
            <img
              src="/helping-hands-kids.jpg"
              alt="Tanzanianske barn går til skolen mens de holder hender"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="col-md-6">
            <h3>Vi setter pris på omtanken, men…</h3>

            <p>
              Vi får av og til spørsmål om å donere brukte klær, leker eller
              andre personlige eiendeler. Det setter vi stor pris på, men vi har
              dessverre ikke mulighet til å ta imot eller sende fysiske gaver fra
              Norge.
            </p>

            <p>
              Når vi trenger klær, utstyr eller andre varer, kjøper vi det lokalt
              i Tanzania. Det er enklere, mer bærekraftig og gjør at støtten også
              kommer lokale butikker og arbeidsplasser til gode.
            </p>

            <p>
              Vi får også henvendelser fra personer som ønsker å reise ned og
              bidra lokalt i Tanzania. Det er et flott engasjement, men arbeidet
              vårt på stedet følges opp lokalt av Gladness og menneskene hun
              samarbeider med.
            </p>

            <p>
              Den beste måten å hjelpe oss på er derfor å bidra økonomisk,
              arrangere en innsamling eller ta kontakt hvis du har en idé til
              samarbeid.
            </p>

            <p>Tusen takk for at du ønsker å bidra. Det betyr mye.</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default HvordanHjelpe;