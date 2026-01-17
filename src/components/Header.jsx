export default function Header() {
  return (
    <header className="bg-white/80 backdrop-blur border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-[#F9736B]">
          CareConnect
        </h1>

        <nav className="hidden md:flex gap-6 text-sm text-gray-600">
          <a className="hover:text-[#F9736B]">Home</a>
          <a className="hover:text-[#F9736B]">Support</a>
          <a className="hover:text-[#F9736B]">Volunteer</a>
          <a className="hover:text-[#F9736B]">Contact</a>
        </nav>
      </div>
    </header>
  );
}
