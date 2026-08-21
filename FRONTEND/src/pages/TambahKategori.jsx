import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

function TambahKategori() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nama_kategori: "",
  });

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
        "http://localhost:5000/api/kategori",
        form
      );

      alert("Kategori berhasil ditambahkan");

      navigate("/kategori");
    } catch (error) {
      console.error(error);

      alert("Gagal menambah kategori");
    }
  };

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-6">
        Tambah Kategori
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow"
      >
        <input
          type="text"
          name="nama_kategori"
          placeholder="Nama Kategori"
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
        />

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

export default TambahKategori;