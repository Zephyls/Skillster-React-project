import "./CourseItem.css";

function CourseItem(props) {
  const { id, title, level, onDelete } = props;

  return (
    <div className="course-item">
      <div className="course-info">
        <h3>{title}</h3>
        <p>Level: {level}</p>
      </div>

      <button className="delete-btn" onClick={() => onDelete(id)}>
        Delete
      </button>
    </div>
  );
}

export default CourseItem;
