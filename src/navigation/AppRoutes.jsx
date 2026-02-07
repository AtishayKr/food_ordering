import {
  Home,
  Gallery,
  ContectUs,
  History,
  Events,
  Pujjan,
  Login,
  Admin,
  MainLayout,
} from "../pages";
import {
  HomeRoute,
  GalleryRoute,
  ContectUsRoute,
  HistoryRoute,
  EventsRoute,
  AdminRoute,
} from "../constants/navigation";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import { Suspense } from "react";
import Fidget from "../loaders/Fidget";

const AppRoutes = () => {
  const { accessToken } = useSelector((state) => state.user.user);
  return (
    <BrowserRouter>
      <Suspense fallback={<Fidget />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path={HomeRoute} element={<Home />} />
            <Route path={GalleryRoute} element={<Gallery />} /> 
            <Route path={ContectUsRoute} element={<ContectUs />} /> 
            <Route path={HistoryRoute} element={<History />} />
            <Route path={EventsRoute} element={<Events />} />
            <Route
              path={AdminRoute}
              element={accessToken ? <Admin /> : <Login />}
            /> 
          </Route>
          {/* 404 page */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default AppRoutes;
