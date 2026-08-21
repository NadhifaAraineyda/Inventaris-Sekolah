import { useEffect, useState } from "react";
import axios from "axios";
import MainLayout from "../layouts/MainLayout";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

function Dashboard() {
  const [totalBarang, setTotalBarang] = useState(0);
  const [totalRuangan, setTotalRuangan] = useState(0);
  const [totalPeminjaman, setTotalPeminjaman] = useState(0);
  const [totalPengguna, setTotalPengguna] = useState(0);
  const [data, setData] = useState([]);

  useEffect(() => {
    getDashboard();
    getGrafikBarang();
  }, []);

  const getDashboard = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/dashboard"
      );

      setTotalBarang(response.data.totalBarang);
      setTotalRuangan(response.data.totalRuangan);
      setTotalPeminjaman(response.data.totalPeminjaman);
      setTotalPengguna(response.data.totalPengguna); 
    } catch (error) {
      console.error(error);
    }
  };

  const getGrafikBarang = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/grafik-barang"
      );

      setData(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <MainLayout>
      <h1 className="text-4xl font-bold mb-6">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Total Barang</p>
          <h2 className="text-4xl font-bold">
            {totalBarang}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Total Ruangan</p>
          <h2 className="text-4xl font-bold">
            {totalRuangan}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Peminjaman</p>
          <h2 className="text-4xl font-bold">
            {totalPeminjaman}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Pengguna</p>
          <h2 className="text-4xl font-bold">
            {totalPengguna}
          </h2>
        </div>

      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-4">
          Statistik Inventaris
        </h2>

        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer>
            <BarChart data={data}>
              <XAxis dataKey="bulan" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="barang" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </MainLayout>
  );
}

export default Dashboard;