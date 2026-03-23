import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../core/book.service';
import { BookStore } from '../../core/book.store';
import { Book } from '../../models/book.model';

/**
 * BookFormComponent — Reusable form for creating and editing books
 * 
 * ONE COMPONENT, TWO MODES:
 * - Route /books/new       → isEditMode = false → creates a new book
 * - Route /books/:id/edit  → isEditMode = true  → loads and updates existing book
 * 
 * HOW WE DETECT THE MODE:
 * We check if there's an ':id' parameter in the URL.
 * If there is, we're editing. If not, we're creating.
 * 
 * TEMPLATE-DRIVEN FORMS (FormsModule):
 * We use [(ngModel)] for two-way data binding.
 * This means: when the user types in the input, the variable updates.
 * And when the variable changes in code, the input value updates.
 * The banana-in-a-box syntax [()] is shorthand for [value] + (input).
 */
@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [FormsModule, RouterLink],  // FormsModule enables [(ngModel)]
  templateUrl: './book-form.component.html',
  styleUrl: './book-form.component.css'
})
export class BookFormComponent implements OnInit {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private bookService = inject(BookService);
  private store = inject(BookStore);

  // Signals for component state
  isEditMode = signal<boolean>(false);
  loading = signal<boolean>(false);
  error = signal<string>('');
  pageTitle = signal<string>('Add New Book');

  // Form data — these properties are bound to form inputs via [(ngModel)]
  bookId: number | null = null;
  title = '';
  author = '';
  description = '';
  genre = '';
  year: number = new Date().getFullYear();
  isFavorite = false;

  // Genre options for the dropdown
  genres = ['Fiction', 'Science', 'Technology', 'History',
            'Science Fiction', 'Psychology', 'Philosophy', 'Biography'];

  ngOnInit(): void {
    // Check if we're in edit mode by looking for an ':id' parameter
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      // EDIT MODE — load existing book data
      this.isEditMode.set(true);
      this.pageTitle.set('Edit Book');
      this.loadBookForEditing(Number(idParam));
    }
  }

  /**
   * Load existing book data into the form fields for editing
   */
  private loadBookForEditing(id: number): void {
    this.loading.set(true);

    this.bookService.getBook(id).subscribe({
      next: (book) => {
        if (book) {
          // Populate form fields with existing book data
          this.bookId = book.id;
          this.title = book.title;
          this.author = book.author;
          this.description = book.description;
          this.genre = book.genre;
          this.year = book.year;
          this.isFavorite = book.isFavorite;
        } else {
          this.error.set('Book not found');
        }
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load book for editing');
        this.loading.set(false);
      }
    });
  }

  /**
   * Handle form submission — either create or update based on mode
   */
  onSubmit(): void {
    // Basic validation
    if (!this.title.trim() || !this.author.trim()) {
      this.error.set('Title and Author are required.');
      return;
    }

    this.loading.set(true);
    this.error.set('');

    if (this.isEditMode()) {
      this.updateExistingBook();
    } else {
      this.createNewBook();
    }
  }

  /**
   * CREATE — Post a new book to the server
   */
  private createNewBook(): void {
    const newBook = {
      title: this.title.trim(),
      author: this.author.trim(),
      description: this.description.trim(),
      genre: this.genre,
      year: this.year,
      isFavorite: this.isFavorite
    };

    this.bookService.addBook(newBook).subscribe({
      next: (created) => {
        // Add to store so the list updates immediately
        this.store.addBook(created);
        // Navigate to the new book's detail page
        this.router.navigate(['/books', created.id]);
      },
      error: () => {
        this.error.set('Failed to create book');
        this.loading.set(false);
      }
    });
  }

  /**
   * UPDATE — Put updated book data to the server
   */
  private updateExistingBook(): void {
    const updatedBook: Book = {
      id: this.bookId!,
      title: this.title.trim(),
      author: this.author.trim(),
      description: this.description.trim(),
      genre: this.genre,
      year: this.year,
      isFavorite: this.isFavorite
    };

    this.bookService.updateBook(updatedBook).subscribe({
      next: () => {
        // Update the store
        this.store.updateBook(updatedBook);
        // Navigate back to the book's detail page
        this.router.navigate(['/books', updatedBook.id]);
      },
      error: () => {
        this.error.set('Failed to update book');
        this.loading.set(false);
      }
    });
  }
}
