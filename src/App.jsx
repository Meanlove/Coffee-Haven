import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Homepage from './components/Homepage.jsx';
import About from './components/About.jsx';
import Contact from "./components/Contact.jsx";
import Navbar from './components/Navbar.jsx';
import Cart from './components/Cart.jsx';
import Menu from './components/Menu.jsx';
import Profile from './components/Profile.jsx';
import OrderHistory from './components/OrderHistory.jsx';

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/order-history" element={<OrderHistory />} />
      </Routes>
    </Router>
  );
};

export default App;