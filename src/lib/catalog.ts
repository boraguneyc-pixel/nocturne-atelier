import type { DemoOrder, MaterialSwatch, Product, ProductCategory, VariantOption } from "./types";

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Decor",
  "Attire & Masks",
  "Candles & Scents",
  "Tableware",
  "Curios",
];

export const ALL_VARIANT_FILTERS: VariantOption[] = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "Standard",
  "Collector",
  "OS",
];

export interface SwatchMeta {
  id: MaterialSwatch;
  hex: string;
  ring: string;
  label: { en: string; de: string };
}

export const MATERIAL_SWATCHES: SwatchMeta[] = [
  {
    id: "obsidian",
    hex: "#16141C",
    ring: "#52466B",
    label: { en: "Obsidian Ceramic & Felt", de: "Obsidian-Keramik & Filz" },
  },
  {
    id: "velvet",
    hex: "#231B2E",
    ring: "#8B5CF6",
    label: { en: "Midnight Velvet & Merino", de: "Mitternachtssamt & Merino" },
  },
  {
    id: "crimson",
    hex: "#7F1D1D",
    ring: "#FF5C1A",
    label: { en: "Blood-Orange Beeswax", de: "Blutorangen-Bienenwachs" },
  },
  {
    id: "bone",
    hex: "#E5DDD0",
    ring: "#A49BB5",
    label: { en: "Bone Matte Porcelain", de: "Mattes Knochenporzellan" },
  },
  {
    id: "iron",
    hex: "#2C2B30",
    ring: "#716B7E",
    label: { en: "Forged Wrought Iron", de: "Geschmiedetes Eisen" },
  },
  {
    id: "smoked-glass",
    hex: "#3B2834",
    ring: "#9F4E62",
    label: { en: "Smoked Crystal Glass", de: "Rauchkristallglas" },
  },
  {
    id: "brass",
    hex: "#9A7B4F",
    ring: "#D4AF6A",
    label: { en: "Aged Atelier Brass", de: "Gealtertes Atelier-Messing" },
  },
  {
    id: "pewter",
    hex: "#4C4E57",
    ring: "#9CA0AD",
    label: { en: "Blackened Pewter", de: "Geschwärztes Zinn" },
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "noc-velvet-cloak",
    sku: "NOC-AH26-001",
    figureCode: "FIG. 01",
    name: {
      en: "Midnight Raven Velvet Opera Cloak",
      de: "Mitternachtsraben Samt-Opernmantel",
    },
    subtitle: {
      en: "Heavyweight Couture Cape · Sculptural Collar",
      de: "Schwerer Couture-Umhang · Skulpturaler Kragen",
    },
    description: {
      en: "Cut on a full-circle architectural block from 540 gsm midnight silk-blend velvet. Finished with a towering structured hood collar, raw cupro lining, and a hand-cast blackened brass throat clasp.",
      de: "Im architektonischen Vollkreisschnitt aus 540 g/m² schwerem Mitternachts-Seidensamt gefertigt. Mit skulpturalem Kapuzenkragen, Cupro-Futter und handgegossener geschwärzter Messingschließe.",
    },
    category: "Attire & Masks",
    price: 385,
    image: "/images/noc-velvet-cloak.webp",
    edition: {
      en: "Limited 40 pcs",
      de: "Limitiert · 40 Stk.",
    },
    isLimited: true,
    featured: true,
    material: "velvet",
    materialLabel: {
      en: "540 gsm Silk-Viscose Velvet & Blackened Brass",
      de: "540 g/m² Seiden-Viskose-Samt & geschwärztes Messing",
    },
    dimensions: "Back length 142 cm · Sweep 320 cm · 1.85 kg",
    variants: {
      XS: 2,
      S: 4,
      M: 5,
      L: 3,
      XL: 0,
    },
    craftNotes: {
      en: "Individually draped and hand-finished in our fictional Allhallows atelier. French interior seams prevent drag along velvet pile while preserving a dramatic floor-skimming silhouette.",
      de: "Einzeln drapiert und im fiktiven Allhallows-Atelier handgefertigt. Französische Innennähte schützen den Samtflor und bewahren eine bodenlange, fließende Silhouette.",
    },
    ritualNotes: {
      en: "Steam vertically from the reverse side only. Store suspended on a wide cedar hanger inside the included archival cotton garment shroud.",
      de: "Ausschließlich vertikal von der Innenseite dämpfen. Auf einem breiten Zedernholzbügel im beiliegenden Baumwoll-Archivbeutel lagern.",
    },
    shippingNotes: {
      en: "Demo order simulation only — ships zero physical goods. Orders over €99 qualify for simulated climate-neutral DHL GoGreen dispatch.",
      de: "Reine Demo-Bestellsimulation — kein realer Versand. Ab 99,00 € simulierter klimaneutraler DHL-GoGreen-Versand.",
    },
    lookIndexPin: {
      code: "[01]",
      xPercent: 59,
      yPercent: 45,
      label: {
        en: "Velvet Cloak",
        de: "Samt-Opernmantel",
      },
    },
  },
  {
    id: "noc-obsidian-lantern",
    sku: "NOC-AH26-002",
    figureCode: "FIG. 02",
    name: {
      en: "Sculpted Obsidian Pumpkin Lantern",
      de: "Skulptierte Obsidian-Kürbislaterne",
    },
    subtitle: {
      en: "Matte Black Ceramic · Dark Bronze Stem",
      de: "Mattschwarze Keramik · Dunkelbronze-Stiel",
    },
    description: {
      en: "Slip-cast matte-black stoneware ribbed in twelve architectural flutes and pierced with razor-narrow vertical light slits. Topped with a lost-wax cast patinated bronze stem.",
      de: "Aus mattschwarzem Steinzeug mit zwölf architektonischen Rippen und präzisen vertikalen Lichtschlitzen geformt. Gekrönt von einem im Wachsausschmelzverfahren gegossenen Bronzestiel.",
    },
    category: "Decor",
    price: 145,
    image: "/images/noc-obsidian-lantern.webp",
    edition: {
      en: "Limited 150 pcs",
      de: "Limitiert · 150 Stk.",
    },
    isLimited: true,
    featured: true,
    material: "obsidian",
    materialLabel: {
      en: "Unglazed Black Stoneware & Patinated Bronze",
      de: "Unglasiertes schwarzes Steinzeug & patinierte Bronze",
    },
    dimensions: "Ø 24 cm × H 26 cm · 2.4 kg",
    variants: {
      Standard: 8,
      Collector: 2,
    },
    craftNotes: {
      en: "Fired twice at 1,240 °C for a mineral obsidian-slate finish. Collector Edition includes a honed basalt plinth tray and engraved brass edition plaque.",
      de: "Zweifach bei 1.240 °C gebrannt für eine mineralische Obsidian-Oberfläche. Die Collector Edition enthält eine geschliffene Basaltplatte und gravierte Messingplakette.",
    },
    ritualNotes: {
      en: "Accommodates pillar candles up to Ø 7 cm or unscented beeswax votives. Wipe exterior gently with a dry linen cloth to maintain the raw ceramic sheen.",
      de: "Geeignet für Stumpenkerzen bis Ø 7 cm oder Bienenwachs-Votivlichter. Außen nur trocken mit einem Leinentuch abreiben.",
    },
    shippingNotes: {
      en: "Fictional double-walled molded pulp archival crate in our demo simulation. Zero real payment or shipping takes place.",
      de: "Fiktive doppelwandige Archivverpackung in der Demo-Simulation. Es findet weder reale Zahlung noch Versand statt.",
    },
    lookIndexPin: {
      code: "[02]",
      xPercent: 79,
      yPercent: 60,
      label: {
        en: "Obsidian Lantern",
        de: "Obsidian-Laterne",
      },
    },
  },
  {
    id: "noc-bat-candelabra",
    sku: "NOC-AH26-003",
    figureCode: "FIG. 03",
    name: {
      en: "Wrought-Iron Nocturne 3-Arm Candelabra",
      de: "Schmiedeeiserner Nocturne 3-Arm-Leuchter",
    },
    subtitle: {
      en: "Hand-Forged Iron · Sculptural Wing Span",
      de: "Handgeschmiedetes Eisen · Skulpturale Schwingen",
    },
    description: {
      en: "An austere three-arm gothic candelabra forged from solid blackened iron bar stock. Angular wing-inspired arches cradle three hand-spun drip cups for standard 22 mm taper candles.",
      de: "Ein reduzierter dreiarmiger gotischer Kerzenleuchter aus massivem geschwärztem Schmiedeeisen. Markante, von Schwingen inspirierte Bögen tragen drei gedrückte Tropfschalen für 22-mm-Stabkerzen.",
    },
    category: "Decor",
    price: 195,
    image: "/images/noc-bat-candelabra.webp",
    edition: {
      en: "Forged Batch 60",
      de: "Schmiedeserie · 60 Stk.",
    },
    isLimited: true,
    material: "iron",
    materialLabel: {
      en: "Oil-Quenched Wrought Iron & Beeswax Seal",
      de: "Ölgehärtetes Schmiedeeisen & Bienenwachsschutz",
    },
    dimensions: "W 34 cm × H 42 cm × D 13 cm · 3.1 kg",
    variants: {
      Standard: 6,
      Collector: 0,
    },
    craftNotes: {
      en: "Hammer-textured over an anvil and quenched in linseed oil for a deep charcoal-graphite patina. Subtle forge marks make every piece singular.",
      de: "Über dem Amboss gehämmert und in Leinöl abgeschreckt für eine tiefe Graphitpatina. Feine Schmiedespuren machen jedes Exemplar zum Unikat.",
    },
    ritualNotes: {
      en: "Includes three bone-ivory beeswax tapers. Remove cooled wax drippings with a wooden spatula; re-oil annually with clear microcrystalline wax.",
      de: "Inklusive drei elfenbeinfarbener Bienenwachs-Stabkerzen. Abgekühltes Wachs mit einem Holzspatel lösen; jährlich dünn mit Wachs pflegen.",
    },
    shippingNotes: {
      en: "Simulated Berlin/Leipzig Atelier dispatch — qualifies immediately for free simulated DHL GoGreen shipping.",
      de: "Simulierter Atelier-Versand — qualifiziert sich direkt für kostenlosen simulierten DHL-GoGreen-Versand.",
    },
    lookIndexPin: {
      code: "[03]",
      xPercent: 87,
      yPercent: 43,
      label: {
        en: "Bat Candelabra",
        de: "Eisen-Leuchter",
      },
    },
  },
  {
    id: "noc-ritual-candles",
    sku: "NOC-AH26-004",
    figureCode: "FIG. 04",
    name: {
      en: "Blood-Orange & Clove Pillar Candle Trio",
      de: "Blutorange & Nelke Stumpenkerzen-Trio",
    },
    subtitle: {
      en: "Hand-Poured Beeswax · Iron Tray Included",
      de: "Handgegossenes Bienenwachs · Mit Eisentablett",
    },
    description: {
      en: "Three staggered architectural pillars cast in oxblood-crimson, burnt ember, and smoked soot wax. Cold-macerated with Sicilian blood-orange peel, crushed Zanzibar clove bud, and dark cedar smoke.",
      de: "Drei abgestufte architektonische Stumpenkerzen in Ochsenblut, Glut-Umbra und Rauchschwarz. Kalt mazeriert mit sizilianischer Blutorangenschale, Gewürznelke und dunklem Zedernrauch.",
    },
    category: "Candles & Scents",
    price: 68,
    image: "/images/noc-ritual-candles.webp",
    edition: {
      en: "Allhallows Pour",
      de: "Allhallows-Guss",
    },
    material: "crimson",
    materialLabel: {
      en: "100% Pure Beeswax, Botanical Oils & Iron Tray",
      de: "100 % reines Bienenwachs, Pflanzenöle & Eisentablett",
    },
    dimensions: "H 22 / 16 / 11 cm · Ø 7.5 cm · 160 h burn",
    variants: {
      Standard: 14,
      Collector: 5,
    },
    craftNotes: {
      en: "Poured in small numbered kettles using braided unbleached cotton wicks for a calm, soot-minimal flame. Collector edition adds a hand-hammered iron snuffer.",
      de: "In kleinen Chargen mit ungebleichten Baumwolldochten für eine ruhige, rußarme Flamme gegossen. Die Collector Edition ergänzt einen handgehämmerten Kerzenlöscher.",
    },
    ritualNotes: {
      en: "Trim wicks to 5 mm before each lighting and allow the initial melt pool to reach 1 cm from the fluted edge for an even vertical lantern burn.",
      de: "Dochte vor jedem Anzünden auf 5 mm kürzen und beim ersten Brennen einen gleichmäßigen Wachspool bis 1 cm vor den Rand bilden lassen.",
    },
    shippingNotes: {
      en: "Combine with any vessel or curio to pass the €99 simulated DHL GoGreen threshold.",
      de: "Kombinierbar mit weiteren Objekten, um die simulierte 99,00-€-DHL-GoGreen-Grenze zu erreichen.",
    },
  },
  {
    id: "noc-plague-mask",
    sku: "NOC-AH26-005",
    figureCode: "FIG. 05",
    name: {
      en: "Venetian Porcelain Nocturne Mask",
      de: "Venezianische Porzellan-Nocturne-Maske",
    },
    subtitle: {
      en: "Bone Matte Porcelain & Aged Brass Filigree",
      de: "Mattes Knochenporzellan & Altmessing-Filigran",
    },
    description: {
      en: "A sculptural masquerade study slip-cast in bisque bone porcelain with an elongated avian bridge, recessed aged-brass brow inlay, and raw black mulberry silk ties.",
      de: "Eine skulpturale Maskenstudie aus mattem Biskuit-Knochenporzellan mit verlängertem Nasenrücken, eingelegtem Altmessing-Filigran und schwarzen Maulbeerseidenbändern.",
    },
    category: "Attire & Masks",
    price: 240,
    image: "/images/noc-plague-mask.webp",
    edition: {
      en: "Numbered 50 pcs",
      de: "Nummeriert · 50 Stk.",
    },
    isLimited: true,
    material: "bone",
    materialLabel: {
      en: "Bisque Bone Porcelain, Aged Brass & Silk",
      de: "Biskuit-Knochenporzellan, Altmessing & Seide",
    },
    dimensions: "H 23 cm × W 16 cm × D 10 cm · 410 g",
    variants: {
      OS: 4,
      Collector: 2,
    },
    craftNotes: {
      en: "Hand-sanded to a velvety matte finish and padded discreetly along the interior cheekbone contour with black goat suede. Supplied with its slender blackened brass gallery stand.",
      de: "Von Hand samtig matt geschliffen und innen diskret mit schwarzem Veloursleder gepolstert. Inklusive schlankem Galerie-Ständer aus geschwärztem Messing.",
    },
    ritualNotes: {
      en: "Suitable for brief masquerade wear or permanent architectural plinth display. Clean porcelain surfaces only with a soft dry brush.",
      de: "Für kurze Maskeraden oder als dauerhaftes Galerieobjekt geeignet. Porzellanflächen nur trocken mit einem weichen Pinsel reinigen.",
    },
    shippingNotes: {
      en: "Simulated custom foam-lined museum box. Demo checkout only — no personal data leaves your browser.",
      de: "Simulierte maßgefertigte Museumsbox. Reine Demo-Kasse — keine Daten verlassen Ihren Browser.",
    },
  },
  {
    id: "noc-apothecary-decanter",
    sku: "NOC-AH26-006",
    figureCode: "FIG. 06",
    name: {
      en: "Smoked Glass Apothecary Decanter",
      de: "Rauchglas-Apothekerkaraffe",
    },
    subtitle: {
      en: "Mouth-Blown Crystal · Etched Botanical Stopper",
      de: "Mundgeblasener Kristall · Geätzter Botanik-Stopfen",
    },
    description: {
      en: "Free-blown dark smoked obsidian crystal decanter with four tactile thumb-indentations along the barrel and a solid faceted stopper wheel-engraved with nightshade flora.",
      de: "Frei geblasene Karaffe aus dunklem Rauchkristall mit vier Griffmulden am Gefäßkörper und massivem facettiertem Stopfen mit gravierter Nachtschatten-Botanik.",
    },
    category: "Tableware",
    price: 128,
    image: "/images/noc-apothecary-decanter.webp",
    edition: {
      en: "Atelier Glassware",
      de: "Atelier-Glaskunst",
    },
    material: "smoked-glass",
    materialLabel: {
      en: "Lead-Free Smoked Obsidian Crystal (750 ml)",
      de: "Bleifreier Rauch-Obsidian-Kristall (750 ml)",
    },
    dimensions: "H 27 cm × Ø 11 cm · 750 ml · 1.15 kg",
    variants: {
      Standard: 7,
      Collector: 3,
    },
    craftNotes: {
      en: "Ground-glass neck seal engineered for an airtight acoustic whisper when opened. Each stopper is individually wheel-etched by hand.",
      de: "Präzise eingeschliffener Flaschenhals für luftdichten Verschluss. Jeder Kristallstopfen wird individuell von Hand graviert.",
    },
    ritualNotes: {
      en: "Decant aged Nebbiolo, herbal amaro, or autumn vermouth. Rinse immediately with warm water and dry inverted; never dishwasher.",
      de: "Ideal für gereiften Rotwein, Kräuter-Amaro oder Herbst-Wermut. Nach Gebrauch warm ausspülen und handtrocknen; nicht spülmaschinengeeignet.",
    },
    shippingNotes: {
      en: "Ships free under simulated DHL GoGreen terms (above €99 threshold).",
      de: "Qualifiziert sich direkt für den kostenlosen simulierten DHL-GoGreen-Versand (ab 99,00 €).",
    },
  },
  {
    id: "noc-moth-throw",
    sku: "NOC-AH26-007",
    figureCode: "FIG. 07",
    name: {
      en: "Embroidered Death's-Head Moth Jacquard Throw",
      de: "Totenkopfschwärmer Jacquard-Wolldecke",
    },
    subtitle: {
      en: "Heavyweight Virgin Merino · Metallic-Ash Weave",
      de: "Schwere Schurwolle-Merino · Asche-Silber-Webung",
    },
    description: {
      en: "Woven on vintage shuttle looms in pure obsidian merino wool with an archival botanical illustration of Acherontia atropos and woodland ferns rendered in bone-parchment and ash-silver yarn.",
      de: "Auf historischen Schützenwebstühlen aus reiner obsidianfarbener Merinowolle gewebt, mit archivischer Darstellung des Totenkopfschwärmers und Waldfarnen in Pergament- und Aschegarn.",
    },
    category: "Decor",
    price: 220,
    image: "/images/noc-moth-throw.webp",
    edition: {
      en: "Loom Run 75",
      de: "Webserie · 75 Stk.",
    },
    isLimited: true,
    material: "velvet",
    materialLabel: {
      en: "100% Virgin Merino Wool · 620 gsm Jacquard",
      de: "100 % Schurwolle-Merino · 620 g/m² Jacquard",
    },
    dimensions: "140 cm × 200 cm · 8 cm knotted fringe · 1.6 kg",
    variants: {
      Standard: 5,
      Collector: 1,
    },
    craftNotes: {
      en: "Double-faced reversible jacquard with hand-twisted fringe hems. Collector edition includes an embroidered linen storage folio and cedar moth blocks.",
      de: "Beidseitig tragbarer Doppel-Jacquard mit handgedrehten Fransen. Die Collector Edition enthält eine bestickte Leinenhülle und Zedernholzblöcke.",
    },
    ritualNotes: {
      en: "Air outdoors in cool crisp night mist to naturally refresh wool fibers. Dry clean only when necessary.",
      de: "An kühler Abendluft auslüften, um die Naturfasern aufzufrischen. Bei Bedarf ausschließlich schonend chemisch reinigen.",
    },
    shippingNotes: {
      en: "Simulated complimentary DHL GoGreen delivery and optional Black Wax Seal gift wrap.",
      de: "Simulierter kostenloser DHL-GoGreen-Versand sowie optionales schwarzes Wachssiegel-Geschenkpaket.",
    },
  },
  {
    id: "noc-wax-seal-kit",
    sku: "NOC-AH26-008",
    figureCode: "FIG. 08",
    name: {
      en: "Brass Skeleton Key & Crimson Wax Seal Kit",
      de: "Messing-Skelettschlüssel & Wachssiegel-Set",
    },
    subtitle: {
      en: "Turned Ebony Stamp · Oxblood Wax & Spoon",
      de: "Gedrechselter Ebenholz-Stempel · Siegelwachs & Löffel",
    },
    description: {
      en: "An intimate correspondence ritual set comprising a solid brass crescent-and-key die mounted on turned dark ebony, two resin-rich crimson wax sticks, an aged brass melting spoon, and ten deckle-edge charcoal folios.",
      de: "Ein Korrespondenz-Ritualset mit massivem Messingstempel (Sichelmond & Skelettschlüssel) auf gedrechseltem Ebenholz, zwei harzreichen Karminwachs-Stangen, Schmelzlöffel und zehn Büttenpapier-Karten.",
    },
    category: "Curios",
    price: 74,
    image: "/images/noc-wax-seal-kit.webp",
    edition: {
      en: "Desk Curio",
      de: "Schreibtisch-Kuriosität",
    },
    material: "brass",
    materialLabel: {
      en: "Solid Antique Brass, Ebony Wood & Pine-Resin Wax",
      de: "Massives Altmessing, Ebenholz & Harz-Siegelwachs",
    },
    dimensions: "Stamp H 9.5 cm · Die Ø 28 mm · Box 24 × 17 cm",
    variants: {
      OS: 11,
      Collector: 4,
    },
    craftNotes: {
      en: "Deep CNC-chased and hand-burnished brass engraving leaves crisp 1.4 mm relief impressions that resist cracking in transit.",
      de: "Tief gravierte und von Hand polierte Messingmatrize für scharfe 1,4-mm-Reliefabdrücke aus elastischem Versandwachs.",
    },
    ritualNotes: {
      en: "Melt half a wax bead gently over a tea candle until viscous — never boiling. Chill the brass die on marble for 30 seconds before pressing.",
      de: "Wachs sanft über einer Kerze schmelzen lassen, nicht kochen. Messingstempel vor dem Prägen 30 Sekunden auf kühlem Stein ruhen lassen.",
    },
    shippingNotes: {
      en: "Zero-backend demo curio — add to bag to test promo code SPOOKY15 and local stock deduction.",
      de: "Demo-Kuriosität ohne Backend — testen Sie im Warenkorb den Code SPOOKY15 und den lokalen Bestandsabzug.",
    },
  },
  {
    id: "noc-witch-hat",
    sku: "NOC-AH26-009",
    figureCode: "FIG. 09",
    name: {
      en: "Structured Wool Felt Atelier Witch Hat",
      de: "Strukturierter Wollfilz-Atelier-Hexenhut",
    },
    subtitle: {
      en: "Blocked Rabbit-Wool Felt · Silver Thorn Clasp",
      de: "Geformter Wollfilz · Silber-Dornenschließe",
    },
    description: {
      en: "Haute-millinery reinterpretation of the archival pointed silhouette. Steam-blocked over custom linden-wood forms with an asymmetrical sculptural crown, sweeping brim, matte silk grosgrain band, and tarnished silver thorn pin.",
      de: "Haute-Millinery-Neuinterpretation der spitzen Silhouette. Über Lindenholzformen dampfgeblockt mit asymmetrischer Krone, geschwungener Krempe, Seidenripsband und angelaufener Silber-Dornennadel.",
    },
    category: "Attire & Masks",
    price: 165,
    image: "/images/noc-witch-hat.webp",
    edition: {
      en: "Millinery Batch 45",
      de: "Hutmacher-Serie · 45",
    },
    isLimited: true,
    material: "obsidian",
    materialLabel: {
      en: "100% Fine Rabbit-Wool Felt & 925 Silver Pin",
      de: "100 % feiner Kanin-Wollfilz & 925er Silbernadel",
    },
    dimensions: "Crown H 22 cm · Brim 10.5 cm · Inner 55–61 cm",
    variants: {
      S: 3,
      M: 6,
      L: 4,
      XL: 2,
    },
    craftNotes: {
      en: "Lined with a breathable black calfskin sweatband stamped with individual batch numerals. Hold-shape resin stiffening keeps the asymmetrical pinch architectural in autumn wind.",
      de: "Mit atmungsaktivem schwarzem Leder-Schweißband und Seriennummer. Dezente Steifung erhält die architektonische Form auch bei Herbstwind.",
    },
    ritualNotes: {
      en: "Brush counter-clockwise with a soft horsehair hat brush. Rest upside down on the crown or on a dedicated millinery stand to preserve brim sweep.",
      de: "Gegen den Uhrzeigersinn mit einer weichen Rosshaarbürste pflegen. Auf einem Hutständer lagern, um den Krempenschwung zu bewahren.",
    },
    shippingNotes: {
      en: "Simulated rigid round archival hatbox delivery. Free simulated DHL GoGreen shipping included.",
      de: "Simulierter Versand in runder Archiv-Hutschachtel. Kostenloser simulierter DHL-GoGreen-Versand inklusive.",
    },
  },
  {
    id: "noc-pewter-goblets",
    sku: "NOC-AH26-010",
    figureCode: "FIG. 10",
    name: {
      en: "Blackened Pewter Banquet Goblet Pair",
      de: "Geschwärztes Zinn-Bankettkelch-Paar",
    },
    subtitle: {
      en: "Hand-Cast Lead-Free Pewter · Faceted Stems",
      de: "Handgegossenes bleifreies Zinn · Facettierte Stiele",
    },
    description: {
      en: "A matched pair of solemn banquet chalices cast in food-safe lead-free pewter and chemically patinated to a brooding satin gunmetal sheen. Octagonal faceted stems balance gracefully flared bowls.",
      de: "Ein abgestimmtes Paar feierlicher Bankettkelche aus lebensmittelechtem, bleifreiem Zinn mit dunkler Satin-Gunmetal-Patina. Achtkantig facettierte Stiele tragen sanft ausgestellte Kelche.",
    },
    category: "Tableware",
    price: 136,
    image: "/images/noc-pewter-goblets.webp",
    edition: {
      en: "Foundry Pair",
      de: "Gießerei-Paar",
    },
    material: "pewter",
    materialLabel: {
      en: "Lead-Free Fine Pewter (92% Tin) · Satin Patina",
      de: "Bleifreies Feinzinn (92 % Zinn) · Satin-Patina",
    },
    dimensions: "H 21 cm × Ø 8.8 cm · 280 ml each · 940 g pair",
    variants: {
      Standard: 9,
      Collector: 3,
    },
    craftNotes: {
      en: "Sand-cast in two-part molds and lathe-turned along the drinking rim for a feather-thin lip feel. Pewter naturally retains chill for mulled or cellar-cooled vintages.",
      de: "Im Sandguss gefertigt und am Kelchrand hauchdünn abgedreht für ein feines Mundgefühl. Zinn hält gekühlte Weine und Elixiere lange temperiert.",
    },
    ritualNotes: {
      en: "Hand-wash immediately in lukewarm mild soap water and buff dry with a soft cotton cloth. Avoid citrus-acidic soaking overnight to preserve the blackened finish.",
      de: "Direkt von Hand in lauwarmem mildem Seifenwasser spülen und mit weichem Baumwolltuch trocknen. Nicht über Nacht in säurehaltigen Flüssigkeiten einweichen.",
    },
    shippingNotes: {
      en: "Simulated protective velvet-lined presentation chest. Qualifies for free simulated DHL GoGreen delivery.",
      de: "Simulierte samtgefütterte Präsentationsbox. Qualifiziert sich für kostenlosen simulierten DHL-GoGreen-Versand.",
    },
  },
];

