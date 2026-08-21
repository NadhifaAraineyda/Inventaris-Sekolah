import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

function EditRuangan() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    nama_ruangan: "",
    lokasi: "",
  });

  useEffect(() => {
    getRuangan();
  }, []);

  const getRuangan = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/ruangan/${id}`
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
        `http://localhost:5000/api/ruangan/${id}`,
        form
      );

      alert("Ruangan berhasil diubah");

      navigate("/ruangan");
    } catch (error) {
      console.error(error);

      alert("Gagal mengubah ruangan");
    }
  };

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-6">
        Edit Ruangan
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow"
      >
        <input
          type="text"
          name="nama_ruangan"
          value={form.nama_ruangan}
          onChange={handleChange}
          placeholder="Nama Ruangan"
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="text"
          name="lokasi"
          value={form.lokasi}
          onChange={handleChange}
          placeholder="Lokasi"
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

export default EditRuangan;