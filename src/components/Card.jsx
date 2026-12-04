import { Component } from "react";
import { Col, Card } from "react-bootstrap";
import MyModal from "./Modal";

class MyCard extends Component {
  state = {
    selected: false,
  };

  openCardModal = () => {
    this.setState({ selected: true });
  };

  closeCardModal = () => {
    this.setState({ selected: false });
  };

  render() {
    const { movie } = this.props;

    return (
      <>
        <Col xs={12} sm={6} md={4} lg={3} xl={2} className="mb-3">
          <Card
            className="movie-card h-100 bg-dark border-0"
            onClick={this.openCardModal}
            style={{ cursor: "pointer" }}
          >
            <Card.Img
              variant="top"
              src={movie.Poster}
              alt={movie.Title}
              style={{ height: "300px", objectFit: "cover" }}
            />
          </Card>

          <MyModal
            show={this.state.selected}
            onHide={this.closeCardModal}
            movie={movie}
          />
        </Col>
      </>
    );
  }
}

export default MyCard;
