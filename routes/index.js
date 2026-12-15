var express = require("express");
var router = express.Router();

const prisma = require("../lib/prisma");

/* GET home page. */
router.get("/", async function (req, res, next) {
  try {
    const students = await prisma.student.findMany({
      where: {
        OR: [
          { id: 1 },
          { id: 4 }
        ]
      }
    });
    res.render("index", { students: students });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error fetching data");
  }
});

module.exports = router;