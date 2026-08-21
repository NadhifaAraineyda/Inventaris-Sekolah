import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

function TambahPengguna() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nama: "",
    username: "",
    password: "",
    role: "petugas",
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
        "http://localhost:5000/api/pengguna",
        form
      );

      alert("Pengguna berhasil ditambahkan");
      navigate("/pengguna");
    } catch (error) {
      console.error(error);
      alert("Gagal menambah pengguna");
    }
  };

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-6">
        Tambah Pengguna
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow"
      >
        <input
          type="text"
          name="nama"
          placeholder="Nama"
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="text"
          name="username"
          placeholder="Username"
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
        />

        <select
          name="role"
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
        >
          <option value="admin">Admin</option>
          <option value="petugas">Petugas</option>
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

export default TambahPengguna;