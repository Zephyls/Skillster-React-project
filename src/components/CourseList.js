import { useState } from "react";
import CourseItem from "./CourseItem";
import Validation from "./Validation";
import "./CourseList.css";

function CourseList() {
  const [courses, setCourses] = useState([
    { id: 1, title: "Java for beginner", level: "Beginner" },
    { id: 2, title: "React", level: "Intermediate" },
  ]);

  const [newTitle, setNewTitle] = useState("");
  const [newLevel, setNewLevel] = useState("Beginner");

  const addCourseHandler = () => {
    if (newTitle.trim().length < 3) {
      return; 
    }

    const newCourse = {
      id: Date.now(),
      title: newTitle.trim(),
      level: newLevel,
    };

    setCourses([...courses, newCourse]);

    setNewTitle("");
    setNewLevel("Beginner");
  };

  const deleteCourseHandler = (idToDelete) => {
    const updatedCourses = courses.filter((c) => c.id !== idToDelete);
    setCourses(updatedCourses);
  };

  return (
    <div className="course-list-container">
      <h2>List of courses - Skillster</h2>

      <div className="course-form">
        <input
          type="text"
          placeholder="Course title..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />

        <select
          value={newLevel}
          onChange={(e) => setNewLevel(e.target.value)}
        >
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>

        <button onClick={addCourseHandler}>Add course</button>

        {}
        <Validation text={newTitle} />
      </div>

      <div className="course-list">
        {courses.map((course) => (
          <CourseItem
            key={course.id}
            id={course.id}
            title={course.title}
            level={course.level}
            onDelete={deleteCourseHandler}
          />
        ))}
      </div>
    </div>
  );
}

export default CourseList;
