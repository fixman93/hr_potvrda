import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import VerifyPage from "./pages/VerifyPage";
import NewCertificatePage from "./pages/NewCertificatePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<VerifyPage />} />
          <Route path="/nova-potvrda" element={<NewCertificatePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
