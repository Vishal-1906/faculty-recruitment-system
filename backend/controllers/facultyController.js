import Faculty from '../models/Faculty.js';

// @desc    Get faculty directory
// @route   GET /api/faculty
// @access  Private/Admin
export const getFacultyDirectory = async (req, res) => {
  try {
    const faculty = await Faculty.find({})
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    res.json(faculty);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
