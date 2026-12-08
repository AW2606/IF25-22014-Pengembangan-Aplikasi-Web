from sqlalchemy import select
from sqlalchemy.orm import Session
from app.database import engine
from app.models import Matkul


def main():
    with Session(engine) as db:
        cek = db.scalar(select(Matkul).where(Matkul.kode == "IF25-21030"))
        if cek is None:
            baru = Matkul(kode="IF25-21030", nama="Kecerdasan Buatan", sks=3)
            db.add(baru)
            db.commit()
            db.refresh(baru)
            print(f"[INSERT] Ditambahkan permanen: id={baru.id} {baru.kode} - {baru.nama}")
        else:
            print(f"[PERSISTEN] Data sudah ada di PostgreSQL: id={cek.id} {cek.kode} - {cek.nama}")

        stmt = select(Matkul).where(Matkul.sks == 3).order_by(Matkul.nama)
        daftar = db.scalars(stmt).all()
        print("Daftar mata kuliah ber-SKS 3 (urut nama):")
        for m in daftar:
            print(f"- {m.kode} | {m.nama} ({m.sks} SKS)")


if __name__ == "__main__":
    main()
