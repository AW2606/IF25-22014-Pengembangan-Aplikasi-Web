-- 1. Tambahkan diri sendiri ke tabel mahasiswa (NIM 124140007)
INSERT INTO mahasiswa (nim, nama)
VALUES ('124140007', 'Adhitya Warman')
ON CONFLICT (nim) DO NOTHING;

-- 2. Ambil tiga mata kuliah semester 3 lewat INSERT ke tabel krs
INSERT INTO krs (mahasiswa_id, matkul_id, semester)
SELECT m.id, mk.id, 3
FROM mahasiswa m
JOIN matkul mk ON mk.kode IN ('IF25-22014', 'IF25-22017', 'IF25-21012')
WHERE m.nim = '124140007'
ON CONFLICT DO NOTHING;

-- 3. Query KRS lengkap semester 3 dengan JOIN tiga tabel
SELECT m.nim, m.nama AS mahasiswa, mk.kode, mk.nama AS mata_kuliah, mk.sks, k.semester
FROM krs k
JOIN mahasiswa m ON m.id = k.mahasiswa_id
JOIN matkul mk ON mk.id = k.matkul_id
WHERE k.semester = 3
ORDER BY m.nama, mk.kode;

-- 4. Query total SKS per mahasiswa yang di atas 6 dengan GROUP BY dan HAVING
SELECT m.nim, m.nama, SUM(mk.sks) AS total_sks
FROM krs k
JOIN mahasiswa m ON m.id = k.mahasiswa_id
JOIN matkul mk ON mk.id = k.matkul_id
GROUP BY m.id, m.nim, m.nama
HAVING SUM(mk.sks) > 6
ORDER BY total_sks DESC, m.nama;
