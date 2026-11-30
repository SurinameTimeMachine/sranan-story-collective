import type { Metadata } from 'next';
import Image from 'next/image';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'Home',
  description:
    'Sranan Story Collective brengt verhalen, erfgoed en onderzoek samen rond Surinaamse geschiedenissen en gemeenschappen.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Sranan Story Collective',
    description:
      'Sranan Story Collective brengt verhalen, erfgoed en onderzoek samen rond Surinaamse geschiedenissen en gemeenschappen.',
    url: '/',
  },
  twitter: {
    title: 'Sranan Story Collective',
    description:
      'Sranan Story Collective brengt verhalen, erfgoed en onderzoek samen rond Surinaamse geschiedenissen en gemeenschappen.',
  },
};

const kernboodschappen = [
  'Sranan Story Collective brengt verhalen samen die het gedeelde verleden zichtbaar maken en nieuwe toekomsten verbeelden.',
  'SSC verbindt community, erfgoed, creativiteit en onderzoek.',
  'Verhalen uit en over Suriname zijn essentieel voor historisch bewustzijn, identiteit en maatschappelijke dialoog.',
];

const cocreatiePunten = [
  'welk materiaal van betekenis is',
  'wat er in het archief ontbreekt',
  'hoe koloniaal archiefmateriaal gecontextualiseerd en gepresenteerd moet worden',
  'welke verhalen en publieke eindproducten op basis van de data ontwikkeld kunnen worden',
];

const teamLinks = [
  {
    name: 'Sharmila Badloe',
    href: 'https://www.huygens.knaw.nl/medewerkers/sharmila-badloe/',
  },
  {
    name: 'Dewi van Leeuwen Sastromedjo',
    href: 'https://www.huygens.knaw.nl/medewerkers/dewi-van-leeuwen-sastromedjo/',
  },
  {
    name: 'Angelique Hoogmoed',
    href: 'https://www.huygens.knaw.nl/medewerkers/angelique-hoogmoed/',
  },
  {
    name: 'Thunnis van Oort',
    href: 'https://www.huygens.knaw.nl/medewerkers/thunnis-van-oort/',
  },
  {
    name: 'Jona Schlegel',
    href: 'https://www.huygens.knaw.nl/medewerkers/jona-schlegel/',
  },
];

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://srananstorycollective.com/#organization',
  name: 'Sranan Story Collective',
  url: 'https://srananstorycollective.com',
  logo: 'https://srananstorycollective.com/ssc-logo.svg',
  description:
    'Sranan Story Collective brengt verhalen, erfgoed en onderzoek samen rond Surinaamse geschiedenissen en gemeenschappen.',
  sameAs: ['https://surinametijdmachine.org/', 'https://hdsc.ning.com/'],
  knowsAbout: [
    'Surinaamse geschiedenis',
    'diasporagemeenschappen',
    'erfgoed',
    'community verhalen',
  ],
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://srananstorycollective.com/#website',
  url: 'https://srananstorycollective.com',
  name: 'Sranan Story Collective',
  inLanguage: 'nl-NL',
  description:
    'Sranan Story Collective brengt verhalen, erfgoed en onderzoek samen rond Surinaamse geschiedenissen en gemeenschappen.',
  publisher: {
    '@id': 'https://srananstorycollective.com/#organization',
  },
};

function IbisIcon({
  src = '/red-ibis-5.svg',
  className = '',
}: {
  src?: string;
  className?: string;
}) {
  return (
    <Image
      src={src}
      alt=""
      width={12}
      height={8}
      aria-hidden="true"
      className={`h-2.5 w-auto shrink-0 ${className}`}
    />
  );
}

function IbisBullet({ text, icon }: { text: string; icon?: string }) {
  return (
    <li className="flex items-start gap-3">
      <IbisIcon src={icon ?? '/red-ibis-5.svg'} className="mt-2" />
      <span>{text}</span>
    </li>
  );
}

