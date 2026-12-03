import "./App.css";
import ThemeRoutes from "./routes";
import { useAppSelector } from "./store";
import ThemeCustomization from "./themes";

function App() {
  const themeConfig = useAppSelector((state) => state.themeConfig);
  return (
    <ThemeCustomization themeConfig={themeConfig}>
      <ThemeRoutes />
    </ThemeCustomization>
  );
}

export default App;
