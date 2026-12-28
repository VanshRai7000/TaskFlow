import { Header } from "./components/Header";
import { TaskBoard } from "./components/TaskBoard";
import { useWindowWidth } from "./hooks/useWindowWidth";

function App() {
  const width = useWindowWidth();
  const isMobile = width < 640;

  return (
    <div className={`app-shell ${isMobile ? "mobile" : "desktop"}`}>
      <Header />

      <main className="page-content">
        <TaskBoard />
      </main>
    </div>
  );
}

export default App;
