import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const BidForm = ({ gigId, onBidSubmit }) => {
    const [message, setMessage] = useState('');
    const [price, setPrice] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post('/api/bids', { gigId, message, price });
            toast.success('Bid placed successfully!');
            onBidSubmit(data);
            setMessage('');
            setPrice('');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to place bid');
        }
    };

    return (
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 mt-6">
            <h3 className="text-lg font-semibold mb-4">Place a Bid</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Proposal</label>
                    <textarea
                        className="w-full px-3 py-2 border rounded-md focus:ring-1 focus:ring-blue-500"
                        rows="3"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                    ></textarea>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Your Price ($)</label>
                    <input
                        type="number"
                        className="w-full px-3 py-2 border rounded-md focus:ring-1 focus:ring-blue-500"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 text-sm">
                    Submit Bid
                </button>
            </form>
        </div>
    );
};

export default BidForm;
