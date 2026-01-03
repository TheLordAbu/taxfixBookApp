export interface Book {
  author_key: string[];
  author_name: string[];
  cover_edition_key: string;
  cover_i: number;
  ebook_access: string;
  edition_count: number;
  first_publish_year: number;
  has_fulltext: boolean;
  ia: string[];
  ia_collection_s: string;
  key: string;
  language: string[];
  lending_edition_s: string;
  lending_identifier_s: string;
  public_scan_b: boolean;
  title: string;
}

export interface BookRoot {
  publishers: string[];
  identifiers: Identifiers;
  covers: number[];
  lc_classifications: string[];
  key: string;
  authors: Author[];
  publish_places: string[];
  contributions: string[];
  languages: Language[];
  pagination: string;
  source_records: string[];
  title: string;
  notes: Notes;
  number_of_pages: number;
  edition_name: string;
  isbn_10: string[];
  publish_date: string;
  publish_country: string;
  by_statement: string;
  works: Work[];
  type: Type;
  latest_revision: number;
  revision: number;
  created: Created;
  last_modified: LastModified;
}

export interface Identifiers {
  librarything: string[];
  goodreads: string[];
}

export interface Author {
  key: string;
}

export interface Language {
  key: string;
}

export interface Notes {
  type: string;
  value: string;
}

export interface Work {
  key: string;
}

export interface Type {
  key: string;
}

export interface Created {
  type: string;
  value: string;
}

export interface LastModified {
  type: string;
  value: string;
}
