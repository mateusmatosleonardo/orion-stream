import type { Episode } from "./episode";

export class Season {
  constructor(
    public season: number,
    public label: string,
    public episodes: Episode[]
  ) {}
}
