const Story = require('../models/Story');

exports.getDashboardStats = async (req, res, next) => {
  try {
    const stories = await Story.find({ author: req.user.id });

    let totalViews = 0;
    let totalRatings = 0;
    let sumOfAverages = 0;
    const storyTrends = [];

    stories.forEach(story => {
      totalViews += story.viewCount || 0;
      totalRatings += story.ratings?.length || 0;
      sumOfAverages += story.averageRating || 0;

      storyTrends.push({
        id: story._id,
        title: story.title,
        views: story.viewCount || 0,
        ratingsCount: story.ratings?.length || 0,
        averageRating: story.averageRating || 0
      });
    });

    const averageStarScore = stories.length > 0 ? parseFloat((sumOfAverages / stories.length).toFixed(2)) : 0;

    res.status(200).json({
      success: true,
      data: {
        totalViews,
        totalRatings,
        averageStarScore,
        storyTrends
      }
    });
  } catch (err) {
    next(err);
  }
};
