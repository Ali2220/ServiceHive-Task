import { useState, useContext } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import AuthContext from '../context/AuthContext';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [budget, setBudget] = useState('');

    const handlePostGig = async (e) => {
        e.preventDefault();
        try {
            await axios.post('/api/gigs', { title, description, budget });
            toast.success('Gig posted successfully!');
            setTitle('');
            setDescription('');
            setBudget('');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to post gig');
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Welcome, {user.name}</h1>

            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                <h2 className="text-xl font-semibold mb-4">Post a New Gig</h2>
                <form onSubmit={handlePostGig} className="space-y-4">
                    <div>
                        <label className="block text-gray-700 font-medium">Job Title</label>
                        <input
                            type="text"
                            placeholder="e.g. Build a React Website"
                            className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-medium">Description</label>
                        <textarea
                            placeholder="Describe the project details..."
                            className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 h-32"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-medium">Budget ($)</label>
                        <input
                            type="number"
                            placeholder="500"
                            className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
                            value={budget}
                            onChange={(e) => setBudget(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 font-medium">
                        Post Gig
                    </button>
                </form>
            </div>

            {/* Placeholder for "My Gigs" list if needed, but not explicitly requested in main tasks */}
        </div>
    );
};

export default Dashboard;
