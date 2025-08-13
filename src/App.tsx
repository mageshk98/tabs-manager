import { useState } from "react";
import "./App.css";
import { File, ListX, X } from "lucide-react";
// import { Button } from "@superops/ui-design-system";

type FileItem = {
  id: string;
  name: string;
  content: string;
};

const FILES: FileItem[] = [
  { id: "1", name: "index.tsx", content: "console.log('Hello World');" },
  {
    id: "2",
    name: "App.tsx",
    content: "export const App = () => <div>Hello</div>;",
  },
  { id: "3", name: "styles.css", content: "body { margin: 0; }" },
  {
    id: "4",
    name: "utils.ts",
    content: "export const sum = (a: number, b: number) => a + b;",
  },
  {
    id: "5",
    name: "Button.tsx",
    content: "export const Button = () => <button>Click</button>;",
  },
  {
    id: "6",
    name: "constants.ts",
    content: "export const API_URL = 'https://api.example.com';",
  },
  { id: "7", name: "README.md", content: "# Project\n\nSome description." },
  { id: "8", name: "config.json", content: '{"theme":"dark","lang":"en"}' },
  {
    id: "9",
    name: "index.html",
    content:
      "<!doctype html><html><head><title>Test</title></head><body></body></html>",
  },
  { id: "10", name: "server.js", content: "console.log('server started');" },
  {
    id: "11",
    name: "hooks.ts",
    content:
      "export function useBool(initial=false){ let v=initial; return [v,()=>{v=!v;}]; }",
  },
  { id: "12", name: "package.json", content: '{ "name": "demo" }' },
  {
    id: "13",
    name: "Navbar.tsx",
    content: "export const Navbar = () => <nav>Nav</nav>;",
  },
  {
    id: "14",
    name: "Footer.tsx",
    content: "export const Footer = () => <footer>Footer</footer>;",
  },
  { id: "15", name: "main.py", content: "print('hello')" },
  { id: "16", name: "data.csv", content: "id,name\\n1,Alice\\n2,Bob" },
  { id: "17", name: "style.css", content: ".btn { padding: 8px; }" },
  {
    id: "18",
    name: "api.ts",
    content: "export async function fetchUsers(){ return []; }",
  },
  { id: "19", name: "about.md", content: "## About\n\nThis is a demo." },
  {
    id: "20",
    name: "test.spec.ts",
    content: "describe('sum',()=>{ it('works',()=>{}); });",
  },
];

const TabsManager = () => {
  const [openedTabs, setOpenedTabs] = useState<FileItem[]>([]);
  const [activeTabId, setActiveTabId] = useState<string | null>(null);

  const openFile = (file: FileItem) => {
    console.log(file);
    setOpenedTabs((prevState) => {
      let alreadyOpened = prevState.find((tabs) => tabs.id === file.id);
      if (alreadyOpened) {
        setActiveTabId(file.id);
        return prevState;
      }
      return [...prevState, file];
    });
    setActiveTabId(file.id);
  };

  const closeFile = (file: FileItem) => {
    setOpenedTabs((prevState) => {
      let filtered = prevState.filter((tab) => tab.id !== file.id);
      if (activeTabId === file.id && filtered.length > 0) {
        setActiveTabId(filtered[filtered.length - 1].id);
      } else if (filtered.length === 0) {
        setActiveTabId(null);
      }
      return filtered;
    });
  };

  const closeAllTabs = () => {
    setActiveTabId(null);
    setOpenedTabs([]);
  };

  return (
    <main className="tabs-manager-wrapper">
      <div className="tabs-layout">
        <aside className="tabs-sidebar">
          <h2 className="title">Tabs Manager </h2>
          <ul className="file-list-wrapper">
            {FILES.map((file) => {
              return (
                <li
                  key={file.id}
                  className="file-list-item"
                  onClick={() => openFile(file)}
                >
                  <File />
                  <span>{file.name}</span>
                </li>
              );
            })}
          </ul>
        </aside>
        <section className="tabs-content-wrapper">
          <div className="tabs-panel">
            {/* <Button icon={<ListX />} onClick={function noRefCheck() {}}>
              Close All Tabs
            </Button> */}
            <div className="tab closeall" onClick={closeAllTabs}>
              <ListX />
              Close all tabs
            </div>
            {openedTabs.map((tab) => {
              return (
                <div
                  className={`${activeTabId === tab.id ? "active" : ""} tab`}
                  onClick={() => openFile(tab)}
                >
                  <span>{tab.name}</span>
                  <span
                    onClick={(e) => {
                      e.stopPropagation();
                      closeFile(tab);
                    }}
                  >
                    <X />
                  </span>
                </div>
              );
            })}
          </div>
          <div className="tabs-content">
            {(activeTabId &&
              openedTabs.find((tab) => tab.id === activeTabId)?.content) ?? (
              <div className="emptyState">
                Select any file to view its content
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};

export default TabsManager;
