# Panduan Menjalankan Hands-on P11 (NIM 124140007)

- Nilai `A = 7` $\rightarrow$ batas bawaan `GET /matkul`: `5 + A = 12`
- Nilai `B = 3` $\rightarrow$ batas total SKS KRS P7: `20 + B = 23`

## 1. Backend FastAPI (`02 Hands-on/P11 - FastAPI - Hands-on/starter`)

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
fastapi dev main.py
```

- Endpoint beranda: `http://localhost:8000/`
- Dokumentasi Swagger UI: `http://localhost:8000/docs`

## 2. Frontend Next.js P7 (`02 Hands-on/P7 - React JS - Hands-on/starter`)

```powershell
npm install
npm run dev
```

- Halaman KRS: `http://localhost:3000`
