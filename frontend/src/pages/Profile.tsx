import { useEffect, useState } from 'react';
import api from '../services/api';
import { Book, Clock, CheckCircle, AlertTriangle, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [returningId, setReturningId] = useState<number | null>(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await api.get('/users/profile');
      setProfile(response.data);
    } catch (error) {
      toast.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleReturn = async (loanId: number) => {
    setReturningId(loanId);
    try {
      await api.post(`/loans/${loanId}/return`);
      toast.success('Book returned successfully!');
      fetchProfile();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to return book');
    } finally {
      setReturningId(null);
    }
  };

  if (loading) return <div className="min-h-[60vh] flex items-center justify-center"><div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div></div>;

  const activeLoans = profile?.borrowHistory?.filter((l: any) => l.status === 'ACTIVE') || [];
  const returnedLoans = profile?.borrowHistory?.filter((l: any) => l.status === 'RETURNED') || [];
  
  const pendingFine = activeLoans.reduce((sum: number, l: any) => {
    const due = new Date(l.dueDate);
    const now = new Date();
    const diffTime = Math.max(0, now.getTime() - due.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return sum + (diffDays > 2 ? (diffDays - 2) * 10 : 0);
  }, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Profile Card */}
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/10 to-indigo-500/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="w-32 h-32 bg-gradient-to-tr from-primary to-indigo-400 rounded-full flex items-center justify-center text-white text-5xl font-bold shadow-lg shadow-primary/30 z-10">
          {profile?.name?.charAt(0) || 'U'}
        </div>
        <div className="flex-grow z-10 text-center md:text-left">
          <h1 className="text-3xl font-bold text-gray-900">{profile?.name}</h1>
          <p className="text-gray-500 mb-4">{profile?.email} • Member since {profile?.membershipDate || 'Recently'}</p>
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <span className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-bold flex items-center gap-2">
              <Book size={16} /> {profile?.activeLoanCount} / {profile?.maxLoanLimit} Active Loans
            </span>
            <span className="px-4 py-2 bg-orange-50 text-orange-700 rounded-full text-sm font-bold flex items-center gap-2">
              <AlertTriangle size={16} /> ₹{pendingFine} Pending Fine
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Active Borrowed Books */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2"><Clock className="text-primary" /> Current Borrowed Books</h2>
          <div className="space-y-4">
            {activeLoans.length === 0 ? (
              <p className="text-gray-500 bg-white p-6 rounded-2xl border border-gray-100 text-center">No active loans.</p>
            ) : activeLoans.map((loan: any) => (
              <div key={loan.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex gap-4">
                <div className="w-16 h-24 bg-gray-200 rounded-lg overflow-hidden shrink-0 flex items-center justify-center">
                  {loan.book?.coverImageUrl ? <img src={loan.book.coverImageUrl} className="w-full h-full object-cover" /> : <span className="text-xs text-gray-400">{loan.book?.isbn}</span>}
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-gray-900 line-clamp-1" title={loan.book?.title}>{loan.book?.title}</h3>
                  <p className="text-xs text-gray-500 mb-2">Issued: {loan.issueDate} • Due: {loan.dueDate}</p>
                  <button 
                    onClick={() => handleReturn(loan.id)}
                    disabled={returningId === loan.id}
                    className="mt-2 px-4 py-2 bg-primary/10 text-primary hover:bg-primary hover:text-white rounded-lg text-sm font-bold transition flex items-center gap-2"
                  >
                    {returningId === loan.id ? 'Returning...' : 'Return Book'} <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Borrow History / Returned Books */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2"><CheckCircle className="text-green-500" /> Borrow History</h2>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-600">
                <thead className="bg-gray-50 text-gray-700 font-semibold border-b border-gray-100">
                  <tr>
                    <th className="px-6 py-4">Book</th>
                    <th className="px-6 py-4">Dates</th>
                    <th className="px-6 py-4">Fine Paid</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {returnedLoans.length === 0 ? (
                    <tr><td colSpan={4} className="px-6 py-8 text-center text-gray-500">No past borrow history.</td></tr>
                  ) : returnedLoans.map((loan: any) => (
                    <tr key={loan.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                      <td className="px-6 py-4">
                        <div className="font-bold text-gray-900 truncate max-w-[150px]">{loan.book?.title}</div>
                        <div className="text-xs">{loan.book?.author}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-xs"><span className="font-medium">Issued:</span> {loan.issueDate}</div>
                        <div className="text-xs"><span className="font-medium">Ret:</span> {loan.returnDate || 'N/A'}</div>
                      </td>
                      <td className="px-6 py-4 font-mono text-red-600">
                        {loan.fineAmount > 0 ? `₹${loan.fineAmount}` : '-'}
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">RETURNED</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
