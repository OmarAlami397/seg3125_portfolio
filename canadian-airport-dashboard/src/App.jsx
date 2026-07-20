import { useMemo, useState } from "react";
import { AlertTriangle, BarChart3, LineChart as LineIcon } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { airportData, airports, years } from "./data/airportData";

const copy = {
  en: {
    language: "Français",
    eyebrow: "Canadian aviation at a glance",
    title: "Canadian Airport Traffic Dashboard",
    intro: "Explore how passenger traffic changed at five major Canadian airports from 2018 to 2023.",
    noticeTitle: "Official Statistics Canada data",
    notice: "Values are from Table 23-10-0253-01: total passengers enplaned and deplaned at Canadian airports.",
    viewSource: "View source table",
    trendTitle: "Passenger traffic over time",
    trendText: "Select an airport to see its annual traffic and the impact of the 2020 travel disruption.",
    compareTitle: "Airport comparison",
    compareText: "Select a year to compare traffic across all five airports.",
    selectAirport: "Airport",
    selectYear: "Year",
    passengers: "Passengers (millions)",
    passengerShort: "passengers",
    low: "Lowest year",
    recovery: "2023 recovery",
    source: "Data: AI-generated synthetic dataset · Created for a university dashboard assignment",
  },
  fr: {
    language: "English",
    eyebrow: "L’aviation canadienne en un coup d’œil",
    title: "Tableau de bord du trafic aéroportuaire canadien",
    intro: "Explorez l’évolution du trafic de passagers dans cinq grands aéroports canadiens de 2018 à 2023.",
    noticeTitle: "Données officielles de Statistique Canada",
    notice: "Les valeurs proviennent du tableau 23-10-0253-01 : total des passagers embarqués et débarqués dans les aéroports canadiens.",
    viewSource: "Voir le tableau source",
    trendTitle: "Trafic de passagers au fil du temps",
    trendText: "Sélectionnez un aéroport pour voir son trafic annuel et l’effet des restrictions de voyage de 2020.",
    compareTitle: "Comparaison des aéroports",
    compareText: "Sélectionnez une année pour comparer le trafic des cinq aéroports.",
    selectAirport: "Aéroport",
    selectYear: "Année",
    passengers: "Passagers (millions)",
    passengerShort: "passagers",
    low: "Année la plus faible",
    recovery: "Reprise en 2023",
    source: "Données : jeu synthétique généré par l’IA · Créé pour un travail universitaire",
  },
};

function ChartTooltip({ active, payload, label, language }) {
  if (!active || !payload?.length) return null;
  const t = copy[language];
  return (
    <div className="rounded-xl border border-[#8A2BE2]/50 bg-[#1c1c1c] px-4 py-3 shadow-lg">
      <p className="text-sm font-semibold text-[#E0E0E0]">{label}</p>
      <p className="mt-1 text-sm text-[#E0E0E0]/70">{payload[0].value.toLocaleString(language === "fr" ? "fr-CA" : "en-CA")} {t.passengerShort}</p>
    </div>
  );
}

