import { useEffect, useState } from "react";
import axios from "axios";
import MainLayout from "../layouts/MainLayout";

function Laporan() {
  const [barang, setBarang] = useState([]);
  const [peminjaman, setPeminjaman] = useState([]);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      const barangRes = await axios.get(
        "http://localhost:5000/api/barang"
      );

      const pinjamRes = await axios.get(
        "http://localhost:5000/api/peminjaman"
      );

      setBarang(barangRes.data);
      setPeminjaman(pinjamRes.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <MainLayout>
    <div className="mb-6 print:hidden">
      <button
        onClick={() => window.print()}
        className="mb-6 bg-green-600 text-white px-4 py-2 rounded-lg"
      >
        Cetak Laporan
      </button>
    </div>

    <div className="print-area">

      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold">
          MTs Muhammadiyah Tawangsari
        </h2>

        <p>
          Laporan Inventaris Sarana dan Prasarana
        </p>

        <hr className="mt-3 border-2 border-black" />
      </div>

      <h1 className="text-3xl font-bold mb-6">
        Laporan Inventaris
      </h1>

      {/* Statistik */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-lg font-semibold">
            Total Barang
          </h3>

          <p className="text-3xl font-bold text-blue-600">
            {
              barang.reduce(
                (total, item) =>
                  total + Number(item.jumlah),
                0
              )
            }
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-lg font-semibold">
            Total Peminjaman
          </h3>

          <p className="text-3xl font-bold text-green-600">
            {peminjaman.length}
          </p>
        </div>
      </div>

      {/* Data Barang */}
      <div className="bg-white rounded-xl shadow p-5 mb-8">
        <h2 className="text-xl font-bold mb-4">
          Data Barang
        </h2>

        <table className="w-full">
          <thead>
            <tr className="bg-slate-100">
              <th className="p-3 text-left">Kode</th>
              <th className="p-3 text-left">Nama Barang</th>
              <th className="p-3 text-left">Kategori</th>
              <th className="p-3 text-left">Jumlah</th>
            </tr>
          </thead>

          <tbody>
            {barang.map((item) => (
              <tr key={item.id} className="border-t">
                <td className="p-3">
                  {item.kode_barang}
                </td>

                <td className="p-3">
                  {item.nama_barang}
                </td>

                <td className="p-3">
                  {item.kategori}
                </td>

                <td className="p-3">
                  {item.jumlah}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Data Peminjaman */}
      <div className="bg-white rounded-xl shadow p-5">
        <h2 className="text-xl font-bold mb-4">
          Data Peminjaman
        </h2>

        <table className="w-full">
          <thead>
            <tr className="bg-slate-100">
              <th className="p-3 text-left">Peminjam</th>
              <th className="p-3 text-left">Barang</th>
              <th className="p-3 text-left">Tanggal Pinjam</th>
              <th className="p-3 text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {peminjaman.map((item) => (
              <tr key={item.id} className="border-t">
                <td className="p-3">
                  {item.nama_peminjam}
                </td>

                <td className="p-3">
                  {item.nama_barang}
                </td>

                <td className="p-3">
                  {new Date(
                    item.tanggal_pinjam
                  ).toLocaleDateString("id-ID")}
                </td>

                <td className="p-3">
                  {item.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    </MainLayout>
  );
}

export default Laporan;