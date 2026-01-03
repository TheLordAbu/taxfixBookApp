import { useParams } from "react-router-dom";
import {
  useGetBookByKeyQuery,
  useGetAuthorByKeyQuery,
} from "../store/api/endpoints/Books";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCallback, useMemo } from "react";
import BookItem from "../components/BookPage//BookItem";
import BookBox from "../components/BookPage//BookBox";
import BookPageLoader from "../components/BookPage/BookPageLoader";
import BookPageError from "../components/BookPage/BookPageError";
import BookPageExternal from "../components/BookPage/BookPageExternal";
import styled from "styled-components";

const BookContainer = styled.div`
  max-width: 80rem;
  margin-inline: auto;
  padding-inline: 1rem;
  padding-block: 10rem 2rem;

  @media (min-width: 640px) {
    padding-inline: 1.5rem;
  }
  @media (min-width: 1024px) {
    padding-inline: 2rem;
  }
`;

const BackButton = styled.div`
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #154618;
  transition: opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  font-weight: 500;

  &:hover {
    opacity: 80%;
  }
`;

const MainBookCard = styled.div`
  background-color: #fff;
  border-radius: 1rem;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
    0 4px 6px -2px rgba(0, 0, 0, 0.05);
  overflow: hidden;
`;

const BookCardFlex = styled.div`
  display: flex;
  flex-direction: column;

  @media (min-width: 768px) {
    flex-direction: row;
  }
`;

const CoverImageSection = styled.section`
  background-color: #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;

  @media (min-width: 768px) {
    width: 20rem;
  }
  @media (min-width: 1024px) {
    width: 24rem;
  }
`;
const CoverImage = styled.img`
  width: 100%;
  height: auto;
  border-radius: 1.5rem;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
    0 4px 6px -2px rgba(0, 0, 0, 0.05);
  max-height: 14rem;
  object-fit: contain;

  @media (min-width: 640px) {
    max-height: 600px;
  }
`;

const BrokenCoverImage = styled.div`
  width: 100%;
  height: 500px;
  background-color: #e5e7eb;
  border-radius: 1.125rem;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const BrokenCoverMessage = styled.span`
  font-size: 1.125rem;
  color: #99a1af;
`;

const BookTitle = styled.h1`
  font-size: 2.25rem;
  line-height: 1.1;
  font-weight: 700;
  color: #154618;
  margin-bottom: 1rem;
  line-height: 1.25;

  @media (min-width: 768px) {
    font-size: 3rem;
    line-height: 1;
  }
