import { useLocation } from "react-router-dom";
import NavBar from "./NavBar";
import Footer from "./Footer";
import AppRouter from "./router/AppRouter";

function App() {
  const location = useLocation();

  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminPage && <NavBar />}

      <AppRouter />

      {!isAdminPage && <Footer />}
    </>
  );
}

export default App;