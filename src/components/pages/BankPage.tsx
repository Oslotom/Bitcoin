import ArticleLayout, { InternalLink, type NavigateFn } from './ArticleLayout';

const SOURCES = {
  nordnet: 'https://www.nordnet.no/marked/kryptovaluta',
  nordnetTax: 'https://www.nordnet.no/faq/skatt-og-skattemelding/skatt-pa-aksje-og-fondskonto/hvordan-rapportere-krypto-og-bitcoin-instrumenter-i-skattemeldingen',
  dnb: 'https://www.dnb.no/dnbnyheter/no/meninger/hvorfor-ma-bankene-kjenne-sine-krypto-kunder-',
  nordea: 'https://www.nordea.com/no/nyheter/nordea-vil-tilby-kunder-tilgang-til-et-borsnotert-produkt-som-folger-bitcoin',
  finanstilsynet: 'https://www.finanstilsynet.no/',
};

const Source = ({ href, children }: { href: string; children: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand hover:underline">{children}</a>
);

export default function BankPage({ navigateTo }: { navigateTo: NavigateFn }) {
  return (
    <ArticleLayout
      page="bank"
      title={<>Kjøpe Bitcoin i banken: <span className="text-brand">Nordnet, DNB, Nordea og SpareBank 1</span></>}
      intro="Kan du kjøpe Bitcoin gjennom Nordnet, DNB, Nordea eller SpareBank 1? Kort svar: Ikke ekte Bitcoin. Noen banker og meglere tilbyr børshandlede produkter (ETP) som følger kursen, mens ekte Bitcoin kjøpes på en kryptobørs."
      related={['norway', 'overview', 'wallet', 'tax']}
      navigateTo={navigateTo}
    >
      <section>
        <h2>Kort oppsummert</h2>
        <ul>
          <li><strong>Nordnet:</strong> Sertifikater, ETP-er og lignende med Bitcoin-eksponering på Aksje- og fondskonto. Ikke ekte Bitcoin.</li>
          <li><strong>DNB:</strong> Ingen direkte kryptohandel. Verdipapirer med eksponering mot kryptokurser.</li>
          <li><strong>Nordea:</strong> En syntetisk Bitcoin-ETP fra CoinShares, kun som ordreutførelse uten rådgivning.</li>
          <li><strong>SpareBank 1 og andre sparebanker:</strong> Ingen kryptohandel i banken. Du overfører penger til en kryptobørs og kjøper der.</li>
        </ul>
        <p>Tilbudet endrer seg. Sjekk alltid bankens egne sider før du handler.</p>
      </section>

      <section>
        <h2>Ekte Bitcoin eller ETP – hva er forskjellen?</h2>
        <p>
          En <strong>ETP</strong> (exchange traded product) er et verdipapir som følger Bitcoin-kursen. Du eier verdipapiret, ikke selve Bitcoinen.
          Det betyr at du ikke kan sende den til en egen lommebok eller betale med den. Til gjengjeld handles den som andre verdipapirer i nettbanken eller aksjeappen.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-100">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Forskjeller mellom ekte Bitcoin og Bitcoin-ETP</caption>
            <thead className="bg-slate-50"><tr><th scope="col" className="p-4"></th><th scope="col" className="p-4">Ekte Bitcoin (kryptobørs)</th><th scope="col" className="p-4">Bitcoin-ETP (bank/megler)</th></tr></thead>
            <tbody>
              <tr className="border-t border-slate-100"><th scope="row" className="p-4">Hva du eier</th><td className="p-4">Bitcoin</td><td className="p-4">Et verdipapir som følger kursen</td></tr>
              <tr className="border-t border-slate-100"><th scope="row" className="p-4">Uttak til egen lommebok</th><td className="p-4">Ja</td><td className="p-4">Nei</td></tr>
              <tr className="border-t border-slate-100"><th scope="row" className="p-4">Løpende kostnader</th><td className="p-4">Handelsgebyr og spread ved kjøp og salg</td><td className="p-4">Kurtasje, spread og ofte en årlig produktavgift</td></tr>
              <tr className="border-t border-slate-100"><th scope="row" className="p-4">Skatterapportering</th><td className="p-4">Du rapporterer selv (norske børser lager ofte skatterapport)</td><td className="p-4">Rapporteres normalt av banken/megleren</td></tr>
              <tr className="border-t border-slate-100"><th scope="row" className="p-4">Handelstid</th><td className="p-4">Døgnet rundt</td><td className="p-4">Når børsen produktet er notert på, er åpen</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-slate-500">En årlig avgift trekkes fra verdien over tid. Les produktets faktaark (KID) før du kjøper.</p>
      </section>

      <section>
        <h2>Kjøpe Bitcoin hos Nordnet</h2>
        <p>
          Nordnet tilbyr finansielle instrumenter som trackersertifikater, ETF-er og ETP-er med eksponering mot blant annet Bitcoin og Ethereum.
          Ifølge Nordnet kan disse kun kjøpes på Aksje- og fondskonto (VPS-konto), ikke på aksjesparekonto. Gevinst skattes med 22 %, tap gir fradrag,
          og skatterapporteringen skjer automatisk.
        </p>
        <p>Kilder: <Source href={SOURCES.nordnet}>Nordnet om kryptovaluta</Source> og <Source href={SOURCES.nordnetTax}>Nordnet om skattemelding for kryptoinstrumenter</Source>.</p>
      </section>

      <section>
        <h2>Kjøpe Bitcoin i DNB</h2>
        <p>
          DNB opplyser at banken ikke tilbyr handel direkte i kryptovaluta, men verdipapirer som gir eksponering mot kryptokurser.
          Banken aksepterer at kunder kjøper og selger kryptovaluta på andre plattformer, men kan be deg dokumentere hvor pengene kommer fra når gevinster føres tilbake til banken.
        </p>
        <p>Kilde: <Source href={SOURCES.dnb}>DNB: Hvorfor må bankene kjenne sine kryptokunder?</Source></p>
      </section>

      <section>
        <h2>Kjøpe Bitcoin i Nordea</h2>
        <p>
          Nordea annonserte at kundene fra desember 2025 får tilgang til en syntetisk ETP med Bitcoin som underliggende, laget av CoinShares.
          Produktet er rettet mot erfarne investorer og tilbys kun som ordreutførelse. Nordea gir altså ikke råd om det.
        </p>
        <p>Kilde: <Source href={SOURCES.nordea}>Nordea om børsnotert Bitcoin-produkt</Source></p>
      </section>

      <section>
        <h2>Kjøpe Bitcoin med SpareBank 1, Eika og andre banker</h2>
        <p>
          De fleste norske banker selger ikke kryptovaluta. Vanlig fremgangsmåte er å overføre kroner fra nettbanken til en kryptobørs som Firi, NBX eller Bare Bitcoin,
          og kjøpe Bitcoin der. Bankoverføring er normalt billigere enn kort eller Vipps.
        </p>
        <ol>
          <li>Opprett konto på en <InternalLink to="norway" navigateTo={navigateTo}>norsk kryptobørs</InternalLink> og bekreft med BankID.</li>
          <li>Overfør kroner fra banken til børsens kontonummer med riktig referanse.</li>
          <li>Kjøp Bitcoin og sjekk totalkostnaden før du bekrefter. Se <InternalLink to="home" navigateTo={navigateTo}>sammenligningen</InternalLink>.</li>
          <li>Ta vare på kvitteringer og transaksjonshistorikk. Banken kan be om dokumentasjon når du senere tar pengene tilbake.</li>
        </ol>
      </section>

      <section>
        <h2>Hva bør du velge?</h2>
        <p>
          Vil du ha Bitcoin samlet med aksjer og fond, og ikke trenger å flytte den, kan et ETP-produkt hos bank eller megler være enklest.
          Vil du eie Bitcoin selv, flytte den til en <InternalLink to="wallet" navigateTo={navigateTo}>egen lommebok</InternalLink> eller unngå årlige produktavgifter,
          er en kryptobørs mest direkte. Uansett bør du sammenligne totalkostnaden over hele perioden du har tenkt å eie.
        </p>
      </section>

      <aside className="card-premium p-5 text-sm text-slate-600">
        Bitcoin og Bitcoin-produkter er svært risikable, og du kan tape hele beløpet. Denne siden er generell informasjon, ikke investeringsrådgivning.
        Kontroller tilbyderens tillatelse hos <Source href={SOURCES.finanstilsynet}>Finanstilsynet</Source>.
      </aside>
    </ArticleLayout>
  );
}
