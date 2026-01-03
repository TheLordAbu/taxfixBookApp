import { Skeleton } from "../../ui/skeleton";
import styled from "styled-components";

const StyledDiv = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
`;

const SkeletonContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const SearchItemLoading = () => {
  return (
    <div>
      <StyledDiv>
        <Skeleton className="w-[72px] h-[72px] rounded-sm bg-gray-300" />
        <SkeletonContainer>
          <Skeleton className="w-[316px] h-5 rounded-md mb-2" />
          <Skeleton className="w-[163px] h-2 rounded-md" />
          <Skeleton className="w-[163px] h-2 rounded-md" />
          <Skeleton className="w-[111px] h-2 rounded-md" />
        </SkeletonContainer>
      </StyledDiv>
    </div>
  );
};

export default SearchItemLoading;
