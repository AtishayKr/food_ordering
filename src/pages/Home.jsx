import { Accordion, Card, Container } from "react-bootstrap";
import {
  ContactForm,
  JainTempleHistory,
  HomeCarousel,
  ContectUsSection,
} from "../components";
import { Divider } from "../components/common";
import { ElfsightWidget } from "react-elfsight-widget";
import { HomeDescription, title } from "../constants/metatags";
import { MetaTags } from "../utils";
import { siteUrl } from "../constants/siteUrl";
import { useTranslation } from "react-i18next";
import { useRef } from "react";
import ReactPlayer from "react-player";

function Home() {
  const { t, i18n } = useTranslation();
  const videoRef = useRef(null);

  return (
   <>
    Home
   </>
  );
}

export default Home;
