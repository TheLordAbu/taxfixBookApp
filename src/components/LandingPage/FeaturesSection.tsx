import { IoLibraryOutline, IoSearch } from "react-icons/io5";
import { IoIosCloudOutline } from "react-icons/io";

import styled from "styled-components";

const StyledSection = styled.section`
  padding-block: 8rem;
  background-color: #fff;
`;

const Container = styled.div`
  max-width: 70rem;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
`;

const Title = styled.h2`
  font-size: 1.875rem;
  font-weight: 800;
  margin-bottom: 2rem;
  text-align: center;
  color: #154618;

  @media (min-width: 768px) {
    font-size: 2.25rem;
  }
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const FeatureCard = styled.div`
  background-color: #f0fdf4;
  border-radius: 1rem;
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
  text-align: center;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: 0 4px 24px 0 rgba(22, 101, 52, 0.14);
  }
`;

const IconWrapper = styled.div`
  margin-bottom: 1rem;

  .text-3xl {
    font-size: 1.875rem;
    @media (min-width: 768px) {
      font-size: 2.25rem;
    }
    color: #154618;
  }
`;

const FeatureTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  color: #154618;
`;

const FeatureDesc = styled.p`
  color: #4b5563;
`;

export function FeaturesSection() {
  const features = [
    {
      icon: <IoSearch className="text-3xl" />,
      title: "Powerful Search",
      desc: "Easily find books and authors from the OpenLibrary database with instant results.",
    },
    {
      icon: <IoLibraryOutline className="text-3xl" />,
      title: "Detailed Book Info",
      desc: "View covers, publish dates, subjects, page counts, languages, and much more.",
    },
    {
      icon: <IoIosCloudOutline className="text-3xl" />,
      title: "Modern & Fast UI",
      desc: "Enjoy a seamless and accessible UI designed for performance and clarity.",
    },
  ];
  return (
    <StyledSection id="features">
      <Container>
        <Title>Features</Title>
        <FeaturesGrid>
          {features.map(({ icon, title, desc }) => (
            <FeatureCard key={title}>
              <IconWrapper>{icon}</IconWrapper>
              <FeatureTitle>{title}</FeatureTitle>
              <FeatureDesc>{desc}</FeatureDesc>
            </FeatureCard>
          ))}
        </FeaturesGrid>
      </Container>
    </StyledSection>
  );
}
