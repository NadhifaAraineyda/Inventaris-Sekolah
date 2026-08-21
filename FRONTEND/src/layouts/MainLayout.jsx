import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function MainLayout({ children }) {
  return (
    <div className="flex">

      <div className="print:hidden">
        <Sidebar />
      </div>

      <div className="flex-1">

        <div className="print:hidden">
          <Navbar />
        </div>

        <div className="p-5">
          {children}
        </div>

      </div>

    </div>
  );
}

export default MainLayout;