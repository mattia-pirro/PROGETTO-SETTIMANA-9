import { Component } from "react";
import { Carousel, Row } from "react-bootstrap";
import { omdbUrl, checkOmdb } from "../config";
import MyCard from "./Card";
import MySpinner from "./Spinner";
import ErrorAlert from "./Alert";

class MyCarouselGallery extends Component {
  state = {
    movies: [],
    loading: false,
    error: null,
  };

  componentDidMount() {
    this.fetchMovies();
  }

  fetchMovies = async () => {
    this.setState({ loading: true, error: null });
    try {
      const response = await fetch(omdbUrl({ s: this.props.query }));
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      checkOmdb(data);
      this.setState({ movies: data.Search || [] });
    } catch (err) {
      this.setState({ error: err.message });
    } finally {
      this.setState({ loading: false });
    }
  };

  render() {
    const { movies, loading, error } = this.state;

    const slides = [];
    for (let i = 0; i < movies.length; i += 6) {
      slides.push(movies.slice(i, i + 6));
    }

    let content = null;
    if (loading) {
      content = (
        <div className="px-5">
          <MySpinner />
        </div>
      );
    } else if (error) {
      content = (
        <div className="px-5">
          <ErrorAlert message={error} />
        </div>
      );
    } else {
      content = (
        <>
          <Carousel interval={null} indicators={false} wrap={false}>
            {slides.map((slide, index) => (
              <Carousel.Item key={index}>
                <Row className="py-3 px-5">
                  {slide.map((movie) => (
                    <MyCard key={movie.imdbID} movie={movie} />
                  ))}
                </Row>
              </Carousel.Item>
            ))}
          </Carousel>
        </>
      );
    }

    return (
      <>
        <section>
          <h5 className="text-light px-5">{this.props.title}</h5>
          {content}
        </section>
      </>
    );
  }
}

export default MyCarouselGallery;
