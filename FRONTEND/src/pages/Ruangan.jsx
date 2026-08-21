import { useEffect, useState } from "react";
import axios from "axios";
import MainLayout from "../layouts/MainLayout";
import { useNavigate } from "react-router-dom";

function Ruangan() {
  const [dataRuangan, setDataRuangan] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getRuangan();
  }, []);

  const getRuangan = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/ruangan"
      );

      setDataRuangan(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const hapusRuangan = async (id) => {
    const konfirmasi = window.confirm(
        "Yakin ingin menghapus ruangan?"
    );

    if (!konfirmasi) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/ruangan/${id}`
      );

      alert("Ruangan berhasil dihapus");

      getRuangan();
    } catch (error) {
      console.error(error);

      alert("Gagal menghapus ruangan");
    }
};

  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
            Data Ruangan
        </h1>

        <button
            onClick={() => navigate("/ruangan/tambah")}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
            + Tambah Ruangan
        </button>
    </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 text-left">ID</th>
              <th className="p-4 text-left">Nama Ruangan</th>
              <th className="p-4 text-left">Lokasi</th>
              <th className="p-4 text-center">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {dataRuangan.map((ruangan) => (
              <tr
                key={ruangan.id}
                className="border-t"
              >
                <td className="p-4">
                  {ruangan.id}
                </td>

                <td className="p-4">
                  {ruangan.nama_ruangan}
                </td>

                <td className="p-4">
                  {ruangan.lokasi}
                </td>

                <td className="p-4 text-center">
                  <button
                    onClick={() =>
                      navigate(`/ruangan/edit/${ruangan.id}`)
                    }
                    className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => hapusRuangan(ruangan.id)}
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

export default Ruangan;