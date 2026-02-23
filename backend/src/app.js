import express from "express";
import userRouter from "./routes/students.js";
import classroomRouter from "./routes/classroom.js";
import teacherRouter from "./routes/teacher.js";

const app = express();

app.use((req, res, next) => {
  res.locals.requestTime = new Date();
  next();
});

// home route
app.get("/", (req, res) => {
  res.send("please use /api endpoint");
});

// student route
app.use("/api/student/", userRouter);

// classroom route
app.use("/api/classroom/", classroomRouter);

// teacher route
app.use("/api/teacher/", teacherRouter);

app.listen(3000, () => {
  console.log("Backend server is running on port 3000");
});
