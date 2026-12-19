// Seluruh data bersifat fiktif untuk keperluan praktikum.
const T = (id, game, nama, hadiah, mulai, selesai, slot, terisi, status, format, aturan, c) =>
  ({ id, game, nama, hadiah, mulai, selesai, slot, terisi, status, format, aturan, c })
const P = (id, nama, tag, kampus, kapten, turnamenId, anggota) =>
  ({ id, nama, tag, kampus, kapten, turnamenId, anggota: anggota || [kapten], kontak: `0812-3400-01${id.slice(2)}` })
const M = (id, turnamenId, ronde, timA, timB, skorA, skorB, tanggal, jam) =>
  ({ id, turnamenId, ronde, timA, timB, skorA, skorB, tanggal, jam })
const R = (id, turnamenId, namaTim, kampus, kapten, tanggalDaftar, status) =>
  ({ id, turnamenId, namaTim, kampus, kapten, tanggalDaftar, status })

export const SEED = {
  users: [
    { id: 'u1', nama: 'Sabriana', email: 'admin@arenakampus.id', pass: 'admin123', role: 'admin' },
    { id: 'u2', nama: 'Dimas Aditya', email: 'dimas@peserta.id', pass: 'peserta123', role: 'client', teamId: 'tm01' },
  ],
  tournaments: [
    T('t1','Mobile Legends','Liga Mahasiswa Makassar Season 3','Rp 15.000.000','2026-12-01','2027-01-10',8,6,'Berlangsung','Liga round-robin BO3, playoff semifinal dan final',['Tim terdiri dari 5 pemain inti dan 1 cadangan','Seluruh pemain wajib mahasiswa aktif','Keterlambatan 10 menit dianggap WO','Keputusan panitia bersifat final'],'#1F3A5F'),
    T('t2','Valorant','Campus Clash Valorant Cup','Rp 10.000.000','2026-12-05','2027-01-05',8,4,'Berlangsung','Liga round-robin BO3',['Wajib memakai akun sendiri','Dilarang memakai software pihak ketiga','Map dipilih lewat sistem veto'],'#7A2E3A'),
    T('t3','Free Fire','Battle Royale Antar Fakultas','Rp 7.500.000','2027-01-15','2027-01-25',12,2,'Pendaftaran Dibuka','Kualifikasi grup lalu grand final (6 match)',['Satu kampus maksimal 2 tim','Pendaftaran ditutup H-3 turnamen','Wajib hadir saat technical meeting'],'#8A5A12'),
    T('t4','PUBG Mobile','Sulsel Esports Showdown','Rp 8.000.000','2027-01-30','2027-02-08',16,2,'Pendaftaran Dibuka','Kualifikasi online, final offline di Makassar',['Tim 4 pemain dan 1 cadangan','Wajib server Asia','Pelanggaran fair play berujung diskualifikasi'],'#2E5E4E'),
    T('t5','eFootball','Piala Rektor eFootball','Rp 5.000.000','2026-11-10','2026-11-24',2,2,'Selesai','Final tunggal best of 3',['Pertandingan 1 lawan 1','Durasi 10 menit per babak','Kontroler pribadi diperbolehkan'],'#4A3F6B'),
  ],
  teams: [
    P('tm01','Garuda Siber','GSB','Universitas Muhammadiyah Makassar','Dimas Aditya','t1',['Dimas Aditya','Fadli Ramadhan','Akbar Syahrul','Rendi Saputra','Ilham Nugraha','Yusril Hakim (cadangan)']),
    P('tm02','Phoenix Informatika','PHX','Universitas Hasanuddin','Andi Rafli','t1'),
    P('tm03','Rajawali Teknik','RJW','Universitas Negeri Makassar','Bayu Anggara','t1'),
    P('tm04','Naga Makassar','NGM','UIN Alauddin Makassar','Ahmad Fauzan','t1'),
    P('tm05','Elang Timur','ELT','Universitas Bosowa','Syahrul Gunawan','t1'),
    P('tm06','Badik Esports','BDK','Politeknik Negeri Ujung Pandang','Arif Budiman','t1'),
    P('tm07','Lontara Gaming','LTR','Universitas Fajar','Nurul Hidayah','t2'),
    P('tm08','Sulapa Squad','SLP','Universitas Muslim Indonesia','Fajar Ramadhani','t2'),
    P('tm09','Pinisi Gaming','PNS','UIN Alauddin Makassar','Rahmat Hidayat','t2'),
    P('tm10','Anging Mammiri','AGM','Universitas Negeri Makassar','Ridho Pratama','t2'),
    P('tm11','Tomanurung Gaming','TMN','Universitas Hasanuddin','Ikram Salim','t3'),
    P('tm12','Bugis Warriors','BGW','Universitas Muhammadiyah Makassar','Muh. Aksa','t3'),
    P('tm13','Rappocini Rebels','RPR','Universitas Bosowa','Ghani Prasetya','t4'),
    P('tm14','Losari Legion','LSR','Universitas Fajar','Ilyas Mansur','t4'),
    P('tm15','Karebosi FC','KRB','Politeknik Negeri Ujung Pandang','Naufal Rizky','t5'),
    P('tm16','Somba Opu United','SOU','Universitas Muslim Indonesia','Tegar Mahendra','t5'),
  ],
  matches: [
    M('m01','t1','Pekan 1','tm01','tm02',2,1,'2026-12-01','15:00'), M('m02','t1','Pekan 1','tm03','tm04',2,0,'2026-12-01','17:00'),
    M('m03','t1','Pekan 1','tm05','tm06',0,2,'2026-12-02','15:00'), M('m04','t1','Pekan 2','tm01','tm03',2,0,'2026-12-06','15:00'),
    M('m05','t1','Pekan 2','tm02','tm05',2,1,'2026-12-06','17:00'), M('m06','t1','Pekan 2','tm04','tm06',1,2,'2026-12-07','15:00'),
    M('m07','t1','Pekan 3','tm01','tm04',2,0,'2026-12-12','15:00'), M('m08','t1','Pekan 3','tm02','tm06',0,2,'2026-12-12','17:00'),
    M('m09','t1','Pekan 3','tm03','tm05',2,1,'2026-12-13','15:00'), M('m10','t1','Pekan 4','tm01','tm05',2,1,'2026-12-18','15:00'),
    M('m11','t1','Pekan 4','tm02','tm04',null,null,'2026-12-20','15:00'), M('m12','t1','Pekan 4','tm03','tm06',null,null,'2026-12-20','17:00'),
    M('m13','t1','Pekan 5','tm01','tm06',null,null,'2026-12-26','15:00'), M('m14','t1','Pekan 5','tm02','tm03',null,null,'2026-12-27','15:00'),
    M('m15','t1','Pekan 5','tm04','tm05',null,null,'2026-12-27','17:00'),
    M('m16','t2','Pekan 1','tm07','tm08',2,0,'2026-12-08','19:00'), M('m17','t2','Pekan 1','tm09','tm10',2,1,'2026-12-09','19:00'),
    M('m18','t2','Pekan 2','tm07','tm09',1,2,'2026-12-15','19:00'), M('m19','t2','Pekan 2','tm08','tm10',null,null,'2026-12-22','19:00'),
    M('m20','t2','Pekan 3','tm07','tm10',null,null,'2026-12-29','19:00'), M('m21','t2','Pekan 3','tm08','tm09',null,null,'2026-12-30','19:00'),
  ],
  regs: [
    R('r01','t3','Tomanurung Gaming','Universitas Hasanuddin','Ikram Salim','2026-12-10','Disetujui'),
    R('r02','t3','Bugis Warriors','Universitas Muhammadiyah Makassar','Muh. Aksa','2026-12-11','Disetujui'),
    R('r03','t3','Daeng Squad','UIN Alauddin Makassar','Rangga Putra','2026-12-14','Menunggu'),
    R('r04','t3','Sombere Esports','Universitas Bosowa','Aditya Nur','2026-12-16','Menunggu'),
    R('r05','t4','Rappocini Rebels','Universitas Bosowa','Ghani Prasetya','2026-12-12','Disetujui'),
    R('r06','t4','Losari Legion','Universitas Fajar','Ilyas Mansur','2026-12-13','Menunggu'),
    R('r07','t4','Tallo Titans','Politeknik Negeri Ujung Pandang','Mirza Alfaruq','2026-12-15','Ditolak'),
    R('r08','t1','Garuda Siber','Universitas Muhammadiyah Makassar','Dimas Aditya','2026-11-20','Disetujui'),
  ],
  log: ['Pendaftaran Sombere Esports masuk (Free Fire)', 'Skor Pekan 4 Garuda Siber vs Elang Timur tersimpan', 'Pendaftaran Losari Legion menunggu verifikasi'],
}

export function klasemen(turnamenId, matches, teams) {
  const t = {}
  teams.filter(x => x.turnamenId === turnamenId).forEach(x => (t[x.id] = { id: x.id, main: 0, menang: 0, kalah: 0, selisih: 0, poin: 0 }))
  matches.filter(m => m.turnamenId === turnamenId && m.skorA !== null && m.skorB !== null).forEach(m => {
    const a = t[m.timA], b = t[m.timB]; if (!a || !b) return
    a.main++; b.main++; a.selisih += m.skorA - m.skorB; b.selisih += m.skorB - m.skorA
    const w = m.skorA > m.skorB ? [a, b] : [b, a]; w[0].menang++; w[0].poin += 3; w[1].kalah++
  })
  return Object.values(t).sort((x, y) => y.poin - x.poin || y.selisih - x.selisih)
}
