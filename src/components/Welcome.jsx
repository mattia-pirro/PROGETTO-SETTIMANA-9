import { Container, Dropdown, Nav } from "react-bootstrap";
import { FaThLarge, FaTh } from "react-icons/fa";
import MyCarouselGallery from "./CarouselGallery";

const MyWelcome = () => {
  return (
    <>
      <main>
        <Container fluid className="px-4 mt-4">
          <div
            className="d-flex justify-content-between align-items-center mb-3 px-5"
            data-bs-theme="dark"
          >
            <div className="d-flex align-items-center gap-1 gap-sm-3">
              <h4 className="m-0 text-light fs-4 pb-1">TV Shows</h4>
              <Dropdown>
                <Dropdown.Toggle
                  className="btnGenres text-light border-secondary rounded-0"
                  size="sm"
                  style={{ backgroundColor: "#111111" }}
                >
                  Genres
                </Dropdown.Toggle>
                <Dropdown.Menu
                  className="rounded-0 py-0"
                  style={{ backgroundColor: "#111111" }}
                >
                  <Dropdown.Item className="dropdown">Comedy</Dropdown.Item>
                  <Dropdown.Item className="dropdown">Drama</Dropdown.Item>
                  <Dropdown.Item className="dropdown">Thiller</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
            <Nav className="d-flex align-items-center text-light">
              <Nav.Link className="d-flex align-items-center text-white px-1 px-sm-2">
                <FaThLarge />
              </Nav.Link>
              <Nav.Link className="d-flex align-items-center text-white px-1 px-sm-2">
                <FaTh />
              </Nav.Link>
            </Nav>
          </div>
          <MyCarouselGallery title="Harry Potter" query="Harry Potter" />
          <MyCarouselGallery title="Transformers" query="Transformers" />
          <MyCarouselGallery title="Star Wars" query="Star Wars" />
        </Container>
      </main>
    </>
  );
};

export default MyWelcome;
