export function generateAmazonSearchUrl(
  title: string,
  author?: string | string[]
): string {
  const authorName = Array.isArray(author) ? author[0] : author;
  const searchQuery = authorName ? `${title} ${authorName}` : title;
  const encodedQuery = encodeURIComponent(searchQuery);
  return `https://www.amazon.co.uk/s?k=${encodedQuery}`;
}
