import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

function EditPengguna() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nama: "",
    username: "",
    password: "",
    role: "",
  });

  useEffect(() => {
    getPenggunaById();
  }, []);

  const getPenggunaById = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/pengguna/${id}`
      );

      setForm(response.data);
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
        `http://localhost:5000/api/pengguna/${id}`,
        form
      );

      alert("Pengguna berhasil diubah");

      navigate("/pengguna");
    } catch (error) {
      console.error(error);

      alert("Gagal mengubah pengguna");
    }
  };

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-6">
        Edit Pengguna
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow"
      >
        <input
          type="text"
          name="nama"
          value={form.nama}
          onChange={handleChange}
          placeholder="Nama"
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="text"
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="Username"
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="text"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Password"
          className="w-full border p-3 rounded mb-4"
        />

        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
        >
          <option value="">Pilih Role</option>
          <option value="admin">Admin</option>
          <option value="petugas">Petugas</option>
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

export default EditPengguna;