import React from "react";

const sections = [
  {
    no: "01",
    part: "1",
    label: "Opening",
    title: "BP is not only a gas station.",
    subtitle: "It is a fuel stop, a mini-supermarket, a coffee corner — and, after dark, something more interesting.",
    type: "hero"
  },
  {
    no: "02",
    part: "1",
    label: "Object",
    title: "One room. Three functions.",
    subtitle: "Fuel. Convenience retail. Coffee and bakery.",
    type: "three"
  },
  {
    no: "03",
    part: "1",
    label: "Diagnosis",
    title: "The weak spots are not dramatic. But they are visible.",
    subtitle: "Small frictions reduce the station’s potential as a real convenience destination.",
    type: "problems"
  },
  {
    no: "04",
    part: "1",
    label: "Consumer behaviour",
    title: "The customer has two dead minutes at the pump.",
    subtitle: "BP owns the customer’s attention before the customer even enters the shop.",
    type: "quote",
    quote: "Waiting is attention. Attention can become conversion."
  },
  {
    no: "05",
    part: "2",
    label: "Provocation",
    title: "In Ukraine, a gas station can feel like a roadside restaurant.",
    subtitle: "In Vienna, this BP still feels like a legal convenience box with coffee attached.",
    type: "compare"
  },
  {
    no: "06",
    part: "2",
    label: "Assortment gap",
    title: "The food offer solves hunger. It does not create desire.",
    subtitle: "Sandwiches are useful. But they rarely make a place memorable.",
    type: "quote",
    quote: "Useful is not the same as memorable."
  },
  {
    no: "07",
    part: "2",
    label: "Legal insight",
    title: "The most interesting product is not coffee. It is permission.",
    subtitle: "After supermarkets close, the gas station becomes a legal retail loophole.",
    type: "legal"
  },
  {
    no: "08",
    part: "2",
    label: "Night economy",
    title: "After 22:00, the same store becomes a different store.",
    subtitle: "Daytime BP: caffeine and snacks. Night BP: alcohol, tobacco, and urgency.",
    type: "timelineNight"
  },
  {
    no: "09",
    part: "2",
    label: "Gendered insight",
    title: "The fruit island looked decorative. It was not.",
    subtitle: "The cashier said women buy bananas and bio-products more often than men.",
    type: "twoCards"
  },
  {
    no: "10",
    part: "3",
    label: "Core insight",
    title: "BP has ingredients. It lacks atmosphere.",
    subtitle: "The assortment exists, but the place still feels transactional.",
    type: "quote",
    quote: "People do not browse. They complete a mission."
  },
  {
    no: "11",
    part: "3",
    label: "Recommendation 1",
    title: "Make Wild Bean Cafe feel like a place, not a machine.",
    subtitle: "Warmer light. Better smell. Small rituals. A reason to stay.",
    type: "list",
    items: [
      "Warmer light over the cafe corner",
      "Coffee of the day on a small chalkboard",
      "Barista at peak hours",
      "Sockets, Wi-Fi sign, window counter"
    ]
  },
  {
    no: "12",
    part: "3",
    label: "Recommendation 2",
    title: "Build three micro-formats inside one BP.",
    subtitle: "Morning fuel. Healthy quick stop. Night survival shop.",
    type: "timelineFormats"
  },
  {
    no: "13",
    part: "3",
    label: "Recommendation 3",
    title: "Fix the future-facing gaps.",
    subtitle: "More pump capacity at peak times. EV charging. Better ready meals. More bio products.",
    type: "future"
  },
  {
    no: "14",
    part: "3",
    label: "Close",
    title: "Turn the stop into a destination.",
    subtitle: "BP already owns the customer’s route. Now it has to earn the customer’s time.",
    type: "final"
  }
];

