import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ffmpegPath from "ffmpeg-static";

const root = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "..",
);

const [seriesId, season, episode] = process.argv.slice(2);

function usage() {
  console.error(
    "Uso: npm run hls:encode -- <serie> <temporada> <episodio>",
  );
  console.error(
    "Ex.: npm run hls:encode -- oresuki_are_you_the_only_one_who_loves_me s01 ep03",
  );
  console.error("");
  console.error("raw:    raw/series/<serie>/<temporada>/<episodio>.mp4");
  console.error("output: output/series/<serie>/<temporada>/<episodio>/");
}

if (!seriesId || !season || !episode) {
  usage();
  process.exit(1);
}

const rel = path.join("series", seriesId, season, episode);
const input = path.join(root, "raw", rel + ".mp4");
const outDir = path.join(root, "output", rel);
const playlist = path.join(outDir, "playlist.m3u8");
const urlPath = rel.split(path.sep).join("/");

if (!fs.existsSync(input)) {
  console.error(`Arquivo não encontrado: ${input}`);
  usage();
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });

if (!ffmpegPath) {
  console.error("ffmpeg-static: binário não encontrado.");
  process.exit(1);
}

const result = spawnSync(
  ffmpegPath,
  [
    "-y",
    "-i",
    input,
    "-c:v",
    "libx264",
    "-preset",
    "veryfast",
    "-c:a",
    "aac",
    "-hls_time",
    "4",
    "-hls_list_size",
    "0",
    "-f",
    "hls",
    playlist,
  ],
  { stdio: "inherit", cwd: root },
);

if (result.status === 0) {
  console.log(`HLS: /output/${urlPath}/playlist.m3u8`);
}

process.exit(result.status ?? 1);