export interface Book {
  id: number;
  title: string;
  author: string;
  description: string;
  image: string;
}

export interface Review {
  id: number;
  bookId: number;
  reviewerName: string;
  rating: number;
  comment: string;
  date: string;
}
