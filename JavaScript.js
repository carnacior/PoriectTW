var canvas = document.getElementById("canvas");
var ctx = canvas.getContext("2d");

ctx.beginPath();
ctx.arc(50, 50, 30, 0, 2 * Math.PI);
ctx.fillStyle = "orange";
ctx.fill();
ctx.closePath();

function startEffects(preview) {
    if (!preview) return;
    if (preview._floatInterval) return;

    preview.style.transition = 'transform 600ms ease, filter 400ms ease, box-shadow 400ms ease';

    preview._floatInterval = setInterval(function () {
        var y = (Math.random() * 20 - 10).toFixed(2);
        var rot = (Math.random() * 4 - 2).toFixed(2);
        preview.style.transform = 'translateY(' + y + 'px) rotate(' + rot + 'deg)';
    }, 600 + Math.random() * 800);

    preview._shineInterval = setInterval(function () {f
        var brightness = (1 + Math.random() * 0.3).toFixed(2);
        var glowSize = Math.floor(4 + Math.random() * 10);
        var glow = '0 0 ' + glowSize + 'px rgba(255,255,255,0.5)';
        preview.style.filter = 'brightness(' + brightness + ')';
        preview.style.boxShadow = glow;
        setTimeout(function () {
            preview.style.filter = '';
            preview.style.boxShadow = '';
        }, 300 + Math.random() * 700);
    }, 1200 + Math.random() * 1800);
}

function stopEffects(preview) {
    if (!preview) return;
    if (preview._floatInterval) { clearInterval(preview._floatInterval);  preview._floatInterval; }
    if (preview._shineInterval) { clearInterval(preview._shineInterval); delete preview._shineInterval; }
    preview.style.transform = '';
    preview.style.filter = '';
    preview.style.boxShadow = '';
}

var resetBtn = document.getElementById("reset");
if (resetBtn) {
    resetBtn.addEventListener("click", function (e) {
        e.stopPropagation();

        var msg = document.getElementById("mesaj");
        if (msg) { msg.remove(); }
        var fileInput = document.getElementById("file");
        var preview = document.getElementById("preview");
        var nameInput = document.getElementById("name");
        var numarInput = document.getElementById("numar");
        if (nameInput) nameInput.value = "";
        if (numarInput) numarInput.value = "";
        if (fileInput) fileInput.value = "";
        if (preview) { stopEffects(preview); preview.src = ""; preview.style.display = "none"; }
    });
}

var b = document.getElementById("buton");
if (b) {
    b.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();

        localStorage.setItem("nume_utilizator", document.getElementById("name").value);
        localStorage.setItem("numar_shaorme", document.getElementById("numar").value);

        if (/\w{1,64}/.test(document.getElementById("email").value)) {
            localStorage.setItem("email_utilizator", document.getElementById("email").value);
        }
        else {
            alert("Email invalid!");
        }

        var mesaj = document.getElementById("mesaj");
        if (!mesaj) {
            mesaj = document.createElement("p");
            mesaj.id = "mesaj";
            b.insertAdjacentElement('afterend', mesaj);
        }

        var numeInput = document.getElementById("name");
        var shaormeInput = document.getElementById("numar");

        if (numeInput && shaormeInput) {
            var nume = numeInput.value;
            var shaorme = parseInt(shaormeInput.value) || 0;

            if (nume !== "" && shaormeInput.value !== "") {
                if (shaorme <= 3) {
                    mesaj.innerHTML = "Felicitări " + nume + "! Ai un consum echilibrat de shaorme.";
                    mesaj.style.color = "green";
                    mesaj.style.fontWeight = "bold";
                    mesaj.style.padding = "10px";
                    mesaj.style.backgroundColor = "#e8f5e9";
                    mesaj.style.borderLeft = "4px solid green";
                } else {
                    mesaj.innerHTML = nume + ", Avertisment! Ai consumat prea multe shaorme.";
                    mesaj.style.color = "red";
                    mesaj.style.fontWeight = "bold";
                    mesaj.style.padding = "10px";
                    mesaj.style.backgroundColor = "#ffebee";
                    mesaj.style.borderLeft = "4px solid red";
                    var msj = document.getElementById("mesaj");
                    var cul = getComputedStyle(msj);
                    if (cul.getPropertyValue("color") === "rgb(255, 0, 0)") {
                        alert("Consumul excesiv de shaorme poate afecta sănătatea!");
                    }
                }

            } else {
                mesaj.innerHTML = "Te rugăm să completezi numele si numarul de shaorme.";
                mesaj.style.color = "gray";
                mesaj.style.fontWeight = "bold";
                mesaj.style.padding = "10px";
                mesaj.style.backgroundColor = "#f6f4d5ff";
                mesaj.style.borderLeft = "4px solid yellow";
            }


            var fileInput = document.getElementById("file");
            var preview = document.getElementById("preview");
            if (fileInput && fileInput.files && fileInput.files[0]) {
                var reader = new FileReader();
                reader.onload = function (ev) {
                    if (preview) {
                        preview.className = "c1";
                        preview.src = ev.target.result;
                        preview.style.display = "block";
                        let ecl = preview.classList;
                        if (ecl.item(0) == "c1")
                            {
                                startEffects(preview);
                            }
                    }
                    if (numeInput) numeInput.value = "";
                    if (shaormeInput) shaormeInput.value = "";
                    if (fileInput) { fileInput.value = ""; }
                };
                reader.readAsDataURL(fileInput.files[0]);
            } else {
                if (preview) {
                    preview.className = "c2";
                    let ecl = preview.classList;
                    if (ecl.item(0) == "c2")
                    {
                        stopEffects(preview);
                    }
                    preview.src = "";
                    preview.style.display = "none";
                }
                if (numeInput) numeInput.value = "";
                if (shaormeInput) shaormeInput.value = "";
                if (fileInput) { fileInput.value = ""; }
            }
        }
    });

}

var emailBtn = document.getElementById("button_email");
if (emailBtn) {
    emailBtn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();

        var email = localStorage.getItem("email_utilizator");
        var nume = localStorage.getItem("nume_utilizator");
        var shaorme = localStorage.getItem("numar_shaorme");

        if (email && nume && shaorme) {
            var subject = "Informații despre consumul tău de shaorme";
            var body = "Bună " + nume + ",\n\nAi consumat " + shaorme + " shaorme.\n\nToate cele bune,\nEchipa Shaorma.";
            var mailtoLink = "mailto:" + encodeURIComponent(email) +
                "?subject=" + encodeURIComponent(subject) +
                "&body=" + encodeURIComponent(body);
            window.location.href = mailtoLink;
        } else {
            alert("Te rugăm să completezi email-ul, numele și numărul de shaorme.");
        }
    });
}
