const Bid = require('../models/Bid');
const Gig = require('../models/Gig');
const { getIO } = require('../socket'); // Import socket getter

// @desc    Submit a bid for a gig
// @route   POST /api/bids
// @access  Private
const addBid = async (req, res) => {
  const { gigId, message, price } = req.body;

  try {
    // Check if gig exists and is open
    const gig = await Gig.findById(gigId);
    if (!gig) {
      return res.status(404).json({ message: 'Gig not found' });
    }
    if (gig.status !== 'open') {
      return res.status(400).json({ message: 'This gig is no longer accepting bids' });
    }

    // Check if user is owner of the gig (cannot bid on own gig)
    if (gig.ownerId.toString() === req.user._id.toString()) {
        return res.status(400).json({ message: 'You cannot bid on your own gig' });
    }

    // Check if already bid
    const existingBid = await Bid.findOne({ gigId, freelancerId: req.user._id });
    if (existingBid) {
      return res.status(400).json({ message: 'You have already placed a bid on this gig' });
    }

    const bid = await Bid.create({
      gigId,
      freelancerId: req.user._id,
      message,
      price,
    });

    res.status(201).json(bid);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all bids for a specific gig (Owner only)
// @route   GET /api/bids/:gigId
// @access  Private
const getBidsByGig = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.gigId);

    if (!gig) {
      return res.status(404).json({ message: 'Gig not found' });
    }

    // Ensure only the owner can view bids
    if (gig.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to view bids for this gig' });
    }

    const bids = await Bid.find({ gigId: req.params.gigId }).populate('freelancerId', 'name email');
    res.status(200).json(bids);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Hire a freelancer (Accept a bid)
// @route   PATCH /api/bids/:bidId/hire
// @access  Private
const hireFreelancer = async (req, res) => {
  try {
    const bidToHire = await Bid.findById(req.params.bidId).populate('gigId');

    if (!bidToHire) {
      return res.status(404).json({ message: 'Bid not found' });
    }

    const gig = await Gig.findById(bidToHire.gigId._id);

   
    if (gig.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to hire for this gig' });
    }

    if (gig.status !== 'open') {
        return res.status(400).json({ message: 'Gig is already assigned' });
    }

    gig.status = 'assigned';
    await gig.save();

    bidToHire.status = 'hired';
    await bidToHire.save();


    await Bid.updateMany(
      { gigId: gig._id, _id: { $ne: bidToHire._id } },
      { $set: { status: 'rejected' } }
    );

    
    try {
        const io = getIO();

        io.to(bidToHire.freelancerId.toString()).emit('hire_notification', {
            message: `You have been hired for ${gig.title}!`,
            gigId: gig._id,
            gigTitle: gig.title
        });
        console.log(`Notification sent to freelancer: ${bidToHire.freelancerId}`);
    } catch (socketError) {
        console.error("Socket emission failed:", socketError);
       
    }

    res.status(200).json({ message: 'Freelancer hired successfully', bid: bidToHire });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addBid,
  getBidsByGig,
  hireFreelancer,
};
