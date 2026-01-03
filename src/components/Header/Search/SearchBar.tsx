import React from "react";
import { IoClose, IoSearch } from "react-icons/io5";
import { useAppSelector } from "../../../hooks/redux";
import { useDispatch } from "react-redux";
import { setSearchQuery } from "../../../store/slices/search";
import styled from "styled-components";

const StyledDiv = styled.div`
  position: relative;
`;

const Input = styled.input`
  width: 100%;
  @media (min-width: 640px) {
    width: 360px;
  }
  height: 3rem;
  background-color: #f3f4f6;
  border-radius: 9999px;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
  border: none;
  outline: none;
  font-size: 1rem;
`;

const IconButton = styled.button`
  position: absolute;
  top: 50%;
  right: 1rem;
  transform: translateY(-50%);
  cursor: pointer;
  font-size: 1.5rem;
  transition: opacity 0.3s;
  background: none;
  border: none;
  display: flex;
  align-items: center;
  padding: 0;
  color: #154618;
`;

const IconSpan = styled.span`
  position: absolute;
  top: 50%;
  right: 1rem;
  transform: translateY(-50%);
  font-size: 1.5rem;
  transition: opacity 0.3s;
  display: flex;
  align-items: center;
  color: #154618;
`;

const SearchBar = () => {
  const { searchQuery } = useAppSelector((state) => state.search);

  const dispatch = useDispatch();
  const handleSubmit = (evt: React.FormEvent<HTMLFormElement>) => {
    evt.preventDefault();
    dispatch(setSearchQuery(""));
  };
  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <StyledDiv>
          <Input
            type="text"
            value={searchQuery}
            id="searchBar"
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          />
          {!searchQuery.length ? (
            <IconSpan>
              <IoSearch />
            </IconSpan>
          ) : (
            <IconButton>
              <IoClose />
            </IconButton>
          )}
        </StyledDiv>
      </form>
    </div>
  );
};

export default SearchBar;
