import { HeroSection } from "../components/LandingPage/HeroSection";
import { FeaturesSection } from "../components/LandingPage/FeaturesSection";
import { CallToActionSection } from "../components/LandingPage/CallToActionSection";
import { TbHandFingerRight } from "react-icons/tb";
import styled from "styled-components";

const StyledAnnouncementNav = styled.nav`
  height: 3.75rem;
  gap: 0.5rem;
  background-color: #cef5a4;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const StyledAnnouncementText = styled.p`
  font-size: 1.125rem;
  font-weight: 500;
`;

const IndexPage = () => {
  return (
    <div className="pt-20">
      <StyledAnnouncementNav>
        <StyledAnnouncementText>
          Start Exploring The Book Library!
        </StyledAnnouncementText>
        <TbHandFingerRight className="text-2xl" />
      </StyledAnnouncementNav>
      <HeroSection />
      <FeaturesSection />
      <CallToActionSection />
    </div>
  );
};

export default IndexPage;
