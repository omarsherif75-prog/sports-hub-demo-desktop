import HighlightCard from "../../cards/HighlightCard.jsx";
import SectionContainer from "../../layout/SectionContainer.jsx";
import ComingSoonSection from "../../shared/ComingSoonSection.jsx";
import { filterVisibleItems } from "../../../utils/contentFilters.js";

function HighlightsTabContent({ mediaItems, config, labels, onSwitchTab }) {
  return (
    <SectionContainer variant="tab-panel">
      <ComingSoonSection config={config} onSwitchTab={onSwitchTab} />
      <div className="tab-card-grid tab-card-grid--media-preview">
        {filterVisibleItems(mediaItems).map((mediaItem) => (
          <HighlightCard mediaItem={mediaItem} labels={labels} key={mediaItem.id} />
        ))}
      </div>
    </SectionContainer>
  );
}

export default HighlightsTabContent;
