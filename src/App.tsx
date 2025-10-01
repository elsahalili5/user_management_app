import { Routes, Route } from "react-router-dom";
import { Users } from "./pages/Users";
import { Home } from "./pages/Home";
import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { UserDetails } from "./pages/UserDetails";
export default function App() {
  return (
    <div
      className="w-screen h-screen
    "
    >
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/users/:id" element={<UserDetails />} />

        <Route
          path="*"
          element={<div className="p-10 min-h-screen">Page not found</div>}
        />
      </Routes>
      <Footer />
    </div>
  );
}
