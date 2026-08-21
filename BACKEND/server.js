const express = require("express");
const cors = require("cors");
const pool = require("./src/config/database");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend Inventaris MTS Berjalan");
});

// ======================
// AMBIL SEMUA BARANG
// ======================
app.get("/api/barang", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM barang ORDER BY id ASC"
    );

    res.json(result.rows);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal mengambil data barang",
    });
  }
});

// ======================
// AMBIL 1 BARANG BERDASARKAN ID
// ======================
app.get("/api/barang/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM barang WHERE id = $1",
      [id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal mengambil data barang",
    });
  }
});

// ======================
// TAMBAH BARANG
// ======================
app.post("/api/barang", async (req, res) => {
  try {
    const {
      kode_barang,
      nama_barang,
      kategori,
      jumlah,
    } = req.body;

    const result = await pool.query(
      `INSERT INTO barang
      (kode_barang, nama_barang, kategori, jumlah)
      VALUES ($1, $2, $3, $4)
      RETURNING *`,
      [
        kode_barang,
        nama_barang,
        kategori,
        jumlah,
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal menambah barang",
    });
  }
});

// ======================
// EDIT BARANG
// ======================
app.put("/api/barang/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const {
      kode_barang,
      nama_barang,
      kategori,
      jumlah,
    } = req.body;

    const result = await pool.query(
      `UPDATE barang
       SET kode_barang = $1,
           nama_barang = $2,
           kategori = $3,
           jumlah = $4
       WHERE id = $5
       RETURNING *`,
      [
        kode_barang,
        nama_barang,
        kategori,
        jumlah,
        id,
      ]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal mengubah barang",
    });
  }
});

// ======================
// HAPUS BARANG
// ======================
app.delete("/api/barang/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM barang WHERE id = $1",
      [id]
    );

    res.json({
      message: "Barang berhasil dihapus",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal menghapus barang",
    });
  }
});

// ======================
// AMBIL SEMUA RUANGAN
// ======================
app.get("/api/ruangan", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM ruangan ORDER BY id ASC"
    );

    res.json(result.rows);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal mengambil data ruangan",
    });
  }
});

// ======================
// AMBIL 1 RUANGAN
// ======================
app.get("/api/ruangan/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM ruangan WHERE id = $1",
      [id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal mengambil data ruangan",
    });
  }
});

// ======================
// TAMBAH RUANGAN
// ======================
app.post("/api/ruangan", async (req, res) => {
  try {
    const { nama_ruangan, lokasi } = req.body;

    const result = await pool.query(
      `INSERT INTO ruangan
      (nama_ruangan, lokasi)
      VALUES ($1, $2)
      RETURNING *`,
      [nama_ruangan, lokasi]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal menambah ruangan",
    });
  }
});

// ======================
// EDIT RUANGAN
// ======================
app.put("/api/ruangan/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nama_ruangan, lokasi } = req.body;

    const result = await pool.query(
      `UPDATE ruangan
       SET nama_ruangan = $1,
           lokasi = $2
       WHERE id = $3
       RETURNING *`,
      [nama_ruangan, lokasi, id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal mengubah ruangan",
    });
  }
});

// ======================
// HAPUS RUANGAN
// ======================
app.delete("/api/ruangan/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM ruangan WHERE id = $1",
      [id]
    );

    res.json({
      message: "Ruangan berhasil dihapus",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal menghapus ruangan",
    });
  }
});

// ======================
// AMBIL SEMUA KATEGORI
// ======================
app.get("/api/kategori", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM kategori ORDER BY id ASC"
    );

    res.json(result.rows);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal mengambil kategori",
    });
  }
});

// ======================
// AMBIL 1 KATEGORI
// ======================
app.get("/api/kategori/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM kategori WHERE id = $1",
      [id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal mengambil kategori",
    });
  }
});

// ======================
// TAMBAH KATEGORI
// ======================
app.post("/api/kategori", async (req, res) => {
  try {
    const { nama_kategori } = req.body;

    const result = await pool.query(
      `INSERT INTO kategori
      (nama_kategori)
      VALUES ($1)
      RETURNING *`,
      [nama_kategori]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal menambah kategori",
    });
  }
});

// ======================
// EDIT KATEGORI
// ======================
app.put("/api/kategori/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nama_kategori } = req.body;

    const result = await pool.query(
      `UPDATE kategori
       SET nama_kategori = $1
       WHERE id = $2
       RETURNING *`,
      [
        nama_kategori,
        id,
      ]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal mengubah kategori",
    });
  }
});

// ======================
// HAPUS KATEGORI
// ======================
app.delete("/api/kategori/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM kategori WHERE id = $1",
      [id]
    );

    res.json({
      message: "Kategori berhasil dihapus",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal menghapus kategori",
    });
  }
});

