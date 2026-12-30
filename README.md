# Videorendering

## Unduh skill terbaru
**[Unduh studio-video.skill](https://github.com/sherlocomp-cyber/Videorendering/releases/download/skill-terbaru/studio-video.skill)** (cadangan: [.zip](https://github.com/sherlocomp-cyber/Videorendering/releases/download/skill-terbaru/studio-video.zip))

Tempat merender video buatan skill **studio-video** (SHERLOCOMP, Remotion). Semuanya bisa dari HP: cukup unggah berkas.

## Dua kotak unggah
| Folder | Unggah apa | Akibatnya |
|---|---|---|
| `skill/` | berkas `.skill` (studio-video), nama bebas | repo memakai yang terbaru, `.skill` lama dan sisa susunan lama dihapus otomatis |
| `jobs/` | `<nama>.zip` dari Claude | video dirender otomatis, hasil di tab **Releases** |

Cara unggah: buka foldernya > **Add file** > **Upload files** > pilih berkas > **Commit changes**.

## Alur sehari-hari
1. Skill diperbarui? Unggah `.skill` barunya ke `skill/`. Selesai.
2. Claude menyerahkan `<nama>.zip`? Unggah ke `jobs/`.
3. Tab **Actions**: run "Render video" berjalan sendiri. Tunggu hijau (menit sampai puluhan menit).
4. Tab **Releases**: unduh `<nama>.mp4`, thumbnail, `deskripsi.txt`, `laporan.txt`.

Zip di `jobs/` terhapus sendiri setelah berhasil. Untuk revisi, unggah zip dengan **nama yang sama**: adegan yang tidak berubah dipakai ulang.
Zip terpecah (`.zip.001`, `.002`): unggah semua bagian sekaligus.

## Pengaturan satu kali
Settings > Actions > General > Workflow permissions: **Read and write permissions**, Save.

## Bila gagal
Actions > run merah > job `render` > langkah yang merah; kirim potongan lognya ke Claude. Setelah memperbaiki, Actions > Render video > Run workflow
(kolom `nama` boleh kosong). Gambar diagnosis ada di Artifacts (7 hari).

## Isi repo
| Path | Fungsi |
|---|---|
| `.github/workflows/render.yml` | rapikan skill, cari paket, render, buat rilis |
| `.github/workflows/bersih.yml` | manual: sisakan N rilis terbaru (bawaan 10) |
| `runner/skill.py` | memilih `.skill` terbaru, menghapus yang lama, membuka brand (logo, opening, musik, sfx) dari skill |
| `runner/jalankan.py` | membuka paket, npm ci, render, pemeriksaan mutu, mengumpulkan hasil |
| `skill/`, `jobs/` | kotak unggah |

Brand ikut skill yang diunggah dan mesin render ikut paket zip; tidak ada salinan lain yang perlu dijaga.
