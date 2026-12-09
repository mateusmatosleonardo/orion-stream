import { type Express } from "express";
import { Series } from "../models/series";
import { Season } from "../models/season";
import { Episode } from "../models/episode";

export function getCatalogRoute(app: Express) {
  app.get("/series/list", (req, res) => {
    const oresukiEpisodes = new Episode(
      3,
      "Episódio 3",
      "/output/series/oresuki_are_you_the_only_one_who_loves_me/s01/ep03/playlist.m3u8"
    );
    const oresukiSeasons = new Season(1, "Temporada 1", [oresukiEpisodes]);
    const oresuki = new Series(
      "oresuki_are_you_the_only_one_who_loves_me",
      "ORESUKI Are you the only one who loves me?",
      "O estudante Amatsuyu acredita que está prestes a receber uma confissão romântica da garota dos seus sonhos — mas a vida escolar segue um rumo bem diferente do que ele imaginava.",
      "https://example.com/oresuki-poster.jpg",
      null,
      2019,
      [oresukiSeasons]
    );
    res.json(oresuki);
  });
}
