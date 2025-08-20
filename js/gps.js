// gps.js
function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition, showError);
    } else {
        document.getElementById("gpsResult").innerHTML = "Geolocation tidak didukung browser ini.";
    }
}

function showPosition(position) {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;
    document.getElementById("gpsResult").innerHTML =
        `📍 Lokasi Terdeteksi: <br>Latitude: ${latitude} <br>Longitude: ${longitude}`;
}

function showError(error) {
    switch(error.code) {
        case error.PERMISSION_DENIED:
            document.getElementById("gpsResult").innerHTML = "❌ User menolak permintaan lokasi.";
            break;
        case error.POSITION_UNAVAILABLE:
            document.getElementById("gpsResult").innerHTML = "❌ Informasi lokasi tidak tersedia.";
            break;
        case error.TIMEOUT:
            document.getElementById("gpsResult").innerHTML = "❌ Permintaan lokasi timeout.";
            break;
        case error.UNKNOWN_ERROR:
            document.getElementById("gpsResult").innerHTML = "❌ Terjadi error tidak diketahui.";
            break;
    }
}
