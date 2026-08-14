const propiedades_venta = [
    {
        nombre: 'Apartamento de lujo en zona exclusiva',
        src: './assets/img/imagen1.png',
        descripcion: 'Este apartamento de lujo está ubicado en una exclusiva zona residencial',
        ubicacion: '123 Luxury Lane, Prestige Suburb, CA 45678',
        habitaciones: 4,
        costo: 5000,
        smoke: false,
        pets: false
    },
    {
        nombre: 'Apartamento acogedor en la montaña',
        src: './assets/img/imagen2.png',
        descripcion: 'Este apartamento acogedor está situado en lo alto de una montaña con impresionantes vistas',
        ubicacion: '789 Mountain Road, Summit Peaks, CA 23456',
        habitaciones: 2,
        costo: 1200,
        smoke: true,
        pets: true
    },
    {
        nombre: 'Penthouse de lujo con terraza panorámica',
        src: './assets/img/imagen3.png',
        descripcion: 'Este penthouse de lujo ofrece una terraza panorámica con vistas espectaculares',
        ubicacion: '567 Skyline Avenue, Skyview City, CA 56789',
        habitaciones: 3,
        costo: 4500,
        smoke: false,
        pets: true
    },
    {
        nombre: 'Mansión moderna en las afueras',
        src: './assets/img/imagen1.png',
        descripcion: 'Hermosa mansión con amplios jardines y piscina privada.',
        ubicacion: '101 Countryside Drive, Greenfield, CA 98765',
        habitaciones: 6,
        costo: 12000,
        smoke: true,
        pets: true
    }
];

const propiedades_alquiler = [
    {
        nombre: 'Apartamento en el centro de la ciudad',
        src: './assets/img/imagen4.png',
        descripcion: 'Este apartamento de 2 habitaciones está ubicado en el corazón de la ciudad, cerca de todo.',
        ubicacion: '123 Main Street, Anytown, CA 91234',
        habitaciones: 2,
        costo: 2000,
        smoke: false,
        pets: true
    },
    {
        nombre: 'Apartamento luminoso con vista al mar',
        src: './assets/img/imagen5.png',
        descripcion: 'Este hermoso apartamento ofrece una vista impresionante al mar',
        ubicacion: '456 Ocean Avenue, Seaside Town, CA 56789',
        habitaciones: 3,
        costo: 2500,
        smoke: true,
        pets: true
    },
    {
        nombre: 'Condominio moderno en zona residencial',
        src: './assets/img/imagen6.png',
        descripcion: 'Este elegante condominio moderno está ubicado en una tranquila zona residencial',
        ubicacion: '123 Main Street, Anytown, CA 91234',
        habitaciones: 2,
        costo: 2200,
        smoke: false,
        pets: false
    },
    {
        nombre: 'Cabaña rústica cerca del bosque',
        src: './assets/img/imagen4.png',
        descripcion: 'Acogedora cabaña ideal para el descanso de fin de semana.',
        ubicacion: '88 Forest Trail, Timberville, CO 54321',
        habitaciones: 2,
        costo: 800,
        smoke: false,
        pets: true
    }
];

function renderizarTarjetas(arreglo, contenedorId, limite) {
    const contenedor = document.getElementById(contenedorId);
    if (!contenedor) return;

    let html = '';
    let contador = 0;

    for (let propiedad of arreglo) {

        if (contador >= limite) break;


        let smokeStatus = propiedad.smoke 
            ? '<p class="text-success"><i class="fas fa-smoking"></i> Permitido fumar</p>' 
            : '<p class="text-danger"><i class="fas fa-smoking-ban"></i> No se permite fumar</p>';

        let petsStatus = propiedad.pets 
            ? '<p class="text-success"><i class="fas fa-paw"></i> Mascotas permitidas</p>' 
            : '<p class="text-danger"><i class="fa-solid fa-ban"></i> No se permiten mascotas</p>';


        html += `
        <div class="col-md-4 mb-4">
            <div class="card">
              <img src="${propiedad.src}" class="card-img-top" alt="Imagen de ${propiedad.nombre}"/>
              <div class="card-body">
                <h5 class="card-title">${propiedad.nombre}</h5>
                <p class="card-text">${propiedad.descripcion}</p>
                <p><i class="fas fa-map-marker-alt"></i> ${propiedad.ubicacion}</p>
                <p><i class="fas fa-bed"></i> ${propiedad.habitaciones} Habitaciones</p>
                <p><i class="fas fa-dollar-sign"></i> ${propiedad.costo}</p>
                ${smokeStatus}
                ${petsStatus}
              </div>
            </div>
        </div>
        `;
        contador++;
    }
    contenedor.innerHTML = html;
}


renderizarTarjetas(propiedades_venta, 'venta', 3);
renderizarTarjetas(propiedades_alquiler, 'alquiler', 3);