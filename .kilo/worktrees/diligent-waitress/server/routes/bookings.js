import express from 'express';
import Booking from '../models/Booking.js';
import jwt from 'jsonwebtoken';

const router = express.Router();

// Middleware to verify token (could be extracted to a shared middleware file later)
const verifyToken = (req, res, next) => {
  const token = req.header('Authorization');
  if (!token) return res.status(401).json({ message: 'Access Denied' });

  try {
    const verified = jwt.verify(token.replace('Bearer ', ''), process.env.JWT_SECRET || 'secret123');
    req.user = verified;
    next();
  } catch (err) {
    res.status(400).json({ message: 'Invalid Token' });
  }
};

// Create a booking
router.post('/', verifyToken, async (req, res) => {
  try {
    const { property, checkIn, checkOut, totalPrice } = req.body;
    
    const requestedCheckIn = new Date(checkIn);
    const requestedCheckOut = new Date(checkOut);

    if (isNaN(requestedCheckIn.getTime()) || isNaN(requestedCheckOut.getTime())) {
      return res.status(400).json({ message: 'Invalid check-in or check-out date' });
    }

    if (requestedCheckIn >= requestedCheckOut) {
      return res.status(400).json({ message: 'Check-out date must be after check-in date' });
    }

    // Check for conflicting bookings for the same property
    const conflictingBooking = await Booking.findOne({
      property,
      status: { $ne: 'cancelled' },
      checkIn: { $lt: requestedCheckOut },
      checkOut: { $gt: requestedCheckIn }
    });

    if (conflictingBooking) {
      return res.status(409).json({ message: 'This property is already booked for the selected dates. Please select other dates.' });
    }
    
    const booking = new Booking({
      property,
      guest: req.user.userId,
      checkIn: requestedCheckIn,
      checkOut: requestedCheckOut,
      totalPrice
    });

    const savedBooking = await booking.save();
    res.status(201).json(savedBooking);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get user's bookings
router.get('/my', verifyToken, async (req, res) => {
  try {
    const bookings = await Booking.find({ guest: req.user.userId }).populate('property');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get all booked dates for a specific property (publicly accessible so checkout widgets can check availability)
router.get('/property/:propertyId', async (req, res) => {
  try {
    const bookings = await Booking.find({
      property: req.params.propertyId,
      status: { $ne: 'cancelled' }
    }, 'checkIn checkOut');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

export default router;
