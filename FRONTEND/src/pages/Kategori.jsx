import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

function Kategori() {
  const [dataKategori, setDataKategori] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getKategori();
  }, []);

  const getKategori = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/kategori"
      );

      setDataKategori(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const hapusKategori = async (id) => {
    const konfirmasi = window.confirm(
        "Yakin ingin menghapus kategori?"
    );

    if (!konfirmasi) return;

    try {
        await axios.delete(
            `http://localhost:5000/api/kategori/${id}`
        );

        alert("Kategori berhasil dihapus");

        getKategori();
    } catch (error) {
        console.error(error);

        alert("Gagal menghapus kategori");
    }
};

  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          Data Kategori
        </h1>

        <button
          onClick={() => navigate("/kategori/tambah")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          + Tambah Kategori
        </button>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 text-left">ID</th>
              <th className="p-4 text-left">
                Nama Kategori
              </th>
              <th className="p-4 text-center">
                Aksi
              </th>
            </tr>
          </thead>

          <tbody>
            {dataKategori.map((kategori) => (
              <tr
                key={kategori.id}
                className="border-t"
              >
                <td className="p-4">
                  {kategori.id}
                </td>

                <td className="p-4">
                  {kategori.nama_kategori}
                </td>

                <td className="p-4 text-center">
                  <button
                    onClick={() =>
                        navigate(`/kategori/edit/${kategori.id}`)
                    }
                    className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => hapusKategori(kategori.id)}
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

export default Kategori;