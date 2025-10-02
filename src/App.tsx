import { Routes, Route } from "react-router-dom";
import { Users } from "./pages/Users";
import { Home } from "./pages/Home";
import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { UserDetails } from "./pages/UserDetails";
export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 min-h-0 overflow-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/:id" element={<UserDetails />} />

          <Route
            path="*"
            element={<div className="p-10 min-h-screen">Page not found</div>}
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
