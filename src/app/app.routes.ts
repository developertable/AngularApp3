import { Routes } from '@angular/router';
import { BooksListComponent } from './components/books-list/books-list.component';
import { BookDetailComponent } from './components/book-detail/book-detail.component';
import { BookFormComponent } from './components/book-form/book-form.component';

/**
 * Application Routes Configuration
 * 
 * HOW ROUTING WORKS:
 * Angular reads this array top-to-bottom. When the URL changes,
 * it finds the FIRST matching route and loads that component
 * into the <router-outlet> in AppComponent's template.
 * 
 * ROUTE ORDER MATTERS:
 * More specific routes must come BEFORE less specific ones.
 * '/books/new' must be BEFORE '/books/:id' because otherwise
 * Angular would think 'new' is an id value.
 */
export const routes: Routes = [
  // Default route — redirect empty URL to /books
  {
    path: '',
    redirectTo: '/books',
    pathMatch: 'full'
  },

  // Books list — shows all books
  {
    path: 'books',
    component: BooksListComponent,
    title: 'Book Browser - All Books'
  },

  // Add new book — MUST come before :id route
  {
    path: 'books/new',
    component: BookFormComponent,
    title: 'Book Browser - Add Book'
  },

  // Book detail — shows one book by its id
  {
    path: 'books/:id',
    component: BookDetailComponent,
    title: 'Book Browser - Book Details'
  },

  // Edit book — loads same form component in edit mode
  {
    path: 'books/:id/edit',
    component: BookFormComponent,
    title: 'Book Browser - Edit Book'
  },

  // Wildcard — catches any unknown URL
  {
    path: '**',
    redirectTo: '/books'
  }
];
