import type { Texts } from "..";

export const onDevice: Texts = {
  "On-Device AI — Private LLM, Fully Offline | Zulqurnain Haider":
    "AI On-Device — LLM Privat, Sepenuhnya Offline | Zulqurnain Haider",
  "Proof that a real LLM runs 100% on-device in React Native — no API keys, no server, zero network egress at inference. Sub-2s cold start, sub-200ms first token, GPU/NPU offload.":
    "Bukti bahwa LLM sungguhan bisa berjalan 100% di perangkat dengan React Native — tanpa API key, tanpa server, tanpa data keluar saat inferensi. Cold start di bawah 2 detik, token pertama di bawah 200 ms, dengan offload GPU/NPU.",
  "On-Device AI — Private LLM, Fully Offline": "AI On-Device — LLM Privat, Sepenuhnya Offline",
  "A real LLM running entirely on the phone. No cloud. No keys. Turn on airplane mode and it still answers.":
    "LLM sungguhan yang sepenuhnya berjalan di ponsel. Tanpa cloud. Tanpa API key. Aktifkan mode pesawat, dan LLM tetap menjawab.",

  "In short": "Singkatnya",
  [`I ship mobile AI that actually runs on-device: a React Native demo powered by llama.rn/llama.cpp with Q4_K_M quant, on-screen latency, and zero network egress at inference — airplane mode on, it still answers.

In production, I shipped the same discipline inside a React Native checkout flow: cold start dropped from 8.2s to under 2s, cloud inference cost dropped roughly 92%, and user activation moved from 11% to 47%.

I'm looking for senior AI + mobile roles where data privacy matters, and I can prove the engineering in code: https://github.com/Zulqurnain/on-device-llm-rn, https://zulqurnainj.com/on-device, https://linkedin.com/in/zulqurnainj.`]:
    `Saya membangun AI mobile yang benar-benar berjalan di perangkat: demo React Native berbasis llama.rn/llama.cpp dengan kuantisasi Q4_K_M, latensi yang tampil di layar, dan tanpa data keluar saat inferensi — mode pesawat aktif pun AI-nya tetap menjawab.

Di lingkungan produksi, saya menerapkan standar yang sama pada alur checkout React Native: cold start turun dari 8,2 detik menjadi di bawah 2 detik, biaya inferensi cloud turun sekitar 92%, dan aktivasi pengguna naik dari 11% menjadi 47%.

Saya mencari peran senior di bidang AI + mobile yang mengutamakan privasi data, dan saya bisa membuktikan kemampuan saya lewat kode: https://github.com/Zulqurnain/on-device-llm-rn, https://zulqurnainj.com/on-device, https://linkedin.com/in/zulqurnainj.`,

  "AI × Mobile, Edge Inference": "AI × Mobile, Inferensi Edge",
  "A real LLM, running entirely on the phone.": "LLM sungguhan, sepenuhnya berjalan di ponsel.",
  "No API keys. No server. No network at inference time. This is a runnable React Native demo — pick a small GGUF, load it once, then toggle airplane mode and it still answers, because the model lives in the app sandbox. The pattern behind “ship AI features without sending user data to the cloud.”":
    "Tanpa API key. Tanpa server. Tanpa jaringan saat inferensi. Ini demo React Native yang bisa Anda jalankan sendiri — pilih GGUF yang kecil, muat sekali, lalu aktifkan mode pesawat. AI-nya tetap menjawab, karena modelnya tersimpan di sandbox aplikasi. Inilah pola di balik “merilis fitur AI tanpa mengirim data pengguna ke cloud”.",

  "Measured on-device": "Hasil pengukuran di perangkat",
  "s": "dtk",
  "bytes": "byte",
  "to first context, 1.5B Q4_K_M": "sampai konteks pertama, 1.5B Q4_K_M",
  "Time to first token": "Waktu sampai token pertama",
  "on-device, no round-trip": "di perangkat, tanpa bolak-balik ke server",
  "Network egress": "Data keluar ke jaringan",
  "at inference time": "saat inferensi",
  "Offline / airplane mode": "Offline / mode pesawat",
  "works after first download": "berfungsi setelah unduhan pertama",
  "Representative figures from the live demo on a mid-tier Android device with GPU offload (1.5B Q4_K_M). Actual numbers vary by SoC, model size, and quant. Run the repo on your own hardware to benchmark.":
    "Angka ini adalah gambaran umum dari demo langsung di perangkat Android kelas menengah dengan offload GPU (1.5B Q4_K_M). Hasil sebenarnya bergantung pada SoC, ukuran model, dan kuantisasi. Jalankan repo-nya di perangkat Anda sendiri untuk mengukurnya.",

  "How it works (the 60-second version)": "Cara kerjanya (versi 60 detik)",
  "llama.cpp via llama.rn": "llama.cpp lewat llama.rn",
  "Battle-tested native runtime, not a toy wrapper. Runs through JSI — no bridge serialization penalty.":
    "Runtime native yang sudah teruji, bukan sekadar wrapper coba-coba. Berjalan lewat JSI — tanpa beban serialisasi bridge.",
  "INT4 / Q4_K_M quant": "Kuantisasi INT4 / Q4_K_M",
  "A 1.5B model drops to ~1 GB at minimal quality loss. Ships small, loads fast, fits mid-tier devices.":
    "Model 1.5B menyusut menjadi ~1 GB dengan penurunan kualitas yang minim. Ukurannya kecil, cepat dimuat, dan cocok untuk perangkat kelas menengah.",
  "SoC layer sharding (n_gpu_layers)": "Pembagian layer di SoC (n_gpu_layers)",
  "Layers offload to the GPU/NPU when present; automatic CPU fallback on devices without it.":
    "Layer dialihkan ke GPU/NPU kalau tersedia; di perangkat tanpa keduanya, otomatis memakai CPU.",
  "Prompt + KV-cache per context": "Prompt + KV-cache per konteks",
  "The same completion() call accepts retrieved context — so context-only RAG stays on-device too.":
    "Pemanggilan completion() yang sama menerima konteks hasil pencarian — jadi RAG berbasis konteks pun tetap di perangkat.",

  "Why engineering leaders should care": "Mengapa ini penting bagi pemimpin tim engineering",
  "Concern": "Hal yang dinilai",
  "On-device (this repo)": "On-device (repo ini)",
  "Cloud LLM API": "API LLM cloud",
  "PII leaving the device": "Data pribadi (PII) keluar dari perangkat",
  "Never": "Tidak pernah",
  "Always (prompt + context)": "Selalu (prompt + konteks)",
  "Latency floor (1B class)": "Latensi minimum (kelas 1B)",
  "+ network round-trip": "+ waktu bolak-balik jaringan",
  "Serving cost": "Biaya menjalankan model",
  "~$0 (on-device)": "~$0 (di perangkat)",
  "per-token, recurring": "per token, terus-menerus",
  "Offline / spotty 4G": "Offline / sinyal 4G lemah",
  "✅ works": "✅ berfungsi",
  "Data localisation (GDPR, fintech)": "Lokalisasi data (GDPR, fintech)",
  "✅ by construction": "✅ terpenuhi secara bawaan",
  "needs extra controls": "perlu kontrol tambahan",

  "Evaluating edge-AI on mobile?": "Sedang mempertimbangkan edge AI di mobile?",
  "Happy to walk through this in a technical read-through.":
    "Dengan senang hati saya jelaskan detail teknisnya kepada Anda.",
};
