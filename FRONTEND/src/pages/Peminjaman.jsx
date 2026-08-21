import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

function Peminjaman() {
  const [dataPeminjaman, setDataPeminjaman] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getPeminjaman();
  }, []);

  const getPeminjaman = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/peminjaman"
      );

      setDataPeminjaman(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const hapusPeminjaman = async (id) => {
    const konfirmasi = window.confirm(
        "Yakin ingin menghapus data ini?"
    );
    
    if (!konfirmasi) return;

    try {
        await axios.delete(
            `http://localhost:5000/api/peminjaman/${id}`
        );

        alert("Peminjaman berhasil dihapus");

        getPeminjaman();
      } catch (error) { 
        console.error(error);

        alert("Gagal menghapus peminjaman");
      }
  };

  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          Data Peminjaman
        </h1>

        <button
          onClick={() => navigate("/peminjaman/tambah")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          + Tambah Peminjaman
        </button>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 text-left">ID</th>
              <th className="p-4 text-left">Peminjam</th>
              <th className="p-4 text-left">Barang</th>
              <th className="p-4 text-left">Tanggal Pinjam</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-center">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {dataPeminjaman.map((pinjam) => (
              <tr
                key={pinjam.id}
                className="border-t"
              >
                <td className="p-4">
                  {pinjam.id}
                </td>

                <td className="p-4">
                  {pinjam.nama_peminjam}
                </td>

                <td className="p-4">
                  {pinjam.nama_barang}
                </td>

                <td className="p-4">
                  {new Date(
                    pinjam.tanggal_pinjam
                  ).toLocaleDateString()}
                </td>

                <td className="p-4">
                  {pinjam.status}
                </td>

                <td className="p-4 text-center">
                  <button
                    onClick={() =>
                       navigate(`/peminjaman/edit/${pinjam.id}`) 
                    }
                    className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                        hapusPeminjaman(pinjam.id) 
                    }
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </MainLayout>
  );
}

export default Peminjaman;