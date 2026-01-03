import { FiExternalLink } from "react-icons/fi";
import styled from "styled-components";
import { AmazonSearchLink } from "../AmazonSearchLink";
import { useGetAuthorByKeyQuery } from "../../store/api/endpoints/Books";

const ExternalContainer = styled.div`
  padding-top: 1.5rem;
  border-top: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ExternalButtonsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: flex-start;
`;

const ExternalButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background-color: #adee68;
  border-radius: 0.5rem;
  font-weight: 500;
  transition: opacity 0.15s;
  text-decoration: none;
  color: inherit;

  &:hover {
    opacity: 0.9;
  }
`;

interface BookPageExternalProps {
  worksLink: string;
  title: string;
  authorKeys?: string[];
}

const BookPageExternal = ({
  worksLink,
  title,
  authorKeys = [],
}: BookPageExternalProps) => {
  const firstAuthorKey = authorKeys[0];
  const { data: firstAuthorData } = useGetAuthorByKeyQuery(
    firstAuthorKey || "",
    { skip: !firstAuthorKey }
  );

  const authorName = firstAuthorData?.name;

  return (
    <ExternalContainer>
      <ExternalButtonsContainer>
        <ExternalButton
          href={`https://openlibrary.org${worksLink}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          View on OpenLibrary
          <FiExternalLink />
        </ExternalButton>
        <AmazonSearchLink title={title} author={authorName} type="bookPage" />
      </ExternalButtonsContainer>
    </ExternalContainer>
  );
};

export default BookPageExternal;
