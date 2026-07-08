import ClubHighlightCard from "../cards/ClubHighlightCard.jsx";
import { sortByDisplayOrder } from "../../utils/contentFilters.js";

function ClubHighlightsRow({ items = [], labels }) {
  return (
    <div className="club-highlights-row">
      {sortByDisplayOrder(items).map((item) => (
        <ClubHighlightCard item={item} labels={labels} key={item.id} />
      ))}
    </div>
  );
}

export default ClubHighlightsRow;
