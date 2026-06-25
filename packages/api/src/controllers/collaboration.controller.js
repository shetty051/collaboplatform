const CollaborationRequest = require('../models/CollaborationRequest');
const Story = require('../models/Story');

exports.sendRequest = async (req, res, next) => {
  try {
    const { receiverId, storyId, message } = req.body;
    const senderId = req.user.id;

    // Check if story exists and belongs to sender
    const story = await Story.findById(storyId);
    if (!story) {
      const err = new Error('Story not found');
      err.statusCode = 404;
      return next(err);
    }
    
    if (story.author.toString() !== senderId) {
      const err = new Error('Not authorized to invite collaborators to this story');
      err.statusCode = 403;
      return next(err);
    }

    // Check if a pending request already exists
    const existingRequest = await CollaborationRequest.findOne({
      senderId,
      receiverId,
      storyId,
      status: 'pending'
    });

    if (existingRequest) {
      const err = new Error('A pending request already exists');
      err.statusCode = 400;
      return next(err);
    }

    const request = await CollaborationRequest.create({
      senderId,
      receiverId,
      storyId,
      message
    });

    res.status(201).json({
      success: true,
      data: request
    });
  } catch (err) {
    next(err);
  }
};

exports.getIncomingRequests = async (req, res, next) => {
  try {
    const requests = await CollaborationRequest.find({
      receiverId: req.user.id,
      status: 'pending'
    })
      .populate('senderId', 'username displayName')
      .populate('storyId', 'title slug')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      count: requests.length,
      data: requests
    });
  } catch (err) {
    next(err);
  }
};

exports.acceptRequest = async (req, res, next) => {
  try {
    const request = await CollaborationRequest.findById(req.params.id);

    if (!request) {
      const err = new Error('Request not found');
      err.statusCode = 404;
      return next(err);
    }

    if (request.receiverId.toString() !== req.user.id) {
      const err = new Error('Not authorized to accept this request');
      err.statusCode = 403;
      return next(err);
    }

    if (request.status !== 'pending') {
      const err = new Error('Request is no longer pending');
      err.statusCode = 400;
      return next(err);
    }

    // Add receiver to story's collaborators
    const story = await Story.findById(request.storyId);
    if (!story) {
      const err = new Error('Story not found');
      err.statusCode = 404;
      return next(err);
    }

    if (!story.collaborators.includes(request.receiverId)) {
      story.collaborators.push(request.receiverId);
      await story.save();
    }

    request.status = 'accepted';
    await request.save();

    res.status(200).json({
      success: true,
      data: request
    });
  } catch (err) {
    next(err);
  }
};

exports.declineRequest = async (req, res, next) => {
  try {
    const request = await CollaborationRequest.findById(req.params.id);

    if (!request) {
      const err = new Error('Request not found');
      err.statusCode = 404;
      return next(err);
    }

    if (request.receiverId.toString() !== req.user.id) {
      const err = new Error('Not authorized to decline this request');
      err.statusCode = 403;
      return next(err);
    }

    if (request.status !== 'pending') {
      const err = new Error('Request is no longer pending');
      err.statusCode = 400;
      return next(err);
    }

    request.status = 'declined';
    await request.save();

    res.status(200).json({
      success: true,
      data: request
    });
  } catch (err) {
    next(err);
  }
};
