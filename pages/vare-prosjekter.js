import NextHead from "../components/NextHead";
import Image from "next/image";
const Prosjekter = () => {
  return (
    <>
      <NextHead 
        title="Våre prosjekter - Helping Hands" 
        description="Lær mer om Helping Hands sine prosjekter for utdanning, yrkesopplæring og helsehjelp i Tanzania. Vi jobber for å gi mennesker en bedre fremtid."
      />

    <div className="prosjekter">
      <div className="container-fluid">
        <div className="row prosjekter--padding">
          <div className="col-md-6">
            <h2>Våre prosjekter</h2>
            <h3>Hva vi jobber med</h3>
            <p>
              I Helping Hands bygger arbeidet vårt på hjelp til selvhjelp. 
              Vi ønsker å gi barn, ungdom og familier i Tanzania støtte som 
              kan gjøre en forskjell i hverdagen, og samtidig gi flere muligheter videre.
            </p>
            <p>
              Skolegang er en viktig del av arbeidet vårt. Når en familie ikke 
              har mulighet til å dekke det som trengs, kan vi være med og 
              gjøre det mulig for barna å gå på skolen og fullføre utdanningen sin.
            </p>
            <p>
              Noen ganger støtter vi et enkelt barn. Andre ganger støtter vi en 
              hel familie, slik at familien selv kan bruke hjelpen der den trengs 
              mest. Målet er at støtten skal gi mennesker bedre mulighet til å 
              klare seg selv over tid.
            </p>
          </div>
          <div className="col-md-6 my-auto">
            <img
              src="/helping-hands-kids-in-uniforms.jpg"
              alt="Tanzanianske barn står i sine nye uniformer"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </div>
    <div className="container-fluid">
      <div className="prosjekter2 row flex-column-reverse flex-md-row">
          <div className="col-md-6 my-auto">
            <img
              src="/helping-hands-woman.jpg"
              alt="Tanzaniansk kvinne smiler i sin nye rullestol"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="col-md-6">
            <h3>Vi ønsker ikke at noen skal bli forbigått</h3>
            <p>
              Vi møter også mennesker i akutte og vanskelige situasjoner, og vi ønsker ikke å snu ryggen til noen. 
              Møter vi noen som er syke og ikke har råd til nødvendig helsehjelp, hjelper vi også dem, 
              slik at de kan bli friske og komme seg tilbake til hverdagen.
            </p>
            <p>
              Vi er også opptatt av familieplanlegging og seksuell helse. 
              Sammen med lokalt helsepersonell har vi holdt kurs med informasjon, gratis prevensjon og gratis HIV-testing. 
              Vi vil at kvinnene vi møter skal ha kunnskapen og muligheten til å ta trygge valg for seg selv og framtiden sin.
            </p>
            <p>
              <a className="buttonlink sunshinelink" href="/dette-har-vi-fatt-til-sammen">
                Noen av våre solskinnshistorier
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Prosjekter;
