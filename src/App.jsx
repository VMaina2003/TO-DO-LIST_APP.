import { BrowserRouter as Router, Route, Routes } from "react-router-dom"
import Layout from "./components/Layout"
import { TodoProvider } from "./context/TodoContext"
import HomePage from "./pages/HomePage"
import Signup from "./Auth/Signup"
import Login from "./Auth/Login"


function App() {

  return (
    <Router>
      <TodoProvider>
        <Layout>
          <Routes>
            <Route path='/' element={<Signup />} />
            <Route path='login' element={<Login />} />
            <Route path='signup' element={<Signup />} />
            <Route path='Homepage' element={<HomePage />} />
          </Routes>
        </Layout>
      </TodoProvider>
    </Router>
  )
}

export default App
