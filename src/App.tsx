import { Route, Routes } from "react-router";
import { HomePage } from "./pages/HomePage";

export const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<HomePage />}/>
      </Routes>
    </div>
  );
};
