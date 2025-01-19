import React from "react";
import HostingContextProvider from "./contexts/HostingContext";
import { Header } from "./components/Header";
import { Main } from "./components/Main/index";
import { Footer } from "./components/Footer/index";

function App() {
  return (
    <div className="App Site">
      <div className="Site-content">
        <HostingContextProvider>
          <Header />
          <Main />
        </HostingContextProvider>
      </div>
      <Footer />
    </div>
  );
}

export default App;
