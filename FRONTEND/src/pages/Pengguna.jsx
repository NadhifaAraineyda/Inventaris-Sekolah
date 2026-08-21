import { useEffect, useState } from "react";
import axios from "axios";
import MainLayout from "../layouts/MainLayout";
import { useNavigate } from "react-router-dom";

function Pengguna() {
  const [dataPengguna, setDataPengguna] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getPengguna();
  }, []);

  const getPengguna = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/pengguna"
      );

      setDataPengguna(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const hapusPengguna = async (id) => {
    if (!window.confirm("Yakin hapus pengguna?")) {
        return;
    }

    try {
        await axios.delete(
            `http://localhost:5000/api/pengguna/${id}`
         );

        getPengguna();
      } catch (error) {
        console.error(error);
    }
  };

  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          Data Pengguna
        </h1>

        <button
          onClick={() => navigate("/pengguna/tambah")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          + Tambah Pengguna
        </button>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 text-left">ID</th>
              <th className="p-4 text-left">Nama</th>
              <th className="p-4 text-left">Username</th>
              <th className="p-4 text-left">Role</th>
              <th className="p-4 text-center">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {dataPengguna.map((pengguna) => (
              <tr
                key={pengguna.id}
                className="border-t"
              >
                <td className="p-4">
                  {pengguna.id}
                </td>

                <td className="p-4">
                  {pengguna.nama}
                </td>

                <td className="p-4">
                  {pengguna.username}
                </td>

                <td className="p-4">
                  {pengguna.role}
                </td>

                <td className="p-4 text-center">
                  <button
                    onClick={() =>
                        navigate(`/pengguna/edit/${pengguna.id}`)
                    }
                    className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => hapusPengguna(pengguna.id)}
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

export default Pengguna;