const references = [
  "BP. (n.d.). Wien 01, Franz Josefskai 17/Morzinpl. BP service-station locator. https://map.bp.com/de-AT/AT/tankstelle/wien/wien-01-franz-josefskai-17-morzinpl/726",
  "BP. (2024a). Our history. BP Global. https://www.bp.com/en/global/corporate/who-we-are/our-history.html",
  "BP. (2024b). Wild Bean Cafe at our service stations. BP Global. https://www.bp.com/en/global/corporate/products-and-services/wild-bean-cafe.html",
  "Bundesministerium für Wirtschaft, Energie und Tourismus. (n.d.). Öffnungszeiten. https://www.bmwet.gv.at/Themen/Unternehmen/Gewerbe/Oeffnungszeiten.html",
  "Coley, A., & Burgess, B. (2003). Gender differences in cognitive and affective impulse buying. Journal of Fashion Marketing and Management, 7(3), 282–295. https://doi.org/10.1108/13612020310484834",
  "Creative Displays Now. (2021, November 8). Types of retail store layouts. https://www.creativedisplaysnow.com/types-retail-store-layouts/",
  "Dittmar, H., Beattie, J., & Friese, S. (1995). Gender identity and material symbols: Objects and decision considerations in impulse purchases. Journal of Economic Psychology, 16(3), 491–511. https://doi.org/10.1016/0167-4870(95)00023-H",
  "H&S Energy Group. (2025, June 30). Increasing impulse buys in your c-store. https://hnsenergygroup.com/impulse-buys/",
  "Katz, E. (2025, April 4). Small store, big sales: How to maximize impulse purchases. Inc. https://www.inc.com/elie-katz/small-store-big-sales-how-to-maximize-impulse-purchases/91171870",
  "Öffnungszeitengesetz 2003 [Austrian Shop Opening Hours Act 2003], BGBl. I Nr. 48/2003 (as amended). https://www.ris.bka.gv.at/",
  "PAYBACK. (2024). PAYBACK in Österreich: Punkte sammeln bei BP, BILLA, dm und mehr. https://www.payback.at",
  "persoenlich.com. (2001, November 13). Zunehmend wird Red Bull auch von Hausfrauen entdeckt. Persönlich. https://www.persoenlich.com/marketing/zunehmend-wird-red-bull-auch-von-hausfrauen-entdeckt-235728",
  "Red Bull GmbH. (2025). Company facts and figures 2024. https://www.redbull.com/int-en/energydrink/company-figures",
  "REWE Group. (2022, March 16). BILLA NOW: Neues Convenience-Format an BP-Tankstellen. REWE Group Newsroom. https://www.rewe-group.at/de/newsroom",
  "Solomon, M. R., & Russell, C. A. (2024). Consumer behavior: Buying, having, and being (14th ed.). Pearson.",
  "Wirtschaftskammer Österreich. (2016, January 26). Öffnungszeiten an Tankstellen. WKO. https://www.wko.at/oe/transport-verkehr/garagen-tankstellen-serviceunternehmungen/oeffnungszeiten-tankstellen"
];

function PartBadge({ part, dark = false }) {
  return (
    <span className={"inline-flex h-10 w-10 items-center justify-center rounded-full border text-sm font-medium " + (dark ? "border-black/20 text-black" : "border-white/15 text-white")}>{part}</span>
  );
}

function SectionHeader({ section, dark = false }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <PartBadge part={section.part} dark={dark} />
      <div className={"text-xs tracking-[0.3em] uppercase " + (dark ? "text-black/40" : "text-white/35")}>{section.no} / {section.label}</div>
    </div>
  );
}

function TitleBlock({ section, dark = false }) {
  return (
    <div className="mt-10 max-w-5xl">
      <h2 className={"text-5xl font-semibold leading-[0.95] tracking-[-0.07em] md:text-7xl " + (dark ? "text-black" : "text-white")}>{section.title}</h2>
      <p className={"mt-6 max-w-3xl text-xl leading-relaxed " + (dark ? "text-black/60" : "text-white/55")}>{section.subtitle}</p>
    </div>
  );
}

function Card({ title, text, dark = false }) {
  return (
    <div className={"rounded-3xl border p-6 " + (dark ? "border-black/10 bg-black/5" : "border-white/10 bg-white/5")}>
      <div className={"text-2xl font-medium tracking-[-0.04em] " + (dark ? "text-black" : "text-white")}>{title}</div>
      <p className={"mt-4 text-sm leading-relaxed " + (dark ? "text-black/60" : "text-white/55")}>{text}</p>
    </div>
  );
}

