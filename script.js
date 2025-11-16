document.getElementById('menuMhs').addEventListener('click', function(event) {
  event.preventDefault(); 
  document.getElementById('ubah-nm').textContent = 'Selamat Datang, Dinda Rahmadani';
}
);

document.getElementById('menuKls').addEventListener('click', function(event) {
  event.preventDefault(); 
  document.getElementById('ubah-kls').textContent = 'Kelas SI-3D';
}
);

document.getElementById('menuHome').addEventListener('click', function(event) {
  event.preventDefault();
  document.getElementById('ubah-nm').textContent = 'Selamat Datang, Nama Mahasiswa';
  document.getElementById('ubah-kls').textContent = 'Kelas SI-3X'; 
}
);