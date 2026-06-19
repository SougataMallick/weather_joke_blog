import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";

import Home from "./pages/Home";
import BlogDetails from "./pages/BlogDetails";
import Author from "./pages/Author";
import NotFound from "./pages/NotFound";
import Weather from "./pages/Weather";
import JokeGenerator from "./pages/JokeGenerator";

function App() {
  return (
    <BrowserRouter>
    <Weather/>
      <JokeGenerator/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
        <Route path="/author/:authorId" element={<Author />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      
    </BrowserRouter>
    
  );
}

export default App;
