export interface DayForecast {
  dateIso: string;
  dayName: string;
  dateStr: string;
  maxTemp: number;
  minTemp: number;
  rain: number;
  icon: string;
  desc: string;
  ringueStatus: "Ringue Apto" | "Atenção ao Piso" | "Risco Pavilhão";
  ringueClass: string;
}

interface OpenMeteoResponse {
  daily: {
    time: string[];
    weathercode: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_probability_max: (number | null)[];
  };
}

const DAYS_PT = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const MONTHS_PT = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];

const OPEN_METEO_VDP_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=41.27&longitude=-8.66&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FLisbon";

const RINGUE_STATUS_STYLES: Record<DayForecast["ringueStatus"], string> = {
  "Ringue Apto":
    "bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-400/30",
  "Atenção ao Piso":
    "bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-500/20 dark:text-amber-300 dark:border-amber-400/30",
  "Risco Pavilhão":
    "bg-rose-100 text-rose-900 border-rose-300 dark:bg-rose-500/20 dark:text-rose-300 dark:border-rose-400/30",
};

function mapWeatherCode(code: number): { icon: string; desc: string } {
  if (code > 2 && code < 50) return { icon: "⛅", desc: "Pouco Nublado" };
  if (code >= 51 && code <= 67) return { icon: "🌧️", desc: "Chuva Fraca" };
  if (code >= 80) return { icon: "⛈️", desc: "Aguaceiros" };
  return { icon: "☀️", desc: "Céu Limpo" };
}

function mapRingueStatus(rainProb: number): DayForecast["ringueStatus"] {
  if (rainProb > 40) return "Risco Pavilhão";
  if (rainProb > 20) return "Atenção ao Piso";
  return "Ringue Apto";
}

function buildFallbackForecast(): DayForecast[] {
  const baseDate = new Date();
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(baseDate);
    d.setDate(baseDate.getDate() + i);
    const ringueStatus: DayForecast["ringueStatus"] = "Ringue Apto";
    return {
      dateIso: d.toISOString().slice(0, 10),
      dayName: i === 0 ? "Hoje" : DAYS_PT[d.getDay()],
      dateStr: `${d.getDate()} ${MONTHS_PT[d.getMonth()]}`,
      maxTemp: 19,
      minTemp: 12,
      rain: 10,
      icon: "⛅",
      desc: "Pouco Nublado",
      ringueStatus,
      ringueClass: RINGUE_STATUS_STYLES[ringueStatus],
    };
  });
}

/**
 * Serviço unificado de previsão meteorológica para o Ringue Polidesportivo de Vilar do Pinheiro.
 * Utiliza cache ISR de 30 minutos (1800s) partilhada entre a Homepage e /modalidades.
 */
export async function getVdpWeeklyForecast(): Promise<DayForecast[]> {
  try {
    const res = await fetch(OPEN_METEO_VDP_URL, {
      next: { revalidate: 1800 },
    });
    if (!res.ok) return buildFallbackForecast();

    const data = (await res.json()) as OpenMeteoResponse;
    if (!data?.daily?.time?.length) return buildFallbackForecast();

    return data.daily.time.slice(0, 7).map((timeStr, i) => {
      const date = new Date(`${timeStr}T12:00:00`);
      const dayName = i === 0 ? "Hoje" : DAYS_PT[date.getDay()];
      const dateStr = `${date.getDate()} ${MONTHS_PT[date.getMonth()]}`;
      const maxTemp = Math.round(data.daily.temperature_2m_max[i] ?? 18);
      const minTemp = Math.round(data.daily.temperature_2m_min[i] ?? 11);
      const rain = data.daily.precipitation_probability_max[i] ?? 0;
      const code = data.daily.weathercode[i] ?? 0;

      const { icon, desc } = mapWeatherCode(code);
      const ringueStatus = mapRingueStatus(rain);

      return {
        dateIso: timeStr,
        dayName,
        dateStr,
        maxTemp,
        minTemp,
        rain,
        icon,
        desc,
        ringueStatus,
        ringueClass: RINGUE_STATUS_STYLES[ringueStatus],
      };
    });
  } catch {
    return buildFallbackForecast();
  }
}

export async function getTodayVdpWeather(): Promise<DayForecast> {
  const days = await getVdpWeeklyForecast();
  return days[0] ?? buildFallbackForecast()[0];
}
