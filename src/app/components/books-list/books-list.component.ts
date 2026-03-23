import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BookService } from '../../core/book.service';
import { BookStore } from '../../core/book.store';

/**
 * BooksListComponent — Displays all books in a browsable list
 * 
 * LIFECYCLE:
 * 1. Angular creates this component when the user navigates to /books
 * 2. ngOnInit() fires once — this is where we load data
 * 3. We call BookService.getBooks() which returns an Observable
 * 4. We subscribe to that Observable to receive the data
 * 5. When data arrives, we update the BookStore signals
 * 6. The template reads store.books() and re-renders automatically
 * 
 * WHY inject() INSTEAD OF constructor()?
 * inject() is Angular's modern way to request dependencies.
 * It's cleaner than constructor injection and works in standalone components.
 * Both do the same thing — ask Angular's DI system for an instance.
 */
@Component({
  selector: 'app-books-list',
  standalone: true,
  imports: [RouterLink],     // RouterLink lets us use [routerLink] in the template
  templateUrl: './books-list.component.html',
  styleUrl: './books-list.component.css'
})
export class BooksListComponent implements OnInit {

  // Inject dependencies using Angular's inject() function
  private bookService = inject(BookService);

  // The store is public because the template reads from it directly
  store = inject(BookStore);

  /**
   * ngOnInit — Called once after the component is created
   * 
   * This is THE place to load data. Why not the constructor?
   * The constructor should only set up simple properties.
   * ngOnInit runs after Angular has fully initialized the component,
   * including all its inputs and dependency injection.
   */
  ngOnInit(): void {
    this.loadBooks();
  }

  /**
   * Load all books from the service into the store
   * 
   * OBSERVABLE FLOW:
   * bookService.getBooks() → HttpClient GET → in-memory API → Observable<Book[]>
   * .subscribe() starts listening to the Observable
   * When data arrives → next callback runs → store updates → view refreshes
   */
  private loadBooks(): void {
    // Set loading state so the template can show a spinner
    this.store.setLoading(true);
    this.store.setError('');

    this.bookService.getBooks().subscribe({
      // SUCCESS — data arrived from the server
      next: (books) => {
        this.store.setBooks(books);
        this.store.setLoading(false);
      },
      // ERROR — something went wrong with the HTTP request
      error: (err) => {
        this.store.setError('Failed to load books. Please try again.');
        this.store.setLoading(false);
        console.error('Error loading books:', err);
      }
    });
  }

  /**
   * Toggle favorite status of a book
   * Updates the store AND sends the update to the server
   */
  onToggleFavorite(event: Event, bookId: number): void {
    // Stop the click from navigating to the detail page
    event.preventDefault();
    event.stopPropagation();

    // Toggle in the store first (instant UI feedback)
    this.store.toggleFavorite(bookId);

    // Find the updated book and persist to server
    const updatedBook = this.store.books().find(b => b.id === bookId);
    if (updatedBook) {
      this.bookService.updateBook(updatedBook).subscribe();
    }
  }
}
