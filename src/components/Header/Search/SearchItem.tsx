import React, { memo, useCallback } from "react";
import type { Book } from "../../../utils/types";
import { useNavigate } from "react-router-dom";
import { setSearchQuery } from "../../../store/slices/search";
import { useDispatch } from "react-redux";
import styled from "styled-components";
import { AmazonSearchLink } from "../../AmazonSearchLink";

const StyledSearchItem = styled.div`
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;
  padding-left: 0.5rem;
  padding-right: 0.5rem;
  cursor: pointer;
  background-color: #f3f4f6;
  transition: all 0.2s;
  &:hover {
    background-color: #fff;
  }
`;

const ItemInner = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
`;

const BookInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const BookCover = styled.img`
  width: 4.5rem;
  height: 7rem;
  object-fit: cover;
`;

const BookTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: bold;
  color: #154618;
  margin: 0;
`;

const Author = styled.p`
  font-size: 0.875rem;
  font-weight: 500;
  margin: 0;
`;

const FirstPublished = styled.p`
  font-size: 0.875rem;
  margin: 0;
`;

interface SearchItemProps {
  book: Book;
}

const SearchItem = ({ book }: SearchItemProps) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleClick() {
    navigate(`/book/${book?.cover_edition_key}`);
    dispatch(setSearchQuery(""));
  }

  const handleAmazonClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.stopPropagation();
  };

  return (
    <StyledSearchItem onClick={handleClick}>
      <ItemInner>
        <BookCover
          src={
            book.cover_i
              ? `https://covers.openlibrary.org/b/id/${book.cover_i.toString()}-M.jpg`
              : ""
          }
          alt={book.title}
          loading="lazy"
          decoding="async"
        />
        <BookInfo>
          <BookTitle>
            {book.title.length > 30
              ? book.title.slice(0, 30) + "…"
              : book.title}
          </BookTitle>
          <Author>
            {book.author_name ? `Author: ${book.author_name[0]}` : ""}
          </Author>
          <FirstPublished>
            First published: {book.first_publish_year}
          </FirstPublished>
          <AmazonSearchLink
            title={book.title}
            author={book.author_name}
            onClick={handleAmazonClick}
            type="search"
          />
        </BookInfo>
      </ItemInner>
    </StyledSearchItem>
  );
};

export default SearchItem;
