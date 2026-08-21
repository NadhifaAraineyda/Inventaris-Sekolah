import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

function EditPeminjaman() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [barang, setBarang] = useState([]);

  const [form, setForm] = useState({
    nama_peminjam: "",
    barang_id: "",
    tanggal_pinjam: "",
    tanggal_kembali: "",
    status: "",
  });

  useEffect(() => {
    getPeminjaman();
    getBarang();
  }, []);

  const getPeminjaman = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/peminjaman/${id}`
      );

      setForm(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const getBarang = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/barang"
      );

      setBarang(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:5000/api/peminjaman/${id}`,
        form
      );

      alert("Peminjaman berhasil diubah");

      navigate("/peminjaman");
    } catch (error) {
      console.error(error);

      alert("Gagal mengubah peminjaman");
    }
  };

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-6">
        Edit Peminjaman
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow"
      >
        <input
          type="text"
          name="nama_peminjam"
          value={form.nama_peminjam}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
        />

        <select
          name="barang_id"
          value={form.barang_id}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
        >
          {barang.map((item) => (
            <option
              key={item.id}
              value={item.id}
            >
              {item.nama_barang}
            </option>
          ))}
        </select>

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
        >
          <option value="Dipinjam">
            Dipinjam
          </option>

          <option value="Dikembalikan">
            Dikembalikan
          </option>
        </select>

        <button
          type="submit"
          className="bg-yellow-500 text-white px-5 py-2 rounded"
        >
          Update
        </button>
      </form>
    </MainLayout>
  );
}

export default EditPeminjaman;