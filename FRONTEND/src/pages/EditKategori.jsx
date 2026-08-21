import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

function EditKategori() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    nama_kategori: "",
  });

  useEffect(() => {
    getKategoriById();
  }, []);

  const getKategoriById = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/kategori/${id}`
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
        `http://localhost:5000/api/kategori/${id}`,
        form
      );

      alert("Kategori berhasil diubah");

      navigate("/kategori");
    } catch (error) {
      console.error(error);

      alert("Gagal mengubah kategori");
    }
  };

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-6">
        Edit Kategori
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow"
      >
        <input
          type="text"
          name="nama_kategori"
          value={form.nama_kategori}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
        />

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

export default EditKategori;