import { FaFolder, FaFileAlt, FaPlus, FaBars, FaTimes } from "react-icons/fa";

const Sidebar = ({ isOpen, toggleSidebar }) => {
  // Static file tree for now (later link to backend or context)
  const fileStructure = [
    {
      name: "src",
      type: "folder",
      children: [
        {
          name: "components",
          type: "folder",
          children: [
            { name: "App.jsx", type: "file" },
            { name: "Navbar.jsx", type: "file" },
            { name: "PreviewPane.jsx", type: "file" },
          ],
        },
        { name: "index.js", type: "file" },
        { name: "App.css", type: "file" },
      ],
    },
    { name: "package.json", type: "file" },
  ];

  // Recursive renderer
  const renderTree = (files) => {
    return files.map((file, index) => (
      <div key={index} className="ml-3">
        <div className="flex items-center gap-2 py-1 text-gray-400 hover:text-white cursor-pointer">
          {file.type === "folder" ? <FaFolder /> : <FaFileAlt />}
          <span>{file.name}</span>
        </div>
        {file.children && <div className="ml-4">{renderTree(file.children)}</div>}
      </div>
    ));
  };

  return (
    <>
      {/* Sidebar Toggle Button */}
      <button
        onClick={toggleSidebar}
        className={`p-2 bg-black text-white hover:bg-gray-900 transition-all 
         fixed top-4 z-50 font-bold ml-4
        ${isOpen ? "left-64" : "left-0"}
        `}
        style={{ borderRadius: 0 }} // Forces sharp corners
      >
        {isOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-black shadow-lg text-white p-4 transition-transform duration-300 z-40
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
        style={{ borderRadius: 0 }} // Forces sharp corners
      >
        <h2 className="text-lg font-semibold mb-4 text-white flex justify-between items-center">
          Files
          <div className="flex gap-2">
            <button
              className="p-2 bg-black text-white border hover:bg-gray-900 transition-all"
              style={{ borderRadius: 0 }}
            >
              <FaPlus title="New File" />
            </button>
            <button
              className="p-2 bg-black text-white border hover:bg-gray-900 transition-all"
              style={{ borderRadius: 0 }}
            >
              <FaFolder title="New Folder" />
            </button>
          </div>
        </h2>

        <div
          className="overflow-y-auto h-[85%] custom-scrollbar"
          style={{
            backgroundColor: "black",
            color: "white",
          }}
        >
          {renderTree(fileStructure)}
        </div>
      </div>
      {/* Custom scrollbar CSS - put in your CSS or Tailwind config */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #222;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #000;
        }
      `}</style>
    </>
  );
};

export default Sidebar;