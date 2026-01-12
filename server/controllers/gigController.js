const Gig = require('../models/Gig');

// @desc    Get all open gigs (with search)
// @route   GET /api/gigs
// @access  Public (or Private? - let's make it Public view, but Private to post)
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

        // Only show open gigs
        const gigs = await Gig.find({ ...keyword, status: 'open' }).populate('ownerId', 'name email');
        res.json(gigs);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get user's gigs
// @route   GET /api/gigs/mygigs
// @access  Private
const getMyGigs = async (req, res) => {
    try {
        const gigs = await Gig.find({ ownerId: req.user._id });
        res.json(gigs);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Create a new gig
// @route   POST /api/gigs
// @access  Private
const createGig = async (req, res) => {
    const { title, description, budget } = req.body;

    if (!title || !description || !budget) {
        return res.status(400).json({ message: 'Please add all fields' });
    }

    try {
        const gig = await Gig.create({
            title,
            description,
            budget,
            ownerId: req.user._id,
        });

        res.status(201).json(gig);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get gig by ID
// @route   GET /api/gigs/:id
// @access  Private (for bidding flow info)
const getGigById = async (req, res) => {
    try {
        const gig = await Gig.findById(req.params.id).populate('ownerId', 'name');
        if (gig) {
            res.json(gig);
        } else {
            res.status(404).json({ message: 'Gig not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
}

module.exports = {
    getGigs,
    createGig,
    getMyGigs,
    getGigById
};
