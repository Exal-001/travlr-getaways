/**
 * Author: Shawn Zellner
 * Date: November 15, 2026
 * Context: CS 499 Capstone
 * Design Intent: Express router for the server-rendered travel listings page.
 */

var express = require('express');
var router = express.Router();
var controller = require('../controllers/travel');

/* GET travel page. */
router.get('/', controller.travel);

module.exports = router;
