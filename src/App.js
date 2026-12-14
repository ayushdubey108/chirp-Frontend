import './App.css';
import { Route, Routes } from "react-router-dom";

import HomePage from "./Components/HomePage/HomePage";
import Authentication from "./Components/Authentication/Authentication";

function App() {
  return (
      <div className="">
        <Routes>
          {/*<Route*/}
          {/*    path="/"*/}
          {/*    element={<h1>Welcome to Chirp Social!</h1>}*/}
          {/*/>*/}
          <Route path="/" element={<HomePage />} /> /*agr login hai to sidhe hompage pr jao else authent page pr jao*/
          <Route path="/login" element={<Authentication />} />
        </Routes>
      </div>
  );
}

export default App;