import ArticleLayout, { InternalLink, type NavigateFn } from './ArticleLayout';

const SKATTEETATEN_URL = 'https://www.skatteetaten.no/person/skatt/hjelp-til-riktig-skatt/aksjer-og-verdipapirer/om/virtuell-valuta/';
const DNB_URL = 'https://www.dnb.no/dnbnyheter/no/meninger/hvorfor-ma-bankene-kjenne-sine-krypto-kunder-';

export default function SellPage({ navigateTo }: { navigateTo: NavigateFn }) {
  return (
    <ArticleLayout
      page="sell"
      title={<>Selge <span className="text-brand">Bitcoin</span> i Norge – slik får du pengene til banken</>}
      intro="Slik selger du Bitcoin for norske kroner, hva det koster, hvordan gevinsten skattlegges og hva banken kan spørre om når pengene kommer inn på kontoen."
      related={['tax', 'norway', 'wallet', 'bank']}
      navigateTo={navigateTo}
    >
      <section>
        <h2>Slik selger du Bitcoin steg for steg</h2>
        <ol>
          <li><strong>Flytt Bitcoin til børsen</strong> hvis den ligger i en egen lommebok. Bruk børsens innskuddsadresse for Bitcoin og send først et lite testbeløp.</li>
          <li><strong>Velg salg</strong> av BTC mot NOK. Sjekk salgskursen og gebyret før du bekrefter.</li>
          <li><strong>Ta ut kroner</strong> til bankkontoen din. Uttak til norsk bankkonto tar normalt fra noen minutter til én bankdag.</li>
          <li><strong>Lagre dokumentasjon:</strong> kjøps- og salgshistorikk, kvitteringer og skatterapport fra børsen.</li>
        </ol>
      </section>

      <section>
        <h2>Hvor kan du selge Bitcoin?</h2>
        <p>
          Du kan selge på samme sted som du kjøper, for eksempel på en <InternalLink to="norway" navigateTo={navigateTo}>norsk kryptobørs</InternalLink> som Firi, NBX eller Bare Bitcoin.
          Fordelen med en norsk børs er utbetaling i kroner direkte til norsk bankkonto og skatterapport på norsk. Utenlandske børser kan kreve vekslingen via euro, og det koster ofte ekstra.
        </p>
      </section>

      <section>
        <h2>Hva koster det å selge Bitcoin?</h2>
        <p>
          Ved salg betaler du normalt handelsgebyr og spread, på samme måte som ved kjøp. På en norsk børs er handelsgebyret typisk rundt 0,7 % i vår modell,
          og i tillegg kommer forskjellen mellom kjøps- og salgskurs. Noen børser tar også gebyr for uttak av kroner. Se{' '}
          <InternalLink to="home" navigateTo={navigateTo}>sammenligningen av gebyrer og spread</InternalLink> og sjekk gjeldende prisliste hos børsen.
        </p>
      </section>

      <section>
        <h2>Skatt når du selger Bitcoin</h2>
        <p>
          Salg av Bitcoin er en realisasjon. Gevinsten er salgsbeløpet minus det du betalte (begge inkludert gebyrer), og skattes som alminnelig inntekt med 22 %.
          Tap gir fradrag. Du må føre salget i skattemeldingen selv. Les mer om <InternalLink to="tax" navigateTo={navigateTo}>skatt på Bitcoin</InternalLink>.
        </p>
        <p>
          <strong>Eksempel:</strong> Du kjøpte for 20 000 kr og selger for 30 000 kr etter gebyrer. Gevinsten er 10 000 kr, og skatten blir 2 200 kr.
        </p>
      </section>

      <section>
        <h2>Hva banken kan spørre om</h2>
        <p>
          Banker skal etter hvitvaskingsregelverket kjenne til hvor pengene kommer fra. Når du får store beløp fra en kryptobørs, kan banken be om
          dokumentasjon på opprinnelsen, for eksempel kjøpshistorikk, kontoutskrift fra børsen og skattemelding. DNB beskriver for eksempel at kryptogevinster
          kan brukes som annen kapital, også som egenkapital, så lenge opprinnelsen kan dokumenteres (<a href={DNB_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand hover:underline">DNB</a>).
        </p>
        <p>Har du kjøpt for flere år siden, lønner det seg å hente ut historikken fra alle børser du har brukt før du selger.</p>
      </section>

      <section>
        <h2>Bør du selge Bitcoin nå?</h2>
        <p>
          Ingen kan si sikkert hvor kursen går. Vi gir ikke råd om tidspunkt. Tenk heller gjennom hvorfor du kjøpte, hvor stor del av sparingen
          Bitcoin utgjør, og hva skatten blir ved salg. Følg <InternalLink to="price" navigateTo={navigateTo}>Bitcoin-kursen i NOK</InternalLink> hvis du vil vite hva beholdningen er verdt nå.
        </p>
      </section>

      <aside className="card-premium p-5 text-sm text-slate-600">
        Generell informasjon, ikke skatte- eller investeringsrådgivning. Se{' '}
        <a href={SKATTEETATEN_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand hover:underline">Skatteetaten om kryptovaluta</a> for gjeldende regler.
      </aside>
    </ArticleLayout>
  );
}
