import SectionContainer from "../../layout/SectionContainer.jsx";
import ComingSoonSection from "../../shared/ComingSoonSection.jsx";

function ScheduleTabContent({ config, onSwitchTab }) {
  return (
    <SectionContainer variant="tab-panel">
      <ComingSoonSection config={config} onSwitchTab={onSwitchTab} />
    </SectionContainer>
  );
}

export default ScheduleTabContent;
