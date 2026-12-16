import "./ErrorMessage.css";
import Button from "../Button/Button";

function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-message" dir="rtl">
      <p>{message}</p>

      <Button
        label="تلاش دوباره"
        onClick={onRetry}
      />
    </div>
  );
}

export default ErrorMessage;