function ContentBlock({ section }) {
  if (section.type === "hero") {
    return (
      <section id="section-01" className="relative min-h-screen overflow-hidden rounded-[2rem] border border-white/10 bg-[#050505] p-8 md:p-12">
        <SectionHeader section={section} />
        <div className="relative z-10 mt-24 max-w-6xl">
          <div className="mb-6 text-sm tracking-[0.45em] text-white/40 uppercase">BP + BILLA NOW + Wild Bean Cafe</div>
          <h1 className="text-6xl font-semibold leading-[0.88] tracking-[-0.08em] text-white md:text-9xl">{section.title}</h1>
          <p className="mt-8 max-w-3xl text-2xl leading-relaxed text-white/60">{section.subtitle}</p>
        </div>
        <div className="absolute bottom-8 left-8 right-8 grid gap-4 text-sm text-white/45 md:grid-cols-3">
          <div className="border-t border-white/15 pt-3">Webster Vienna Private University</div>
          <div className="border-t border-white/15 pt-3">Consumer Behaviour</div>
          <div className="border-t border-white/15 pt-3">Spring Semester 2026</div>
        </div>
      </section>
    );
  }

  if (section.type === "three") {
    return (
      <section id="section-02" className="min-h-screen rounded-[2rem] border border-white/10 bg-[#070707] p-8 md:p-12">
        <SectionHeader section={section} />
        <TitleBlock section={section} />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <Card title="Fuel stop" text="The original reason to visit: fast, functional, necessary." />
          <Card title="BILLA NOW" text="A curated convenience shop for drinks, snacks, groceries and impulse goods." />
          <Card title="Wild Bean Cafe" text="Coffee, bakery and seating — but still not a full cafe experience." />
        </div>
        <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6 text-2xl leading-snug tracking-[-0.04em] text-white/80">
          The strategic problem: three functions exist in one room, but they do not yet create one strong destination.
        </div>
      </section>
    );
  }

  if (section.type === "problems") {
    return (
      <section id="section-03" className="min-h-screen rounded-[2rem] border border-white/10 bg-[#070707] p-8 md:p-12">
        <SectionHeader section={section} />
        <TitleBlock section={section} />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <Card title="Limited food assortment" text="Mostly sandwiches, bakery and snacks. Few salads, warm meals or ready-to-heat dishes." />
          <Card title="Pump bottleneck" text="At peak hours, the number of fuel points can create queues and frustration." />
          <Card title="No EV charging layer" text="The location does not strongly signal readiness for the next mobility habit." />
          <Card title="Weak healthy/bio offer" text="Healthy options exist, but they are small, quiet and not emotionally framed." />
        </div>
      </section>
    );
  }

  if (section.type === "compare") {
    return (
      <section id="section-05" className="min-h-screen rounded-[2rem] border border-white/10 bg-[#050505] p-8 md:p-12">
        <SectionHeader section={section} />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <div className="mb-8 text-xs tracking-[0.32em] text-white/40 uppercase">Ukraine model</div>
            <h2 className="text-5xl font-semibold leading-none tracking-[-0.07em] text-white">Roadside restaurant energy</h2>
            <div className="mt-10 space-y-3 text-lg text-white/65">
              <p>Hot meals</p>
              <p>Salads</p>
              <p>Proper lunch logic</p>
              <p>Food as a reason to stop</p>
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <div className="mb-8 text-xs tracking-[0.32em] text-white/40 uppercase">Vienna BP model</div>
            <h2 className="text-5xl font-semibold leading-none tracking-[-0.07em] text-white">Convenience box energy</h2>
            <div className="mt-10 space-y-3 text-lg text-white/65">
              <p>Sandwiches</p>
              <p>Bakery</p>
              <p>Snacks</p>
              <p>Food as a quick fix</p>
            </div>
          </div>
        </div>
        <div className="mt-6 rounded-3xl border border-white/10 bg-white/10 p-6 text-3xl font-medium leading-tight tracking-[-0.055em] text-white">
          Provocation: the Austrian station is legally smart — but emotionally under-activated.
        </div>
      </section>
    );
  }

  if (section.type === "legal") {
    return (
      <section id="section-07" className="min-h-screen rounded-[2rem] border border-white/10 bg-[#050505] p-8 md:p-12">
        <SectionHeader section={section} />
        <TitleBlock section={section} />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <Card title="21:00" text="weekday supermarket closing limit" />
          <Card title="18:00" text="Saturday retail closing limit" />
          <Card title="24/7" text="gas-station exception for travel goods" />
        </div>
        <div className="mt-8 rounded-3xl bg-white p-6 text-3xl font-semibold leading-tight tracking-[-0.055em] text-black">
          BP does not only sell products. It sells access when other sellers disappear.
        </div>
      </section>
    );
  }

  if (section.type === "timelineNight" || section.type === "timelineFormats") {
    const rows = section.type === "timelineNight"
      ? [["Morning / day", "Caffeine + snack", "Coffee, Red Bull, sandwich, bakery."], ["Evening", "Top-up shop", "Small groceries, drinks, last-minute purchases."], ["After 22:00", "Legal night shop", "Alcohol, tobacco, urgency, lower price sensitivity."]]
      : [["Morning", "Fuel + caffeine", "Coffee, croissant, Red Bull, breakfast bundle."], ["Day", "Quick healthy", "Banana + yoghurt + bio snack, placed on the route to coffee."], ["Night", "BP Night", "Beer + chips, wine + chocolate, energy drink + sandwich."]];
    return (
      <section id={`section-${section.no}`} className="min-h-screen rounded-[2rem] border border-white/10 bg-[#070707] p-8 md:p-12">
        <SectionHeader section={section} />
        <TitleBlock section={section} />
        <div className="mt-10 space-y-4">
          {rows.map((row, index) => (
            <div key={row[0]} className={"grid gap-4 rounded-3xl border p-5 md:grid-cols-[180px_1fr] md:items-center " + (index === 2 ? "border-white bg-white text-black" : "border-white/10 bg-white/5 text-white")}>
              <div className={"text-xs tracking-[0.3em] uppercase " + (index === 2 ? "text-black/45" : "text-white/35")}>{row[0]}</div>
              <div>
                <div className="text-3xl font-medium tracking-[-0.06em]">{row[1]}</div>
                <p className={"mt-2 text-sm " + (index === 2 ? "text-black/60" : "text-white/55")}>{row[2]}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (section.type === "twoCards") {
    return (
      <section id="section-09" className="min-h-screen rounded-[2rem] border border-white/10 bg-[#070707] p-8 md:p-12">
        <SectionHeader section={section} />
        <TitleBlock section={section} />
        <div className="mt-9 grid gap-6 md:grid-cols-2">
          <Card title="Observed pattern" text="Women more often buy bananas and bio-products. Men more often buy fuel, energy drinks, cigarettes and beer." />
          <Card title="Retail implication" text="The healthy offer is not a decoration. It is an under-designed conversion zone." />
        </div>
      </section>
    );
  }

  if (section.type === "list") {
    return (
      <section id="section-11" className="min-h-screen rounded-[2rem] border border-white/10 bg-[#070707] p-8 md:p-12">
        <SectionHeader section={section} />
        <TitleBlock section={section} />
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {section.items.map((item) => <Card key={item} title={item} text="Small change, visible behavioural effect." />)}
        </div>
      </section>
    );
  }

  if (section.type === "future") {
    return (
      <section id="section-13" className="min-h-screen rounded-[2rem] border border-white/10 bg-[#070707] p-8 md:p-12">
        <SectionHeader section={section} />
        <TitleBlock section={section} />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <Card title="Peak flow" text="Queues damage the experience before the shop has a chance to convert the customer." />
          <Card title="EV charging" text="Without charging, the station risks looking like an old mobility format." />
          <Card title="Ready meals" text="Salads, warm meals and rotating lunch boxes create a stronger food reason to stop." />
          <Card title="Bio visibility" text="Healthy products need a clearer frame, not just a small shelf presence." />
        </div>
      </section>
    );
  }

  if (section.type === "final") {
    return (
      <section id="section-14" className="flex min-h-screen flex-col justify-center rounded-[2rem] border border-white/10 bg-white p-8 text-black md:p-12">
        <SectionHeader section={section} dark />
        <div className="mt-20 max-w-6xl">
          <div className="mb-7 text-xs tracking-[0.38em] text-black/45 uppercase">Final argument</div>
          <h2 className="text-6xl font-semibold leading-[0.92] tracking-[-0.08em] md:text-9xl">{section.title}</h2>
          <p className="mt-8 max-w-3xl text-2xl leading-relaxed text-black/60">{section.subtitle}</p>
        </div>
      </section>
    );
  }

  return (
    <section id={`section-${section.no}`} className="min-h-screen rounded-[2rem] border border-white/10 bg-[#070707] p-8 md:p-12">
      <SectionHeader section={section} />
      <TitleBlock section={section} />
      <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-8 text-5xl font-medium leading-tight tracking-[-0.06em] text-white">{section.quote}</div>
    </section>
  );
}

function References() {
  return (
    <section id="references" className="rounded-[2rem] border border-white/10 bg-[#070707] p-8 md:p-12">
      <div className="flex items-center justify-between gap-4">
        <PartBadge part="R" />
        <div className="text-xs tracking-[0.3em] uppercase text-white/35">References / APA 7</div>
      </div>
      <h2 className="mt-10 text-5xl font-semibold tracking-[-0.07em] text-white md:text-7xl">References</h2>
      <div className="mt-10 space-y-4 text-sm leading-relaxed text-white/65 md:text-base">
        {references.map((ref) => (
          <p key={ref} style={{ paddingLeft: "1.5rem", textIndent: "-1.5rem" }}>{ref}</p>
        ))}
      </div>
    </section>
  );
}

export default function BPMonochromeWebsite() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="sticky top-0 z-50 border-b border-white/10 bg-black/85 px-4 py-3 backdrop-blur md:px-6">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4">
          <div>
            <div className="text-sm font-medium tracking-[-0.02em] text-white">BP Store Check</div>
            <div className="text-xs text-white/40">Webster Vienna Private University</div>
          </div>
          <nav className="hidden items-center gap-2 md:flex">
            {sections.map((section) => (
              <a key={section.no} href={`#section-${section.no}`} className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50 transition hover:bg-white hover:text-black">
                {section.no}
              </a>
            ))}
            <a href="#references" className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50 transition hover:bg-white hover:text-black">R</a>
          </nav>
        </div>
      </div>

      <main className="mx-auto flex max-w-[1500px] flex-col gap-5 p-4 md:p-6">
        {sections.map((section) => <ContentBlock key={section.no} section={section} />)}
        <References />
      </main>
    </div>
  );
}
