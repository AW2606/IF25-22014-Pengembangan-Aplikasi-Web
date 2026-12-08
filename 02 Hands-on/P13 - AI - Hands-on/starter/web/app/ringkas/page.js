"use client";

import { useRef, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function Ringkas() {
  const [teks, setTeks] = useState("");
  const [memuat, setMemuat] = useState(false);
  const [galat, setGalat] = useState("");
  const [kategori, setKategori] = useState("");
  const [hasilEdit, setHasilEdit] = useState("");
  const kendali = useRef(null);

  async function handleRingkas(e) {
    e.preventDefault();
    kendali.current = new AbortController();
    setMemuat(true);
    setGalat("");

    try {
      const res = await fetch(`${API_URL}/ringkas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teks }),
        signal: kendali.current.signal,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(
          data.detail ||
            `Gagal meringkas pengumuman (kode ${res.status}). Silakan coba lagi.`
        );
      }

      const data = await res.json();
      setKategori(data.kategori || "lainnya");
      setHasilEdit(Array.isArray(data.poin) ? data.poin.map((p) => `- ${p}`).join("\n") : "");
    } catch (err) {
      if (err.name !== "AbortError") {
        setGalat(
          err.message === "Failed to fetch"
            ? "Tidak dapat terhubung ke server FastAPI. Pastikan server berjalan lalu coba lagi."
            : err.message || "Gagal meringkas. Silakan coba lagi."
        );
      }
    } finally {
      setMemuat(false);
    }
  }

  function handleBatal() {
    kendali.current?.abort();
  }

  return (
    <main style={{ maxWidth: 720, margin: "24px auto", padding: "0 16px", fontFamily: "sans-serif" }}>
      <h1>Ringkas pengumuman</h1>

      <form onSubmit={handleRingkas}>
        <label htmlFor="teks-pengumuman" style={{ display: "block", fontWeight: 600, marginBottom: 6 }}>
          Teks Pengumuman (50–4700 karakter)
        </label>
        <textarea
          id="teks-pengumuman"
          rows={7}
          value={teks}
          onChange={(e) => setTeks(e.target.value)}
          placeholder="Tempel teks pengumuman kampus di sini (minimal 50 karakter)..."
          style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #a1a1aa" }}
        />
        <p style={{ fontSize: "0.9rem", color: "#52525b" }}>
          Panjang teks: {teks.length} / 4700 karakter
        </p>

        <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
          <button type="submit" disabled={memuat || teks.trim().length < 50}>
            {memuat ? "Sedang meringkas..." : "Ringkas"}
          </button>
          {memuat && (
            <button type="button" onClick={handleBatal}>
              Batalkan
            </button>
          )}
        </div>
      </form>

      {memuat && (
        <p role="status" style={{ marginTop: 12 }}>
          Meringkas, biasanya 5 sampai 15 detik...
        </p>
      )}

      {galat && (
        <p role="alert" style={{ marginTop: 12, color: "#8C1515", fontWeight: 600 }}>
          {galat}
        </p>
      )}

      {hasilEdit && (
        <section style={{ marginTop: 20, padding: 14, border: "1px solid #d4d4d8", borderRadius: 8 }}>
          <p style={{ margin: "0 0 8px", fontWeight: 700, color: "#3730a3" }}>
            Dibuat AI, periksa sebelum dipakai · Kategori: {kategori}
          </p>
          <label htmlFor="hasil-ringkasan" style={{ display: "block", marginBottom: 6 }}>
            Hasil Ringkasan (dapat diedit):
          </label>
          <textarea
            id="hasil-ringkasan"
            rows={5}
            value={hasilEdit}
            onChange={(e) => setHasilEdit(e.target.value)}
            style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #a1a1aa" }}
          />
        </section>
      )}
    </main>
  );
}
