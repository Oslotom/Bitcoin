import type { Page } from '../routes';

// Eksterne kilder og videre lesning per side. Bare primærkilder og offentlige
// myndigheter/tilbydere – ingen henvisningslenker. Vises nederst i ArticleLayout.
export interface ExternalLink { label: string; url: string; publisher: string }

const L = {
  finanstilsynet: { label: 'Investeringer i kryptoeiendeler kan være risikable', url: 'https://www.finanstilsynet.no/nyhetsarkiv/nyheter/2025/investeringer-i-kryptoeiendeler-kan-vare-risikable/', publisher: 'Finanstilsynet' },
  finanstilsynetHome: { label: 'Sjekk om en tilbyder har tillatelse', url: 'https://www.finanstilsynet.no/', publisher: 'Finanstilsynet' },
  skatteetaten: { label: 'Skatteregler for virtuell valuta', url: 'https://www.skatteetaten.no/person/skatt/hjelp-til-riktig-skatt/aksjer-og-verdipapirer/om/virtuell-valuta/skatteregler---virtuell-valuta/', publisher: 'Skatteetaten' },
  skatteetatenOm: { label: 'Kryptovaluta og skattemeldingen', url: 'https://www.skatteetaten.no/person/skatt/hjelp-til-riktig-skatt/aksjer-og-verdipapirer/om/virtuell-valuta/', publisher: 'Skatteetaten' },
  norgesBank: { label: 'Undersøkelse om kryptoeiendeler i Norge 2026', url: 'https://www.norges-bank.no/aktuelt/publikasjoner/Norges-Bank-Memo-/2026/nb-memo-6-2026-kryptoundersokelse/nettrapport-nb-memo-6-2026-kryptoundersokelse/', publisher: 'Norges Bank' },
  firi: { label: 'Priser og gebyrer', url: 'https://firi.com/no/om-oss/priser', publisher: 'Firi' },
  nbx: { label: 'Gebyrer og vilkår', url: 'https://nbx.com/en/tpor', publisher: 'NBX' },
  bare: { label: 'Avgifter', url: 'https://barebitcoin.no/avgifter', publisher: 'Bare Bitcoin' },
  binance: { label: 'Handelsgebyrer', url: 'https://www.binance.com/en/fee/trading', publisher: 'Binance' },
  coinbase: { label: 'Om Advanced Trade og gebyrer', url: 'https://help.coinbase.com/en-gb/coinbase/trading-and-funding/advanced-trade/what-is-advanced-trade', publisher: 'Coinbase' },
  revolutFees: { label: 'Gebyrer for kryptovaluta', url: 'https://www.revolut.com/nb-NO/legal/exchangingcryptocurrenciespersonalfees/', publisher: 'Revolut' },
  nordnet: { label: 'Investere i kryptovaluta', url: 'https://www.nordnet.no/marked/kryptovaluta', publisher: 'Nordnet' },
  nordnetTax: { label: 'Kryptoinstrumenter i skattemeldingen', url: 'https://www.nordnet.no/faq/skatt-og-skattemelding/skatt-pa-aksje-og-fondskonto/hvordan-rapportere-krypto-og-bitcoin-instrumenter-i-skattemeldingen', publisher: 'Nordnet' },
  dnb: { label: 'Hvorfor må bankene kjenne sine kryptokunder?', url: 'https://www.dnb.no/dnbnyheter/no/meninger/hvorfor-ma-bankene-kjenne-sine-krypto-kunder-', publisher: 'DNB' },
  nordea: { label: 'Børsnotert produkt som følger Bitcoin', url: 'https://www.nordea.com/no/nyheter/nordea-vil-tilby-kunder-tilgang-til-et-borsnotert-produkt-som-folger-bitcoin', publisher: 'Nordea' },
  coinbaseSpot: { label: 'BTC-NOK spotpris (API)', url: 'https://api.coinbase.com/v2/prices/BTC-NOK/spot', publisher: 'Coinbase' },
} satisfies Record<string, ExternalLink>;

const exchanges = [L.firi, L.nbx, L.bare];

export const EXTERNAL_LINKS: Partial<Record<Page, ExternalLink[]>> = {
  overview: [L.finanstilsynet, L.finanstilsynetHome, L.skatteetaten, L.norgesBank, ...exchanges],
  price: [L.coinbaseSpot, L.norgesBank, L.finanstilsynet],
  norway: [...exchanges, L.finanstilsynetHome, L.finanstilsynet, L.norgesBank],
  firiNbx: [L.firi, L.nbx, L.skatteetaten],
  firiBare: [L.firi, L.bare, L.skatteetaten],
  nbxBare: [L.nbx, L.bare, L.skatteetaten],
  vipps: [L.firi, L.finanstilsynet, ...exchanges.slice(1)],
  tax: [L.skatteetaten, L.skatteetatenOm, L.nordnetTax, L.norgesBank],
  calculator: [...exchanges, L.binance, L.coinbase],
  research: [...exchanges, L.binance, L.coinbase, L.revolutFees, L.coinbaseSpot],
  about: [L.finanstilsynet, L.skatteetaten, L.coinbaseSpot],
  bank: [L.nordnet, L.nordnetTax, L.dnb, L.nordea, L.finanstilsynetHome],
  sell: [L.skatteetaten, L.skatteetatenOm, L.dnb, ...exchanges],
  wallet: [L.finanstilsynet, L.finanstilsynetHome, L.skatteetaten],
  revolut: [L.revolutFees, L.finanstilsynetHome, L.skatteetaten, ...exchanges],
};
