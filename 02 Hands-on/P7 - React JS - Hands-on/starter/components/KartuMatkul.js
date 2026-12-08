import styles from "./kartu.module.css";

export default function KartuMatkul({
  kode,
  nama,
  sks,
  sudahDiambil = false,
  disabled = false,
  onToggle,
}) {
  return (
    <article className={styles.kartu}>
      <h3 className={styles.judul}>{nama}</h3>
      <p className={styles.info}>
        {kode} · {sks} SKS
      </p>
      {onToggle && (
        <button type="button" onClick={onToggle} disabled={disabled}>
          {sudahDiambil ? "Batalkan" : "Ambil mata kuliah"}
        </button>
      )}
    </article>
  );
}
