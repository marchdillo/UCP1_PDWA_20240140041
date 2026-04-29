// Inisialisasi array data
let membersArray = JSON.parse(localStorage.getItem("techMembers")) || [
  { name: "John Doe", email: "john@example.com", interest: "Web Development" },
  {
    name: "Jane Smith",
    email: "jane@example.com",
    interest: "Cybersecurity / CTF",
  },
];

// Fungsi menampilkan data tabel di index.html
function loadTable() {
  const tbody = document.getElementById("memberTableBody");
  if (!tbody) return;

  tbody.innerHTML = "";
  membersArray.forEach((member) => {
    tbody.innerHTML += `
            <tr>
                <td>${member.name}</td>
                <td>${member.email}</td>
                <td>${member.interest}</td>
            </tr>
        `;
  });
}

// Fungsi menangani submit form di form.html
function handleFormSubmit(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const interest = document.getElementById("interest").value;

  membersArray.push({ name, email, interest });

  localStorage.setItem("techMembers", JSON.stringify(membersArray));

  alert(
    `Pendaftaran Sukses!\n\nNama: ${name}\nEmail: ${email}\nMinat: ${interest}`,
  );

  const resultArea = document.getElementById("resultArea");
  resultArea.innerHTML = `
        <div class="alert alert-success alert-dismissible fade show" role="alert">
            <strong>Data berhasil disimpan ke array!</strong> Selamat datang, ${name}.
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;

  event.target.reset();
}

// ==========================================
// FUNGSI MULTIMEDIA (DIPERBARUI)
// ==========================================

function changeImage() {
  const imgElement = document.getElementById("galleryImage");

  // Mengecek apakah gambar saat ini adalah setup1.jpg
  // Jika ya, ganti ke setup2.jpg. Jika tidak, kembalikan ke setup1.jpg
  if (imgElement.src.includes("setup1.jpg")) {
    imgElement.src = "./setup2.jpg";
  } else {
    imgElement.src = "./setup1.jpg";
  }
}

function playAudio() {
  document.getElementById("bgmAudio").play();
}

function pauseAudio() {
  document.getElementById("bgmAudio").pause();
}

function infoAlert() {
  alert("Ini adalah audio background untuk menemani user belajar teknologi!");
}
