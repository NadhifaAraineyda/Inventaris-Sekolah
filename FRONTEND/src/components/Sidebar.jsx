import { Link } from "react-router-dom";
import {
  FaHome,
  FaBox,
  FaTags,
  FaDoorOpen,
  FaExchangeAlt,
  FaClipboardList,
  FaUsers,
} from "react-icons/fa";

function Sidebar() {
  return (
    <div className="sidebar-print-hide w-64 bg-slate-900 text-white min-h-screen p-5">
      <h2 className="text-2xl font-bold mb-8">
        INVENTARIS SEKOLAH
      </h2>

      <ul className="space-y-4">

        <li>
          <Link
            to="/dashboard"
            className="flex items-center gap-3 hover:text-blue-400"
          >
            <FaHome />
            Dashboard
          </Link>
        </li>

        <li>
          <Link
            to="/barang"
            className="flex items-center gap-3 hover:text-blue-400"
          >
            <FaBox />
            Barang
          </Link>
        </li>

        <li>
          <Link
            to="/kategori"
            className="flex items-center gap-3 hover:text-blue-400"
          >
            <FaTags />
            Kategori
          </Link>
        </li>

        <li>
          <Link
            to="/ruangan"
            className="flex items-center gap-3 hover:text-blue-400"
          >
            <FaDoorOpen />
            Ruangan
          </Link>
        </li>

        <li>
          <Link
            to="/peminjaman"
            className="flex items-center gap-3 hover:text-blue-400"
          >
            <FaExchangeAlt />
            Peminjaman
          </Link>
        </li>

        <li>
          <Link
            to="/laporan"
            className="flex items-center gap-3 hover:text-blue-400"
          >
            <FaClipboardList />
            Laporan
          </Link>
        </li>

        <li>
          <Link
            to="/pengguna"
            className="flex items-center gap-3 hover:text-blue-400"
          >
            <FaUsers />
            Pengguna
          </Link>
        </li>

      </ul>
    </div>
  );
}

export default Sidebar;