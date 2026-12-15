import "./Spinner.css";

function Spinner({
  size = 40,
  message = "در حال بارگذاری..."
}) {
  return (
    <div className="spinner-container">
      <div
        className="spinner"
        style={{
          width: size,
          height: size,
        }}
      ></div>

      <p>{message}</p>
    </div>
  );
}


export default Spinner;