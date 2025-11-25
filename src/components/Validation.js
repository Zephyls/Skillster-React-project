function Validation(props) {
  const { text } = props;

  if (!text) {
    return null; 
  }

  if (text.trim().length < 3) {
    return <p style={{ color: "red" }}>The title must have at least 3 characters.</p>;
  }

  return null;
}

export default Validation;
