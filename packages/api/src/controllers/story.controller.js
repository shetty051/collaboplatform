const Story = require('../models/Story');

exports.createStory = async (req, res, next) => {
  try {
    const { title, description } = req.body;

    const story = await Story.create({
      title,
      description,
      author: req.user.id
    });

    res.status(201).json({
      success: true,
      data: story
    });
  } catch (err) {
    next(err);
  }
};

exports.getStories = async (req, res, next) => {
  try {
    // Basic pagination
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const startIndex = (page - 1) * limit;

    const total = await Story.countDocuments();

    const stories = await Story.find()
      .populate('author', 'username')
      .skip(startIndex)
      .limit(limit)
      .sort('-createdAt');

    // Pagination result
    const pagination = {};

    if (startIndex + stories.length < total) {
      pagination.next = {
        page: page + 1,
        limit
      };
    }

    if (startIndex > 0) {
      pagination.prev = {
        page: page - 1,
        limit
      };
    }

    res.status(200).json({
      success: true,
      count: stories.length,
      pagination,
      data: stories
    });
  } catch (err) {
    next(err);
  }
};

exports.getStoryBySlug = async (req, res, next) => {
  try {
    const story = await Story.findOne({ slug: req.params.slug })
      .populate('author', 'username')
      .populate('collaborators', 'username')
      .populate('chapters.author', 'username');

    if (!story) {
      const err = new Error('Story not found');
      err.statusCode = 404;
      return next(err);
    }

    // Increment viewCount and add interaction record
    story.views.push({});
    story.viewCount = (story.viewCount || 0) + 1;
    await story.save();

    res.status(200).json({
      success: true,
      data: story
    });
  } catch (err) {
    next(err);
  }
};

exports.rateStory = async (req, res, next) => {
  try {
    const { rating, guestName } = req.body;
    const story = await Story.findOne({ slug: req.params.slug });

    if (!story) {
      const err = new Error('Story not found');
      err.statusCode = 404;
      return next(err);
    }

    // Add guest rating
    story.ratings.push({
      rating,
      guestName
    });

    await story.recalcRating();

    res.status(200).json({
      success: true,
      data: story
    });
  } catch (err) {
    next(err);
  }
};

exports.updateStory = async (req, res, next) => {
  try {
    let story = await Story.findOne({ slug: req.params.slug });

    if (!story) {
      const err = new Error('Story not found');
      err.statusCode = 404;
      return next(err);
    }

    // Check if user is author or a collaborator
    const isAuthor = story.author.toString() === req.user.id;
    const isCollaborator = story.collaborators.some(c => c.toString() === req.user.id);
    
    if (!isAuthor && !isCollaborator) {
      const err = new Error('Not authorized to update this story');
      err.statusCode = 403;
      return next(err);
    }

    const { title, description, chapters } = req.body;
    
    story = await Story.findByIdAndUpdate(
      story._id,
      { title, description, chapters },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      data: story
    });
  } catch (err) {
    next(err);
  }
};
