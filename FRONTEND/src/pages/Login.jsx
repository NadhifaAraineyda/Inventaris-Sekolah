import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import logoMts from "../assets/images/logo-mts.png";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/login",
        form
      );

      localStorage.setItem(
        "user",
        JSON.stringify(response.data)
      );

      alert("Login berhasil");

      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Username atau password salah");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-5xl w-full grid md:grid-cols-2">

        <div className="bg-blue-50 p-10 flex flex-col justify-center">
          <div className="flex justify-center mb-6">
            <img
              src={logoMts}
              alt="Logo MTs"
              className="w-28 h-28 object-contain"
            />
          </div>

          <h1 className="text-3xl font-bold text-slate-800 text-center mb-4">
            Sistem Informasi Inventaris
          </h1>

          <h2 className="text-lg font-semibold text-center text-blue-700 mb-4">
            MTs Muhammadiyah Tawangsari
          </h2>

          <p className="text-slate-600 text-center">
            Kelola data sarana dan prasarana sekolah dengan mudah.
          </p>
        </div>

        <div className="p-10 flex flex-col justify-center">

          <form onSubmit={handleLogin}>
            <h2 className="text-3xl font-bold text-slate-800 mb-8">
              Login
            </h2>

            <label className="mb-2 text-slate-700">
              Username
            </label>

            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Masukkan username"
              className="border border-slate-300 rounded-lg p-3 mb-5 w-full"
            />

            <label className="mb-2 text-slate-700">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Masukkan password"
              className="border border-slate-300 rounded-lg p-3 mb-6 w-full"
            />

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition w-full"
            >
              Masuk
            </button>

          </form>

        </div>

      </div>
    </div>
  );
}

export default Login;