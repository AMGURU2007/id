
const fields = {
  name: "previewName",
  id: "previewId",
  department: "previewDepartment",
  role: "previewRole",
  phone: "previewPhone",
  email: "previewEmail"
};

// Update card automatically
Object.keys(fields).forEach(key => {
  document.getElementById(key).addEventListener("input", e => {
    document.getElementById(fields[key]).textContent =
      e.target.value || "Not provided";
  });
});

// Upload profile photo
document.getElementById("photo").addEventListener("change", e => {
  const file = e.target.files[0];

  if (file) {
    if (!file.type.startsWith("image/")) {
      alert("Please select an image.");
      return;
    }

    const reader = new FileReader();

    reader.onload = event => {
      document.getElementById("previewPhoto").src =
        event.target.result;
    };

    reader.readAsDataURL(file);
  }
});

function generateCard() {
  document.getElementById("previewName").textContent =
    document.getElementById("name").value || "YOUR NAME";

  Object.keys(fields).forEach(key => {
    if (key !== "name") {
      document.getElementById(fields[key]).textContent =
        document.getElementById(key).value || "Not provided";
    }
  });

  alert("ID Card Generated Successfully!");
}

// Download ID card
async function downloadCard() {
  const card = document.getElementById("card");

  const canvas = await html2canvas(card, {
    scale: 3,
    backgroundColor: "#ffffff"
  });

  const link = document.createElement("a");
  link.download = "AMG-ID-Card.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}
