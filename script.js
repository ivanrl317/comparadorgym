const productos = [
    {
        nombre: "Mancuernas Ajustables 20kg",
        categoria: "mancuernas",
        precio: 49.99,
        peso: "20 kg",
        valoracion: 4.5
    },
    {
        nombre: "Barra Olímpica 220cm",
        categoria: "barras",
        precio: 129.99,
        peso: "20 kg",
        valoracion: 4.8
    },
    {
        nombre: "Banco de Pesas Plegable",
        categoria: "bancos",
        precio: 89.99,
        peso: "15 kg",
        valoracion: 4.3
    },
    {
        nombre: "Mancuernas Hexagonales 10kg",
        categoria: "mancuernas",
        precio: 34.99,
        peso: "10 kg",
        valoracion: 4.2
    }
];

const contenedor = document.getElementById("productos");
const filtro = document.getElementById("filtroCategoria");

function mostrarProductos(lista) {
    contenedor.innerHTML = "";

    lista.forEach(producto => {
        const div = document.createElement("div");
        div.classList.add("producto");

        div.innerHTML = `
            <h3>${producto.nombre}</h3>
            <span>Categoría: ${producto.categoria}</span>
            <span>Precio: €${producto.precio}</span>
            <span>Peso: ${producto.peso}</span>
            <span>Valoración: ⭐ ${producto.valoracion}</span>
        `;

        contenedor.appendChild(div);
    });
}

filtro.addEventListener("change", () => {
    const categoria = filtro.value;

    if (categoria === "todos") {
        mostrarProductos(productos);
    } else {
        const filtrados = productos.filter(
            p => p.categoria === categoria
        );
        mostrarProductos(filtrados);
    }
});

mostrarProductos(productos);
const productos = [
    {
        nombre: "Mancuernas Ajustables 20kg",
        categoria: "mancuernas",
        precio: 49.99,
        peso: "20 kg",
        valoracion: 4.5
    },
    {
        nombre: "Barra Olímpica 220cm",
        categoria: "barras",
        precio: 129.99,
        peso: "20 kg",
        valoracion: 4.8
    },
    {
        nombre: "Banco de Pesas Plegable",
        categoria: "bancos",
        precio: 89.99,
        peso: "15 kg",
        valoracion: 4.3
    },
    {
        nombre: "Mancuernas Hexagonales 10kg",
        categoria: "mancuernas",
        precio: 34.99,
        peso: "10 kg",
        valoracion: 4.2
    }
];

const contenedor = document.getElementById("productos");
const filtro = document.getElementById("filtroCategoria");

function mostrarProductos(lista) {
    contenedor.innerHTML = "";

    lista.forEach(producto => {
        const div = document.createElement("div");
        div.classList.add("producto");

        div.innerHTML = `
            <h3>${producto.nombre}</h3>
            <span>Categoría: ${producto.categoria}</span>
            <span>Precio: €${producto.precio}</span>
            <span>Peso: ${producto.peso}</span>
            <span>Valoración: ⭐ ${producto.valoracion}</span>
        `;

        contenedor.appendChild(div);
    });
}

filtro.addEventListener("change", () => {
    const categoria = filtro.value;

    if (categoria === "todos") {
        mostrarProductos(productos);
    } else {
        const filtrados = productos.filter(
            p => p.categoria === categoria
        );
        mostrarProductos(filtrados);
    }
});

mostrarProductos(productos);
