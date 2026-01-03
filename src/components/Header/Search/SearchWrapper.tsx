import { useMemo } from "react";
import SearchItem from "./SearchItem";
import { useGetAllBooksQuery } from "../../../store/api/endpoints/Books";
import { useAppSelector } from "../../../hooks/redux";
import SearchItemLoading from "./SearchItemLoading";
import type { Book } from "src/utils/types";
import styled from "styled-components";

const StyledContainer = styled.div`
  position: relative;
`;

const ResultsContainer = styled.div`
  position: absolute;
  right: 0;
  background: #fff;
  margin-top: 0.5rem;
  z-index: 20;
  width: 100%;
  max-width: 500px;
  height: auto;
  max-height: 500px;
  overflow-y: scroll;
  border-radius: 0.375rem;
  overflow-y: scroll;
  @media (min-width: 640px) {
    margin-right: 2.5rem;
  }
`;

const ResultsList = styled.div`
  display: flex;
  flex-direction: column;
  border-top: 1px solid #d1d5db;
  border-bottom: 1px solid #d1d5db;
  & > * + * {
    border-top: 1px solid #d1d5db;
  }
`;

const SearchLoaderContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: calc(var(--spacing) * 2);
`;

const SearchWrapper = () => {
  const { searchQuery } = useAppSelector((state) => state.search);
  const shouldShowResults = useMemo(
    () => searchQuery.length > 3,
    [searchQuery.length]
  );

  const {
    data: books,
    isFetching,
    isLoading,
  } = useGetAllBooksQuery(
    {
      page: 1,
      searchQuery,
    },
    {
      // Skip query if search query is too short
      skip: !shouldShowResults,
    }
  );

  const isGettingBooks = isLoading || isFetching;
  const bookList = useMemo(() => books?.docs || [], [books?.docs]);

  if (!shouldShowResults) {
    return null;
  }

  return (
    <StyledContainer>
      <div>
        <ResultsContainer>
          {isGettingBooks ? (
            <SearchWrapperLoading />
          ) : (
            <ResultsList>
              {bookList.map((book: Book) => (
                <SearchItem key={book.key} book={book} />
              ))}
            </ResultsList>
          )}
          <SearchWrapperResults />
        </ResultsContainer>
      </div>
    </StyledContainer>
  );
};

function SearchWrapperLoading() {
  return (
    <>
      <SearchLoaderContainer>
        <SearchItemLoading />
        <SearchItemLoading />
        <SearchItemLoading />
        <SearchItemLoading />
        <SearchItemLoading />
        <SearchItemLoading />
      </SearchLoaderContainer>
    </>
  );
}

const StyledSearchWrapperResultsContainer = styled.div`
  position: sticky;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 30;
  height: 5rem;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: inherit;
`;

const StyledResultsGradient = styled.div`
  width: 100%;
  height: 100%;
  position: absolute;
  background: linear-gradient(to bottom, transparent, rgb(0, 0, 0));
`;

function SearchWrapperResults() {
  return (
    <StyledSearchWrapperResultsContainer>
      <StyledResultsGradient />
    </StyledSearchWrapperResultsContainer>
  );
}

export default SearchWrapper;
