import React from "react";
import Header from "./components/Header";
import Banner from "./components/Banner";
import Flowers from "./components/Flowers";
import NewFlowers from "./components/NewFlowers";
import Feedback from "./components/Feedback";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div>
      <Header />
      <Banner />
      <Flowers />
      <NewFlowers />
      <Feedback />
      <Footer />
    </div>
  );
}

export default App;
