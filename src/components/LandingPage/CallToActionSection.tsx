import styled from "styled-components";

const StyledSection = styled.section`
  padding-block: calc(var(--spacing) * 16);
  background-color: #adee68;
`;

const StyledDiv = styled.div`
  max-width: var(--container-xl);
  margin-inline: auto;
  padding-inline: calc(var(--spacing) * 6);
  text-align: center;
`;

export const StyledButton = styled.button`
  background-color: #fff;
  --tw-font-weight: 700;
  font-weight: 700;
  padding-block: 0.75rem;
  padding-inline: 2rem;
  border-radius: calc(infinity * 1px);
  --tw-shadow: 0 10px 15px -3px var(--tw-shadow-color, rgb(0 0 0 / 0.1)),
    0 4px 6px -4px var(--tw-shadow-color, rgb(0 0 0 / 0.1));
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow),
    var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
  transition: background-colour;
  transition-duration: 150ms;
  cursor: pointer;

  &:hover {
    background-color: #ecffc7;
  }
  width: auto;
`;

const H2 = styled.h2`
  font-size: 1.875rem;
  line-height: calc(2.25 / 1.875);
  font-weight: 700;
  margin-bottom: 0.75rem;
  color: #154618;
`;
const P = styled.p`
  margin-bottom: 1.5rem;
  font-size: 1.125rem;
  line-height: calc(1.75 / 1.125);
`;

export function CallToActionSection() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <StyledSection>
      <StyledDiv>
        <H2>Start Exploring Now</H2>
        <P>
          Dive into the world of books. Use the search bar above to begin your
          journey!
        </P>

        <StyledButton onClick={handleScrollToTop}>Go to Search</StyledButton>
      </StyledDiv>
    </StyledSection>
  );
}
