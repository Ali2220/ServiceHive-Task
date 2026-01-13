import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const BidList = ({ gigId }) => {
    const [bids, setBids] = useState([]);

    useEffect(() => {
        const fetchBids = async () => {
            try {
                const { data } = await axios.get(`/api/bids/${gigId}`);
                setBids(data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchBids();
    }, [gigId]);

    const handleHire = async (bidId, freelancerName) => {
        if (!window.confirm(`Are you sure you want to hire ${freelancerName}?`)) return;

        try {
            await axios.patch(`/api/bids/${bidId}/hire`);
            toast.success(`Hired ${freelancerName}!`);
            // Update local state to reflect changes
            setBids(bids.map(bid =>
                bid._id === bidId ? { ...bid, status: 'hired' } : { ...bid, status: 'rejected' }
            ));
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to hire');
        }
    };

    if (bids.length === 0) return <p className="text-gray-500 italic mt-4">No bids yet.</p>;

    return (
        <div className="mt-8">
            <h3 className="text-xl font-bold mb-4">Received Bids</h3>
            <div className="space-y-4">
                {bids.map((bid) => (
                    <div key={bid._id} className={`p-4 border rounded-lg flex justify-between items-center ${bid.status === 'hired' ? 'bg-green-50 border-green-200' : 'bg-white'}`}>
                        <div>
                            <p className="font-semibold text-gray-800">{bid.freelancerId.name}</p>
                            <p className="text-gray-600 text-sm">{bid.message}</p>
                            <p className="text-blue-600 font-medium mt-1">${bid.price}</p>
                            <span className={`text-xs px-2 py-1 rounded-full mt-2 inline-block ${bid.status === 'hired' ? 'bg-green-100 text-green-800' :
                                    bid.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                        'bg-yellow-100 text-yellow-800'
                                }`}>
                                {bid.status.toUpperCase()}
                            </span>
                        </div>
                        {bid.status === 'pending' && (
                            <button
                                onClick={() => handleHire(bid._id, bid.freelancerId.name)}
                                className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 text-sm"
                            >
                                Hire
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BidList;
