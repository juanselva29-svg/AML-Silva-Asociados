document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    const closeMenu = document.getElementById("closeMenu");
    const header = document.getElementById("header");

    if (menuBtn && mobileMenu && closeMenu) {
        menuBtn.addEventListener("click", () => mobileMenu.classList.remove("translate-x-full"));
        closeMenu.addEventListener("click", () => mobileMenu.classList.add("translate-x-full"));
        document.querySelectorAll("#mobileMenu a").forEach(link => {
            link.addEventListener("click", () => mobileMenu.classList.add("translate-x-full"));
        });
    }

    window.addEventListener("scroll", () => {
        if (header) {
            header.classList.toggle("header-scrolled", window.scrollY > 50);
            header.classList.toggle("scrolled", window.scrollY > 50);
        }
    });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                entry.target.classList.add("active");
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.fade-section, .fade-up').forEach(sec => observer.observe(sec));

    const amlForm = document.getElementById("amlForm");
    if (amlForm) {
        amlForm.addEventListener("submit", function(e) {
            e.preventDefault();
            const inputs = this.querySelectorAll("input");
            const nombre = inputs[0]?.value;
            const empresa = inputs[1]?.value;
            const correo = inputs[2]?.value;
            const telefono = inputs[3]?.value;
            const mensaje = this.querySelector("textarea")?.value;

            const numeroWhatsApp = "50576620241";
            const textoPlano = `Hola AML Silva & Asociados,\n\nNombre: ${nombre}\nEmpresa: ${empresa}\nCorreo: ${correo}\nTeléfono: ${telefono}\n\nMensaje:\n${mensaje}`;
            
            window.open(`https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(textoPlano)}`, "_blank");
            
            const successMsg = document.getElementById("successMsg") || document.getElementById("amlSuccess");
            if (successMsg) successMsg.classList.remove("hidden");
        });
    }
});