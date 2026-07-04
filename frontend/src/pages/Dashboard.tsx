import { useEffect, useState } from 'react';
import api from '../services/api';
import { mockBooks } from "../data/mockBooks";
import type { Book } from '../types';
import BookCard from '../components/BookCard';
import BorrowModal from '../components/BorrowModal';
import { Search, Flame } from 'lucide-react';

const CATEGORIES = [
  "Computer Science", "Artificial Intelligence", "Machine Learning", 
  "Java", "Python", "Operating Systems", "DBMS", "Networks", 
  "Mechanical", "Civil", "Electronics", "Mathematics", 
  "Physics", "Chemistry", "Biology", "Competitive Exams"
];

export default function Dashboard() {
  const [books, setBooks] = useState<Book[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);
  
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await api.get('/books');
      setBooks(response.data);
    } catch (error) {
      console.error('Failed to fetch books:', error);
      // Fallback to mock data if API fails
      setBooks(mockBooks);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!search.trim()) {
      try {
        const response = await api.get('/books');
        setBooks(response.data);
      } catch (error) {
        setBooks(mockBooks);
      }
      return;
    }

    try {
      const response = await api.get('/books/search', {
        params: { query: search }
      });
      setBooks(response.data);
    } catch (error) {
      // Fallback to client-side search if API fails
      const filtered = mockBooks.filter((book) =>
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase()) ||
        book.genre.toLowerCase().includes(search.toLowerCase()) ||
        book.isbn.toLowerCase().includes(search.toLowerCase())
      );
      setBooks(filtered);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Hero / Search Section */}
      <section className="bg-gradient-to-br from-primary to-indigo-700 rounded-3xl p-10 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl font-bold mb-4">What will you read next?</h1>
          <p className="text-indigo-100 mb-8 text-lg">Explore over 10,000 resources from our university catalog.</p>
          
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by title, author, ISBN..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl text-gray-900 bg-white shadow-lg focus:outline-none focus:ring-4 focus:ring-white/20 transition text-lg"
            />
          </form>
        </div>
      </section>

      {/* Categories */}
<div className="flex flex-wrap gap-2">

  <button
    onClick={async () => {
      setSelectedCategory("");
      try {
        const response = await api.get('/books');
        setBooks(response.data);
      } catch (error) {
        setBooks(mockBooks);
      }
    }}
    className={`px-4 py-2 rounded-full text-sm font-medium transition shadow-sm ${
      selectedCategory === ""
        ? "bg-indigo-600 text-white"
        : "bg-white border border-gray-200 text-gray-700"
    }`}
  >
    All Books
  </button>

  {CATEGORIES.map((cat) => (
    <button
      key={cat}
      onClick={async () => {
        setSelectedCategory(cat);
        try {
          const response = await api.get(`/books/genre/${cat}`);
          setBooks(response.data);
        } catch (error) {
          // Fallback to client-side filtering
          const filtered = mockBooks.filter(
            (book) => book.genre === cat
          );
          setBooks(filtered);
        }
      }}
      className={`px-4 py-2 rounded-full text-sm font-medium transition shadow-sm ${
        selectedCategory === cat
          ? "bg-indigo-600 text-white"
          : "bg-white border border-gray-200 text-gray-700 hover:border-primary hover:text-primary"
      }`}
    >
      {cat}
    </button>
  ))}

</div>

      {/* Books Grid */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Flame className="text-orange-500" /> Trending Books
          </h2>
        </div>
        
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1,2,3,4].map(i => (
              <div key={i} className="h-80 bg-gray-200 rounded-2xl animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {books.length > 0 ? books.map(book => (
              <BookCard 
                key={book.id} 
                book={book} 
                onBorrow={(b) => { setSelectedBook(b); setIsModalOpen(true); }}
              />
            )) : (
              <div className="col-span-4 text-center py-12 text-gray-500">
                No books found.
              </div>
            )}
          </div>
        )}
      </section>

      <BorrowModal 
        book={selectedBook} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={fetchBooks}
      />
    </div>
  );
}
