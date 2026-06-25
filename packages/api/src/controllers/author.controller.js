const User = require('../models/User');

exports.getAuthors = async (req, res, next) => {
  try {
    const authors = await User.find()
      .select('username displayName bio genres createdAt')
      .sort('-createdAt');
    
    res.status(200).json({
      success: true,
      count: authors.length,
      data: authors
    });
  } catch (err) {
    next(err);
  }
};
