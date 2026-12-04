import { Alert } from "react-bootstrap";

const ErrorAlert = ({ message }) => (
  <>
    <div className="px-5">
      <Alert variant="danger" className="text-start">
        <strong>Errore: </strong>
        {message}
      </Alert>
    </div>
  </>
);

export default ErrorAlert;
