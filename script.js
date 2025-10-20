
// DATOS DEL SITIO 

const imagenes = [
  {
    src: "https://m.media-amazon.com/images/I/71RK6+rx-xL._AC_SL1500_.jpg",
    alt: "Laptop gamer de alta gama con iluminación RGB"
  },
  {
    src: "https://dlcdnwebimgs.asus.com/files/media/8B74E7EE-B66A-4420-894E-3C3B980312EE/v1/img/design/color/strix-g-2022-pink.png",
    alt: "Laptop ASUS ROG Strix en color rosa con diseño moderno"
  }
];

const servicios = [
  { titulo: "Venta de laptops", desc: "Modelos para estudio, trabajo y gaming; nuevas y reacondicionadas." },
  { titulo: "Reparación y mantenimiento", desc: "Diagnóstico, cambio de disco/SSD, RAM, pantallas y limpieza interna." },
  { titulo: "Accesorios", desc: "Cargadores, mochilas, mouse, teclados, discos externos y más." },
  { titulo: "Soporte técnico", desc: "Instalación de software, recuperación de datos y optimización del sistema." }
];

const secciones = new Map([
  ["inicio", { titulo: "Bienvenida", tipo: "presentacion" }],
  ["servicios", { titulo: "Servicios", tipo: "servicios" }],
  ["ubicacion", { titulo: "Encuéntranos", tipo: "ubicacion" }],
  ["contacto", { titulo: "Reserva / Contacto", tipo: "contacto" }]
]);

const rutasValidas = new Set(secciones.keys());

// FUNCIONES AUXILIARES

function crearElemento(tag, props = {}, children = []) {
  const el = document.createElement(tag);
  Object.entries(props).forEach(([key, val]) => {
    if (key === "textContent") el.textContent = val;
    else if (key === "innerHTML") el.innerHTML = val;
    else el.setAttribute(key, val);
  });
  children.forEach(child => el.appendChild(child));
  return el;
}

// RENDERIZADO DE SECCIONES


function renderPresentacion() {
  const section = crearElemento("section", { id: "presentacion" });
  section.appendChild(crearElemento("h2", { textContent: "Bienvenida" }));

  imagenes.forEach(img => {
    const figure = crearElemento("figure");
    figure.appendChild(crearElemento("img", { src: img.src, alt: img.alt }));
    section.appendChild(figure);
  });

  section.appendChild(crearElemento("p", {
    textContent: "Somos una tienda local de laptops especializada en la venta de equipos nuevos y reacondicionados, reparación técnica y accesorios. Ofrecemos asesoría personalizada para elegir el equipo que mejor se adapte a tus necesidades y servicio técnico con garantía."
  }));

  const infoList = crearElemento("ul");
  const infoItems = [
    "Horario: Lunes–Sábado, 9:00 a. m. – 7:00 p. m.",
    "Dirección: Calle Principal #12, Independencia",
    'Tel / WhatsApp: <a href="https://wa.me/18094470830" target="_blank" rel="noopener">+1 809 447 0830</a>'
  ];
  infoItems.forEach(item => {
    infoList.appendChild(crearElemento("li", { innerHTML: item }));
  });
  section.appendChild(infoList);

  const redes = crearElemento("p", {
    innerHTML: 'Contáctanos en: <a href="https://wa.me/18094470830?text=¡Hola!%20Quiero%20informaci%C3%B3n%20sobre%20laptops." target="_blank" rel="noopener">WhatsApp</a> | <a href="https://instagram.com/tu_tienda_tech" target="_blank" rel="noopener">Instagram</a>'
  });
  section.appendChild(redes);

  return section;
}

function renderServicios() {
  const section = crearElemento("section", { id: "servicios" });
  section.appendChild(crearElemento("h2", { textContent: "Servicios" }));

  const contador = crearElemento("div", { id: "contador", textContent: "Cargando..." });
  section.appendChild(contador);

  const lista = crearElemento("ul", { id: "servicios-lista" });
  for (let i = 0; i < servicios.length; i++) {
    const item = servicios[i];
    const li = crearElemento("li");
    li.appendChild(crearElemento("strong", { textContent: item.titulo }));
    li.appendChild(crearElemento("p", { textContent: item.desc }));
    lista.appendChild(li);
  }
  section.appendChild(lista);

  // Contador animado
  let count = 0;
  const target = 130;
  const updateCount = () => {
    if (count < target) {
      count++;
      contador.textContent = `Hemos servido a +${count} clientes felices este mes`;
      setTimeout(updateCount, 20);
    } else {
      contador.textContent = `Hemos servido a +${target} clientes felices este mes`;
    }
  };
  updateCount();

  return section;
}

