import { useState } from "react";
import "./App.css";
import Home from "./Home/Home";
import DataProvider from "./context/Datacontext";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PropertyPage from "../Components/Pages/FirstHome";
import BlurText from "../Components/WelcomePage";
import Header from "../Components/Header";
import LoginPage from "../Components/LoginPage";
import SignupPage from "../Components/SignPage";
import BecomeHostSetup from "../Components/Pages/BecomeHostSetup";
import MyListings from "../Components/Pages/Mylist";
import EPage from "../Components/EPage";
import EDataprovider from "./context/EData";

function App() {
  const [showPage, setShowPage] = useState(0);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <EDataprovider>
        <DataProvider>
          {!showPage ? (
            <div className="text-center">
              <BlurText
                text="Welcome to My Website"
                animateBy="words"
                direction="top"
                className="text-5xl font-extrabold text-gray-800"
                delay={150}
                onAnimationComplete={() => setShowPage(true)}
              />
            </div>
          ) : (
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/header" element={<Header />} />
              <Route path="/property/:id" element={<PropertyPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/sign" element={<SignupPage />} />
              <Route path="/setup" element={<BecomeHostSetup />} />
              <Route path="/mylist" element={<MyListings />} />
              <Route path="/edata" element={<EPage />} />
            </Routes>
          )}
        </DataProvider>
      </EDataprovider>
    </div>
  );
}

export default App;
