import { Outlet } from "react-router-dom";
import { Footer } from "./components";

// The home route: the page itself plus the footer, which only Home shows.
function App() {
  return (
    <>
      <Outlet />
      <Footer />
    </>
  );
}

export default App;
