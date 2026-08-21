import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

function TambahBarang() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    kode_barang: "",
    nama_barang: "",
    kategori: "",
    jumlah: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("TOMBOL SIMPAN DIKLIK");

    try {
      await axios.post(
        "http://localhost:5000/api/barang",
        form
      );

      alert("Barang berhasil ditambahkan");

      navigate("/barang");
    } catch (error) {
      console.error(error);
      alert("Gagal menambahkan barang");
    }
  };

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-6">
        Tambah Barang
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow"
      >
        <div className="mb-4">
          <label>Kode Barang</label>
          <input
            type="text"
            name="kode_barang"
            value={form.kode_barang}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            required
          />
        </div>

        <div className="mb-4">
          <label>Nama Barang</label>
          <input
            type="text"
            name="nama_barang"
            value={form.nama_barang}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            required
          />
        </div>

        <div className="mb-4">
          <label>Kategori</label>
          <input
            type="text"
            name="kategori"
            value={form.kategori}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            required
          />
        </div>

        <div className="mb-4">
          <label>Jumlah</label>
          <input
            type="number"
            name="jumlah"
            value={form.jumlah}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            required
          />
        </div>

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

export default TambahBarang;