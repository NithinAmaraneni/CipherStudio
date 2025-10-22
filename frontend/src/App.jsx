import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import PreviewPane from "./components/Editor";

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const files = {
    "/App.js": {
      code: `export default function App() {
  return <h1>Hello from CipherStudio!</h1>;
}`,
    },
    "/index.js": {
      code: `import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
createRoot(document.getElementById("root")).render(<App />);`,
    },
  };

  return (
    <div className="bg-[#0f0f17] text-gray-100 min-h-screen overflow-hidden">
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
      <Navbar isSidebarOpen={isSidebarOpen} />
      <PreviewPane files={files} isSidebarOpen={isSidebarOpen} />
    </div>
  );
}