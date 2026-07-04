export interface Book {
  id: number;
  isbn: string;
  title: string;
  author: string;
  genre: string;
  publisher: string;
  edition: string;
  description: string;
  totalCopies: number;
  availableCopies: number;
  coverImageUrl: string;
}
