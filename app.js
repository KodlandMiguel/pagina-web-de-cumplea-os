function cargar(opcion){

    const intro = document.getElementById("intro");
    const contenido = document.getElementById("contenido");
    const mensaje = document.getElementById("mensaje");
    const galeria = document.getElementById("galeria");

    intro.style.display = "none";
    contenido.classList.remove("oculto");

    galeria.innerHTML = "";

    if(opcion === 1){
        mensaje.innerHTML = "💖 Recuerdos especiales contigo , Te amo mucho moni , gracias por ser esa persona tan especial conmigo";
        galeria.innerHTML = `
            <img src="WhatsApp Image 2026-04-24 at 6.26.42 PM.jpeg">
            <img src="WhatsApp Image 2026-04-24 at 6.26.10 PM.jpeg">
            <img src="WhatsApp Image 2026-04-24 at 6.25.11 PM.jpeg">
        `;
    }

    if(opcion === 2){
        mensaje.innerHTML = "✨ Momentos felices , yo le agradezco mucho a Dios por poner una persona como tu en mi vida";
        galeria.innerHTML = `
            <img src="WhatsApp Image 2026-04-24 at 6.24.25 PM.jpeg">
            <img src="WhatsApp Image 2026-04-24 at 6.23.10 PM.jpeg">
            <img src="WhatsApp Image 2026-04-24 at 6.22.48 PM.jpeg">
        `;
    }

    if(opcion === 3){
        mensaje.innerHTML = "🎉 Celebraciones contigo , cada dia que paso a tu lado es un dia que guardo con mucho amor en mi corazon";
        galeria.innerHTML = `
            <img src="WhatsApp Image 2026-04-24 at 6.22.16 PM.jpeg">
            <img src="WhatsApp Image 2026-04-24 at 6.21.38 PM.jpeg">
            <img src="WhatsApp Image 2026-04-24 at 6.21.10 PM.jpeg">
        `;
    }

    if(opcion === 4){
        mensaje.innerHTML = "🌸 Momentos únicos , feliz cumpleaños Moni , que el dia de hoy sea tan especial como tu";
        galeria.innerHTML = `
            <img src="WhatsApp Image 2026-04-24 at 6.57.20 PM.jpeg">
            <img src="WhatsApp Image 2026-04-24 at 5.51.22 PM.jpeg">
            <img src="WhatsApp Image 2026-04-24 at 6.13.38 PM.jpeg">
        `;
    }

    if(opcion === 5){
        mensaje.innerHTML = "💫 Aventuras juntos , gracias por el amor que tu me tienes";
        galeria.innerHTML = `
            <img src="WhatsApp Image 2026-04-24 at 6.56.49 PM.jpeg">
            <img src="WhatsApp Image 2026-04-24 at 6.23.10 PM.jpeg">
            <img src="WhatsApp Image 2026-04-24 at 6.24.25 PM.jpeg">
        `;
    }

    if(opcion === 6){
        mensaje.innerHTML = "🎂 ¡Los mejores momentos!, que Dios bendiga tu vida y tu salud";
        galeria.innerHTML = `
            <img src="WhatsApp Image 2026-04-24 at 5.49.35 PM.jpeg">
            <img src="WhatsApp Image 2026-04-24 at 6.56.30 PM.jpeg">
            <img src="WhatsApp Image 2026-04-24 at 5.56.30 PM.jpeg">
        `;
    }
}

function volver(){
    document.getElementById("intro").style.display = "flex";
    document.getElementById("contenido").classList.add("oculto");
}