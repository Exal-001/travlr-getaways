/**
 * Author: Shawn Zellner
 * Date: November 15, 2026
 * Context: CS 499 Capstone
 * Design Intent: REST API router for trips and authentication, protecting trip mutations with JWT and Admin RBAC.
 */

const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

function authenticateJWT(req, res, next) {
  const authHeader = req.headers['authorization'];

  if (authHeader == null) {
    console.log('Auth Header Required but NOT PRESENT!');
    return res.sendStatus(401);
  }

  let headers = authHeader.split(' ');
  if (headers.length < 1) {
    console.log('Not enough tokens in Auth Header: ' + headers.length);
    return res.sendStatus(501);
  }

  const token = authHeader.split(' ')[1];
  if (token == null) {
    console.log('Null Bearer Token');
    return res.sendStatus(401);
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, verified) => {
    if (err) {
      return res.status(401).json('Token Validation Error!');
    }
    req.auth = verified;
    next();
  });
}

// Check the decoded JWT payload to ensure the user has the Admin role
function requireAdmin(req, res, next) {
  if (!req.auth || req.auth.role !== 'Admin') {
    return res.status(403).json({ message: 'Forbidden: Admin role required.' });
  }
  next();
}

router
  .route('/trips')
  .get(tripsController.tripsList)
  .post(authenticateJWT, requireAdmin, tripsController.tripsAddTrip);

router
  .route('/trips/:tripCode')
  .get(tripsController.tripsFindByCode)
  .put(authenticateJWT, requireAdmin, tripsController.tripsUpdateTrip)
  .delete(authenticateJWT, requireAdmin, tripsController.tripsDeleteTrip);

router
  .route('/register')
  .post(authController.register);

router
  .route('/login')
  .post(authController.login);

module.exports = router;
