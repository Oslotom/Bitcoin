import ArticleLayout, { InternalLink, type NavigateFn } from './ArticleLayout';

const FINANSTILSYNET_URL = 'https://www.finanstilsynet.no/';

export default function WalletPage({ navigateTo }: { navigateTo: NavigateFn }) {
  return (
    <ArticleLayout
      page="wallet"
      title={<>Bitcoin-lommebok: <span className="text-brand">slik oppbevarer du Bitcoin trygt</span></>}
      intro="Skal Bitcoin ligge på børsen, i en app på mobilen eller på en maskinvarelommebok? Her er forskjellene, fordelene og hva du må passe på – særlig gjenopprettingsordene."
      related={['overview', 'norway', 'sell', 'tax']}
      navigateTo={navigateTo}
    >
      <section>
        <h2>Tre måter å oppbevare Bitcoin på</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-100">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Typer Bitcoin-lommebøker</caption>
            <thead className="bg-slate-50"><tr><th scope="col" className="p-4">Type</th><th scope="col" className="p-4">Hvem har nøklene?</th><th scope="col" className="p-4">Passer for</th><th scope="col" className="p-4">Viktigste risiko</th></tr></thead>
            <tbody>
              <tr className="border-t border-slate-100"><th scope="row" className="p-4">På børsen</th><td className="p-4">Børsen</td><td className="p-4">Små beløp, nybegynnere, de som handler ofte</td><td className="p-4">Konkurs, hacking eller frysing av konto hos børsen</td></tr>
              <tr className="border-t border-slate-100"><th scope="row" className="p-4">App-lommebok (mobil)</th><td className="p-4">Du</td><td className="p-4">Mellomstore beløp, betalinger</td><td className="p-4">Skadevare, tapt telefon uten backup</td></tr>
              <tr className="border-t border-slate-100"><th scope="row" className="p-4">Maskinvarelommebok</th><td className="p-4">Du</td><td className="p-4">Større beløp og langsiktig sparing</td><td className="p-4">Tapte gjenopprettingsord, falske enheter</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>Må jeg flytte Bitcoin fra børsen?</h2>
        <p>
          Nei, det er ikke et krav. Mange lar mindre beløp ligge på en regulert norsk børs. Men så lenge Bitcoinen ligger på børsen, er det børsen som
          kontrollerer nøklene. Jo større beløpet er, desto mer taler for en egen lommebok der bare du har nøklene. Sjekk at børsen tillater uttak av Bitcoin –
          se <InternalLink to="norway" navigateTo={navigateTo}>oversikten over norske børser</InternalLink>.
        </p>
      </section>

      <section>
        <h2>Gjenopprettingsord: det viktigste du eier</h2>
        <p>
          En egen lommebok gir deg vanligvis 12 eller 24 ord (seed phrase). Med dem kan hvem som helst flytte Bitcoinen din, og uten dem kan du miste den for godt.
        </p>
        <ul>
          <li>Skriv ordene ned på papir eller metall. Ikke ta bilde, og ikke lagre dem i skyen, e-post eller notatapp.</li>
          <li>Oppbevar dem et trygt sted, gjerne med en kopi et annet sted.</li>
          <li>Ingen seriøs børs, bank eller support vil noen gang be om ordene. Den som spør, er en svindler.</li>
          <li>Kjøp maskinvarelommebok direkte fra produsenten, ikke brukt eller fra ukjente selgere.</li>
        </ul>
      </section>

      <section>
        <h2>Slik flytter du Bitcoin til egen lommebok</h2>
        <ol>
          <li>Sett opp lommeboken og skriv ned gjenopprettingsordene.</li>
          <li>Kopier en mottaksadresse fra lommeboken og kontroller de første og siste tegnene.</li>
          <li>Send et lite testbeløp fra børsen og vent til det kommer frem.</li>
          <li>Send resten. Børsen tar normalt et nettverks- eller uttaksgebyr.</li>
        </ol>
        <p>Å flytte Bitcoin mellom egne lommebøker er ikke et salg og utløser ikke skatt, men ta vare på historikken. Les mer om <InternalLink to="tax" navigateTo={navigateTo}>skatt på Bitcoin</InternalLink>.</p>
      </section>

      <section>
        <h2>Vanlige svindelforsøk</h2>
        <ul>
          <li>Falske «support»-kontoer som ber deg logge inn eller oppgi ord og BankID-koder.</li>
          <li>Falske lommebok-apper og nettsider som ligner de ekte.</li>
          <li>Tilbud om garantert avkastning eller «gjenoppretting» av tapte midler mot betaling.</li>
        </ul>
        <p>Del aldri BankID-koder eller gjenopprettingsord. Finanstilsynet har advarsler om useriøse aktører (<a href={FINANSTILSYNET_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand hover:underline">finanstilsynet.no</a>).</p>
      </section>

      <aside className="card-premium p-5 text-sm text-slate-600">
        Generell informasjon. Vi anbefaler ikke bestemte lommebok-produkter og mottar ingen provisjon.
      </aside>
    </ArticleLayout>
  );
}