export const INITIAL_ORDERS: DemoOrder[] = [
  {
    id: "NOC-DEMO-4812",
    createdAt: "2026-10-28T21:14:00.000Z",
    locale: "de",
    customerName: "Klara Lindner",
    customerEmail: "klara.lindner@example.de",
    city: "Leipzig",
    postalCode: "04109",
    paymentMethod: "sepa",
    items: [
      {
        productId: "noc-obsidian-lantern",
        sku: "NOC-AH26-002",
        name: {
          en: "Sculpted Obsidian Pumpkin Lantern",
          de: "Skulptierte Obsidian-Kürbislaterne",
        },
        variant: "Collector",
        quantity: 1,
        unitPrice: 145,
        image: "/images/noc-obsidian-lantern.webp",
      },
      {
        productId: "noc-ritual-candles",
        sku: "NOC-AH26-004",
        name: {
          en: "Blood-Orange & Clove Pillar Candle Trio",
          de: "Blutorange & Nelke Stumpenkerzen-Trio",
        },
        variant: "Standard",
        quantity: 1,
        unitPrice: 68,
        image: "/images/noc-ritual-candles.webp",
      },
    ],
    subtotal: 213,
    discountCode: "SPOOKY15",
    discountAmount: 31.95,
    giftWrap: true,
    shippingCost: 0,
    total: 181.05,
    status: "confirmed-demo",
  },
  {
    id: "NOC-DEMO-4799",
    createdAt: "2026-10-26T18:42:00.000Z",
    locale: "en",
    customerName: "Henrik Voss",
    customerEmail: "henrik.voss@example.com",
    city: "Berlin",
    postalCode: "10119",
    paymentMethod: "wero",
    items: [
      {
        productId: "noc-velvet-cloak",
        sku: "NOC-AH26-001",
        name: {
          en: "Midnight Raven Velvet Opera Cloak",
          de: "Mitternachtsraben Samt-Opernmantel",
        },
        variant: "M",
        quantity: 1,
        unitPrice: 385,
        image: "/images/noc-velvet-cloak.webp",
      },
    ],
    subtotal: 385,
    discountCode: null,
    discountAmount: 0,
    giftWrap: true,
    shippingCost: 0,
    total: 385,
    status: "confirmed-demo",
  },
];