function renderUbicacion() {
  const section = crearElemento("section", { id: "ubicacion" });
  section.appendChild(crearElemento("h2", { textContent: "Encuéntranos" }));
  section.appendChild(crearElemento("p", {
    textContent: "Visítanos en nuestro local o usa el mapa para llegar fácilmente.",
    style: "text-align: center; margin-bottom: 1rem;"
  }));

  const mapDiv = crearElemento("div", { class: "map-container" });
  mapDiv.innerHTML = `<iframe src="https://maps.google.com/maps?q=Universidad%20Aut%C3%B3noma%20de%20Santo%20Domingo%20(UASD),%20Avenida%20Alma%20M%C3%A1ter,%20Ciudad%20Universitaria,%20Santo%20Domingo&z=15&output=embed" width="100%" height="100%" style="border:0" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Mapa de ubicación"></iframe>`;
  section.appendChild(mapDiv);

  return section;
}

function renderContacto() {
  const section = crearElemento("section", { id: "contacto" });
  section.appendChild(crearElemento("h2", { textContent: "Reserva / Contacto" }));

  const form = crearElemento("form", {
    method: "post",
    action: "mailto:contacto@elrayodigital.com",
    enctype: "text/plain"
  });

  const campos = [
    { id: "nombre", label: "Nombre", type: "text", placeholder: "Tu nombre", required: true },
    { id: "email", label: "Email", type: "email", placeholder: "tu@email.com", required: true },
    { id: "mensaje", label: "Mensaje", type: "textarea", placeholder: "Cuéntanos qué laptop buscas, problema técnico o fecha de visita.", rows: "5" }
  ];

  let i = 0;
  while (i < campos.length) {
    const campo = campos[i];
    const p = crearElemento("p");
    p.appendChild(crearElemento("label", { for: campo.id, textContent: campo.label }));
    if (campo.type === "textarea") {
      const textarea = crearElemento("textarea", {
        id: campo.id,
        name: campo.label,
        placeholder: campo.placeholder,
        rows: campo.rows || "4"
      });
      if (campo.required) textarea.setAttribute("required", "true");
      p.appendChild(textarea);
    } else {
      const input = crearElemento("input", {
        id: campo.id,
        name: campo.label,
        type: campo.type,
        placeholder: campo.placeholder
      });
      if (campo.required) input.setAttribute("required", "true");
      p.appendChild(input);
    }
    form.appendChild(p);
    i++;
  }

  form.appendChild(crearElemento("p", {}, [
    crearElemento("button", { type: "submit", textContent: "Enviar" })
  ]));

  section.appendChild(form);
  section.appendChild(crearElemento("p", {
    innerHTML: 'O escríbenos directo por <a href="https://wa.me/18094470830?text=Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20laptops" target="_blank" rel="noopener">WhatsApp</a>.'
  }));

  return section;
}


// CONTROLADOR DE NAVEGACIÓN

function mostrarSeccion(nombre) {
  const main = document.getElementById("main-content");
  main.innerHTML = "";

  if (!rutasValidas.has(nombre)) {
    nombre = "inicio";
  }

  let seccionHTML;
  switch (nombre) {
    case "inicio":
      seccionHTML = renderPresentacion();
      break;
    case "servicios":
      seccionHTML = renderServicios();
      break;
    case "ubicacion":
      seccionHTML = renderUbicacion();
      break;
    case "contacto":
      seccionHTML = renderContacto();
      break;
    default:
      seccionHTML = renderPresentacion();
  }

  main.appendChild(seccionHTML);
  history.pushState({ seccion: nombre }, "", `#${nombre}`);
}

// INICIALIZACIÓN

document.addEventListener("DOMContentLoaded", function () {
  const nav = document.getElementById("navbar");
  const enlaces = Array.from(secciones.keys()).map(key => {
    const link = crearElemento("a", {
      href: `#${key}`,
      textContent: secciones.get(key).titulo
    });
    link.addEventListener("click", (e) => {
      e.preventDefault();
      mostrarSeccion(key);
    });
    return link;
  });

  for (let i = 0; i < enlaces.length; i++) {
    nav.appendChild(enlaces[i]);
    if (i < enlaces.length - 1) {
      nav.appendChild(document.createTextNode(" | "));
    }
  }

  const hash = window.location.hash.substring(1) || "inicio";
  mostrarSeccion(hash);

  window.addEventListener("popstate", (e) => {
    const seccion = e.state?.seccion || "inicio";
    mostrarSeccion(seccion);
  });
});