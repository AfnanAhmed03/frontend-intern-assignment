import { Button } from "./ui/Button";

export const Navbar = () => {
  return (
    <nav className="w-full h-20 border-b border-gray-200 flex items-center justify-between px-10 bg-white sticky top-0 z-50">
      {/* Logo Area */}
      <div className="text-2xl font-bold text-gray-800">
        Brand<span className="text-blue-600">Logo</span>
      </div>

      {/* Navigation Links */}
      <div className="flex gap-8 text-gray-600 font-medium">
        <a href="#" className="hover:text-blue-600 transition-colors">Home</a>
        <a href="#" className="hover:text-blue-600 transition-colors">Features</a>
        <a href="#" className="hover:text-blue-600 transition-colors">About</a>
        <a href="#" className="hover:text-blue-600 transition-colors">Contact</a>
      </div>

      {/* CTA Button */}
      <Button variant="primary">Get Started</Button>
    </nav>
  );
};