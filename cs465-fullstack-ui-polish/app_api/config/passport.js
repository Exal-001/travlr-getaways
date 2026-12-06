/**
 * Author: Shawn Zellner
 * Date: November 15, 2026
 * Context: CS 499 Capstone
 * Design Intent: Configures Passport's local email/password strategy against MongoDB.
 */

const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const mongoose = require('mongoose');
const User = mongoose.model('users');

passport.use(new LocalStrategy({
    usernameField: 'email'
  },
  async (username, password, done) => {
    try {
      const q = await User.findOne({ email: username }).exec();

      if (!q) {
        return done(null, false, { message: 'Incorrect username.' });
      }
      if (!q.validPassword(password)) {
        return done(null, false, { message: 'Incorrect password.' });
      }

      return done(null, q);
    } catch (err) {
      return done(err);
    }
  }
));
