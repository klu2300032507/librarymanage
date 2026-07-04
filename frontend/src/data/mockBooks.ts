import type { Book } from "../types";

export const mockBooks: Book[] = [
  {
    id: 1,
    isbn: "9780135166307",
    title: "Effective Java",
    author: "Joshua Bloch",
    genre: "Java",
    publisher: "Addison Wesley",
    edition: "3rd",
    description: "Java Best Practices",
    totalCopies: 5,
    availableCopies: 5,
    coverImageUrl: "https://images-na.ssl-images-amazon.com/images/I/41jEbK-jG+L.jpg"
  },
  {
    id: 2,
    isbn: "9781492052203",
    title: "Learning Python",
    author: "Mark Lutz",
    genre: "Python",
    publisher: "O'Reilly",
    edition: "5th",
    description: "Python Programming",
    totalCopies: 6,
    availableCopies: 4,
    coverImageUrl: "https://covers.oreillystatic.com/images/0636920028154/lrg.jpg"
  },
  {
    id: 3,
    isbn: "9781617294945",
    title: "Spring in Action",
    author: "Craig Walls",
    genre: "Java",
    publisher: "Manning",
    edition: "6th",
    description: "Spring Boot",
    totalCopies: 3,
    availableCopies: 2,
    coverImageUrl: "https://images.manning.com/360/480/resize/book/e/1436e9c-4dcb-46c6-a8a0-9bbca7ff2805/Walls-Spring6-HI.png"
  },
  {
    id: 4,
    isbn: "9780132350884",
    title: "Clean Code",
    author: "Robert C. Martin",
    genre: "Computer Science",
    publisher: "Prentice Hall",
    edition: "1st",
    description: "Writing Clean Code",
    totalCopies: 4,
    availableCopies: 3,
    coverImageUrl: ""
  },
  {
    id: 5,
    isbn: "9780262046305",
    title: "Artificial Intelligence",
    author: "Stuart Russell",
    genre: "Artificial Intelligence",
    publisher: "Pearson",
    edition: "4th",
    description: "Artificial Intelligence",
    totalCopies: 5,
    availableCopies: 5,
    coverImageUrl: ""
  }
];