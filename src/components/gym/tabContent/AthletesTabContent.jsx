import AthleteCard from "../../cards/AthleteCard.jsx";
import SectionContainer from "../../layout/SectionContainer.jsx";
import ComingSoonSection from "../../shared/ComingSoonSection.jsx";
import { filterVisibleItems } from "../../../utils/contentFilters.js";

function AthletesTabContent({ athletes, config, labels, onSwitchTab }) {
  return (
    <SectionContainer variant="tab-panel">
      <ComingSoonSection config={config} onSwitchTab={onSwitchTab} />
      <div className="tab-card-grid tab-card-grid--athletes">
        {filterVisibleItems(athletes).map((athlete) => (
          <AthleteCard athlete={athlete} labels={labels} key={athlete.id} />
        ))}
      </div>
    </SectionContainer>
  );
}

export default AthletesTabContent;
