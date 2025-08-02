import { ThemeProvider } from "@/components/theme-provider";
import Counter from "./Counter";
import AppBar from "./components/app-bar";

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="app-theme">
      <AppBar />
      <Counter />
    </ThemeProvider>
  );
}

export default App;
