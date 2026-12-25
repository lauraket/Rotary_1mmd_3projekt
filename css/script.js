const soegStatus = document.querySelector(".soeg-status");
const menuKnap = document.querySelector(".menu-knap");
const menu = document.querySelector("#hovedmenu");
 const soegKnap = document.querySelector(".soeg-knap");
const soegeForm = document.querySelector(".soeg");
const status = document.querySelector(".soeg-status");

if (menuKnap && menu) {
    menuKnap.addEventListener("click", function () {
  const aaben = menu.classList.toggle("aaben");
      menuKnap.setAttribute("aria-expanded", aaben);
     
      menuKnap.setAttribute("aria-label", aaben ? "Luk menu" : "Åbn menu");
    });
}

if (soegKnap && soegeForm) {
    soegKnap.addEventListener("click", function () {
     const aaben = soegeForm.classList.toggle("aaben");
 soegKnap.setAttribute("aria-expanded", aaben);
        if (aaben) document.querySelector("#soegning").focus();
    });
}

if (soegeForm) {
    soegeForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const ord = document.querySelector("#soegning").value.toLowerCase().trim();
   const sektioner = document.querySelectorAll("main > section");
        let fundet = false;
        for (const sektion of sektioner) {
            if (ord && sektion.textContent.toLowerCase().includes(ord)) {
                sektion.scrollIntoView();
            soegStatus.textContent = "Fandt indhold til: " + ord;
                fundet = true;
                break;
            }

                    }
      if (!fundet) soegStatus.textContent = "Ingen resultater. Prøv f.eks. bestyrelse eller udveksling.";

soegStatus.hidden = false;
       
      
        soegeForm.classList.remove("aaben");
        soegKnap.setAttribute("aria-expanded", "false");
    });
}
