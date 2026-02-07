import React from "react";

// Lazy load the components
const Home = React.lazy(() => import("./Home"));
const MainLayout = React.lazy(() => import("./MainLayout"));

// Export the components
export {  Home, MainLayout };

