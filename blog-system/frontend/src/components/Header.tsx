import { Link, useNavigate } from 'react-router-dom';
import { isLoggedIn, getUser, removeToken, removeUser } from '../utils/token';

interface HeaderProps {
  onLoginChange: () => void;
}

export const Header = ({ onLoginChange }: HeaderProps) => {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    removeToken();
    removeUser();
    onLoginChange();
    navigate('/');
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-blue-600">
            My Blog
          </Link>
          
          <nav className="flex items-center space-x-4">
            <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors">
              Home
            </Link>
            <Link to="/posts" className="text-gray-600 hover:text-blue-600 transition-colors">
              Posts
            </Link>
            
            {isLoggedIn() ? (
              <>
                <Link to="/create-post" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Create Post
                </Link>
                <div className="relative">
                  <button className="text-gray-600 hover:text-blue-600 transition-colors">
                    {user?.username}
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2">
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-gray-600 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Login
                </Link>
                <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Register
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};