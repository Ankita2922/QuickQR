// =====================================
// QUICKQR CREATE PAGE
// =====================================

// ===============================
// THEME TOGGLE
// ===============================

const themeBtn = document.getElementById("theme-toggle");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){

        themeBtn.innerHTML = '<i class="ri-moon-line"></i>';

        localStorage.setItem("theme","light");

    }else{

        themeBtn.innerHTML = '<i class="ri-sun-line"></i>';

        localStorage.setItem("theme","dark");

    }

});

// Load Saved Theme

const savedTheme = localStorage.getItem("theme");

if(savedTheme==="light"){

    document.body.classList.add("light-mode");

    themeBtn.innerHTML='<i class="ri-moon-line"></i>';

}



// ===============================
// QR TYPE SELECTION
// ===============================

const cards = document.querySelectorAll(".qr-card");

const label = document.querySelector(".input-area label");

const input = document.getElementById("qr-input");

const generateBtn = document.getElementById("generate-btn");

const downloadBtn = document.getElementById("download-btn");

const shareBtn = document.getElementById("share-btn");

let qrValue = "";

cards.forEach(card=>{

    card.addEventListener("click",()=>{

        cards.forEach(c=>c.classList.remove("active"));

        card.classList.add("active");

        const type=card.dataset.type;

        switch(type){

            case "website":

                label.textContent="Website URL";

                input.placeholder="https://example.com";

                break;

            case "whatsapp":

                label.textContent="WhatsApp Number";

                input.placeholder="+91XXXXXXXXXX";

                break;

            case "wifi":

                label.textContent="WiFi Name (SSID)";

                input.placeholder="Enter WiFi Name";

                break;

            case "email":

                label.textContent="Email Address";

                input.placeholder="example@gmail.com";

                break;

            case "sms":

                label.textContent="Phone Number";

                input.placeholder="+91XXXXXXXXXX";

                break;

            case "location":

                label.textContent="Google Maps Link";

                input.placeholder="Paste Google Maps URL";

                break;

            case "payment":

                label.textContent="UPI ID";

                input.placeholder="name@upi";

                break;

            case "feedback":

                label.textContent="Feedback URL";

                input.placeholder="https://";

                break;

            default:

                label.textContent="Enter Details";

                input.placeholder="Enter Value";

        }

        input.value="";

    });

});



// ===============================
// GENERATE BUTTON
// ===============================

// ===============================
// GENERATE QR
// ===============================

generateBtn.addEventListener("click", () => {

    if (input.value.trim() === "") {

        alert("Please enter required information.");
        return;

    }

    const qrContainer = document.getElementById("qr-preview");

    qrContainer.innerHTML = "";
 qrValue = input.value;

const activeType = document.querySelector(".qr-card.active").dataset.type;

if (activeType === "whatsapp") {
    qrValue = "https://wa.me/91" + input.value;
 } else if (activeType === "sms") {
    qrValue = "sms:" + input.value;
 }
    new QRCode(qrContainer, {
        text: qrValue,
        width: 220,
        height: 220,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });

    downloadBtn.disabled = false;
    shareBtn.disabled = false;

});
// ===============================
// DOWNLOAD QR
// ===============================

downloadBtn.addEventListener("click", () => {

    const qrImage = document.querySelector("#qr-preview img");

    if (!qrImage) {
        alert("Please generate a QR Code first.");
        return;
    }

    const link = document.createElement("a");

    link.href = qrImage.src;

    link.download = "QuickQR.png";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

});
// ===============================
// SHARE BUTTON
// ===============================

shareBtn.addEventListener("click", async () => {

    if (input.value.trim() === "") {
        alert("Please generate a QR Code first.");
        return;
    }

    try {

        if (navigator.share) {

            await navigator.share({
                title: "QuickQR",
                text: "Check out my QR Code",
                url: qrValue
            });

        } else {

            await navigator.clipboard.writeText(input.value);
            alert("Link copied to clipboard!");

        }

    } catch (error) {
        console.log(error);
    }

});