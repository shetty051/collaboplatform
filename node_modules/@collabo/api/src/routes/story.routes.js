const express = require('express');
const { createStory, getStories, getStoryBySlug, rateStory, updateStory } = require('../controllers/story.controller');
const { verifyJWT } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(getStories)
  .post(verifyJWT, createStory);

router.route('/:slug')
  .get(getStoryBySlug)
  .put(verifyJWT, updateStory);

router.route('/:slug/rate')
  .post(rateStory);

module.exports = router;
