import MediaCatalogPage from "../components/MediaCatalogPage";
import { movies } from "../data/movies";

export default function Movies() {
  return (
    <MediaCatalogPage
      items={movies}
      category="Movie"
      title="Movies"
      description="Explore stories across every genre and find your next movie night pick."
    />
  );
}
