import { InMemoryDbService } from 'angular-in-memory-web-api';
import { Book } from '../models/book.model';


export class InMemoryDataService implements InMemoryDbService {

  createDb() {
    
    const books: Book[] = [
      {
        id: 1,
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        description: 'A story of wealth, love, and the American Dream set in the Jazz Age.',
        genre: 'Fiction',
        year: 1925,
        isFavorite: false
      },
      {
        id: 2,
        title: 'A Brief History of Time',
        author: 'Stephen Hawking',
        description: 'An exploration of cosmology, black holes, and the nature of time.',
        genre: 'Science',
        year: 1988,
        isFavorite: true
      },
      {
        id: 3,
        title: 'To Kill a Mockingbird',
        author: 'Harper Lee',
        description: 'A novel about racial injustice in the American South seen through a child\'s eyes.',
        genre: 'Fiction',
        year: 1960,
        isFavorite: false
      },
      {
        id: 4,
        title: 'Clean Code',
        author: 'Robert C. Martin',
        description: 'A handbook of agile software craftsmanship and writing maintainable code.',
        genre: 'Technology',
        year: 2008,
        isFavorite: true
      },
      {
        id: 5,
        title: 'Sapiens',
        author: 'Yuval Noah Harari',
        description: 'A brief history of humankind from the Stone Age to the twenty-first century.',
        genre: 'History',
        year: 2011,
        isFavorite: false
      },
      {
        id: 6,
        title: 'The Pragmatic Programmer',
        author: 'David Thomas & Andrew Hunt',
        description: 'Timeless advice on becoming a better developer through pragmatic thinking.',
        genre: 'Technology',
        year: 1999,
        isFavorite: false
      },
      {
        id: 7,
        title: 'Dune',
        author: 'Frank Herbert',
        description: 'An epic science fiction saga of politics, religion, and ecology on a desert planet.',
        genre: 'Science Fiction',
        year: 1965,
        isFavorite: true
      },
      {
        id: 8,
        title: 'Thinking, Fast and Slow',
        author: 'Daniel Kahneman',
        description: 'A groundbreaking look at the two systems that drive the way we think.',
        genre: 'Psychology',
        year: 2011,
        isFavorite: false
      }
    ];
    return { books };
  }
}