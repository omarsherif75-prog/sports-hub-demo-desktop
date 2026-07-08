import HighlightsPreview from "./HighlightsPreview.jsx";
import FeaturedAthletesPreview from "./FeaturedAthletesPreview.jsx";

function MediaAthletePreviewGrid({ athletes, mediaItems, labels, onSwitchTab }) {
  return (
    <div className="media-athlete-grid">
      <HighlightsPreview
        mediaItems={mediaItems}
        labels={labels}
        onSwitchTab={onSwitchTab}
      />
      <FeaturedAthletesPreview
        athletes={athletes}
        labels={labels}
        onSwitchTab={onSwitchTab}
      />
    </div>
  );
}

export default MediaAthletePreviewGrid;
