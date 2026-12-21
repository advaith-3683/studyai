function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-box">
      <p>Something went wrong: {message}</p>
      {onRetry && <button onClick={onRetry}>Try again</button>}
    </div>
  );
}

export default ErrorMessage;
