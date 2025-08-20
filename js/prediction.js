document.getElementById('predictBtn').addEventListener('click', function() {
    const input = Number(document.getElementById('dataInput').value);
    if (isNaN(input)) {
        document.getElementById('result').innerText = "Masukkan angka yang valid!";
        return;
    }
    // Contoh prediksi sederhana
    const prediction = input * 1.2 + 5; 
    document.getElementById('result').innerText = `Hasil prediksi: ${prediction.toFixed(2)}`;
});
