import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Nav from "./Nav";

import Footer from "./Footer";
import "./App.css";
import Main from './Main';

function App() {
  return (
    <Router>
      <Nav />
     <Main/>
      <Footer />
    </Router>
  );
}

export default App;
