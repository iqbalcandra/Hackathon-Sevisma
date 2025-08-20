// Ambil video untuk QR Scanner
const video = document.getElementById("preview");
const latEl = document.getElementById("lat");
const lngEl = document.getElementById("lng");
const submitBtn = document.getElementById("submitBtn");

let userLat = null;
let userLng = null;
let scannedCode = null;

// Inisialisasi scanner
const qrScanner = new Html5Qrcode("preview");

qrScanner.start(
  { facingMode: "environment" },
  { fps: 10, qrbox: 250 },
  qrCodeMessage => {
    console.log("Scanned:", qrCodeMessage);
    scannedCode = qrCodeMessage;
    alert("QR Berhasil: " + qrCodeMessage);
    qrScanner.stop();
  },
  errorMessage => {
    // console.log("Scan error:", errorMessage);
  }
);

// Ambil lokasi GPS user
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    position => {
      userLat = position.coords.latitude;
      userLng = position.coords.longitude;
      latEl.textContent = userLat.toFixed(6);
      lngEl.textContent = userLng.toFixed(6);
    },
    error => {
      alert("Gagal ambil lokasi: " + error.message);
    }
  );
} else {
  alert("Geolocation tidak didukung browser ini.");
}

// Simulasi submit ke backend
submitBtn.addEventListener("click", () => {
  if (!scannedCode) {
    alert("Harap scan QR dulu!");
    return;
  }
  if (!userLat || !userLng) {
    alert("Lokasi belum terdeteksi!");
    return;
  }

  // Data absen
  const data = {
    qr: scannedCode,
    latitude: userLat,
    longitude: userLng,
    waktu: new Date().toISOString()
  };

  console.log("Kirim ke backend:", data);
  alert("Absensi berhasil dicatat!");
});
