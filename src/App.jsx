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
import AppLayout from "./ui/AppLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate replace to="home" />} />
          <Route path="home" element={<Home />} />
          <Route path="community" element={<Community />} />
          <Route path="events" element={<Events />} />
          <Route path="learning" element={<Learning />} />
          <Route path="login" element={<Login />} />
          <Route path="news" element={<News />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="services" element={<Services />} />
          <Route path="*" element={<PageNotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
