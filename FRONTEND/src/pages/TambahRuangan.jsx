import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

function TambahRuangan() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nama_ruangan: "",
    lokasi: "",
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
        "http://localhost:5000/api/ruangan",
        form
      );

      alert("Ruangan berhasil ditambahkan");

      navigate("/ruangan");
    } catch (error) {
      console.error(error);

      alert("Gagal menambah ruangan");
    }
  };

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-6">
        Tambah Ruangan
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow"
      >
        <input
          type="text"
          name="nama_ruangan"
          placeholder="Nama Ruangan"
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="text"
          name="lokasi"
          placeholder="Lokasi"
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

export default TambahRuangan;