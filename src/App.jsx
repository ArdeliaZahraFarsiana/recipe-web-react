import { Routes, Route, Link } from "react-router-dom"

import Home from "./pages/Home"
import Recipes from "./pages/Recipes"
import RecipeDetail from "./pages/RecipeDetail"
import About from "./pages/About"
import Contact from "./pages/Contact"
import NotFound from "./pages/NotFound"

function App() {
  return (
    <div>

      <nav className="navbar">
        <Link to="/">Home</Link>

        <Link to="/recipes">Recipes</Link>

        <Link to="/about">About</Link>

        <Link to="/contact">Contact</Link>
      </nav>

      <div className="container">

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/recipes" element={<Recipes />} />

          <Route path="/recipes/:id" element={<RecipeDetail />} />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="*" element={<NotFound />} />

        </Routes>

      </div>

    </div>
  )
}

export default App