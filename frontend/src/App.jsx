import DefaultLayout from "@components/DefaultLayout/DefaultLayout";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import routers from "./routers/Routers";
import LayoutProvider from "./context/LayoutProvider";

function App() {
  return (
    <LayoutProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<DefaultLayout />}>
            {routers.map((i, index) => {
              const Component = i.element;
              return (
                <Route key={index} path={i.path} element={<Component />} />
              );
            })}
          </Route>
        </Routes>
      </BrowserRouter>
    </LayoutProvider>
  );
}

export default App;
