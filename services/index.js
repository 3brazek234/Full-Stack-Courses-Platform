const express = require("express");
const app = express();
const cors = require("cors");
const coursesRouter = require("../routes/courses.route");
app.use(cors());
app.use(express.json());
app.use("/api/courses", coursesRouter);

app.listen(3000, () => console.log("Example app listening on port 3000!"));
