const express = require('express');
const {
  sendRequest,
  getIncomingRequests,
  acceptRequest,
  declineRequest
} = require('../controllers/collaboration.controller');
const { verifyJWT } = require('../middleware/auth');

const router = express.Router();

router.use(verifyJWT);

router.post('/requests', sendRequest);
router.get('/requests/inbox', getIncomingRequests);
router.patch('/requests/:id/accept', acceptRequest);
router.patch('/requests/:id/decline', declineRequest);

module.exports = router;
