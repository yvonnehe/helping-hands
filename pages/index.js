import NextHead from "../components/NextHead";
import Image from "next/legacy/image";

export default function Home() {
  const DONASJONER_LENKE = "https://qr.vipps.no/donations/13947";

  return (
    <>
      <NextHead 
        title="Helping Hands" 
        description="Helping Hands gir støtte i Tanzania som kan gjøre en forskjell i hverdagen og gi mennesker bedre mulighet til å klare seg selv."
      />

      <div className="hero">
        <div className="con">
        <div className="hero__content">
          <h1>Gi støtte som gjør en forskjell</h1>
          <h2 className="hero__p">
            Som fadder kan du støtte et barn eller en familie i Tanzania
          </h2>
          <a className="btn btn--orange" href="/fadderordning" aria-label="Les mer om vår fadderordning">
            Bli fadder
          </a>
        </div>
        </div>
      </div>

      <div className="section1">
        <div className="container-fluid">
        <div className="row">
          <div className="col-lg-1 col-md-0"></div>
          <div className="section1__1 col-lg-5 col-md-4 col-sm-12 my-auto">
            <h3>
              Vil du være med og gjøre en forskjell for barn og familier i Tanzania?
            </h3>
          </div>
          <div className="section1__2 col-lg-3 col-md-4 col-sm-6">
            <a href={DONASJONER_LENKE}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Gi engangsbeløp med Vipps, åpnes i Vipps"
              className="index-links"
            >
              <div className="boximage boximage--vipps"></div>
              <div className="boxtext boxtext--bidra">
                <h4>Gi en gave med Vipps</h4>
                <p>Vipps til 13947. Du velger selv beløpet.</p>
              </div>
            </a>
          </div>
          <div className="section1__3 col-lg-3 col-md-4 col-sm-6">
            <a href="/vipps-fadder" aria-label="Bli fadder med Vipps" className="index-links">
              <div className="boximage boximage--fadder"></div>
              <div className="boxtext boxtext--bidra">
                <h4>Bli fadder</h4>
                <p>
                  Som fadder støtter du et barn eller en familie i Tanzania over tid. 
                  Du får personlige oppdateringer fra oss underveis.
                </p>
              </div>
            </a>
          </div>
        </div>
        </div>
      </div>

      <div className="section2 container-fluid">
        <div className="row">
          <div className="col-lg-1 col-md-0"></div>
          <div className="section2__1 col-lg-2 col-md-3 col-sm-4 my-auto rotate">
            <img 
              src="/100-icon.svg" 
              srcSet="/100-icon.svg 1x" 
              alt="Kakediagram som viser 100%"
              decoding="async" 
              className="chart-image"
            />
          </div>
          <div className="section2__2 col-lg-8 col-md-9 col-sm-8">
            <h4>100% av innsamlede midler går til formålet</h4>
            <p>
              Tall basert på regnskap 2023. Vi ønsker at de pengene vi samler
              inn skal gå der de trengs mest, derfor gjør vi vårt ytterste for å
              gjøre dette mulig. Administrasjonskostnadene betaler vi fra egen
              lomme. Gladness sin lønn er betalt av egne givere som ønsker å
              støtte henne i arbeidet hun gjør.
            </p>
          </div>
          <div className="col-lg-1 col-md-0"></div>
        </div>
      </div>

      <div className="section3">
        <div className="con">
        <h3 className="section3__h3">Følg oss på sosiale medier</h3>
        <h4 className="section3__h4">For oppdateringer om hva vi jobber med</h4>
        <a
          className="btn btn--gray buttonlink--margin"
          href="https://www.facebook.com/helpinghandsno"
        >
          Facebook
        </a>
        <a
          className="btn btn--gray buttonlink--margin"
          href="https://www.instagram.com/helpinghandsno/"
        >
          Instagram
        </a>
      </div>
      </div>

      <div className="headlinesection con">
        <h3>Dette har vi fått til sammen</h3>
      </div>
      <div className="section4 container-fluid">
        <div className="row">
          <div className="section4__1 col-md-4 col-sm-12">
            <a className="suksesslink" href="/dette-har-vi-fatt-til-sammen">
              <div className="boximage boximage--students"></div>
              <div className="boxtext boxtext--suksess">
                <h4>Skolegang og høyere utdanning</h4>
                <p>
                  Mange barn får ikke gå på skole fordi familien ikke har råd. Ved
                  hjelp av faddere og givere har vi støttet skolegang og utdanning
                  for over 160 barn og unge.
                </p>
              </div>
            </a>
          </div>
          <div className="section4__2 col-md-4 col-sm-12">
            <a className="suksesslink" href="/dette-har-vi-fatt-til-sammen">
              <div className="boximage boximage--miriam"></div>
              <div className="boxtext boxtext--suksess">
                <h4>Miriam</h4>
                <p>
                  Miriam ble plutselig lam fra livet og ned da hun var 15 år. Vi
                  støttet henne med fysioterapi i over to år, og i dag kan hun gå
                  igjen. Les hennes sterke historie.{" "}
                </p>
              </div>
            </a>
          </div>
          <div className="section4__3 col-md-4 col-sm-12">
            <a className="suksesslink" href="/dette-har-vi-fatt-til-sammen">
              <div className="boximage boximage--seminar"></div>
              <div className="boxtext boxtext--suksess">
                <h4>Seminar om familieplanlegging</h4>
                <p>
                  Mange jenter blir gravide i svært ung alder, noen allerede som
                  14- eller 15-åringer. God informasjon om prevensjon og seksuell
                  helse kan være vanskelig å få tak i. Vi har holdt kurs sammen med
                  lokalt helsepersonell.
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
