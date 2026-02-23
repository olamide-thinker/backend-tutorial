import { Router } from "express";

const teacherRouter = Router();

// change tp 10 teacher data
export const teacherData = [
  { id: 1, name: "Alice", age: 20, classroom_id: 1 },
  { id: 2, name: "Bob", age: 22, classroom_id: 2 },
  { id: 3, name: "Charlie", age: 21, classroom_id: 3 },
  { id: 4, name: "David", age: 23, classroom_id: 4 },
  { id: 5, name: "Eve", age: 24, classroom_id: 5 },
  { id: 6, name: "Frank", age: 25, classroom_id: 6 },
  { id: 7, name: "Grace", age: 26, classroom_id: 7 },
  { id: 8, name: "Henry", age: 27, classroom_id: 8 },
  { id: 9, name: "Ivy", age: 28, classroom_id: 9 },
  { id: 10, name: "Jack", age: 29, classroom_id: 10 },
];

teacherRouter.get("/", (req, res) => {
  res.json(teacherData);
});

teacherRouter.get("/:teacherId", (req, res) => {
  const id = parseInt(req.params.teacherId);
  const teacher = teacherData.find((s) => s.id === id);
  if (!teacher) {
    return res.status(404).send({ error: "Teacher not found" });
  }
  const data = { ...teacher, requestTime: res.locals.requestTime };
  res.json(data);
});

export default teacherRouter;