export default function Home() {
  return (
    <div className="relative flex flex-1 justify-center overflow-hidden">
      <Script
        id="ssc-org-jsonld"
        type="application/ld+json"
        strategy="beforeInteractive"
      >
        {JSON.stringify(organizationJsonLd)}
      </Script>
      <Script
        id="ssc-website-jsonld"
        type="application/ld+json"
        strategy="beforeInteractive"
      >
        {JSON.stringify(websiteJsonLd)}
      </Script>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_8%_10%,rgba(166,71,50,0.18),transparent_33%),radial-gradient(circle_at_92%_16%,rgba(55,84,59,0.2),transparent_35%),linear-gradient(170deg,rgba(255,255,255,0.9),rgba(242,240,235,0.78))]" />

      <Image
        src="/red-ibis-4.svg"
        alt=""
        width={126}
        height={118}
        style={{ width: 'auto', height: 'auto' }}
        aria-hidden="true"
        className="ibis-drift pointer-events-none absolute -left-8 top-28 opacity-25"
      />
      <Image
        src="/red-ibis-1.svg"
        alt=""
        width={84}
        height={82}
        style={{ width: 'auto', height: 'auto' }}
        aria-hidden="true"
        className="ibis-drift pointer-events-none absolute right-10 top-20 opacity-30"
      />

      <main className="z-10 w-full bg-transparent pb-12 pt-8 sm:pt-10">
        <header className="relative mx-auto grid w-full sm:min-h-[74vh] max-w-6xl content-center px-4 pb-10 sm:pb-16 sm:px-12">
          <div className="grid gap-8 sm:grid-cols-[300px_1fr] sm:items-center lg:grid-cols-[360px_1fr]">
            <Image
              src="/ssc-logo.svg"
              alt="Logo van Sranan Story Collective"
              width={320}
              height={350}
              priority
              className="mx-auto h-auto w-36 drop-shadow-[0_18px_34px_rgba(20,28,46,0.24)] sm:mx-0 sm:w-60 lg:w-72"
            />

            <div>
              <h1 className="text-4xl leading-tight text-(--ssc-river-night) sm:text-7xl lg:text-8xl">
                Sranan Story Collective
              </h1>
              <p className="mt-5 text-xl leading-8 sm:text-2xl sm:leading-9 text-(--ssc-river-night)/90">
                In het kort: SSC voegt het menselijk verhaal toe aan de Suriname
                Time Machine.
              </p>
              <p className="mt-5 max-w-4xl text-lg leading-9 text-(--ssc-river-night)/88">
                Samen met Surinaams-Nederlandse diasporagemeenschappen in
                Amsterdam en elders in Nederland bouwen we aan een uitnodigend
                platform waar verhalen gedeeld kunnen worden, met een boom als
                symbool voor verbinding en mensen als hart van het collectief.
              </p>
            </div>
          </div>

          <div className="mt-10 h-0.5 w-full bg-[linear-gradient(90deg,transparent,rgba(23,37,64,0.35),rgba(166,71,50,0.4),transparent)]" />
        </header>

        <section
          id="nieuwsbrief"
          aria-labelledby="newsletter-heading"
          className="mx-auto mb-12 w-full max-w-6xl px-4 sm:px-12"
        >
          <div className="flex flex-col gap-6 rounded-2xl bg-(--ssc-kankantrie-canopy) px-5 py-7 text-(--ssc-story-parchment) sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
            <div className="flex max-w-3xl items-start gap-5">
              <div className="hidden shrink-0 rounded-full bg-(--ssc-story-parchment) p-3 sm:block">
                <Image
                  src="/ssc-logo.svg"
                  alt=""
                  width={320}
                  height={350}
                  aria-hidden="true"
                  className="h-20 w-auto"
                />
              </div>
              <div>
              <h2
                id="newsletter-heading"
                className="text-3xl leading-tight sm:text-4xl"
              >
                Blijf op de hoogte
              </h2>
              <p className="mt-3 text-lg leading-8">
                Wil je horen over nieuwe verhalen, bijeenkomsten en manieren om
                mee te doen? Meld je aan voor de nieuwsbrief van het Sranan
                Story Collective. We sturen hem ongeveer één keer per kwartaal.
              </p>
              <p className="mt-2 text-base leading-7 text-(--ssc-story-parchment)/85">
                Je gegevens worden alleen gebruikt voor de nieuwsbrief. Afmelden
                kan altijd. Zie ons{' '}
                <a
                  href="/privacy-policy#nieuwsbrief"
                  className="border-b border-(--ssc-story-parchment)/60 pb-0.5 hover:border-(--ssc-story-parchment)"
                >
                  privacybeleid
                </a>
                .
              </p>
              </div>
            </div>
            <a
              href="https://forms.cloud.microsoft/e/BzqRkgjGha"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 self-start rounded-full bg-(--ssc-story-parchment) px-7 py-3 text-lg font-semibold text-(--ssc-river-night) transition-colors hover:bg-white lg:self-center"
            >
              <span className="text-(--ssc-river-night)">
                Meld je aan <span aria-hidden="true">→</span>
              </span>
              <span className="sr-only">
                (opent een formulier in een nieuw venster)
              </span>
            </a>
          </div>
        </section>

        <section
          id="lancering"
          aria-labelledby="launch-heading"
          className="mx-auto mb-12 w-full max-w-6xl px-4 sm:px-12"
        >
          <div className="overflow-hidden rounded-2xl border border-(--ssc-kankantrie-canopy)/20 bg-(--ssc-story-parchment)">
            <div className="bg-(--ssc-ibis-red) px-5 py-6 text-(--ssc-story-parchment) sm:px-8 lg:px-10">
              <p className="text-sm font-semibold uppercase tracking-[0.12em]">
                Verslag ·{' '}
                <time dateTime="2026-11-29">29 november 2026</time>
              </p>
              <h2 id="launch-heading" className="mt-3 max-w-3xl text-3xl leading-tight sm:text-5xl">
                Het Sranan Story Collective is gelanceerd
              </h2>
            </div>

            <div className="p-5 sm:p-8 lg:p-10">
              <div className="max-w-3xl space-y-4 text-lg leading-8">
                <p>
                  Op zondag 29 november 2026 is het Sranan Story Collective
                  gelanceerd in het Zandkasteel in Amsterdam-Zuidoost, samen met
                  de Suriname Time Machine. Ondanks weer en wind zat de zaal vol
                  met mensen die willen meedenken over hoe de Surinaamse
                  geschiedenis toegankelijker kan worden, voor iedereen van wie
                  die geschiedenis is.
                </p>
              </div>
              <figure className="mt-6">
                <Image
                  src="/lancering-2026/publiek.webp"
                  alt="Een volle zaal met publiek in het Zandkasteel tijdens de lancering."
                  width={1600}
                  height={971}
                  sizes="(min-width: 1152px) 1024px, calc(100vw - 72px)"
                  className="h-auto w-full rounded-lg"
                />
                <figcaption className="mt-2 text-base leading-7 text-(--ssc-river-night)/85">
                  Een volle zaal in het Zandkasteel, Amsterdam-Zuidoost.
                </figcaption>
              </figure>

              <h3 className="mt-8 text-2xl text-(--ssc-kankantrie-root) sm:text-3xl">
                Voorwerpen en verhalen
              </h3>
              <div className="mt-3 max-w-3xl space-y-4 text-lg leading-8">
                <p>
                  Bezoekers was gevraagd een voorwerp mee te nemen dat hen met
                  Suriname verbindt. Daardoor ontstonden meteen overal
                  gesprekken. Hariëtte Mingoen liet oorbellen van Surinaams goud
                  zien, een erfstuk van haar moeder. Ruben Brave bracht een
                  collage mee van zijn dochters met een pauwenbloem van Maria
                  Sibylla Merian. Jan Sjaarda, die opgroeide in Suriname, toonde
                  zijn boek met foto&apos;s die zijn vader in de jaren 1950 en
                  1960 maakte. Zulke voorwerpen en verhalen laten zien wat er
                  niet in het officiële koloniale archief staat.
                </p>
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <figure>
                  <Image
                    src="/lancering-2026/mingoen-djasmadi-oorbellen.webp"
                    alt="Hariëtte Mingoen en Lisa Djasmadi aan een tafel; Hariëtte houdt gouden oorbellen omhoog."
                    width={1600}
                    height={1200}
                    sizes="(min-width: 1152px) 500px, (min-width: 640px) 45vw, calc(100vw - 72px)"
                    className="h-auto w-full rounded-lg"
                  />
                  <figcaption className="mt-2 text-base leading-7 text-(--ssc-river-night)/85">
                    Hariëtte Mingoen (l), voorzitter van STICHJI, en Lisa
                    Djasmadi, die de samenwerking tussen STICHJI en de Suriname
                    Time Machine uitvoert. Hariëtte toont oorbellen van
                    Surinaams goud, een erfstuk van haar moeder.
                  </figcaption>
                </figure>
                <figure>
                  <Image
                    src="/lancering-2026/brave-lalbahadoersing-collage.webp"
                    alt="Ruben Brave en Bikram Lalbahadoersing; Ruben toont een ingelijste collage."
                    width={1600}
                    height={1200}
                    sizes="(min-width: 1152px) 500px, (min-width: 640px) 45vw, calc(100vw - 72px)"
                    className="h-auto w-full rounded-lg"
                  />
                  <figcaption className="mt-2 text-base leading-7 text-(--ssc-river-night)/85">
                    Ruben Brave (l) en Bikram Lalbahadoersing. Ruben toont een
                    collage van een afbeelding van zijn dochters en een
                    pauwenbloem van Maria Sibylla Merian, als symbool van
                    vrouwelijke veerkracht en autonomie. Meer:{' '}
                    <a
                      href="https://www.wisolidariteit.nl/essay/hoop-als-erfenis"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-b border-(--ssc-ibis-red)/60 pb-0.5 hover:border-(--ssc-river-night)"
                    >
                      Hoop als erfenis
                    </a>
                    .
                  </figcaption>
                </figure>
              </div>

              <h3 className="mt-10 text-2xl text-(--ssc-kankantrie-root) sm:text-3xl">
                Talkshow
              </h3>
              <div className="mt-3 max-w-3xl space-y-4 text-lg leading-8">
                <p>
                  In de talkshow onder leiding van Dewi van Leeuwen Sastromedjo
                  spraken Ragna Indra Heidweiler, Carlo Hoop, Jonathan Tjien
                  Fooh en Uriël Sabajo over de gaten in het koloniale archief,
                  en daarmee ook in de Suriname Time Machine. Het gesprek
                  leverde veel suggesties op om die gaten te vullen, zoals
                  mondelinge geschiedenis, liederen, scheepsjournalen en
                  hedendaagse kunst.
                </p>
              </div>
              <figure className="mt-6">
                <Image
                  src="/lancering-2026/talkshow.webp"
                  alt="Vijf mensen op een podium in gesprek tijdens de talkshow."
                  width={1600}
                  height={784}
                  sizes="(min-width: 1152px) 1024px, calc(100vw - 72px)"
                  className="h-auto w-full rounded-lg"
                />
                <figcaption className="mt-2 text-base leading-7 text-(--ssc-river-night)/85">
                  Talkshow met (v.l.n.r.) Uriël Sabajo, Jonathan Tjien Fooh,
                  Carlo Hoop en Ragna Indra Heidweiler, onder leiding van Dewi
                  van Leeuwen Sastromedjo (r).
                </figcaption>
              </figure>

              <div className="mt-10 max-w-3xl space-y-4 text-lg leading-8">
                <p>
                  Dank aan iedereen die erbij was, aan de panelleden en aan
                  iedereen die de middag mogelijk maakte. Het Sranan Story
                  Collective en de Suriname Time Machine worden ondersteund
                  door het Huygens Instituut, de KNAW (Citizen Science
                  Incubator), Stichting Pica en de KB Nationale Bibliotheek.
                </p>
                <p>
                  Dit is pas het begin. Wil je op de hoogte blijven?{' '}
                  <a
                    href="#nieuwsbrief"
                    className="border-b border-(--ssc-ibis-red)/60 pb-0.5 hover:border-(--ssc-river-night)"
                  >
                    Meld je aan voor de nieuwsbrief
                  </a>
                  . Wil je zelf een verhaal delen? Mail ons op{' '}
                  <a
                    href="mailto:Srananstorycollective@huygens.knaw.nl"
                    className="[overflow-wrap:anywhere] border-b border-(--ssc-ibis-red)/60 pb-0.5 hover:border-(--ssc-river-night)"
                  >
                    Srananstorycollective@huygens.knaw.nl
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="relative mx-auto w-full max-w-5xl px-6 pb-12 sm:px-12">
          <div className="absolute bottom-0 left-6 top-0 w-px bg-[linear-gradient(180deg,rgba(23,37,64,0.05),rgba(23,37,64,0.35),rgba(166,71,50,0.4),rgba(23,37,64,0.05))] sm:left-12" />

          <section id="collectief" className="relative py-8 pl-6 sm:pl-10">
            <h2 className="text-3xl sm:text-4xl text-(--ssc-river-night)">
              Wat is Sranan Story Collective?
            </h2>
            <p className="mt-4 leading-8 text-(--ssc-river-night)/92">
              SSC is de brug naar een duurzame, door community gedragen
              aanvulling op de Suriname Time Machine die verhalen, beelden,
              geluid, plekken en geschiedenis in samenhang toont en bewaart.
            </p>
            <p className="mt-4 leading-8 text-(--ssc-river-night)/92">
              Op deze manier voegt SSC het menselijke verhaal achter de
              koloniale archieven toe in samenwerking met de Surinaamse
              gemeenschappen.
            </p>
            <p className="mt-4 leading-8 text-(--ssc-river-night)/92">
              De community builders vormen samen met Afro-Surinaamse,
              Hindoestaanse, Javaanse, Marron, Chinese en Inheemse gemeenschap -
              iedereen die wortels heeft in Suriname - een nieuw collectief dat
              verhalen samenvoegt over Surinaams erfgoed.
            </p>
          </section>

          <section id="tijdmachine" className="relative py-8 pl-6 sm:pl-10">
            <div className="mb-4 text-sm uppercase tracking-[0.14em] text-(--ssc-kankantrie-canopy)">
              Verbinding met de Suriname Time Machine
            </div>
            <h2 className="text-3xl sm:text-4xl text-(--ssc-kankantrie-canopy)">
              Wat is Suriname Time Machine?
            </h2>
            <p className="mt-4 leading-8 text-(--ssc-river-night)/92">
              De Suriname Time Machine integreert een steeds groeiend aantal databanken
              uit het Surinaamse verleden, beheerd door verschillende
              erfgoedinstellingen, op een digitale kaart. Onderzoekers kunnen
              daardoor efficiënter en nauwkeuriger werken. Mensen die hun
              familiegeschiedenis onderzoeken vinden informatie gemakkelijker
              terug, ook wanneer namen of adressen in de loop van de tijd zijn
              veranderd.
            </p>
            <p className="mt-4 leading-8 text-(--ssc-river-night)/92">
              De Suriname Time Machine richt zich op het digitaal uitbreiden en
              toegankelijker maken van de Surinaamse geschiedenis voor
              historisch- en stamboomonderzoek.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold text-(--ssc-river-night)">
              <a
                href="https://surinametijdmachine.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-b-2 border-(--ssc-ibis-red)/60 pb-1 hover:border-(--ssc-river-night)"
              >
                <IbisIcon src="/red-ibis-2.svg" className="mt-0.5" />
                surinametijdmachine.org
              </a>
              <a
                href="https://hdsc.ning.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-b-2 border-(--ssc-ibis-red)/60 pb-1 hover:border-(--ssc-river-night)"
              >
                <IbisIcon src="/red-ibis-3.svg" className="mt-0.5" />
                hdsc.ning.com
              </a>
            </div>
          </section>

          <section id="cocreatie" className="relative py-8 pl-6 sm:pl-10">
            <blockquote className="border-l-2 border-(--ssc-ibis-red) pl-5 text-lg leading-8 text-(--ssc-river-night)/86 italic">
              “Wij streven ernaar een uitnodigend en toegankelijk platform te
              creëren waar mensen zich vrij en veilig voelen om hun verhalen te
              delen.”
            </blockquote>
          </section>

          <section className="relative py-8 pl-6 sm:pl-10">
            <h2 className="text-3xl sm:text-4xl text-(--ssc-ibis-red)">
              Methodologie en co-creatie
            </h2>
            <p className="mt-4 leading-8 text-(--ssc-river-night)/92">
              In dit project houdt co-creatie in: het betrekken van
              gemeenschapsbouwers en leden van de gemeenschap bij discussies
              over:
            </p>
            <ul className="mt-4 space-y-2 text-(--ssc-river-night)/92">
              {cocreatiePunten.map((punt, index) => (
                <IbisBullet
                  key={punt}
                  text={punt}
                  icon={index % 2 === 0 ? '/red-ibis-5.svg' : '/red-ibis-6.svg'}
                />
              ))}
            </ul>
            <p className="mt-4 leading-8 text-(--ssc-river-night)/92">
              In deze fase combineert de methodologie bestaande
              participatievormen van de Suriname Time Machine, zoals mapathons
              en dataverrijking, met de gemeenschapsopbouw, consultatie en
              toekomstige vertelvormen van SSC.
            </p>
          </section>

          <section className="relative py-8 pl-6 sm:pl-10">
            <h2 className="text-3xl sm:text-4xl text-(--ssc-river-night)">
              Kernboodschappen
            </h2>
            <ul className="mt-4 space-y-3 leading-8 text-(--ssc-river-night)/92">
              {kernboodschappen.map((item, index) => (
                <IbisBullet
                  key={item}
                  text={item}
                  icon={index === 1 ? '/red-ibis-1.svg' : '/red-ibis-3.svg'}
                />
              ))}
            </ul>
          </section>

          <section id="team" className="relative py-8 pl-6 sm:pl-10">
            <h2 className="text-3xl sm:text-4xl text-(--ssc-river-night)">Het team</h2>
            <p className="mt-4 leading-8 text-(--ssc-river-night)/92">
              Het team van SSC bestaat uit drie community builders: Sharmila
              Badloe, Dewi van Leeuwen Sastromedjo en Angelique Hoogmoed.
            </p>
            <p className="mt-4 leading-8 text-(--ssc-river-night)/92">
              De onderzoekslijn via de Suriname Time Machine is zichtbaar in de
              samenwerking met Thunnis van Oort (projectleider) en Jona Schlegel
              (data en design).
            </p>
            <p className="mt-4 leading-8 text-(--ssc-river-night)/92">
              Bio-links:
            </p>
            <ul className="mt-3 space-y-2 text-(--ssc-river-night)/92">
              {teamLinks.map((member, index) => (
                <li key={member.name} className="flex items-start gap-3">
                  <IbisIcon
                    src={
                      index % 2 === 0 ? '/red-ibis-2.svg' : '/red-ibis-1.svg'
                    }
                    className="mt-1"
                  />
                  {member.href ? (
                    <a
                      href={member.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border-b-2 border-(--ssc-ibis-red)/60 pb-1 hover:border-(--ssc-river-night)"
                    >
                      {member.name}
                    </a>
                  ) : (
                    <span>
                      {member.name}{' '}
                      <span className="opacity-70">(link volgt)</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section id="bereik" className="relative py-8 pl-6 sm:pl-10">
            <h2 className="text-3xl sm:text-4xl text-(--ssc-kankantrie-root)">
              Communicatie en publieksbereik
            </h2>
            <p className="mt-4 leading-8 text-(--ssc-river-night)/92">
              Vanwege beperkte inzetbaarheid communiceren wij vooralsnog per
              kwartaal nieuwsbrieven en delen wij updates en
              contactmogelijkheden via de kanalen die op dat moment beschikbaar
              zijn. Je kunt je{' '}
              <a
                href="#nieuwsbrief"
                className="border-b border-(--ssc-ibis-red)/60 pb-0.5 hover:border-(--ssc-river-night)"
              >
                hier aanmelden voor de nieuwsbrief
              </a>
              .
            </p>
            <p className="mt-4 leading-8 text-(--ssc-river-night)/92">
              We komen graag in contact met iedereen die hieraan een bijdrage
              wil leveren. We komen ook graag naar bestaande activiteiten om dit
              samen te bespreken.
            </p>
            <p className="mt-4 leading-8 text-(--ssc-river-night)/92">
              Wie iemand uit het team rechtstreeks wil benaderen, kan terecht in
              het{' '}
              <a
                href="#team"
                className="border-b border-(--ssc-ibis-red)/60 pb-0.5 hover:border-(--ssc-river-night)"
              >
                teamoverzicht
              </a>{' '}
              hierboven, of je kunt ons mailen op{' '}
              <a
                href="mailto:Srananstorycollective@huygens.knaw.nl"
                className="border-b border-(--ssc-ibis-red)/60 pb-0.5 hover:border-(--ssc-river-night)"
              >
                Srananstorycollective@huygens.knaw.nl
              </a>
              .
            </p>
            <p className="mt-4 leading-8 text-(--ssc-river-night)/92">
              Onze website is nog in aanbouw.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
