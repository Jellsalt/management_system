import { RouterProvider } from "react-router-dom";
import router from "./router";
import "@ant-design/v5-patch-for-react-19";
function App() {
  return (
    <div className="App">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
