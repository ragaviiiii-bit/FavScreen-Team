import MediaCatalogPage from "../components/MediaCatalogPage";
import { series } from "../data/series";

export default function Series() {
  return (
    <MediaCatalogPage
      items={series}
      category="Series"
      title="Series"
      description="Find your next long-form favourite, from sharp comedies to gripping dramas."
    />
  );
}
