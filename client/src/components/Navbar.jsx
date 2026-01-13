import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { FaUserCircle } from 'react-icons/fa';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-md">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold text-blue-600">GigFlow</Link>
                <div className="flex items-center space-x-4">
                    <Link to="/" className="text-gray-600 hover:text-blue-500">Find Gigs</Link>
                    {user ? (
                        <>
                            <Link to="/dashboard" className="text-gray-600 hover:text-blue-500">Dashboard</Link>
                            <div className="flex items-center space-x-2">
                                <span className="text-sm font-medium text-gray-700">{user.name}</span>
                                <button onClick={handleLogout} className="text-sm text-red-500 hover:text-red-700">Logout</button>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-md">Login</Link>
                            <Link to="/register" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Join</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
