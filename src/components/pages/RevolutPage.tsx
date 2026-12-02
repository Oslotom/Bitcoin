import ArticleLayout, { InternalLink, type NavigateFn } from './ArticleLayout';

const FEES_URL = 'https://www.revolut.com/nb-NO/legal/exchangingcryptocurrenciespersonalfees/';

const plans = [
  { plan: 'Standard og Plus', fee: '1,49 %', min: '0,99–2,99 €' },
  { plan: 'Premium og Metal', fee: '0,99 %', min: '0,99–1,99 €' },
  { plan: 'Ultra', fee: '0,49 %', min: '0,99 €' },
];

export default function RevolutPage({ navigateTo }: { navigateTo: NavigateFn }) {
  return (
    <ArticleLayout
      page="revolut"
      title={<>Kjøpe Bitcoin med <span className="text-brand">Revolut</span> i Norge</>}
      intro="Revolut lar deg kjøpe Bitcoin i appen, men prisen avhenger av abonnement, beløp og et påslag i kursen. Her er gebyrene, hva som kommer i tillegg, og hvordan Revolut står seg mot norske børser."
      related={['norway', 'bank', 'wallet', 'research']}
      navigateTo={navigateTo}
    >
      <section>
        <h2>Kort oppsummert</h2>
        <ul>
          <li>Du kan kjøpe, selge og ta ut Bitcoin i Revolut-appen.</li>
          <li>Gebyret er enten en prosentsats eller et minimumsgebyr, det som er høyest. Satsen avhenger av abonnementet ditt.</li>
          <li>I tillegg kan kursen inneholde spread, også et påslag Revolut legger til selv.</li>
          <li>På Standard og Plus teller kryptobytter mot en månedlig grense for gebyrfri veksling.</li>
          <li>Uttak av Bitcoin koster et servicegebyr på 3 € pluss nettverksgebyr.</li>
        </ul>
      </section>

      <section>
        <h2>Revolut-gebyrer for kjøp av Bitcoin</h2>
        <p>Ifølge Revolut sin gebyrside for Norge betaler du det høyeste av prosentsatsen og minimumsgebyret:</p>
        <div className="overflow-x-auto rounded-2xl border border-slate-100">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Revolut-gebyrer for kryptovaluta per abonnement</caption>
            <thead className="bg-slate-50"><tr><th scope="col" className="p-4">Abonnement</th><th scope="col" className="p-4">Prosentsats</th><th scope="col" className="p-4">Minimumsgebyr (kjøp under 200 €)</th></tr></thead>
            <tbody>
              {plans.map((p) => (
                <tr key={p.plan} className="border-t border-slate-100"><th scope="row" className="p-4">{p.plan}</th><td className="p-4">{p.fee}</td><td className="p-4">{p.min}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-slate-500">
          Minimumsgebyret vises i lokal valuta i appen. Satsene gjaldt da vi kontrollerte siden 2. desember 2026 – se{' '}
          <a href={FEES_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand hover:underline">Revolut sine gebyrer</a> for gjeldende priser.
        </p>
      </section>

      <section>
        <h2>Dette kommer i tillegg</h2>
        <ul>
          <li><strong>Spread:</strong> Revolut skriver at spreaden består av markedets spread og et eget påslag fra Revolut. Påslaget står ikke som en fast sats, så sammenlign totalprisen i appen.</li>
          <li><strong>Grense for gebyrfri veksling:</strong> På Standard koster vekslinger over 1 000 € i måneden 1 % ekstra, og på Plus 0,5 % over 3 000 €. Kryptobytter teller med i grensen sammen med vanlig valutaveksling.</li>
          <li><strong>Uttak:</strong> 3 € i servicegebyr for Bitcoin pluss nettverksgebyr, vist i appen før du bekrefter.</li>
          <li><strong>Ingen gebyr</strong> for oppbevaring eller innskudd.</li>
        </ul>
      </section>

      <section>
        <h2>Regneeksempel: 10 000 kr på Standard</h2>
        <p>
          Et kjøp for 10 000 kr er over 200 €, så prosentsatsen gjelder: 1,49 % gir om lag 149 kr i gebyr. Spread kommer i tillegg.
          Har du allerede vekslet mye samme måned, kan grensen for gebyrfri veksling gi ytterligere 1 %. Til sammenligning er handelsgebyret 0,7 % hos de norske børsene i vår modell,
          men også der kommer spread i tillegg. Se <InternalLink to="home" navigateTo={navigateTo}>totalkostnaden i sammenligningen</InternalLink>.
        </p>
      </section>

      <section>
        <h2>Revolut eller norsk kryptobørs?</h2>
        <ul>
          <li><strong>Revolut</strong> passer hvis du allerede bruker appen, kjøper små beløp av og til og har Premium, Metal eller Ultra.</li>
          <li><strong>En <InternalLink to="norway" navigateTo={navigateTo}>norsk børs</InternalLink></strong> gir ofte lavere sats for vanlige kunder, innskudd i kroner fra norsk bank og skatterapport tilpasset norsk skattemelding.</li>
        </ul>
        <p>
          Uansett hvor du kjøper, må gevinst ved salg føres i skattemeldingen. Les om <InternalLink to="tax" navigateTo={navigateTo}>skatt på Bitcoin</InternalLink>, og vurder en{' '}
          <InternalLink to="wallet" navigateTo={navigateTo}>egen lommebok</InternalLink> for større beløp.
        </p>
      </section>

      <aside className="card-premium p-5 text-sm text-slate-600">
        Vi har ikke avtale med Revolut og mottar ingen provisjon. Bitcoin er svært risikabelt, og du kan tape hele beløpet. Dette er generell informasjon, ikke investeringsrådgivning.
      </aside>
    </ArticleLayout>
  );
}
