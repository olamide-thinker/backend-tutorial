import { Router } from "express";
import { teacherData } from "./teacher.js";
import { classroomData } from "./classroom.js";

const userRouter = Router();

// 10 student data add: classroom_id and teacher_id
const myData = [
  {
    id: 1,
    name: "Alice",
    age: 20,
    level: "Grade 10",
    classroom_id: 1,
    teacher_id: 1,
  },
  {
    id: 2,
    name: "Bob",
    age: 22,
    level: "Grade 11",
    classroom_id: 2,
    teacher_id: 2,
  },
  {
    id: 3,
    name: "Charlie",
    age: 21,
    level: "Grade 9",
    classroom_id: 3,
    teacher_id: 3,
  },
  {
    id: 4,
    name: "David",
    age: 23,
    level: "Grade 12",
    classroom_id: 4,
    teacher_id: 4,
  },
  {
    id: 5,
    name: "Eve",
    age: 24,
    level: "Grade 10",
    classroom_id: 5,
    teacher_id: 5,
  },
  {
    id: 6,
    name: "Frank",
    age: 25,
    level: "Grade 11",
    classroom_id: 6,
    teacher_id: 6,
  },
  {
    id: 7,
    name: "Grace",
    age: 26,
    level: "Grade 12",
    classroom_id: 1,
    teacher_id: 7,
  },
  {
    id: 8,
    name: "Henry",
    age: 27,
    level: "Grade 9",
    classroom_id: 8,
    teacher_id: 8,
  },
  {
    id: 9,
    name: "Ivy",
    age: 28,
    level: "Grade 10",
    classroom_id: 9,
    teacher_id: 9,
  },
  {
    id: 10,
    name: "Jack",
    age: 29,
    level: "Grade 11",
    classroom_id: 10,
    teacher_id: 10,
  },
];

userRouter.get("/", async (req, res) => {
  const { name, classroom_id } = req.query;

  console.log("Query parameters:", name);

  const filter = {};

  if (name) {
    filter.name = name.toLowerCase();
  }

  if (classroom_id) {
    filter.classroom_id = parseInt(classroom_id);
  }

  console.log("Filter object:", filter);

  const students = myData.filter((student) => {
    if (filter.name && !student.name.toLowerCase().includes(filter.name)) {
      return false;
    }
    if (filter.classroom_id && student.classroom_id !== filter.classroom_id) {
      return false;
    }
    return true;
  });

  res.json(students);
});

userRouter.get("/:studentId", (req, res) => {
  const id = parseInt(req.params.studentId);
  const student = myData.find((s) => s.id === id);
  const classroom = classroomData.find((c) => c.id === student.classroom_id);
  const teacher = teacherData.find((t) => t.id === student.teacher_id);

  if (!student) {
    return res.status(404).send({ error: "Student not found" });
  }
  const data = {
    ...student,
    classroom,
    teacher,
    requestTime: res.locals.requestTime,
  };
  res.json(data);
});

export default userRouter;
