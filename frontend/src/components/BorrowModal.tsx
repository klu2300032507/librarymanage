import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Book as BookType } from '../types';
import { X, AlertCircle, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';

interface BorrowModalProps {
  book: BookType | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function BorrowModal({ book, isOpen, onClose, onSuccess }: BorrowModalProps) {
  const [loading, setLoading] = useState(false);

  if (!book) return null;

  const handleConfirm = async () => {
    setLoading(true);

    try {
      await api.post('/loans/borrow', { bookId: book.id });
      toast.success(`Successfully borrowed ${book.title}!`);
      onSuccess();
      onClose();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to borrow book');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto relative z-10 flex flex-col"
          >
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h3 className="text-xl font-bold text-gray-900">Borrow Confirmation</h3>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition"><X /></button>
            </div>
            
            <div className="p-6">
              <div className="flex gap-4 mb-6">
                <div className="w-16 h-24 bg-gray-200 rounded shrink-0 overflow-hidden flex justify-center items-center">
                  {book.coverImageUrl ? <img src={book.coverImageUrl} className="w-full h-full object-cover" /> : <span className="text-gray-400 text-xs text-center">{book.title.substring(0, 10)}</span>}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{book.title}</h4>
                  <p className="text-sm text-gray-500">by {book.author}</p>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6">
                <h5 className="font-bold text-blue-900 mb-2 flex items-center gap-2"><AlertCircle size={18} /> Terms & Conditions</h5>
                <ul className="text-sm text-blue-800 space-y-2 ml-6 list-disc">
                  <li><strong>Loan Duration:</strong> 15 Days</li>
                  <li><strong>Grace Period:</strong> 2 Days</li>
                  <li><strong>Late Fine:</strong> ₹10 per day</li>
                  <li><strong>Lost Book Fine:</strong> ₹500</li>
                </ul>
              </div>
            </div>

            <div className="p-6 border-t border-gray-100 flex gap-4 bg-gray-50">
              <button 
                onClick={onClose}
                className="flex-1 py-3 bg-white border border-gray-200 rounded-xl text-gray-700 font-semibold hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button 
                onClick={handleConfirm}
                disabled={loading}
                className="flex-1 py-3 bg-primary rounded-xl text-white font-semibold hover:bg-indigo-500 transition shadow-md flex justify-center items-center gap-2"
              >
                {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <><CheckCircle2 size={18} /> Confirm Borrow</>}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
