const Bid = require('../models/Bid');
const Gig = require('../models/Gig');
const mongoose = require('mongoose');
const socketUtil = require('../socket');

// @desc    Place a bid
// @route   POST /api/bids
// @access  Private
const placeBid = async (req, res) => {
    const { gigId, message, price } = req.body;

    try {
        // Check if gig exists and is open
        const gig = await Gig.findById(gigId);
        if (!gig) return res.status(404).json({ message: 'Gig not found' });
        if (gig.status !== 'open') return res.status(400).json({ message: 'Gig is not open' });

        // Check if user is owner
        if (gig.ownerId.toString() === req.user._id.toString()) {
            return res.status(400).json({ message: 'You cannot bid on your own gig' });
        }

        // Check if already bid
        const existingBid = await Bid.findOne({ gigId, freelancerId: req.user._id });
        if (existingBid) return res.status(400).json({ message: 'You have already bid on this gig' });

        const bid = await Bid.create({
            gigId,
            freelancerId: req.user._id,
            message,
            price,
        });

        res.status(201).json(bid);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get all bids for a specific gig
// @route   GET /api/bids/:gigId
// @access  Private (Owner only)
const getBidsForGig = async (req, res) => {
    try {
        const gig = await Gig.findById(req.params.gigId);
        if (!gig) return res.status(404).json({ message: 'Gig not found' });

        if (gig.ownerId.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const bids = await Bid.find({ gigId: req.params.gigId }).populate('freelancerId', 'name email');
        res.json(bids);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};


// @desc    Hire a freelancer (Atomic Transaction)
// @route   PATCH /api/bids/:bidId/hire
// @access  Private (Owner only)
const hireFreelancer = async (req, res) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const bidId = req.params.bidId;
        const bid = await Bid.findById(bidId).session(session);
        if (!bid) {
            await session.abortTransaction();
            session.endSession();
            return res.status(404).json({ message: 'Bid not found' });
        }

        const gig = await Gig.findById(bid.gigId).session(session);
        if (!gig) {
            await session.abortTransaction();
            session.endSession();
            return res.status(404).json({ message: 'Gig not found' });
        }

        // Double check ownership
        if (gig.ownerId.toString() !== req.user._id.toString()) {
            await session.abortTransaction();
            session.endSession();
            return res.status(401).json({ message: 'Not authorized' });
        }

        // RACE CONDITION CHECK: Ensure gig is still open
        if (gig.status !== 'open') {
            await session.abortTransaction();
            session.endSession();
            return res.status(400).json({ message: 'Gig is already assigned!' });
        }

        // 1. Update Gig status
        gig.status = 'assigned';
        await gig.save({ session });

        // 2. Update Chosen Bid status
        bid.status = 'hired';
        await bid.save({ session });

        // 3. Reject all other bids for this Gig
        await Bid.updateMany(
            { gigId: gig._id, _id: { $ne: bidId } },
            { status: 'rejected' },
            { session }
        );

        // Commit Transaction
        await session.commitTransaction();
        session.endSession();

        // Bonus 2: Real-time Update via Socket.io
        const io = socketUtil.getIO();
        // Emit to the freelancer's specific room
        io.to(bid.freelancerId.toString()).emit('notification', {
            type: 'HIRED',
            message: `You have been hired for "${gig.title}"!`,
            gigId: gig._id
        });

        res.json({ message: 'Freelancer hired successfully' });

    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        console.error(error);
        res.status(500).json({ message: 'Transaction failed', error: error.message });
    }
};

module.exports = {
    placeBid,
    getBidsForGig,
    hireFreelancer,
};
