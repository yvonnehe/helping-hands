import NextHead from "../components/NextHead";

const OmOss = () => {
  return (
    <>
      <NextHead 
        title="Om oss - Helping Hands" 
        description="Lær mer om Helping Hands, vår historie, våre grunnleggere og hvordan vi jobber for å gi barn og unge i Tanzania en bedre fremtid."
      />

    <div className="teamstory">
      <div className="container-fluid">
        <div className="row teamstory--padding">
          <div className="col-lg-6">
            <h2>Om oss</h2>
            <h3>Helping Hands-teamet</h3>
            <p>
              Helping Hands ble grunnlagt i januar 2016 av Daniélla Rodrigues og 
              Yvonne Helland. I Tanzania gir vi støtte som kan gjøre en viktig 
              forskjell i hverdagen og gi mennesker bedre mulighet til å klare seg selv.
            </p>
            <p>
              Prosjektene ledes av Gladness Andrew Massawe. Hun følger opp familiene 
              og arbeidet vårt i det daglige.
            </p>
            <h3>Vår historie</h3>
            <p>
              Da Daniélla reiste til Tanzania for å jobbe frivillig på et barnehjem, 
              møtte hun flere mennesker i svært vanskelige livssituasjoner. Hun 
              begynte å samle inn penger fra venner og kjente hjemmefra, 
              men så raskt at behovene var større enn det hun kunne klare alene.
            </p>
            <p>
              Hun ønsket å gjøre arbeidet mer ordentlig og langsiktig, og tok 
              kontakt med Yvonne. Sammen startet de Helping Hands, bare 20 år 
              gamle og fortsatt studenter.
            </p>
          </div>
          <div className="col-lg-6 my-auto">
            <img
              src="/helping-hands-team.JPG"
              alt="Helping Hands teamet"
              loading="lazy"
              decoding="async"
            />
            <p className="imagedescription">
              Fra venstre: Daniélla, Gladness og Yvonne
            </p>
          </div>
        </div>
      </div>
    </div>
    <div className="container-fluid">
      <div className="gladness row flex-column-reverse flex-lg-row">
          <div className="col-lg-6 my-auto">
            <img
              src="/Gladness.jpg"
              alt="Gladness - En Tanzaniansk kvinne smiler i gul kjole med afrikansk mønster"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="col-lg-6">
            <h3>Gladness - hjertet i organisasjonen</h3>
            <p>
              Ingenting av dette hadde vært mulig uten Gladness. Hun kjenner 
              lokalsamfunnet, menneskene og språket, og hun vet hvor hjelpen 
              trengs mest. Med midlene Daniélla og Yvonne samlet inn i Norge, 
              kunne Gladness finne familier i nærområdet som trengte en ekstra 
              hånd på veien. I dag leder hun arbeidet vårt i Tanzania.
            </p>
            <p>
              Gladness er en utrolig dyktig kvinne, med et stort hjerte for 
              mennesker og lokalsamfunnet sitt. Hun følger opp barna og 
              familiene som får støtte gjennom Helping Hands. Hun ser hvordan 
              det går hjemme og på skolen, og følger opp dersom noen blir syke, 
              trenger hjelp eller mangler noe viktig.
            </p>
            <p>
              Hun har også valgt å ta inn vanskeligstilte barn i sitt eget hjem, 
              i tillegg til sine egne tre barn. Der det finnes hjerterom, finnes 
              det husrom, mener hun. Og Gladness har mer hjerterom enn de fleste.
            </p>
            <p>
              Gladness er hjertet i Helping Hands. Vi hadde ikke vært noe sted uten henne.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default OmOss;
