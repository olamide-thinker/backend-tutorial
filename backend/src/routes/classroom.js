import { Router } from "express";

const classroomRouter = Router();

// 12 classroom data
export const classroomData = [
  { id: 1, name: "Nursery 1", seat_count: 20, age_range: "3-5 years" },
  { id: 2, name: "Nursery 2", seat_count: 25, age_range: "3-5 years" },
  { id: 3, name: "Kindergarten 1", seat_count: 30, age_range: "5-6 years" },
  { id: 4, name: "Kindergarten 2", seat_count: 28, age_range: "5-6 years" },
  { id: 5, name: "Grade 1", seat_count: 35, age_range: "6-7 years" },
  { id: 6, name: "Grade 2", seat_count: 32, age_range: "7-8 years" },
  { id: 7, name: "Grade 3", seat_count: 30, age_range: "8-9 years" },
  { id: 8, name: "Grade 4", seat_count: 25, age_range: "9-10 years" },
  { id: 9, name: "Grade 5", seat_count: 33, age_range: "10-11 years" },
  { id: 10, name: "Grade 6", seat_count: 27, age_range: "11-12 years" },
];

classroomRouter.get("/", (req, res) => {
  res.json(classroomData);
});

classroomRouter.get("/:classroomId", (req, res) => {
  const id = parseInt(req.params.classroomId);
  const classroom = classroomData.find((s) => s.id === id);
  if (!classroom) {
    return res.status(404).send({ error: "Classroom not found" });
  }
  const data = { ...classroom, requestTime: res.locals.requestTime };
  res.json(data);
});

export default classroomRouter;
