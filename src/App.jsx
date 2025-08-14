import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Login from "./Login.jsx";
import { Loggedin } from "./components/Loggedin.jsx";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/loggedin" element={<Loggedin />} />
      </Routes>
    </Router>
  )
}

export default App;