// ======================
// AMBIL SEMUA PEMINJAMAN
// ======================
app.get("/api/peminjaman", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        peminjaman.*,
        barang.nama_barang
      FROM peminjaman
      JOIN barang
      ON peminjaman.barang_id = barang.id
      ORDER BY peminjaman.id ASC
    `);

    res.json(result.rows);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal mengambil data peminjaman",
    });
  }
});

// ======================
// AMBIL 1 PEMINJAMAN
// ======================
app.get("/api/peminjaman/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM peminjaman WHERE id = $1",
      [id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal mengambil peminjaman",
    });
  }
});

// ======================
// TAMBAH PEMINJAMAN
// ======================
app.post("/api/peminjaman", async (req, res) => {
  try {
    const {
      nama_peminjam,
      barang_id,
      tanggal_pinjam,
      tanggal_kembali,
      status,
    } = req.body;

    const result = await pool.query(
      `INSERT INTO peminjaman
      (
        nama_peminjam,
        barang_id,
        tanggal_pinjam,
        tanggal_kembali,
        status
      )
      VALUES ($1,$2,$3,$4,$5)
      RETURNING *`,
      [
        nama_peminjam,
        barang_id,
        tanggal_pinjam,
        tanggal_kembali,
        status,
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal menambah peminjaman",
    });
  }
});

// ======================
// EDIT PEMINJAMAN
// ======================
app.put("/api/peminjaman/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const {
      nama_peminjam,
      barang_id,
      tanggal_pinjam,
      tanggal_kembali,
      status,
    } = req.body;

    const result = await pool.query(
      `UPDATE peminjaman
       SET nama_peminjam = $1,
           barang_id = $2,
           tanggal_pinjam = $3,
           tanggal_kembali = $4,
           status = $5
       WHERE id = $6
       RETURNING *`,
      [
        nama_peminjam,
        barang_id,
        tanggal_pinjam,
        tanggal_kembali,
        status,
        id,
      ]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal mengubah peminjaman",
    });
  }
});

// ======================
// HAPUS PEMINJAMAN
// ======================
app.delete("/api/peminjaman/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM peminjaman WHERE id = $1",
      [id]
    );

    res.json({
      message: "Peminjaman berhasil dihapus",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal menghapus peminjaman",
    });
  }
});

// ======================
// AMBIL SEMUA PENGGUNA
// ======================
app.get("/api/pengguna", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM pengguna ORDER BY id ASC"
    );

    res.json(result.rows);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal mengambil pengguna",
    });
  }
});

// ======================
// AMBIL 1 PENGGUNA
// ======================
app.get("/api/pengguna/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM pengguna WHERE id = $1",
      [id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal mengambil pengguna",
    });
  }
});

// ======================
// TAMBAH PENGGUNA
// ======================
app.post("/api/pengguna", async (req, res) => {
  try {
    const {
      nama,
      username,
      password,
      role,
    } = req.body;

    const result = await pool.query(
      `INSERT INTO pengguna
      (nama, username, password, role)
      VALUES ($1, $2, $3, $4)
      RETURNING *`,
      [
        nama,
        username,
        password,
        role,
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal menambah pengguna",
    });
  }
});

// ======================
// EDIT PENGGUNA
// ======================
app.put("/api/pengguna/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const {
      nama,
      username,
      password,
      role,
    } = req.body;

    const result = await pool.query(
      `UPDATE pengguna
       SET nama = $1,
           username = $2,
           password = $3,
           role = $4
       WHERE id = $5
       RETURNING *`,
      [
        nama,
        username,
        password,
        role,
        id,
      ]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal mengubah pengguna",
    });
  }
});

// ======================
// HAPUS PENGGUNA
// ======================
app.delete("/api/pengguna/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM pengguna WHERE id = $1",
      [id]
    );

    res.json({
      message: "Pengguna berhasil dihapus",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal menghapus pengguna",
    });
  }
});

// ======================
// LOGIN
// ======================
app.post("/api/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const result = await pool.query(
      `SELECT * FROM pengguna
       WHERE username = $1
       AND password = $2`,
      [username, password]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        message: "Username atau password salah",
      });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Login gagal",
    });
  }
});

// ======================
// DASHBOARD
// ======================
app.get("/api/dashboard", async (req, res) => {
  try {
    const totalBarang = await pool.query(
      "SELECT COALESCE(SUM(jumlah),0) AS total FROM barang"
    );

    const totalRuangan = await pool.query(
      "SELECT COUNT(*) AS total FROM ruangan"
    );

    const totalPeminjaman = await pool.query(
      "SELECT COUNT(*) AS total FROM peminjaman"
    );

    const totalPengguna = await pool.query(
      "SELECT COUNT(*) AS total FROM pengguna"
    );

    res.json({
      totalBarang: totalBarang.rows[0].total,
      totalRuangan: totalRuangan.rows[0].total,
      totalPeminjaman: totalPeminjaman.rows[0].total,
      totalPengguna: totalPengguna.rows[0].total,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal mengambil data dashboard",
    });
  }
});

// ======================
// GRAFIK DASHBOARD
// ======================
app.get("/api/grafik-barang", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        TO_CHAR(tanggal_masuk, 'Mon') AS bulan,
        SUM(jumlah) AS barang
      FROM barang
      GROUP BY TO_CHAR(tanggal_masuk, 'Mon')
      ORDER BY MIN(tanggal_masuk)
    `);

    res.json(result.rows);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal mengambil data grafik",
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});