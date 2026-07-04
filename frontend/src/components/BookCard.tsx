import type { Book } from '../types';
import { motion } from 'framer-motion';
import { Book as BookIcon, Heart, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

interface BookCardProps {
  book: Book;
  onBorrow?: (book: Book) => void;
}

export default function BookCard({ book, onBorrow }: BookCardProps) {
  const isAvailable = book.availableCopies > 0;

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col"
    >
      <div className="relative h-48 bg-gray-100 flex items-center justify-center overflow-hidden">
        {book.coverImageUrl ? (
          <img src={book.coverImageUrl} alt={book.title} className="w-full h-full object-cover" />
        ) : (
          <div className="flex flex-col items-center text-gray-400">
            <BookIcon size={48} />
            <span className="text-xs mt-2 font-medium uppercase tracking-wider">{book.genre}</span>
          </div>
        )}
        <div className="absolute top-3 right-3 flex gap-2">
          <button className="p-2 bg-white/80 backdrop-blur-md rounded-full text-gray-600 hover:text-red-500 hover:bg-white transition shadow-sm">
            <Heart size={16} />
          </button>
        </div>
      </div>
      
      <div className="p-5 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-gray-900 line-clamp-1 flex-1 pr-2" title={book.title}>{book.title}</h3>
          <span className={`text-xs font-bold px-2 py-1 rounded-full ${isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {isAvailable ? `${book.availableCopies} Left` : 'Unavailable'}
          </span>
        </div>
        
        <p className="text-sm text-gray-600 mb-1">by {book.author}</p>
        <p className="text-xs text-gray-400 mb-4 font-mono">ISBN: {book.isbn} • ID: {book.id}</p>
        
        <div className="mt-auto flex gap-2">
          <button 
            onClick={() => onBorrow && isAvailable && onBorrow(book)}
            disabled={!isAvailable}
            className={`flex-1 py-2 rounded-xl text-sm font-semibold transition ${
              isAvailable 
                ? 'bg-primary text-white hover:bg-indigo-500 shadow-md shadow-primary/20' 
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            {isAvailable ? 'Borrow' : 'Borrowed'}
          </button>
          <Link 
            to={`/books/${book.id}`}
            className="p-2 bg-gray-50 text-gray-600 rounded-xl hover:bg-gray-100 transition border border-gray-200"
          >
            <Info size={20} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
