import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, of, tap } from 'rxjs';
import { Book } from '../models/book.model';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  // base URL for all book API requests
  //the in-memory web API intercepts any request to api/books
  private booksUrl = 'api/books';

  // HTTP headers for POST/PUT requests — tells the server we're sending JSON
  private httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };

  // Inject HttpClient via constructor — Angular's dependency injection provides it
  constructor(private http: HttpClient) { }

  
  // GET all books from the server
  getBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(this.booksUrl)
      .pipe(
        tap(books => console.log(`Fetched ${books.length} books`)),
        catchError(this.handleError<Book[]>('getBooks', []))
      );
  }

  // GET a single book by its ID
  getBook(id: number): Observable<Book> {
    const url = `${this.booksUrl}/${id}`;
    return this.http.get<Book>(url)
      .pipe(
        tap(book => console.log(`Fetched book id=${id}: ${book.title}`)),
        catchError(this.handleError<Book>(`getBook id=${id}`))
      );
  }

  // POST - create a new book
  addBook(book: Omit<Book, 'id'>): Observable<Book> {
    return this.http.post<Book>(this.booksUrl, book, this.httpOptions)
      .pipe(
        tap(newBook => console.log(`Added book with id=${newBook.id}`)),
        catchError(this.handleError<Book>('addBook'))
      );
  }

  // PUT - update an existing book
  updateBook(book: Book): Observable<any> {
    return this.http.put(this.booksUrl, book, this.httpOptions)
      .pipe(
        tap(() => console.log(`Updated book id=${book.id}`)),
        catchError(this.handleError<any>('updateBook'))
      );
  }

  //DELETE - Remove a book by id
  deleteBook(id: number): Observable<Book> {
    const url = `${this.booksUrl}/${id}`;
    return this.http.delete<Book>(url, this.httpOptions)
      .pipe(
        tap(() => console.log(`Deleted book id=${id}`)),
        catchError(this.handleError<Book>('deleteBook'))
      );
  }

  //Error handler - used by all CRUD methods
  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {
      console.error(`${operation} failed: ${error.message}`);
      // Return the default value so the app doesn't break
      return of(result as T);
    };
  }
}