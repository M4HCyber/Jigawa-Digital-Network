import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Community from "./pages/Community";
import Events from "./pages/Events";
import Learning from "./pages/Learning";
import Login from "./pages/Login";
import News from "./pages/News";
import Privacy from "./pages/Privacy";
import Services from "./pages/Services";
import Signup from "./pages/Signup";
import PageNotFound from "./pages/PageNotFound";
import OneTimePassword from "./pages/OneTimePassword";
import AppLayout from "./ui/AppLayout";
import { AppProvider } from "../context/AppContext";

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Navigate replace to="home" />} />
            <Route path="home" element={<Home />} />
            <Route path="community" element={<Community />} />
            <Route path="events" element={<Events />} />
            <Route path="learning" element={<Learning />} />
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Signup />} />
            <Route path="news" element={<News />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="services" element={<Services />} />
            <Route path="otp" element={<OneTimePassword />} />
            <Route path="*" element={<PageNotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
