/**
 * Author: Shawn Zellner
 * Date: November 15, 2026
 * Context: CS 499 Capstone
 * Design Intent: CRUD controller handlers for the /api/trips endpoints.
 */

const mongoose = require('mongoose');
const Trip = require('../models/travlr');

// GET: /trips - lists all the trips
const tripsList = async (req, res) => {
  const q = await Trip.find({}).exec();
  if (!q) {
    return res.status(404).json({ message: "No trips found" });
  } else {
    return res.status(200).json(q);
  }
};

// GET: /trips/:tripCode - returns a single trip
const tripsFindByCode = async (req, res) => {
  const q = await Trip.find({ 'code': req.params.tripCode }).exec();
  if (!q) {
    return res.status(404).json({ message: "Trip not found" });
  } else {
    return res.status(200).json(q);
  }
};

// POST: /trips - adds a new trip
const tripsAddTrip = async (req, res) => {
  console.log("Incoming Form Data:", req.body);
  try {
    const trip = await Trip.create({
      code: req.body.code,
      name: req.body.name,
      length: req.body.length,
      start: req.body.start,
      resort: req.body.resort,
      perPerson: req.body.perPerson,
      image: req.body.image,
      description: req.body.description
    });
    return res.status(201).json(trip);
  } catch (err) {
    console.error("Database Error:", err.message);
    return res.status(400).json({ message: err.message });
  }
};

// PUT: /trips/:tripCode - updates an existing trip
const tripsUpdateTrip = async (req, res) => {
  console.log("Updating Trip:", req.params.tripCode);
  try {
    const q = await Trip.findOneAndUpdate(
      { 'code': req.params.tripCode },
      {
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description
      },
      { new: true }
    ).exec();

    if (!q) {
      return res.status(404).json({ message: "Trip not found" });
    }
    return res.status(200).json(q);
  } catch (err) {
    console.error("Database Update Error:", err.message);
    return res.status(400).json({ message: err.message });
  }
};

// DELETE: /trips/:tripCode - deletes an existing trip
const tripsDeleteTrip = async (req, res) => {
  console.log("Deleting Trip:", req.params.tripCode);
  try {
    const q = await Trip.findOneAndDelete({ 'code': req.params.tripCode }).exec();

    if (!q) {
      return res.status(404).json({ message: "Trip not found" });
    }
    return res.status(204).send();
  } catch (err) {
    console.error("Database Delete Error:", err.message);
    return res.status(400).json({ message: err.message });
  }
};

module.exports = {
  tripsList,
  tripsFindByCode,
  tripsAddTrip,
  tripsUpdateTrip,
  tripsDeleteTrip
};
