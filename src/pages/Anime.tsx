import MediaCatalogPage from "../components/MediaCatalogPage";
import { anime } from "../data/anime";

export default function Anime() {
  return (
    <MediaCatalogPage
      items={anime}
      category="Anime"
      title="Anime"
      description="Discover unforgettable animated worlds, from quiet stories to epic adventures."
    />
  );
}
