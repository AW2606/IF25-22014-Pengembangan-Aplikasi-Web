"use client";

import { useEffect, useState } from "react";
import KartuMatkul from "../components/KartuMatkul";

const API_URL = "http://localhost:8000";
const BATAS_SKS = 23; // 20 + B (NIM 124140007 -> B = 3)

export default function Beranda() {
  const [daftarMatkul, setDaftarMatkul] = useState([]);
  const [diambil, setDiambil] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [galatMuat, setGalatMuat] = useState("");
  const [pesanBatas, setPesanBatas] = useState("");

  const [kode, setKode] = useState("");
  const [nama, setNama] = useState("");
  const [sks, setSks] = useState("3");
  const [galatForm, setGalatForm] = useState("");
  const [pesanSukses, setPesanSukses] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/matkul`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        setDaftarMatkul(data);
        setMemuat(false);
      })
      .catch(() => {
        setGalatMuat("Gagal memuat daftar mata kuliah dari API FastAPI.");
        setMemuat(false);
      });
  }, []);

  const totalSks = diambil.reduce((acc, item) => acc + item.sks, 0);

  function toggleAmbil(matkul) {
    const sudah = diambil.some((m) => m.kode === matkul.kode);
    if (sudah) {
      setDiambil((prev) => prev.filter((m) => m.kode !== matkul.kode));
      setPesanBatas("");
      return;
    }
    if (totalSks + matkul.sks > BATAS_SKS) {
      setPesanBatas("Batas SKS tercapai");
      return;
    }
    setPesanBatas("");
    setDiambil((prev) => [...prev, matkul]);
  }

  async function handleTambah(e) {
    e.preventDefault();
    setGalatForm("");
    setPesanSukses("");

    const res = await fetch(`${API_URL}/matkul`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kode: kode.trim(),
        nama: nama.trim(),
        sks: Number(sks),
      }),
    });

    if (!res.ok) {
      setGalatForm("Gagal menyimpan mata kuliah. Periksa data atau API.");
      return;
    }

    const baru = await res.json();
    setDaftarMatkul((prev) => [...prev, baru]);
    setKode("");
    setNama("");
    setSks("3");
    setPesanSukses("Mata kuliah tersimpan.");
  }

  return (
    <main>
      <h1>KRS — Daftar Mata Kuliah</h1>
      <p className="ringkasan">
        Total SKS diambil: {totalSks} / {BATAS_SKS} SKS
      </p>
      {pesanBatas && <p role="alert">{pesanBatas}</p>}

      <section className="form-tambah">
        <h2>Tambah Mata Kuliah</h2>
        <form onSubmit={handleTambah} noValidate>
          <div className="kolom">
            <label htmlFor="kode">Kode Mata Kuliah</label>
            <input
              id="kode"
              value={kode}
              onChange={(e) => setKode(e.target.value)}
              placeholder="Contoh: IF25-22020"
            />
          </div>
          <div className="kolom">
            <label htmlFor="nama">Nama Mata Kuliah</label>
            <input
              id="nama"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Contoh: Jaringan Komputer"
            />
          </div>
          <div className="kolom">
            <label htmlFor="sks">SKS</label>
            <input
              id="sks"
              type="number"
              value={sks}
              onChange={(e) => setSks(e.target.value)}
            />
          </div>
          {galatForm && <p role="alert">{galatForm}</p>}
          {pesanSukses && <p className="sukses">{pesanSukses}</p>}
          <button type="submit">Simpan Mata Kuliah</button>
        </form>
      </section>

      {memuat && <p>Memuat mata kuliah...</p>}
      {galatMuat && <p role="alert">{galatMuat}</p>}
      {!memuat &&
        !galatMuat &&
        daftarMatkul.map((m) => {
          const sudah = diambil.some((item) => item.kode === m.kode);
          const melebihi = !sudah && totalSks + m.sks > BATAS_SKS;
          return (
            <KartuMatkul
              key={m.kode}
              kode={m.kode}
              nama={m.nama}
              sks={m.sks}
              sudahDiambil={sudah}
              disabled={melebihi}
              onToggle={() => toggleAmbil(m)}
            />
          );
        })}
    </main>
  );
}
