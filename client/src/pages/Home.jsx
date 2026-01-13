import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';

const Home = () => {
    const [gigs, setGigs] = useState([]);
    const [search, setSearch] = useState('');

    const fetchGigs = async () => {
        try {
            const { data } = await axios.get(`/api/gigs?search=${search}`);
            setGigs(data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchGigs();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchGigs();
    };

    return (
        <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Find the perfect freelance services</h1>

                <form onSubmit={handleSearch} className="max-w-lg mx-auto flex">
                    <input
                        type="text"
                        placeholder="Search for services..."
                        className="flex-grow px-4 py-3 rounded-l-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-r-md hover:bg-blue-700">
                        <FaSearch />
                    </button>
                </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {gigs.map((gig) => (
                    <div key={gig._id} className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden border border-gray-100">
                        <div className="p-6">
                            <h3 className="text-xl font-bold text-gray-800 mb-2">{gig.title}</h3>
                            <p className="text-gray-600 mb-4 line-clamp-3">{gig.description}</p>
                            <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                                <span>By: {gig.ownerId?.name || 'Unknown'}</span>
                                <span className="font-semibold text-green-600 custom-price">${gig.budget}</span>
                            </div>
                            <Link to={`/gigs/${gig._id}`} className="block text-center bg-gray-100 text-blue-600 py-2 rounded-md hover:bg-blue-50 font-medium">
                                View Details
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
            {gigs.length === 0 && <p className="text-center text-gray-500 mt-8">No gigs found.</p>}
        </div>
    );
};

export default Home;
