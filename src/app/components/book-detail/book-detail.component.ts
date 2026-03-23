import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BookService } from '../../core/book.service';
import { BookStore } from '../../core/book.store';
import { Book } from '../../models/book.model';

/**
 * BookDetailComponent — Shows details for a single book
 * 
 * HOW ROUTE PARAMETERS WORK:
 * When the user navigates to /books/3, Angular activates this component.
 * The '3' in the URL is a route parameter called ':id'.
 * 
 * We use ActivatedRoute to read this parameter:
 *   this.route.snapshot.paramMap.get('id')  → returns '3' as a string
 *   Number(...)                              → converts to number 3
 *   this.bookService.getBook(3)             → fetches that specific book
 * 
 * ActivatedRoute is Angular's way of saying "here's info about the 
 * current route" — including URL parameters, query strings, and data.
 */
@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './book-detail.component.html',
  styleUrl: './book-detail.component.css'
})
export class BookDetailComponent implements OnInit {

  // Inject routing services
  private route = inject(ActivatedRoute);   // Reads route parameters (:id)
  private router = inject(Router);          // Navigates programmatically
  private bookService = inject(BookService);
  store = inject(BookStore);

  // Local signal for the book displayed on this page
  book = signal<Book | null>(null);
  loading = signal<boolean>(true);
  error = signal<string>('');

  ngOnInit(): void {
    this.loadBook();
  }

  /**
   * Read the :id from the URL and fetch that book
   * 
   * route.snapshot.paramMap — a snapshot of the route parameters
   * at the moment this component was created.
   * .get('id') — gets the value of the ':id' parameter
   */
  private loadBook(): void {
    // Extract the 'id' parameter from the URL
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = Number(idParam);

    // Validate the id — if it's not a valid number, show error
    if (isNaN(id)) {
      this.error.set('Invalid book ID');
      this.loading.set(false);
      return;
    }

    // Fetch the book from the service
    this.bookService.getBook(id).subscribe({
      next: (book) => {
        if (book) {
          this.book.set(book);
          // Also update the store's selected book
          this.store.selectBook(book.id);
        } else {
          this.error.set('Book not found');
        }
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to load book details');
        this.loading.set(false);
        console.error('Error loading book:', err);
      }
    });
  }

  /**
   * Toggle favorite status for this book
   * Updates both local signal and the store
   */
  onToggleFavorite(): void {
    const currentBook = this.book();
    if (!currentBook) return;

    // Create updated book with toggled favorite
    const updated = { ...currentBook, isFavorite: !currentBook.isFavorite };
    this.book.set(updated);

    // Persist to store and server
    this.store.toggleFavorite(currentBook.id);
    this.bookService.updateBook(updated).subscribe();
  }

  /**
   * Delete this book and navigate back to the list
   * Uses Router.navigate() for programmatic navigation
   * (as opposed to [routerLink] which is template-based navigation)
   */
  onDelete(): void {
    const currentBook = this.book();
    if (!currentBook) return;

    if (confirm(`Are you sure you want to delete "${currentBook.title}"?`)) {
      this.bookService.deleteBook(currentBook.id).subscribe({
        next: () => {
          // Remove from store
          this.store.removeBook(currentBook.id);
          // Navigate back to list using Router
          this.router.navigate(['/books']);
        },
        error: (err) => {
          this.error.set('Failed to delete book');
          console.error('Error deleting book:', err);
        }
      });
    }
  }
}
