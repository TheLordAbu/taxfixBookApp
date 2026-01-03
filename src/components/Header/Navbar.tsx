import Logo from "./Logo";
import SearchBar from "./Search/SearchBar";
import SearchWrapper from "./Search/SearchWrapper";
import styled from "styled-components";

const StyledHeader = styled.header`
  position: fixed;
  background: transparent;
  z-index: 10;
  width: 100%;
`;

const NavbarContainer = styled.div`
  z-index: 10;
`;

const StyledNav = styled.nav`
  padding-top: 1rem;
  padding-bottom: 1rem;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  gap: 1rem 0;

  @media (min-width: 640px) {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    gap: 0 0;
  }

  padding-left: 3rem;
  padding-right: 3rem;
`;

const Navbar = () => {
  return (
    <StyledHeader>
      <NavbarContainer>
        <StyledNav>
          <Logo />
          <SearchBar />
        </StyledNav>
      </NavbarContainer>
      <SearchWrapper />
    </StyledHeader>
  );
};

export default Navbar;
