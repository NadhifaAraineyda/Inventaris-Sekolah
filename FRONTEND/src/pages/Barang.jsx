import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import MainLayout from "../layouts/MainLayout";

function Barang() {
  const navigate = useNavigate();

  const [dataBarang, setDataBarang] = useState([]);

  useEffect(() => {
    getBarang();
  }, []);

  const getBarang = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/barang"
      );

      setDataBarang(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const hapusBarang = async (id) => {
    const konfirmasi = window.confirm(
      "Yakin ingin menghapus barang ini?"
    );

    if (!konfirmasi) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/barang/${id}`
      );
      
      alert("Barang berhasil dihapus");

      getBarang();
    } catch (error) {
      console.error(error);

      alert("Gagal menghapus barang");
    }
  };

  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          Data Barang
        </h1>

        <button
          onClick={() => navigate("/barang/tambah")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          + Tambah Barang
        </button>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 text-left">Kode</th>
              <th className="p-4 text-left">Nama Barang</th>
              <th className="p-4 text-left">Kategori</th>
              <th className="p-4 text-left">Jumlah</th>
              <th className="p-4 text-center">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {dataBarang.map((barang) => (
              <tr
                key={barang.id}
                className="border-t"
              >
                <td className="p-4">
                  {barang.kode_barang}
                </td>

                <td className="p-4">
                  {barang.nama_barang}
                </td>

                <td className="p-4">
                  {barang.kategori}
                </td>

                <td className="p-4">
                  {barang.jumlah}
                </td>

                <td className="p-4 text-center">
                  <button
                    onClick={() =>
                      navigate(
                        `/barang/edit/${barang.id}`
                      )
                    }
                    className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => hapusBarang(barang.id)}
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

export default Barang;