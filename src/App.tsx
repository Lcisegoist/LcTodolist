import "./App.css";
import Formpage from "./pages/Formpage";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import Listpage from "./pages/Listpage";
import { store } from "./store";
import { Provider } from "react-redux";
import { Tabs, ConfigProvider, theme, Switch } from "antd";
import { TodoProvider } from "@/store/TodoProvider";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react";
const Navibar = () => {
  const navigate = useNavigate();
  const items = [
    {
      key: "/",
      label: "todo list",
    },
    {
      key: "/form",
      label: "form page",
    },
  ];

  return (
    <>
      <Tabs
        activeKey={location.pathname}
        onChange={(key) => navigate(key as string)}
        items={items}
        className="mb-5"
      />
    </>
  );
};

const AppContent = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("theme") === "dark";
  });
  useEffect(() => {
    const html = document.documentElement;
    if (isDarkMode) {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
    if (typeof window !== "undefined") {
      localStorage.setItem("theme", isDarkMode ? "dark" : "light");
    }
  }, [isDarkMode]);
  const { defaultAlgorithm, darkAlgorithm } = theme;
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };
  return (
    <ConfigProvider
      theme={{ algorithm: isDarkMode ? darkAlgorithm : defaultAlgorithm }}
    >
      <div className="container">
        <Navibar />
        <Switch
          checked={isDarkMode}
          onChange={toggleTheme}
          checkedChildren={<Moon className="w-5 h-5" />}
          unCheckedChildren={<Sun className="w-5 h-5" />}
        />
        <Routes>
          <Route path="/form" element={<Formpage />} />
          <Route path="/" element={<Listpage />} />
        </Routes>
      </div>
    </ConfigProvider>
  );
};

function App() {
  return (
    <>
      <BrowserRouter>
        <Provider store={store}>
          <TodoProvider>
            <div className="content">
              <AppContent />
            </div>
          </TodoProvider>
        </Provider>
      </BrowserRouter>
    </>
  );
}

export default App;
