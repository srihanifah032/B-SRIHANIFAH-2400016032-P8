// src/App.jsx
import Navbar from './components/navbar';
import Home from './pages/Home';
import Contact from './pages/Contact';

function App() {
  return (
    <div className="bg-gray-50 text-gray-800 font-sans">
      <Navbar />
      <Home />
      <Contact />
      
      <footer className="bg-gray-800 text-white text-center py-6 mt-12">
        <p>&copy; 2025, Sri Hanifah.</p>
      </footer>
    </div>
  );
}

export default App;