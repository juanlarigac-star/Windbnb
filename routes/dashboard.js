const express = require("express");
const router = express.Router();

const validateJWT = require("../middlewares/validate-jwt");

router.get(
  "/dashboard",
  validateJWT,
  (req, res) => {

    res.json({
      ok: true,
      message: "Bienvenido al Dashboard",
      user: {
        uid: req.uid,
        email: req.email
      }
    });

  }
);

module.exports = router;
