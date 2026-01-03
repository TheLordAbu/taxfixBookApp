import { Skeleton } from "../ui/skeleton";
import styled from "styled-components";

const Container = styled.div`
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

const Card = styled.div`
  background: #fff;
  border-radius: 1rem;
  box-shadow: 0 4px 24px 0 rgba(27, 37, 89, 0.08);
  padding: 2rem;
`;

const FlexRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;

  @media (min-width: 768px) {
    flex-direction: row;
  }
`;

const MainContent = styled.div`
  flex: 1 1 0%;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const BookPageLoader = () => {
  return (
    <Container>
      <Card>
        <FlexRow>
          <Skeleton className="w-full md:w-80 h-[500px] rounded-lg" />
          <MainContent className="flex-1 space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </MainContent>
        </FlexRow>
      </Card>
    </Container>
  );
};

export default BookPageLoader;
