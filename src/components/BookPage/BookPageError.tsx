import { useNavigate } from "react-router-dom";
import styled from "styled-components";

interface BookPageErrorProps {
  type?: "noBookData" | "fetchError";
}

const Wrapper = styled.div`
  max-width: 80rem;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1rem;
  padding-right: 1rem;
  padding-top: 2rem;
  padding-bottom: 2rem;

  @media (min-width: 640px) {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
  @media (min-width: 1024px) {
    padding-left: 2rem;
    padding-right: 2rem;
  }
`;

const ErrorBox = styled.div`
  background-color: #fff;
  border-radius: 1rem;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
    0 4px 6px -2px rgba(0, 0, 0, 0.05);
  padding: 2rem;
  text-align: center;
`;

const Title = styled.h2<{ error?: boolean }>`
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: ${(props) => (props.error ? "#dc2626" : "inherit")};
`;

const Message = styled.p`
  color: #6b7280;
  margin-bottom: 1.5rem;
`;

const BackButton = styled.button`
  padding: 0.5rem 1.5rem;
  background-color: #29c8b5;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 500;
  color: #fff;
  cursor: pointer;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.9;
  }
`;

const BookPageError = ({ type = "noBookData" }: BookPageErrorProps) => {
  const navigate = useNavigate();

  if (type === "noBookData") {
    return (
      <Wrapper>
        <ErrorBox>
          <Title>Book not found</Title>
          <BackButton onClick={() => navigate("/")}>Go Back</BackButton>
        </ErrorBox>
      </Wrapper>
    );
  }
  return (
    <Wrapper>
      <ErrorBox>
        <Title>Error loading book</Title>
        <Message>
          Unable to fetch book information. Please try again later.
        </Message>
        <BackButton onClick={() => navigate("/")}>Go Back</BackButton>
      </ErrorBox>
    </Wrapper>
  );
};

export default BookPageError;
