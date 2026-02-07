import { useState } from "react";
import { getVisitorsCount, getLastUpdate, formatFirestoreTimestamp } from "../../utils";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import moment from "moment";
import { remoteConfigFromFirebase } from "../../utils/remoteConfigFromFirebase";

const Footer = () => {
  const { t } = useTranslation();
  const [visitorsCount, setVisitorsCount] = useState(null);
  const [lastUdpate, setLastUdpate] = useState(null);
  const currentYear = new Date().getFullYear();
  const [showGoogleAds, setShowGoogleAds] = useState(false);

  const getCount = async () => {
    const count = await getVisitorsCount();
    const udpate = await getLastUpdate();
    setLastUdpate(formatFirestoreTimestamp(udpate));
    setVisitorsCount(count);
  };

  useEffect(() => {
    getCount();
  }, []);

  useEffect(() => {
    const fetchConfig = async () => {
      const configValue = await remoteConfigFromFirebase("show_Google_app_config")
      setShowGoogleAds(configValue);
    }
    fetchConfig();
  }, []);

  return (
    <>
      <footer
        className="footer"
        style={{ backgroundColor: "black", color: "white", padding: "1rem" }}
      >
        <div className="row d-flex justify-content-between">
          <div className="col-auto">
            {lastUdpate && (
              <span>
                {t("lastupdate")} {moment(lastUdpate).format("MMM D, YYYY")}
              </span>
            )}
          </div>
          <div className="col-auto">
            {visitorsCount && (
              <span>
                {t("visitorsCount")} {visitorsCount}
              </span>
            )}
          </div>
        </div>
        <div className="container-fluid">
          <div className="row">
            <div className="col-12 d-flex justify-content-center  text-center">
              <span>
                &copy; {currentYear} Jain Temple Badagaon - All rights reserved.
              </span>
            </div>
          </div>
          <div className="row">
            <div className="col-12 d-flex justify-content-center align-items-center">
              Designed & maintained by{" "}
              <a
                href="https://www.linkedin.com/in/atishaykr/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  textDecoration: "underline",
                  color: "white",
                  marginLeft: "5px",
                }}
              >
                Atishay Kumar
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
