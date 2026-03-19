function reproducirSonido() {
    const sonido = new Audio("/sounds/clicksound.mp3");
    sonido.play();
}

const personajes = [
    {
        nombre: "Robin",
        descripcion: "Líder del equipo de los Jóvenes Titanes",
        imagen: "/images/robin.jpg"
    },
    {
        nombre: "Starfire",
        descripcion: "Princesa alienígena con poderes solares",
        imagen: "/images/starfire.jpg"
    },
    {
        nombre: "Chico Bestia",
        descripcion: "Puede transformarse en cualquier animal",
        imagen: "/images/chicobestia.jpg"
    },
    {
        nombre: "Cyborg",
        descripcion: "Mitad humano, mitad máquina",
        imagen: "/images/cyborg.jpg"
    },
    {
        nombre: "Raven",
        descripcion: "Controla magia oscura y emociones",
        imagen: "/images/raven.jpg"
    }
];

let indice = 0;

function actualizarCarrusel() {
    const imagen = document.getElementById("imagenCarrusel");
    const nombre = document.getElementById("nombrePersonaje");
    const descripcion = document.getElementById("descripcionPersonaje");

    // animación (desaparece)
    imagen.classList.add("fade");

    setTimeout(() => {
        imagen.src = personajes[indice].imagen;
        nombre.textContent = personajes[indice].nombre;
        descripcion.textContent = personajes[indice].descripcion;

        // vuelve a aparecer
        imagen.classList.remove("fade");
    }, 300);
}

function siguiente() {
    reproducirSonido(); // 👈 usa esto

    indice++;
    if (indice >= personajes.length) {
        indice = 0;
    }
    actualizarCarrusel();
}

function anterior() {
    reproducirSonido(); // 👈 usa esto

    indice--;
    if (indice < 0) {
        indice = personajes.length - 1;
    }
    actualizarCarrusel();
}

