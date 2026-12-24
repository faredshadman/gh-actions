import "./App.css";
import { Counter } from "./Counter";

const title = import.meta.env.PUBLIC_APP_TITLE || "Rsbuild with React";
const commit = import.meta.env.PUBLIC_COMMIT_SHA || "local";

const App = () => {
  return (
    <div className="content">
      <h1>{title}</h1>
      <p>Start building amazing things with Rsbuild.</p>
      <Counter />
      <p>Version: {commit.slice(0, 7)}</p>
    </div>
  );
};

export default App;
