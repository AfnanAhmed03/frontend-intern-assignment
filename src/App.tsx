import { Navbar } from "./components/Navbar";
import { Button } from "./components/ui/Button";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />

      {/* Hero Section Placeholder */}
      <main className="max-w-7xl mx-auto px-10 py-20 flex flex-col items-center text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Welcome to the <span className="text-blue-600">Frontend Assignment</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl">
          This is a professional React + Tailwind structure. 
          Once you have the Figma design, we will replace this text with the actual content.
        </p>
        <div className="flex gap-4">
          <Button variant="primary">View Design</Button>
          <Button variant="outline">Learn More</Button>
        </div>
      </main>
    </div>
  );
}

export default App;