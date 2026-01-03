import React, { useState, useEffect, useCallback, useMemo } from "react";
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
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const dispatch = useDispatch();

  // Debounce search query updates (300ms delay)
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setSearchQuery(localQuery));
    }, 300);

    return () => clearTimeout(timer);
  }, [localQuery, dispatch]);

  // Sync local state with Redux when cleared externally
  useEffect(() => {
    if (searchQuery === "") {
      setLocalQuery("");
    }
  }, [searchQuery]);

  const handleSubmit = useCallback(
    (evt: React.FormEvent<HTMLFormElement>) => {
      evt.preventDefault();
      setLocalQuery("");
      dispatch(setSearchQuery(""));
    },
    [dispatch]
  );

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalQuery(e.target.value);
  }, []);

  const handleClear = useCallback(() => {
    setLocalQuery("");
    dispatch(setSearchQuery(""));
  }, [dispatch]);

  const showClearButton = useMemo(() => localQuery.length > 0, [localQuery]);

  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <StyledDiv>
          <Input
            type="text"
            value={localQuery}
            id="searchBar"
            onChange={handleChange}
          />
          {!showClearButton ? (
            <IconSpan>
              <IoSearch />
            </IconSpan>
          ) : (
            <IconButton
              type="button"
              onClick={handleClear}
              aria-label="Clear search"
            >
              <IoClose />
            </IconButton>
          )}
        </StyledDiv>
      </form>
    </div>
  );
};

export default SearchBar;
