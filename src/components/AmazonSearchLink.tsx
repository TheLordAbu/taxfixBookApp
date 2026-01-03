import { IoSearch } from "react-icons/io5";
import styled from "styled-components";
import { generateAmazonSearchUrl } from "../utils/amazon";

const StyledAmazonLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: ${(props) => (props.type === "search" ? "0.75rem" : "1rem")};
  color: #ff9900;
  text-decoration: none;
  margin-top: ${(props) => (props.type === "search" ? "0.25rem" : "0rem")};
  padding: ${(props) =>
    props.type === "search" ? "0.25rem 0.5rem" : "0.65rem 1.5rem"};
  border: 1px solid #ff9900;
  border-radius: ${(props) => (props.type === "search" ? "0.25rem" : "0.5rem")};
  transition: all 0.2s;
  width: fit-content;

  &:hover {
    background-color: #ff9900;
    color: #fff;
  }
`;

interface AmazonSearchLinkProps {
  title: string;
  author?: string | string[];
  className?: string;
  type?: "search" | "bookPage";
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const AmazonSearchLink = ({
  title,
  author,
  className,
  onClick,
  type,
}: AmazonSearchLinkProps) => {
  const amazonUrl = generateAmazonSearchUrl(title, author);

  return (
    <StyledAmazonLink
      href={amazonUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={onClick}
      type={`${type}`}
    >
      Search on Amazon <IoSearch />
    </StyledAmazonLink>
  );
};
