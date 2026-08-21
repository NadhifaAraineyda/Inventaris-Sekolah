import { Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Barang from "../pages/Barang";
import TambahBarang from "../pages/TambahBarang";
import EditBarang from "../pages/EditBarang";
import Ruangan from "../pages/Ruangan";
import TambahRuangan from "../pages/TambahRuangan";
import EditRuangan from "../pages/EditRuangan";
import Kategori from "../pages/Kategori";
import TambahKategori from "../pages/TambahKategori";
import EditKategori from "../pages/EditKategori";
import Peminjaman from "../pages/Peminjaman";
import TambahPeminjaman from "../pages/TambahPeminjaman";
import EditPeminjaman from "../pages/EditPeminjaman";
import Pengguna from "../pages/Pengguna";
import TambahPengguna from "../pages/TambahPengguna";
import EditPengguna from "../pages/EditPengguna";
import Laporan from "../pages/Laporan";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/barang" element={<Barang />} />
      <Route path="/barang/tambah" element={<TambahBarang />} />
      <Route path="/barang/edit/:id" element={<EditBarang />} />
      <Route path="/ruangan" element={<Ruangan />} />
      <Route path="/ruangan/tambah" element={<TambahRuangan />} />
      <Route path="/ruangan/edit/:id" element={<EditRuangan />}/>
      <Route path="/kategori" element={<Kategori />} />
      <Route path="/kategori/tambah" element={<TambahKategori />} />
      <Route path="/kategori/edit/:id" element={<EditKategori />} />
      <Route path="/peminjaman" element={<Peminjaman />}/>
      <Route path="/peminjaman/tambah" element={<TambahPeminjaman />} />
      <Route path="/peminjaman/edit/:id" element={<EditPeminjaman />} />
      <Route path="/pengguna" element={<Pengguna />} />
      <Route path="/pengguna/tambah" element={<TambahPengguna />} />
      <Route path="/pengguna/edit/:id" element={<EditPengguna />} />
      <Route path="/laporan" element={<Laporan />} />
    </Routes>
  );
}

export default AppRoutes;