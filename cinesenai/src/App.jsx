import { NavBar } from "./components/Navbar";
import { BrowserRouter , Routes , Route} from "react-router-dom";
import { Rodape } from "./components/Rodape";
import { Home } from "./pages/Home";
import { DetalheFilme } from "./pages/DetalheFilme";
import { Login } from "./pages/Login";
import { Sessoes } from "./pages/Sessoes";
import { AuthProvider } from "./context/AuthContext";
//import { Teste } from "./components/Teste";

function App() {
  return (
    <BrowserRouter>
   <AuthProvider> 
      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sessoes" element={<Sessoes />} />
        <Route path="/login" element={<Login />} />
        <Route path="/filmes/:id" element={<DetalheFilme />} />
        <Route path="*" element={<Home />} />
        <Route path="/sessoes" element={<Sessoes />} />
      </Routes>

      <Rodape />
   </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
