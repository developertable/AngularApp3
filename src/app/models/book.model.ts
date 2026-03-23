/*
Book Model Interface
*/

export interface Book {
  id: number;
  title: string;
  author: string;
  description: string;
  genre: string;
  year: number;
  isFavorite: boolean;
}