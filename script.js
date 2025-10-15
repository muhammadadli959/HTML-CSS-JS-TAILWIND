// Fungsi untuk menampilkan/menyembunyikan konten
function toggleContent(contentId) {
    var content = document.getElementById(contentId);
    
    if (content.style.display === "block") {
        content.style.display = "none";
        content.style.opacity = "0";  
    } else {
        content.style.display = "block";
        setTimeout(function() {
            content.style.opacity = "1";  
        }, 10);
    }
}
