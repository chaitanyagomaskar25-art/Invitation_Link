 function createHeart() {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "❤️";

        // Random horizontal start point
        heart.style.left = Math.random() * 100 + "vw";
        // Random fall speed
        const duration = Math.random() * 4 + 4; // 4 to 8 seconds
        heart.style.animationDuration = duration + "s";
        // Random sizes
        heart.style.fontSize = Math.random() * 15 + 15 + "px";

        document.body.appendChild(heart);

        setTimeout(() => {
          heart.remove();
        }, duration * 1000);
      }

      setInterval(createHeart, 400); // New heart every 0.4 seconds

      function generateCard() {
        const name = document.getElementById("nameInput").value;
        const post = document.getElementById("postInput").value;

        if (!name || !post) {
          alert("Please enter both Name and Post.");
          return;
        }

        document.getElementById("cardName").innerText = name;
        document.getElementById("cardPost").innerText = post;

        document.getElementById("form-container").style.display = "none";
        document.getElementById("card-view").style.display = "block";
      }

      function downloadImage() {
        const card = document.getElementById("invitation-card");
        html2canvas(card, { scale: 3 }).then((canvas) => {
          const link = document.createElement("a");
          link.download = "Invitation_Card.png";
          link.href = canvas.toDataURL("image/png");
          link.click();
        });
      }
      async function downloadPDF() {
        const { jsPDF } = window.jspdf;
        const card = document.getElementById("invitation-card");

        // Capture card as image first to preserve CSS backgrounds
        const canvas = await html2canvas(card, {
          scale: 3,
          useCORS: true, // This allows external background images
          allowTaint: false,
          logging: false,
        });

        const imgData = canvas.toDataURL(
          "https://i.pinimg.com/1200x/66/81/50/668150be77306056d91ff6ffa2aee180.jpg",
          1.0,
        );
        const pdf = new jsPDF({
          orientation: "portrait",
          unit: "px",
          format: [canvas.width / 3, canvas.height / 3],
        });

        pdf.addImage(
          imgData,
          "JPEG",
          0,
          0,
          canvas.width / 3,
          canvas.height / 3,
        );
        pdf.save("Official_Invitation.pdf");
      }