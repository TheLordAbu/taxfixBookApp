import type { ReactNode } from "react";
import styled from "styled-components";

interface BookBoxProps {
  children: ReactNode;
  className?: string;
}

const StyledBookBox = styled.div`
  margin-bottom: 1.5rem;
`;

function BookBox({ children, className }: BookBoxProps) {
  return <StyledBookBox className={className}>{children}</StyledBookBox>;
}

export default BookBox;
