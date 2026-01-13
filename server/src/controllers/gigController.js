const Gig = require('../models/Gig');

// Get all open gigs (with optional search)
// GET /api/gigs
// Public
const getGigs = async (req, res) => {
  try {
    const keyword = req.query.search
      ? {
          title: {
            $regex: req.query.search,
            $options: 'i',
          },
        }
      : {};

    // Only fetch open gigs
    const gigs = await Gig.find({ ...keyword, status: 'open' }).populate('ownerId', 'name email');
    res.status(200).json(gigs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a new gig
// POST /api/gigs
// Private
const createGig = async (req, res) => {
  const { title, description, budget } = req.body;

  try {
    const gig = new Gig({
      title,
      description,
      budget,
      ownerId: req.user._id,
    });

    const createdGig = await gig.save();
    res.status(201).json(createdGig);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getGigs,
  createGig,
};
