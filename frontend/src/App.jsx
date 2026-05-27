
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Chat from "./components/Chat";
import Home from "./components/Home";
import SignUp from "./components/SignUp";
import AuthRedirect from "./routes/AuthRedirect";
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {

  return (
<BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
       <Route
          path="/chat"
          element={
            <ProtectedRoute>
              <Chat />
            </ProtectedRoute>
          }
        />

        <Route
          path="/login"
          element={
            <AuthRedirect>
              <SignUp type="login" />
            </AuthRedirect>
          }
        />

        <Route
          path="/signup"
          element={
            <AuthRedirect>
              <SignUp />
            </AuthRedirect>
          }
        />

    </Routes>
  </BrowserRouter>

  )
}

export default App
