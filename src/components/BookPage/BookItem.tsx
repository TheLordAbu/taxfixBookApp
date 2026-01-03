import type { ReactNode } from "react";
import styled from "styled-components";

interface BookItemProps {
  title: string;
  children: ReactNode;
}

const StyledBookItem = styled.div`
  border-radius: 0.5rem;
  padding: 0.5rem;
  border: 1px solid #adee68;
  text-align: center;
`;

const Title = styled.p`
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--muted-foreground, #888);
`;

const Content = styled.div`
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--taxfix, #29bd37);
`;

function BookItem({ title, children }: BookItemProps) {
  return (
    <StyledBookItem>
      <Title>{title}</Title>
      <Content>{children}</Content>
    </StyledBookItem>
  );
}

export default BookItem;
