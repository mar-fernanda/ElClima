window.addEventListener('load', () => {
    const alerta = document.createElement('div');
    alerta.textContent = "Cargando Reporte del Clima";
    alerta.style.position = "fixed";
    alerta.style.top = "20px";
    alerta.style.left = "50%";
    alerta.style.transform = "translateX(-50%)";
    alerta.style.backgroundColor = "deeppink";
    alerta.style.color = "white";
    alerta.style.padding = "10px 20px";
    alerta.style.borderRadius = "5px";
    alerta.style.zIndex = "1000";
    document.body.appendChild(alerta);

    setTimeout(() => {
        alerta.remove();
    }, 3000);
});

// 2️⃣ Banner de cookies
const botonCookies = document.querySelector('.cookies button');
const bannerCookies = document.querySelector('.cookies');

if (botonCookies && bannerCookies) {
    botonCookies.addEventListener('click', () => {
        bannerCookies.style.display = 'none';
    });
}

const tituloCiudad = document.getElementById('titulo-ciudad');
const ciudades = document.querySelectorAll('.ciudades p');

const temperaturas = {
    "San Clemente": ["-5 C° / 0 C°", "6 C° / 12 C°", "10 C° / 15 C°", "11 C° / 14 C°", "13 C° / 17 C°"],
    "Cartagena": ["20 C° / 25 C°", "21 C° / 26 C°", "22 C° / 27 C°", "23 C° / 28 C°", "24 C° / 29 C°"],
    "Santiago": ["10 C° / 15 C°", "11 C° / 16 C°", "12 C° / 17 C°", "13 C° / 18 C°", "14 C° / 19 C°"],
    "Constitucion": ["5 C° / 10 C°", "6 C° / 11 C°", "7 C° / 12 C°", "8 C° / 13 C°", "9 C° / 14 C°"]
};

const dias = document.querySelectorAll('.sanclem > div p:nth-child(3)'); // temperaturas

ciudades.forEach(ciudad => {
    ciudad.addEventListener('click', () => {
        // Cambiar título de la ciudad
        tituloCiudad.textContent = ciudad.textContent;

        // Cambiar temperaturas
        const temp = temperaturas[ciudad.textContent];
        dias.forEach((dia, index) => {
            dia.textContent = temp[index];
        });
    });
});
