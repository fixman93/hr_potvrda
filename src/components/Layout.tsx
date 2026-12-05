import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import FloatingSidebar from "./FloatingSidebar";
import ChatWidget from "./ChatWidget";

function Layout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
      <FloatingSidebar />
      <ChatWidget />
    </>
  );
}

export default Layout;