function App() {
  const [language, setLanguage] = useState("en");
  const [selectedAirport, setSelectedAirport] = useState("YYZ");
  const [selectedYear, setSelectedYear] = useState(2023);
  const t = copy[language];

  const trendData = useMemo(
    () => airportData.filter((row) => row.code === selectedAirport),
    [selectedAirport],
  );
  const comparisonData = useMemo(
    () => airportData.filter((row) => row.year === selectedYear).sort((a, b) => b.passengers - a.passengers),
    [selectedYear],
  );
  const selectedName = airports.find((airport) => airport.code === selectedAirport)?.airport;
  const lowest = trendData.reduce((smallest, row) => row.passengers < smallest.passengers ? row : smallest);
  const prePandemic = trendData.find((row) => row.year === 2019)?.passengers ?? 0;
  const latest = trendData.find((row) => row.year === 2023)?.passengers ?? 0;
  const recovery = Math.round((latest / prePandemic) * 100);

  return (
    <div className="min-h-screen bg-[#121212] text-[#E0E0E0]">
      <header className="overflow-hidden border-b border-[#8A2BE2]/30 bg-[#121212]">
        <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
          <nav className="flex items-center justify-end" aria-label="Language selection">
            <button
              className="rounded-full border border-[#8A2BE2] px-4 py-2 text-sm font-semibold text-[#E0E0E0] transition hover:bg-[#8A2BE2] focus:outline-none focus:ring-2 focus:ring-[#8A2BE2]/50"
              onClick={() => setLanguage(language === "en" ? "fr" : "en")}
              lang={language === "en" ? "fr" : "en"}
            >
              {t.language}
            </button>
          </nav>
          <div className="grid gap-10 pb-12 pt-16 lg:grid-cols-[1fr_360px] lg:items-end">
            <div>
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#a855f7]">{t.eyebrow}</p>
              <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">{t.title}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#E0E0E0]/75">{t.intro}</p>
            </div>
            <div className="rounded-2xl border border-[#8A2BE2]/50 bg-[#8A2BE2]/10 p-5">
              <div className="flex gap-3">
                <AlertTriangle className="mt-0.5 shrink-0 text-[#a855f7]" size={20} aria-hidden="true" />
                <div>
                  <h2 className="font-semibold text-[#E0E0E0]">{t.noticeTitle}</h2>
                  <p className="mt-1 text-sm leading-6 text-[#E0E0E0]/70">{t.notice}</p>
                  <a className="mt-2 inline-block text-sm font-semibold text-[#c084fc] underline underline-offset-4 hover:text-white" href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=2310025301" target="_blank" rel="noreferrer">{t.viewSource}</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-5 py-10 sm:px-8">
        <section className="rounded-3xl border border-[#8A2BE2]/25 bg-[#1c1c1c] p-5 shadow-sm sm:p-7">
          <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 flex items-center gap-3"><LineIcon className="text-[#a855f7]" size={22} aria-hidden="true" /><h2 className="text-2xl font-bold">{t.trendTitle}</h2></div>
              <p className="text-[#E0E0E0]/70">{t.trendText}</p>
            </div>
            <label className="min-w-60 text-sm font-semibold text-[#E0E0E0]">
              {t.selectAirport}
              <select className="mt-2 w-full rounded-xl border border-[#8A2BE2]/60 bg-[#121212] px-4 py-3 font-normal text-[#E0E0E0] focus:border-[#8A2BE2] focus:outline-none focus:ring-2 focus:ring-[#8A2BE2]/30" value={selectedAirport} onChange={(event) => setSelectedAirport(event.target.value)}>
                {airports.map((airport) => <option key={airport.code} value={airport.code}>{airport.airport} ({airport.code})</option>)}
              </select>
            </label>
          </div>
          <div className="mt-8 h-80" role="img" aria-label={`${t.trendTitle}: ${selectedName}`}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 10, right: 18, bottom: 12, left: 4 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333333" />
                <XAxis dataKey="year" tickLine={false} axisLine={false} tickMargin={12} tick={{ fill: "#E0E0E0" }} />
                <YAxis tickLine={false} axisLine={false} tickMargin={10} tick={{ fill: "#E0E0E0" }} tickFormatter={(value) => value / 1_000_000} label={{ value: t.passengers, angle: -90, position: "insideLeft", style: { textAnchor: "middle", fill: "#E0E0E0" } }} />
                <Tooltip content={<ChartTooltip language={language} />} />
                <Line type="monotone" dataKey="passengers" name={selectedName} stroke="#8A2BE2" strokeWidth={3} dot={{ r: 5, fill: "#1c1c1c", strokeWidth: 3 }} activeDot={{ r: 7 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2" aria-label="Selected airport summary">
          <div className="rounded-2xl border border-[#8A2BE2]/25 bg-[#1c1c1c] p-6 shadow-sm">
            <p className="text-sm font-medium text-[#E0E0E0]/60">{t.low} · {selectedName}</p>
            <p className="mt-2 text-3xl font-bold">{lowest.year}</p>
            <p className="mt-1 text-sm text-[#E0E0E0]/60">{(lowest.passengers / 1_000_000).toFixed(1)} M {t.passengerShort}</p>
          </div>
          <div className="rounded-2xl border border-[#8A2BE2]/25 bg-[#1c1c1c] p-6 shadow-sm">
            <p className="text-sm font-medium text-[#E0E0E0]/60">{t.recovery} · {selectedName}</p>
            <p className="mt-2 text-3xl font-bold">{recovery}%</p>
            <p className="mt-1 text-sm text-[#E0E0E0]/60">{language === "en" ? "of 2019 traffic" : "du trafic de 2019"}</p>
          </div>
        </section>

        <section className="rounded-3xl border border-[#8A2BE2]/25 bg-[#1c1c1c] p-5 shadow-sm sm:p-7">
          <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 flex items-center gap-3"><BarChart3 className="text-[#a855f7]" size={22} aria-hidden="true" /><h2 className="text-2xl font-bold">{t.compareTitle}</h2></div>
              <p className="text-[#E0E0E0]/70">{t.compareText}</p>
            </div>
            <label className="min-w-48 text-sm font-semibold text-[#E0E0E0]">
              {t.selectYear}
              <select className="mt-2 w-full rounded-xl border border-[#8A2BE2]/60 bg-[#121212] px-4 py-3 font-normal text-[#E0E0E0] focus:border-[#8A2BE2] focus:outline-none focus:ring-2 focus:ring-[#8A2BE2]/30" value={selectedYear} onChange={(event) => setSelectedYear(Number(event.target.value))}>
                {years.map((year) => <option key={year}>{year}</option>)}
              </select>
            </label>
          </div>
          <div className="mt-8 h-96" role="img" aria-label={`${t.compareTitle}: ${selectedYear}`}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData} layout="vertical" margin={{ top: 4, right: 24, bottom: 22, left: 2 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#333333" />
                <XAxis type="number" tickLine={false} axisLine={false} tickMargin={10} tick={{ fill: "#E0E0E0" }} tickFormatter={(value) => value / 1_000_000} label={{ value: t.passengers, position: "insideBottom", offset: -14, fill: "#E0E0E0" }} />
                <YAxis type="category" dataKey="code" tickLine={false} axisLine={false} width={50} tickMargin={8} tick={{ fill: "#E0E0E0" }} />
                <Tooltip content={<ChartTooltip language={language} />} cursor={{ fill: "#282828" }} />
                <Bar dataKey="passengers" name={t.passengers} fill="#8A2BE2" radius={[0, 8, 8, 0]} maxBarSize={42} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </main>

    </div>
  );
}

export default App;