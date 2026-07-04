import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { Users, BookOpen, CheckCircle, Clock, Banknote, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    if (user?.role === 'ADMIN') {
      fetchStats();
    }
  }, [user]);

  const fetchStats = async () => {
    try {
      const res = await api.get('/admin/stats');
      setStats(res.data);
    } catch (e) {
      toast.error('Failed to load admin stats');
    }
  };

  if (user?.role !== 'ADMIN') return <Navigate to="/" />;

  const statCards = [
    { label: 'Total Books', value: stats?.totalBooks || 0, icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Total Users', value: stats?.totalUsers || 0, icon: Users, color: 'text-purple-500', bg: 'bg-purple-50' },
    { label: 'All Time Borrows', value: stats?.booksBorrowedAllTime || 0, icon: CheckCircle, color: 'text-indigo-500', bg: 'bg-indigo-50' },
    { label: 'Currently Borrowed', value: stats?.currentBorrowed || 0, icon: Clock, color: 'text-orange-500', bg: 'bg-orange-50' },
    { label: 'Pending Fines', value: `₹${stats?.pendingFine || 0}`, icon: Banknote, color: 'text-red-500', bg: 'bg-red-50' },
    { label: 'Due Tomorrow', value: stats?.dueTomorrow || 0, icon: Calendar, color: 'text-yellow-600', bg: 'bg-yellow-50' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-500">Overview of library operations and statistics.</p>
        </div>
        <button className="px-6 py-3 bg-primary text-white font-bold rounded-xl shadow-lg hover:bg-indigo-600 transition">
          + Add New Book
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-6">
            <div className={`p-4 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon size={32} />
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm font-medium text-gray-500">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
