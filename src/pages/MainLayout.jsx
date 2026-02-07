import { Outlet } from "react-router-dom";
import { Footer, Header } from "../components/common";

const MainLayout = () => {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
};

export default MainLayout;