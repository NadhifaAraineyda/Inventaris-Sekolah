import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

function TambahPeminjaman() {
  const navigate = useNavigate();

  const [barang, setBarang] = useState([]);

  const [form, setForm] = useState({
    nama_peminjam: "",
    barang_id: "",
    tanggal_pinjam: "",
    status: "Dipinjam",
  });

  useEffect(() => {
    getBarang();

    const today = new Date().toISOString().split("T")[0];

    setForm((prev) => ({
      ...prev,
      tanggal_pinjam: today,
    }));
  }, []);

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
      await axios.post(
        "http://localhost:5000/api/peminjaman",
        form
      );

      alert("Peminjaman berhasil ditambahkan");

      navigate("/peminjaman");
    } catch (error) {
      console.error(error);

      alert("Gagal menambah peminjaman");
    }
  };

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-6">
        Tambah Peminjaman
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow"
      >
        <input
          type="text"
          name="nama_peminjam"
          placeholder="Nama Peminjam"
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
          <option value="">
            Pilih Barang
          </option>

          {barang.map((item) => (
            <option
              key={item.id}
              value={item.id}
            >
              {item.nama_barang}
            </option>
          ))}
        </select>

        <input
          type="date"
          name="tanggal_pinjam"
          value={form.tanggal_pinjam}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
        />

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
          className="bg-blue-600 text-white px-5 py-2 rounded"
        >
          Simpan
        </button>
      </form>
    </MainLayout>
  );
}

export default TambahPeminjaman;