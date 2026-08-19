module.exports = {
  ensure: function (req, res, next) {
    if (req.isAuthenticated()) {
     return res.redirect("/")
    }
   return next()
  },
};
module.exports = {
  ensureAuthentication: function (req, res, next) {
    if (req.isAuthenticated()) {
      return next();
    }
    req.flash("error_msg", "please log in to view your record");
    res.redirect("/login");
  },
};
