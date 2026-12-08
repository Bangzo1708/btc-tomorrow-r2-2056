import { mkdirSync, writeFileSync } from "node:fs";

// BTC Tomorrow — sharpest price call.
// Thesis: extreme fear plus a higher low leaves shorts crowded into the
// FOMC; a dovish surprise is the single catalyst that forces covering
// through yesterday's high toward a precise upside target.
const call: string =
  "Tomorrow BTC squeezes to $50,850 before the close: a dovish FOMC " +
  "surprise forces short-covering out of extreme fear (Fear & Greed 6), " +
  "breaking yesterday's $48,767 high after today's higher low at " +
  "$46,067 versus $45,868. Invalidation: an hourly close below " +
  "$45,868 proves the squeeze wrong.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", call, "utf8");
