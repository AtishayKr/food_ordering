import { Container, Nav, Navbar, Offcanvas } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";
import {
  HomeRoute,
  GalleryRoute,
  ContectUsRoute,
  HistoryRoute,
  EventsRoute,
  PujjanRoute,
} from "../../constants/navigation";
import LanguageToggle from "../common/LanguageToggle"; // Import the LanguageToggle component
import { useTranslation } from "react-i18next";
import MarqueeStrip from "../MarqueeStrip";
import { useEffect, useState } from "react";
import { remoteConfigFromFirebase } from "../../utils/remoteConfigFromFirebase";

function NavScrollExample() {
  const { t } = useTranslation();
  const location = useLocation();

  const [configValue, setConfigValue] = useState(false);

  useEffect(() => {
    const fetchConfig = async () => {
      const configValue = await remoteConfigFromFirebase("ad_strip_config")
      setConfigValue(configValue);
    }
    fetchConfig();
  }, []);

  return (
    <>
      {["md"].map((expand) => (
        <Navbar
          key={expand}
          expand={expand}
          className="bg-body-tertiary "
          data-bs-theme="dark"
        >
          <Container fluid>
            <Navbar.Brand as={Link} to={HomeRoute}>
              <img
                src="/nav_logo.jpg"
                alt="User Avatar"
                className="rounded-circle me-2"
                style={{ width: "30px", height: "30px", objectFit: "cover" }}
                referrerPolicy="no-referrer"
              />
              {t("jainTempleBadagaon")}
            </Navbar.Brand>
            {/* Add the Language Toggle button */}
            <div className="d-flex align-items-center">
              <Navbar.Toggle
                aria-controls={`offcanvasNavbar-expand-${expand}`}
              />
            </div>
            <Navbar.Offcanvas
              id={`offcanvasNavbar-expand-${expand}`}
              aria-labelledby={`offcanvasNavbarLabel-expand-${expand}`}
              placement="end"
              className="bg-dark text-white"
              style={{
                width: "250px",
                maxWidth: "80%",
              }}
            >
              <Offcanvas.Header closeButton>
                <Offcanvas.Title id={`offcanvasNavbarLabel-expand-${expand}`}>
                  <img
                    src="/nav_logo.jpg"
                    alt="User Avatar"
                    className="rounded-circle me-2"
                    style={{
                      width: "40px",
                      height: "40px",
                      objectFit: "cover",
                    }}
                    referrerPolicy="no-referrer"
                  />
                  {t("jainTemple")}
                </Offcanvas.Title>
              </Offcanvas.Header>
              <Offcanvas.Body>
                <Nav className="justify-content-end flex-grow-1 pe-3">
                  <Nav.Link
                    className={`${
                      location.pathname == HomeRoute ? "active" : ""
                    }`}
                    as={Link}
                    to={HomeRoute}
                    onClick={() => {
                      document
                        .querySelector(".offcanvas-header .btn-close")
                        ?.click();
                    }}
                  >
                    link1
                  </Nav.Link>
                  <Nav.Link
                    className={`${
                      location.pathname == GalleryRoute ? "active" : ""
                    }`}
                    as={Link}
                    to={GalleryRoute}
                    onClick={() => {
                      document
                        .querySelector(".offcanvas-header .btn-close")
                        ?.click();
                    }}
                  >
                    link2
                  </Nav.Link>
                  <Nav.Link
                    className={`${
                      location.pathname == ContectUsRoute ? "active" : ""
                    }`}
                    as={Link}
                    to={ContectUsRoute}
                    onClick={() => {
                      document
                        .querySelector(".offcanvas-header .btn-close")
                        ?.click();
                    }}
                  >
                    link3
                  </Nav.Link>
                  <Nav.Link
                    className={`${
                      location.pathname == HistoryRoute ? "active" : ""
                    }`}
                    as={Link}
                    to={HistoryRoute}
                    onClick={() => {
                      document
                        .querySelector(".offcanvas-header .btn-close")
                        ?.click();
                    }}
                  >
                    link4
                  </Nav.Link>
                  <Nav.Link
                    className={`${
                      location.pathname == EventsRoute ? "active" : ""
                    }`}
                    as={Link}
                    to={EventsRoute}
                    onClick={() => {
                      document
                        .querySelector(".offcanvas-header .btn-close")
                        ?.click();
                    }}
                  >
                    link5
                  </Nav.Link>
                  <Nav.Link
                    className={`${
                      location.pathname == PujjanRoute ? "active" : ""
                    }`}
                    as={Link}
                    to={PujjanRoute}
                    onClick={() => {
                      document
                        .querySelector(".offcanvas-header .btn-close")
                        ?.click();
                    }}
                  >
                    link6
                  </Nav.Link>
                  
                </Nav>
                <LanguageToggle /> {/* Place the toggle button here */}
              </Offcanvas.Body>
            </Navbar.Offcanvas>
          </Container>
        </Navbar>
      ))}
      {configValue && <MarqueeStrip />}
    </>
  );
}

export default NavScrollExample;
