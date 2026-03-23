import { Injectable, signal, computed } from '@angular/core';
import { Book } from '../models/book.model';

@Injectable({
  providedIn: 'root'
})
export class BookStore {
  //the master list of all books
  readonly books = signal<Book[]>([]);

  // ID of the currently selected / viewed book
  readonly selectedBookId = signal<number | null>(null);

  //Loading state - true while waiting for HTTP response
  readonly loading = signal<boolean>(false);

  //Error message - empty string means no error
  readonly error = signal<string>('');

  //Get the currently selected book object from the books array
  readonly selectedBook = computed(() => {
    const id = this.selectedBookId();
    if (id === null) return null;
    return this.books().find(book => book.id === id) ?? null;
  });

  //filter to only favorited books
  readonly favoriteBooks = computed(() =>
  this.books().filter(book => book.isFavorite)
);

  //count of favorite books
  readonly favoriteCount = computed(() =>
  this.favoriteBooks().length
);

  //replace the entire books array (used after initial fetch)
  setBooks(books: Book[]) {
    this.books.set(books);
  }

  //set which book is currently selected
  selectBook(id: number | null) {
    this.selectedBookId.set(id);
  }

  //Add a new book to the store
  addBook(book: Book) {
    this.books.update(current => [...current, book]);
  }

  //update an existing book in the store
  updateBook(updateBook: Book) {
    this.books.update(current =>
      current.map(book => book.id === updateBook.id ? updateBook : book)
    );
  }

  //Remove a book from the store by id
  removeBook(id: number) {
    this.books.update(current =>
      current.filter(book => book.id !== id)
    );
  }

  // Toggle the favorite status of a book
  toggleFavorite(id: number) {
    this.books.update(current =>
      current.map(book =>
        book.id === id ? {...book, isFavorite: !book.isFavorite } : book
      )
    );
  }

  //Set loading state
  setLoading(isLoading: boolean) {
    this.loading.set(isLoading);
  }

  //set error message
  setError(message: string) {
    this.error.set(message);
  }
}