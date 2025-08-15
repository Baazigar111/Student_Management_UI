export default function Navbar() {
  return (
    <header className="bg-blue-700 text-white shadow-md py-4 mb-8 sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-6 max-w-4xl">
        <h1 className="text-2xl font-bold tracking-wide">Student Manager</h1>
        <nav>
          <a href="/" className="hover:text-yellow-400 font-medium transition-colors">
            Dashboard
          </a>
        </nav>
      </div>
    </header>
  );
}
