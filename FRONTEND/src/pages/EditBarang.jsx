import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

function EditBarang() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    kode_barang: "",
    nama_barang: "",
    kategori: "",
    jumlah: "",
  });

  useEffect(() => {
    getBarangById();
  }, []);

  const getBarangById = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/barang/${id}`
      );

      setForm({
        kode_barang: response.data.kode_barang,
        nama_barang: response.data.nama_barang,
        kategori: response.data.kategori,
        jumlah: response.data.jumlah,
      });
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
        `http://localhost:5000/api/barang/${id}`,
        form
      );

      alert("Barang berhasil diubah");

      navigate("/barang");
    } catch (error) {
      console.error(error);
      alert("Gagal mengubah barang");
    }
  };

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-6">
        Edit Barang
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
          />
        </div>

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

export default EditBarang;