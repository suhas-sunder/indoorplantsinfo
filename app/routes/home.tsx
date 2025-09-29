import type { Route } from "./+types/home";
import { json } from "@remix-run/node";

/* ===========================
   META
=========================== */
export function meta({}: Route.MetaArgs) {
  const title =
    "Indoor Plants Info | Care Guides, Infographics & Tips for Houseplants";
  const description =
    "Learn about indoor plants with easy-to-read guides and infographics. Discover the best houseplants for beginners, air-purifying plants, watering schedules, lighting needs, soil tips, pest control, and seasonal indoor plant care.";
  const url = "https://indoorplantsinfo.com/";
  return [
    { title },
    { name: "description", content: description },
    {
      name: "keywords",
      content: [
        "indoor plants",
        "houseplants care guide",
        "air purifying plants",
        "watering schedule indoor plants",
        "low light houseplants",
        "succulent care tips",
        "indoor plant pests",
        "best plants for beginners",
        "seasonal plant care",
        "indoor gardening tips",
      ].join(", "),
    },
    { name: "robots", content: "index,follow,max-image-preview:large" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { property: "og:image", content: `${url}og-image.jpg` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { rel: "canonical", href: url },
    { name: "theme-color", content: "#d9f99d" }, // soft green
  ];
}

/* ===========================
   LOADER
=========================== */
export function loader() {
  return json({ nowISO: new Date().toISOString() });
}

/* ===========================
   PAGE
=========================== */
export default function Home({ loaderData: { nowISO } }: Route.ComponentProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "Indoor Plants Info",
        url: "https://indoorplantsinfo.com",
        description:
          "Indoor plant care guides, watering charts, light tips, air-purifying plant lists, seasonal care, and printable infographics to keep houseplants thriving.",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What are the easiest indoor plants for beginners?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Pothos, snake plant, ZZ plant, spider plant, and peace lily are hardy, low-light tolerant, and need infrequent watering.",
            },
          },
          {
            "@type": "Question",
            name: "How often should I water indoor plants?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Most indoor plants like to dry slightly between waterings. Test the top inch of soil-if dry, water thoroughly. Succulents need less frequent watering, while tropical foliage may need weekly watering.",
            },
          },
          {
            "@type": "Question",
            name: "Which indoor plants clean the air?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Snake plant, peace lily, pothos, rubber plant, areca palm, and Boston fern are widely known to filter common household pollutants.",
            },
          },
          {
            "@type": "Question",
            name: "When should I repot my houseplants?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Repot every 1–2 years or when roots grow out of drainage holes. Spring is the best season for repotting because plants are entering active growth.",
            },
          },
          {
            "@type": "Question",
            name: "What’s the best soil mix for houseplants?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "A well-draining indoor potting mix with peat or coco-coir, perlite for aeration, and a small amount of compost works for most foliage plants.",
            },
          },
          {
            "@type": "Question",
            name: "Which plants thrive in bathrooms or high humidity?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ferns, peace lilies, calatheas, spider plants, and orchids love the extra humidity and filtered light typical of bathrooms.",
            },
          },
          {
            "@type": "Question",
            name: "Are indoor plants safe for pets?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Many common plants can be toxic to pets. Pet-friendly choices include parlor palm, areca palm, ponytail palm, calathea, and spider plant.",
            },
          },
          {
            "@type": "Question",
            name: "How do I propagate popular houseplants?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Pothos, philodendron, and tradescantia root easily in water cuttings. Snake plants can be divided at the rhizome. Spider plants make baby offshoots that can be potted directly.",
            },
          },
        ],
      },
    ],
  };

  return (
    <main className="bg-gradient-to-b from-lime-50 via-lime-100 to-lime-50 text-green-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden">
        <div className="relative mx-auto max-w-7xl px-4 py-10 grid gap-6 md:grid-cols-2 md:items-center">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-14 w-14 rounded-full bg-green-200 flex items-center justify-center shadow-md ring-2 ring-green-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7 text-green-700"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 18c-.55 0-1-.45-1-1v-6.28c-2.28.36-4.72-.28-6.46-2.02a1 1 0 111.42-1.42C5.94 8.26 8.03 8.84 10 8.18V4a1 1 0 012 0v4.18c1.97.66 4.06.08 5.04-1.48a1 1 0 111.66 1.1c-1.74 2.74-4.18 3.38-6.46 3.02V17c0 .55-.45 1-1 1z" />
                </svg>
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight text-green-900">
                Indoor Plants Info
              </h1>
            </div>
            <p className="text-lg leading-relaxed">
              Your hub for indoor plant guides, seasonal care tips, printable
              infographics and pest-control solutions - all beginner-friendly.
            </p>
            <ul className="list-disc list-inside space-y-1">
              <li>Watering & light requirement charts</li>
              <li>Air-purifying plant lists</li>
              <li>Beginner-friendly plant profiles</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-lime-200 bg-white p-6 shadow-md hover:shadow-lg transition">
            <h2 className="text-lg font-semibold text-green-900">
              Popular Plant Guides
            </h2>
            <ul className="mt-3 grid gap-2 text-sm text-green-800 sm:grid-cols-2">
              <li>• Pothos Care</li>
              <li>• Snake Plant Tips</li>
              <li>• ZZ Plant Guide</li>
              <li>• Peace Lily Watering</li>
              <li>• Spider Plant Propagation</li>
              <li>• Aloe Vera Indoor Care</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ----- SECTIONS ----- */}
      <Section title="Why Grow Indoor Plants?">
        Indoor plants do more than decorate. They boost air quality by reducing
        indoor VOCs, regulate humidity, and lower stress. Studies show greenery
        in workspaces improves focus and creativity. Our site helps you choose
        species for your light level and explains why plants like snake plant
        and pothos thrive even in apartments with little natural light.
      </Section>

      <Section title="Indoor Plant Care Basics">
        Successful care comes down to{" "}
        <strong>light, water, soil, temperature, and humidity</strong>. Each
        infographic covers the essentials so even new plant parents feel
        confident. Learn proper watering technique, choosing pots with drainage
        holes, preventing overwatering, and adjusting care as seasons change.
      </Section>

      <Section title="Top Air-Purifying Plants">
        <ul className="grid gap-2 list-disc list-inside sm:grid-cols-2">
          <li>Snake Plant</li>
          <li>Peace Lily</li>
          <li>Boston Fern</li>
          <li>Areca Palm</li>
          <li>Pothos</li>
          <li>Rubber Plant</li>
        </ul>
      </Section>

      <Section title="Seasonal Plant Care">
        <ul className="list-disc list-inside space-y-1">
          <li>Spring: fertilize & repotting season</li>
          <li>Summer: increase humidity & water more often</li>
          <li>Autumn: prune and reduce feeding</li>
          <li>Winter: adapt to dormancy & provide grow lights</li>
        </ul>
      </Section>

      <Section title="Printable Plant-Care Infographics">
        Download quick-reference visuals for:
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li>Weekly watering tracker</li>
          <li>Sunlight exposure chart</li>
          <li>Top 10 low-light plants poster</li>
          <li>Pest-spotting cheat sheet</li>
        </ul>
      </Section>

      <Section title="Indoor Plants for Every Room">
        <p>
          Choosing plants by room ensures each one thrives in its environment.
          Our guides highlight which species tolerate low-light corners or enjoy
          kitchen humidity near a sunny window.
        </p>
        <ul className="grid gap-2 list-disc list-inside sm:grid-cols-2">
          <li>Best desk plants for offices (ZZ plant, lucky bamboo)</li>
          <li>Bedroom oxygen-boosters (snake plant, aloe vera)</li>
          <li>Kitchen & bright windowsill picks (herbs, jade plant)</li>
          <li>Bathroom humidity lovers (ferns, calathea, peace lily)</li>
        </ul>
      </Section>

      <Section title="Indoor Lighting Guide for Beginners">
        <p>
          Light is the #1 factor for success indoors. Learn to identify window
          directions, estimate light intensity, and position plants for maximum
          growth.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>Bright direct vs. bright indirect vs. low-light explained</li>
          <li>How far to place plants from a south-facing window</li>
          <li>Grow-light recommendations for windowless rooms</li>
          <li>Seasonal sunlight changes and plant rotation tips</li>
        </ul>
      </Section>

      <Section title="Choosing the Right Pots & Containers">
        <p>
          Proper planters prevent root rot and allow your indoor plants to
          thrive. Our buying tips cover materials, style, and drainage so your
          plants stay healthy and your home stylish.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>Why drainage holes matter</li>
          <li>Self-watering pots vs. terracotta vs. plastic</li>
          <li>Cachepots for decor vs. functional growers’ pots</li>
          <li>Repotting without shocking the roots</li>
        </ul>
      </Section>

      <Section title="Indoor Plant Myths & Facts">
        <p>
          Bust common misconceptions so you can focus on what plants really
          need. Save time, avoid mistakes, and keep your greenery happy.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>Myth: “All indoor plants need daily watering” - False!</li>
          <li>Myth: “Fertilizer fixes yellow leaves” - Often not true.</li>
          <li>
            Fact: Most houseplants prefer to be slightly root-bound before
            repotting.
          </li>
          <li>
            Fact: Consistency in watering schedule prevents stress better than
            occasional heavy watering.
          </li>
        </ul>
      </Section>

      {/* ===============  Seasonal Plant Care  =============== */}
      <Section title="Seasonal Indoor Plant Care Guide">
        <p>
          Indoor plants have different needs in spring, summer, fall, and
          winter. Longer spring days trigger fresh growth, which means extra
          watering and fertilizing every two to three weeks. During the bright
          summer months, watch for soil drying out faster and keep humidity up
          with a small pebble tray or humidifier. Fall is a natural slowdown
          period, so reduce fertilizer by half and check for yellowing leaves
          that signal dormancy. Winter requires the most adjustments-move plants
          closer to sunny windows, avoid cold drafts near doors, and water less
          often to prevent root rot.
        </p>
        <p>
          Adjusting your plant-care routine seasonally helps prevent
          overwatering, nutrient deficiencies, and leaf drop. This guide is
          especially useful for tropical species like Monstera, Anthurium, and
          Peace Lily that slow their growth as light decreases.
        </p>
      </Section>

      {/* ===============  Watering Schedules & Light Charts  =============== */}
      <Section title="Watering Schedules & Light Charts">
        <p>
          Understanding how much water and light a plant needs is the single
          most important skill for plant parents. Overwatering is the leading
          cause of indoor plant problems, from yellow leaves to root rot. Use
          the finger-test: insert a clean finger about 2 inches into the soil-if
          it feels dry, it’s time to water. For moisture-loving ferns and
          Calatheas, keep soil lightly moist; for succulents, snake plants, or
          ZZ plants, let the soil dry out completely between watering.
        </p>
        <p>
          Light exposure also varies: bright-indirect plants like Pothos and
          Philodendron thrive near east-facing windows, while low-light species
          such as Snake Plant and ZZ Plant survive well in offices or bathrooms.
          Our printable light-chart infographic shows how to position plants for
          optimal photosynthesis indoors.
        </p>
      </Section>

      {/* ===============  Best Soil Mixes for Indoor Plants  =============== */}
      <Section title="Best Soil Mixes for Indoor Plants">
        <p>
          Choosing the right soil mix improves drainage, aeration, and long-term
          root health. For tropical foliage such as Monstera or Philodendron,
          use a chunky aroid mix with peat moss, perlite, and pine bark to mimic
          airy rainforest floors. Cacti and succulents thrive in fast-draining
          sandy soils with extra pumice or coarse sand. African Violets prefer a
          light peat-based blend that stays evenly moist.
        </p>
        <p>
          Always use pots with drainage holes to prevent soggy roots. Refresh
          the top 2 inches of soil every spring and repot every 12–18 months to
          supply fresh nutrients and avoid compacted soil that limits root
          expansion.
        </p>
      </Section>

      {/* ===============  Air-Purifying & Pet-Safe Plants  =============== */}
      <Section title="Air-Purifying and Pet-Safe Houseplants">
        <p>
          Many indoor plants filter airborne pollutants such as benzene and
          formaldehyde, improving home air quality. Top NASA-cited air-purifying
          plants include Peace Lily, Boston Fern, Bamboo Palm, and Rubber Plant.
          For pet-friendly households, select non-toxic species like Parlor
          Palm, Calathea, Spider Plant, Areca Palm, and Ponytail Palm. Avoid
          toxic favorites like Aloe Vera and Dieffenbachia if you have cats or
          dogs that chew leaves.
        </p>
        <p>
          Combining air-cleaning plants with good airflow makes your living
          space healthier and more comfortable, especially during winter when
          windows stay shut.
        </p>
      </Section>

      {/* ===============  Common Indoor Plant Problems  =============== */}
      <Section title="Common Indoor Plant Problems & Solutions">
        <p>
          Brown leaf tips usually indicate low humidity or a build-up of mineral
          salts from tap water. Water with filtered or distilled water and
          increase ambient humidity to fix the issue. Yellowing leaves often
          signal overwatering or poor drainage-let soil dry out longer and repot
          with a well-draining mix.
        </p>
        <p>
          Leggy, stretched stems mean the plant is reaching for light-move it
          closer to a sunny spot or add an LED grow-light. Sticky residue on
          leaves or webbing points to pests such as aphids, mealybugs, or spider
          mites; wipe affected leaves with insecticidal soap weekly until pests
          are gone.
        </p>
      </Section>

      {/* ===============  Fertilizing Indoor Plants  =============== */}
      <Section title="Fertilizing Indoor Plants for Healthy Growth">
        <p>
          Regular feeding keeps foliage lush and vibrant. Use a balanced
          10-10-10 liquid houseplant fertilizer every 2–4 weeks during the
          active spring and summer growing season. Cut back to every 6–8 weeks
          in fall and skip fertilizing altogether in winter when most plants go
          semi-dormant.
        </p>
        <p>
          For flowering species such as African Violet, Peace Lily, or
          Anthurium, switch to a bloom-boosting fertilizer with a higher middle
          number (phosphorus) to encourage buds and longer-lasting blooms.
        </p>
      </Section>

      {/* ===============  Lighting Tips for Small Apartments  =============== */}
      <Section title="Lighting Tips for Apartments and Low-Light Homes">
        <p>
          If your apartment faces north or you have few sunny windows, choose
          plants adapted to low-light conditions-ZZ Plant, Snake Plant,
          Aglaonema, and Cast-Iron Plant are excellent options. Rotate plants a
          quarter-turn every week to promote even growth. For spaces with no
          natural light, full-spectrum LED grow-lights on a 12- to 14-hour daily
          timer replicate sunlight and keep greenery healthy year-round.
        </p>
        <p>
          Place taller plants closer to light sources and smaller understory
          species beneath them to mimic natural canopy layers for efficient
          light sharing.
        </p>
      </Section>

      {/* ===============  Indoor Plant Styling Ideas  =============== */}
      <Section title="Indoor Plant Styling Ideas for Every Room">
        <p>
          Plants double as living décor. Group three to five pots of different
          heights to create a lush corner jungle in your living room. Use
          wall-mounted shelves for trailing species such as Pothos or
          String-of-Pearls to save floor space. Add a tall statement Fiddle-Leaf
          Fig or Bird of Paradise near windows for dramatic visual impact.
        </p>
        <p>
          Bathrooms with bright indirect light suit ferns, orchids, and
          Philodendrons that love humidity. For offices or study nooks, go with
          compact low-maintenance species like ZZ Plant or Snake Plant to boost
          productivity and air quality.
        </p>
      </Section>

      {/* ===============  Indoor Plant Safety & Maintenance  =============== */}
      <Section title="Indoor Plant Safety and Monthly Maintenance Checklist">
        <p>
          Inspect your plants weekly for pests, prune yellow or dead leaves to
          prevent fungus, and wipe dust off foliage with a damp microfiber cloth
          so leaves photosynthesize efficiently. Always wash hands after
          handling soil or fertilizer and keep tools clean to reduce the spread
          of disease.
        </p>
        <p>
          Secure tall pots near windows so they don’t tip over in strong drafts
          or if pets brush past them. A simple monthly care routine prevents
          common issues and keeps your indoor garden thriving.
        </p>
      </Section>

      {/* ----- FAQ ----- */}
      <section id="faq" className="mx-auto max-w-7xl px-4 py-8 space-y-4">
        <h2 className="text-2xl font-bold text-green-900">
          Frequently Asked Questions
        </h2>
        {[
          {
            q: "What are the easiest indoor plants for beginners?",
            a: "Pothos, snake plant, ZZ plant, spider plant, and peace lily tolerate low light and irregular watering.",
          },
          {
            q: "How often should I water indoor plants?",
            a: "Check the top inch of soil; water when dry. Most tropical foliage likes weekly watering, succulents much less often.",
          },
          {
            q: "Which indoor plants clean the air?",
            a: "Snake plant, pothos, peace lily, rubber plant, Boston fern, and areca palm are top air-purifiers.",
          },
          {
            q: "When is the best time to repot houseplants?",
            a: "Repot every 1–2 years or when roots appear out of drainage holes. Spring is ideal as plants enter active growth.",
          },
          {
            q: "What soil mix works best indoors?",
            a: "Use a lightweight potting mix with coco-coir or peat for moisture retention and perlite for drainage.",
          },
          {
            q: "How can I control pests like fungus gnats and spider mites?",
            a: "Let soil dry between waterings for gnats, use sticky traps, and wipe leaves with insecticidal soap for mites.",
          },
          {
            q: "Which plants do well in bathrooms?",
            a: "Ferns, calathea, peace lily, orchids, and spider plants thrive in higher humidity and indirect light.",
          },
          {
            q: "Are there safe plants for homes with pets?",
            a: "Spider plant, parlor palm, ponytail palm, and calathea are considered pet-friendly.",
          },
          {
            q: "How can I propagate popular plants?",
            a: "Water-propagate pothos and philodendrons, divide snake plants at rhizomes, and pot up spider-plant babies.",
          },
        ].map(({ q, a }) => (
          <details key={q} className="rounded bg-white p-4 shadow-sm">
            <summary className="cursor-pointer font-medium text-green-900">
              {q}
            </summary>
            <p className="mt-2 text-green-800 leading-relaxed">{a}</p>
          </details>
        ))}
      </section>

      {/* ----- FOOTER ----- */}
      <footer className="border-t border-lime-200 bg-lime-100/70">
        <div className="mx-auto max-w-7xl px-4 py-4 text-sm text-green-800 flex flex-col sm:flex-row justify-between gap-3">
          <span>© {new Date().getFullYear()} Indoor Plants Info</span>
          <span>Free indoor plant care guides & infographics</span>
        </div>
      </footer>
    </main>
  );
}

/* === Reusable Section === */
function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <div className="rounded-2xl bg-white p-6 shadow-sm space-y-3">
        <h2 className="text-xl font-bold text-green-900">{title}</h2>
        <div className="text-base text-green-800 leading-relaxed space-y-3">
          {children}
        </div>
      </div>
    </section>
  );
}