`;

const BookPage = () => {
  const { book } = useParams<{ book: string }>();
  const { data: bookData, isLoading, error } = useGetBookByKeyQuery(book || "");
  const navigate = useNavigate();
  const getCoverUrl = useCallback(
    (coverId?: number, size: "S" | "M" | "L" = "L") => {
      if (coverId) {
        return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
      }
      return null;
    },
    []
  );

  const authorKeys = useMemo(() => {
    if (bookData?.authors && Array.isArray(bookData.authors)) {
      return bookData.authors
        .map((author: any) => author.key)
        .filter((key: string) => key);
    }
    return [];
  }, [bookData]);

  const AuthorName = ({ authorKey }: { authorKey: string }) => {
    const { data: authorData, isLoading } = useGetAuthorByKeyQuery(authorKey);
    console.log(authorData);

    if (isLoading) {
      return (
        <span className="inline-block w-24 h-4 bg-gray-200 rounded animate-pulse"></span>
      );
    }

    return <span>{authorData?.name || "Unknown Author"}</span>;
  };

  if (isLoading) {
    return <BookPageLoader />;
  }

  if (error) {
    return <BookPageError />;
  }

  if (!bookData) {
    return <BookPageError type="noBookData" />;
  }

  const coverUrl = bookData.covers?.[0]
    ? getCoverUrl(bookData.covers[0], "L")
    : bookData.cover_i
    ? getCoverUrl(bookData.cover_i, "L")
    : null;

  return (
    <BookContainer>
      <BackButton onClick={() => navigate(-1)}>
        <ArrowLeft className="w-5 h-5" />
        <span>Go Back</span>
      </BackButton>

      <MainBookCard>
        <BookCardFlex>
          <CoverImageSection>
            {coverUrl ? (
              <CoverImage src={coverUrl} alt={bookData.title || "Book cover"} />
            ) : (
              <BrokenCoverImage>
                <BrokenCoverMessage>No cover available</BrokenCoverMessage>
              </BrokenCoverImage>
            )}
          </CoverImageSection>

          <div className="flex-1 p-8 md:p-12">
            <BookTitle>{bookData.title || "Unknown Author"}</BookTitle>

            {authorKeys.length > 0 && (
              <BookBox className="mb-6 text-muted-foreground">
                <p className="text-xl ">
                  <span className="font-semibold">By:</span>{" "}
                  {authorKeys.map((authorKey: string, index: number) => (
                    <span key={authorKey}>
                      <AuthorName authorKey={authorKey} />
                      {index < authorKeys.length - 1 && ", "}
                    </span>
                  ))}
                </p>
                {bookData.contributions && (
                  <p className="font-bold">
                    Contributions by:{" "}
                    <span className="font-medium text-muted-foreground underline">
                      {bookData.contributions.join(" ")}
                    </span>
                  </p>
                )}
              </BookBox>
            )}

            <BookBox className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              {bookData.publish_date && (
                <BookItem title="Publish Date">
                  {bookData.publish_date}
                </BookItem>
              )}
              {bookData.number_of_pages && (
                <BookItem title="Pages">{bookData.number_of_pages}</BookItem>
              )}
              {bookData.publishers && bookData.publishers.length > 0 && (
                <BookItem title="Publisher">
                  {bookData.publishers.join(", ")}
                </BookItem>
              )}
              {bookData.languages && bookData.languages.length > 0 && (
                <BookItem title="Languages">
                  <p className="text-lg font-medium">
                    {bookData.languages
                      .map((lang: any) => {
                        const langCode =
                          typeof lang === "object" ? lang.key : lang;
                        const langName =
                          langCode?.split("/").pop()?.toUpperCase() || langCode;
                        return langName;
                      })
                      .join(", ")}
                  </p>
                </BookItem>
              )}
            </BookBox>

            {bookData.by_statement && (
              <BookBox>
                <h3 className="text-lg font-semibold color-taxfix mb-3">
                  Statement:
                </h3>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                  {bookData.by_statement}
                </p>
              </BookBox>
            )}

            {bookData.subjects && bookData.subjects.length > 0 && (
              <BookBox>
                <h3 className="text-lg font-semibold color-taxfix mb-3">
                  Subjects
                </h3>
                <div className="flex flex-wrap gap-2">
                  {bookData.subjects
                    .slice(0, 10)
                    .map((subject: any, index: number) => {
                      const subjectName =
                        typeof subject === "string"
                          ? subject
                          : subject.name || subject;
                      return (
                        <span
                          key={index}
                          className="px-3 py-1 bg-bg-tafix-light text-color-taxfix rounded-full text-sm font-medium"
                        >
                          {subjectName}
                        </span>
                      );
                    })}
                </div>
              </BookBox>
            )}

            {bookData.identifiers &&
              Object.keys(bookData.identifiers).length > 0 && (
                <BookBox>
                  <h3 className="text-lg font-semibold color-taxfix mb-3">
                    Identifiers
                  </h3>
                  <div className="space-y-2">
                    {Object.entries(bookData.identifiers).map(
                      ([key, value]: [string, any]) => (
                        <div key={key} className="flex items-center gap-2">
                          <span className="font-semibold text-sm capitalize">
                            {key.replace(/_/g, " ")}:
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {Array.isArray(value) ? value.join(", ") : value}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </BookBox>
              )}

            {bookData.works && bookData.works.length > 0 && (
              <BookPageExternal
                worksLink={`${bookData.works[0].key}`}
                title={bookData.title || ""}
                authorKeys={authorKeys}
              />
            )}
          </div>
        </BookCardFlex>
      </MainBookCard>
    </BookContainer>
  );
};

export default BookPage;
