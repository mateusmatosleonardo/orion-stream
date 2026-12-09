import type { Season } from "./season";

export class Series {
  public id: string;
  public title: string;
  public synopsis: string;
  public poster_url: string;
  public banner_url: string | null;
  public publication_year: number;
  public seasons: Season[];

  constructor(
    id: string,
    title: string,
    synopsis: string,
    poster_url: string,
    banner_url: string | null,
    publication_year: number,
    seasons: Season[]
  ) {
    this.id = id;
    this.title = title;
    this.synopsis = synopsis;
    this.poster_url = poster_url;
    this.banner_url = banner_url;
    this.publication_year = publication_year;
    this.seasons = seasons;
  }
}
