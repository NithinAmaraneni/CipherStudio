import { Sandpack } from "@codesandbox/sandpack-react";

export default function PreviewPane({ files, isSidebarOpen }) {
  return (
    <div
      className={`transition-all duration-300 bg-[#0D0D0D] fixed top-16 left-0 w-full ${
        isSidebarOpen ? "ml-64" : "ml-0"
      } h-[calc(100vh-4rem)]`} // full viewport minus navbar height (mt-16)
    >
      <div className="w-full h-full">
        <Sandpack
          template="react"
          files={files}
          theme="dark"
          options={{
            showNavigator: false,
            showTabs: true,
            editorHeight: "100%",
            layout: "preview",
          }}
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            flexDirection: "column",
          }}
        />
      </div>
    </div>
  );
}
