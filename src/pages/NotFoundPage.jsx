import PageContainer from "../components/layout/PageContainer.jsx";
import SectionContainer from "../components/layout/SectionContainer.jsx";
import ComingSoonSection from "../components/shared/ComingSoonSection.jsx";
import { notFoundPageConfig } from "../config/comingSoonConfig.js";

function NotFoundPage() {
  return (
    <PageContainer>
      <SectionContainer variant="route-placeholder">
        <ComingSoonSection config={notFoundPageConfig} />
      </SectionContainer>
    </PageContainer>
  );
}

export default NotFoundPage;
