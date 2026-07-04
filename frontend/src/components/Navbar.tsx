import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, LogOut, Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition">
                <BookOpen className="text-primary" size={24} />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 hidden sm:block">
                UniLibrary
              </span>
            </Link>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-500 hover:text-primary transition rounded-full hover:bg-gray-100 relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
              <div className="hidden md:flex flex-col items-end">
                <span className="text-sm font-semibold text-gray-900">{user?.name || 'Student'}</span>
                <span className="text-xs text-gray-500 uppercase font-medium">{user?.role}</span>
              </div>
              <Link to="/profile" className="w-9 h-9 bg-gradient-to-tr from-primary to-indigo-400 text-white rounded-full flex items-center justify-center font-bold shadow-md hover:shadow-lg transition">
                {user?.name?.charAt(0) || 'U'}
              </Link>
              <button 
                onClick={handleLogout}
                className="ml-2 p-2 text-gray-400 hover:text-red-500 transition rounded-lg hover:bg-red-50"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
