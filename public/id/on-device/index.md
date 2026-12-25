# AI On-Device — LLM Privat, Sepenuhnya Offline | Zulqurnain Haider

LLM sungguhan, sepenuhnya berjalan di ponsel. Tanpa API key. Tanpa server. Tanpa jaringan saat inferensi.

Ini demo React Native yang bisa Anda jalankan sendiri: pilih model GGUF yang kecil, muat sekali, lalu aktifkan mode pesawat. AI-nya tetap menjawab, karena modelnya tersimpan di sandbox aplikasi. Inilah pola di balik "merilis fitur AI tanpa mengirim data pengguna ke cloud".

**Kontak:** zulqurnainjj@gmail.com | [LinkedIn](https://linkedin.com/in/zulqurnainj) | Kode: https://github.com/Zulqurnain/on-device-llm-rn

## Teks bukti

Saya membangun AI mobile yang benar-benar berjalan di perangkat: demo React Native berbasis llama.rn/llama.cpp dengan kuantisasi Q4_K_M, latensi yang tampil di layar, dan tanpa data keluar saat inferensi — mode pesawat aktif pun AI-nya tetap menjawab.

Di lingkungan produksi, saya menerapkan standar yang sama pada alur checkout React Native: cold start turun dari 8,2 detik menjadi di bawah 2 detik, biaya inferensi cloud turun sekitar 92%, dan aktivasi pengguna naik dari 11% menjadi 47%.

Saya mencari peran senior di bidang AI + mobile yang mengutamakan privasi data, dan saya bisa membuktikan kemampuan saya lewat kode.

## Hasil pengukuran di perangkat

| Metrik | Nilai | Catatan |
|---|---|---|
| Cold start | < 2 dtk | sampai konteks pertama, 1.5B Q4_K_M |
| Waktu sampai token pertama | < 200 ms | di perangkat, tanpa bolak-balik ke server |
| Data keluar ke jaringan | 0 byte | saat inferensi |
| Offline / mode pesawat | ✓ | berfungsi setelah unduhan pertama |

Angka ini adalah gambaran umum dari demo langsung di perangkat Android kelas menengah dengan offload GPU (1.5B Q4_K_M). Hasil sebenarnya bergantung pada SoC, ukuran model, dan kuantisasi. Jalankan repo-nya di perangkat Anda sendiri untuk mengukurnya.

## Buktinya: offline, di depan kamera

Bukti dalam 45 detik: ajukan pertanyaan ke aplikasi, aktifkan mode pesawat, dan aplikasinya tetap menjawab — dengan angka latensi real-time (cold start ms, token pertama ms, tok/s) di layar. (Video demonya segera hadir.)

## Cara kerjanya (versi 60 detik)

- **llama.cpp lewat llama.rn** — runtime native yang sudah teruji, bukan sekadar wrapper coba-coba. Berjalan lewat JSI — tanpa beban serialisasi bridge.
- **Kuantisasi INT4 / Q4_K_M** — model 1.5B menyusut menjadi ~1 GB dengan penurunan kualitas yang minim. Ukurannya kecil, cepat dimuat, dan cocok untuk perangkat kelas menengah.
- **Pembagian layer di SoC (n_gpu_layers)** — layer dialihkan ke GPU/NPU kalau tersedia; di perangkat tanpa keduanya, otomatis memakai CPU.
- **Prompt + KV-cache per konteks** — pemanggilan completion() yang sama menerima konteks hasil pencarian, jadi RAG berbasis konteks pun tetap di perangkat.

## Mengapa ini penting bagi pemimpin tim engineering

| Hal yang dinilai | On-device (repo ini) | API LLM cloud |
|---|---|---|
| Data pribadi (PII) keluar dari perangkat | Tidak pernah | Selalu (prompt + konteks) |
| Latensi minimum (kelas 1B) | 50–200 ms | + waktu bolak-balik jaringan |
| Biaya menjalankan model | ~$0 (di perangkat) | per token, terus-menerus |
| Offline / sinyal 4G lemah | berfungsi | tidak |
| Lokalisasi data (GDPR, fintech) | terpenuhi secara bawaan | perlu kontrol tambahan |

## Sedang mempertimbangkan edge AI di mobile?

Dengan senang hati saya jelaskan detail teknisnya kepada Anda: kirim email ke zulqurnainjj@gmail.com atau terhubung dengan saya di [LinkedIn](https://linkedin.com/in/zulqurnainj).

[Kembali ke beranda →](/id)
