import HighlightCard from "../cards/HighlightCard.jsx";
import ActionLink from "../shared/ActionLink.jsx";
import { routeBehaviorTypes } from "../../data/schemas/routeBehaviorTypes.js";
import { filterVisibleItems } from "../../utils/contentFilters.js";

function HighlightsPreview({ mediaItems, labels, onSwitchTab }) {
  return (
    <div className="preview-panel preview-panel--media">
      <div className="preview-panel__header">
        <div>
          <h3>{labels.sections.highlights}</h3>
          <p>Approved video moments can live here when the gym is ready.</p>
        </div>
        <ActionLink
          target="highlights"
          behaviorType={routeBehaviorTypes.switchTab}
          onSwitchTab={onSwitchTab}
        >
          {labels.viewAllHighlights}
        </ActionLink>
      </div>
      <div className="highlight-layout">
        {filterVisibleItems(mediaItems).map((mediaItem) => (
          <HighlightCard mediaItem={mediaItem} labels={labels} key={mediaItem.id} />
        ))}
      </div>
    </div>
  );
}

export default HighlightsPreview;
