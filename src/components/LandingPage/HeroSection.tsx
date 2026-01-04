import styled from "styled-components";

const StyledSection = styled.section`
  min-height: 70vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-block: 3rem;
  padding-inline: 1rem;

  @media (min-width: 768px) {
    padding-block: 3rem;
    padding-inline: 1rem;
  }
`;

const StyledDiv = styled.div`
  max-width: 42rem;
  margin-left: auto;
  margin-right: auto;
  text-align: center;
`;

const Heading = styled.h1`
  font-size: 3rem;
  font-weight: 900;
  margin-bottom: 1rem;
  line-height: 1.15;
  color: #154618;

  @media (min-width: 768px) {
    font-size: 5rem;
  }
`;

const SubHeading = styled.p`
  font-size: 1.125rem;
  color: #4b5563;
  margin-bottom: 2rem;
  font-weight: 500;
`;

const CallToAction = styled.a`
  display: inline-block;
  background-color: #fff;
  cursor: pointer;
  font-weight: 600;
  border-radius: 9999px;
  padding: 0.75rem 2rem;
  font-size: 1.125rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
    0 2px 4px -1px rgba(0, 0, 0, 0.06);
  transition: background-color 0.15s;
  text-decoration: none;

  &:hover {
    background-color: #ecffc7;
  }
`;

export function HeroSection() {
  return (
    <StyledSection>
      <StyledDiv>
        <Heading>Welcome to Bookverse</Heading>
        <SubHeading>
          Discover books, authors, and more. Search, explore rich details, and
          find your next read with ease. By Abdul Abu for Taxfix
        </SubHeading>
        <CallToAction href="#features">Explore Features</CallToAction>
      </StyledDiv>
    </StyledSection>
  );
}
