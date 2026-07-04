import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import type { Book } from '../types';
import { ArrowLeft, Book as BookIcon, Calendar, Hash, Building, Tag } from 'lucide-react';
import toast from 'react-hot-toast';

export default function BookDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const borrowing = false;

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await api.get(`/books/${id}`);
        setBook(response.data);
      } catch (error) {
        toast.error('Failed to load book details');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id, navigate]);

  const handleBorrow = async () => {
    
    toast.success('Borrow workflow will be implemented in Phase 6!');
  };

  if (loading) {
    return <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
    </div>;
  }

  if (!book) return null;

  const isAvailable = book.availableCopies > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 hover:text-primary transition mb-8 group"
      >
        <ArrowLeft className="group-hover:-translate-x-1 transition" /> Back to Dashboard
      </button>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
        
        {/* Cover Section */}
        <div className="md:w-1/3 bg-gray-50 p-8 flex items-center justify-center border-r border-gray-100">
          {book.coverImageUrl ? (
            <img src={book.coverImageUrl} alt={book.title} className="w-full max-w-sm rounded-xl shadow-2xl" />
          ) : (
            <div className="w-full aspect-[2/3] max-w-sm bg-gray-200 rounded-xl shadow-inner flex flex-col items-center justify-center text-gray-400">
              <BookIcon size={80} className="mb-4 text-gray-300" />
              <span className="font-mono">{book.isbn}</span>
            </div>
          )}
        </div>

        {/* Details Section */}
        <div className="md:w-2/3 p-8 lg:p-12 flex flex-col">
          <div className="flex justify-between items-start gap-4 mb-4">
            <h1 className="text-4xl font-bold text-gray-900">{book.title}</h1>
            <span className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap ${isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {isAvailable ? `${book.availableCopies} Available` : 'Unavailable'}
            </span>
          </div>
          
          <p className="text-xl text-gray-600 mb-8">by <span className="font-semibold text-gray-800">{book.author}</span></p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8 p-6 bg-gray-50 rounded-2xl border border-gray-100">
            <div>
              <div className="text-gray-400 text-sm flex items-center gap-1 mb-1"><Tag size={16}/> Genre</div>
              <div className="font-semibold text-gray-900">{book.genre}</div>
            </div>
            <div>
              <div className="text-gray-400 text-sm flex items-center gap-1 mb-1"><Hash size={16}/> ISBN</div>
              <div className="font-mono text-gray-900">{book.isbn}</div>
            </div>
            <div>
              <div className="text-gray-400 text-sm flex items-center gap-1 mb-1"><Building size={16}/> Publisher</div>
              <div className="font-semibold text-gray-900">{book.publisher || 'N/A'}</div>
            </div>
            <div>
              <div className="text-gray-400 text-sm flex items-center gap-1 mb-1"><Calendar size={16}/> Edition</div>
              <div className="font-semibold text-gray-900">{book.edition || 'N/A'}</div>
            </div>
          </div>

          <div className="mb-10 flex-grow">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Description</h3>
            <p className="text-gray-600 leading-relaxed">
              {book.description || 'No description available for this book.'}
            </p>
          </div>

          <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
            <button 
              onClick={handleBorrow}
              disabled={!isAvailable || borrowing}
              className={`flex-1 py-4 rounded-2xl text-lg font-bold transition shadow-lg ${
                isAvailable 
                  ? 'bg-primary text-white hover:bg-indigo-500 shadow-primary/30' 
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'
              }`}
            >
              {borrowing ? 'Processing...' : isAvailable ? 'Borrow this Book' : 'Currently Unavailable'}
            </button>
            <button className="px-8 py-4 rounded-2xl text-lg font-bold bg-white text-gray-700 border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition">
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
