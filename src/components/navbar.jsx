// src/components/navbar.jsx
export default function Navbar() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-blue-600">My Portfolio</h1>
        <nav className="space-x-6">
          <a href="#about" className="hover:text-blue-600">Home</a>
          <a href="#hobbies" className="hover:text-blue-600">Hobi</a>
          <a href="#contact" className="hover:text-blue-600">Contact</a>
        </nav>
      </div>
    </header>
  );
}