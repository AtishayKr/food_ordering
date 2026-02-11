// import Hero from "./components/Hero";
// import Menu from "./components/Menu";
// import FloatingButtons from "./components/FloatingButtons";

// function App() {
//   return (
//     <>
//       <Hero />
//       <Menu />
//       <FloatingButtons />
//     </>
//   );
// }

// export default App;


import Hero from "./components/Hero";
import Delivery from "./components/Delivery";
import Menu from "./components/Menu";
import Reviews from "./components/Reviews";
import WhyChooseUs from "./components/WhyChooseUs";
// import Platforms from "./components/Platforms";
import Offers from "./components/Offers";
import Gallery from "./components/Gallery";
import FAQ from "./components/FAQ";
import BusinessHours from "./components/BusinessHours";
import About from "./components/About";
import StickyBar from "./components/StickyBar";
import FloatingButtons from "./components/FloatingButtons";

function App() {
  return (
    <>
      <Hero />
      <Delivery />
      <Menu />
      <Offers />
      <WhyChooseUs />
      <Gallery />
      <Reviews />
      <BusinessHours />
      {/* <Platforms /> */}
      <FAQ />
      
      <About />
      {/* <StickyBar /> */}
      <FloatingButtons />
    </>
  );
}

export default App;

