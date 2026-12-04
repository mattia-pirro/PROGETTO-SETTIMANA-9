import { Col, Card } from "react-bootstrap";

const MyCard = ({ movie }) => {
  return (
    <Col xs={6} md={4} lg={3} xl={2} className="mb-3 p-1">
      <Card className="movie-card h-100 border-0 rounded-0">
        <Card.Img
          variant="top"
          src={movie.Poster}
          alt={movie.Title}
          style={{ height: "400px", objectFit: "cover" }}
        />
      </Card>
    </Col>
  );
};

export default MyCard;
