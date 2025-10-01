📘 Documentación del proyecto Dondy Store
1. 📌 Descripción

Este proyecto es un catálogo en línea de zapatos que permite a los clientes:
Explorar productos con imágenes, tallas y precios.
Filtrar por categoría (Dama / Caballero).
Buscar por nombre en tiempo real.
Agregar productos al carrito con selección de talla y cantidad.
Calcular el total del carrito dinámicamente.
Enviar el pedido por WhatsApp de forma automática.
Contactar a la tienda mediante un formulario validado.
El front-end está construido como una página estática


2. 📂 Estructura del proyecto
/imagenes            -> Carpeta con imágenes del catálogo
/js
   ├─ productos.js   -> Contiene el catálogo en formato JSON (array de objetos)
   └─ app.js         -> Lógica de renderizado, carrito, filtros y envío a WhatsApp
/styles.css          -> Estilos personalizados
index.html           -> Página principal
politicas.html       -> Página de políticas de privacidad

3. 🛍️ Catálogo de productos
El catálogo se define en productos.js como un array de objetos:
const productos = [
  {
    id: 1,
    nombre: "COACH UNISEX",
    genero: "UNISEX",
    marca: "COACH",
    categoria: "Zapatos Dama, Zapatos Caballero",
    precio: 168000,
    imagen: "/imagenes/Zapatos/Dama/COACH UNISEX DAMA/COACH UNISEX DAMA.jpeg",
    imagen2: "/imagenes/Zapatos/Dama/COACH UNISEX DAMA/COACH UNISEX.jpeg",
    descripcion: "",
    tallas: ["35","36","37", "38", "39", "40", "41"],
  }
];

📌 Campos principales:
id: identificador único del producto.
nombre: nombre comercial.
genero: hombre, mujer, unisex.
marca: marca del zapato.
categoria: permite filtrar productos.
precio: en pesos colombianos.
imagen / imagen2: imágenes frontal y trasera.
tallas: tallas disponibles.

4. ⚙️ Lógica principal (app.js)

🔹 Renderizado del catálogo
Filtra por categoría o búsqueda de texto.
Muestra imagen frontal y trasera al pasar el mouse.
Incluye selector de talla y cantidad.
Botón para agregar al carrito.

🔹 Carrito de compras
Guarda productos seleccionados en memoria (let carrito = []).
Permite sumar cantidades si el mismo producto + talla ya existen.
Calcula subtotal y total dinámico.
Botón para eliminar items.

🔹 Envío por WhatsApp
Cuando el cliente confirma su carrito:
Se genera un mensaje con el detalle del pedido.
Se abre un wa.me con el número de la tienda.


Ejemplo de mensaje enviado:
Hola, quiero hacer un pedido:

- COACH UNISEX (talla 38): 2 x $168,000 = $336,000
- Nike Air Max (talla 40): 1 x $250,000 = $250,000

Total a pagar: $586,000
¡Gracias!

🔹 Formulario de contacto
Valida nombre, email y mensaje.
Marca campos inválidos con Bootstrap.
Muestra alerta de confirmación tras el envío simulado.

5. 🎨 Estilos
Bootstrap 5.3.2 para diseño responsivo.
CSS personalizado en styles.css para hover en imágenes y botón flotante de WhatsApp.

6. 🌐 Despliegue
Al ser una página estática, puede hospedarse en Miarroba

    ✅ 1. Subida de archivos a miarroba
            1. Entra a tu panel de miarroba ➜ Mis Webs.

            2. Haz clic en Administrar Archivos o usa FTP (más rápido si hay muchas imágenes).
    
            3. Sube todas las carpetas manteniendo la estructura anterior.

            4. Verifica que index.html está en la raíz.


    ✅ 2. Enlaces y JavaScript
        En tu index.html, revisa:

        <script src="/js/productos.js"></script>
        <script src="/js/app.js"></script>
        <link href="/styles.css" rel="stylesheet" />

        Cámbialo a:

        <script src="js/productos.js"></script>
        <script src="js/app.js"></script>
        <link href="styles.css" rel="stylesheet" />


    ✅ 3. Pruebas después de subir

        Limpia caché del navegador o abre en una ventana de incógnito.

        Ingresa a 👉 https://dondystore.webcindario.com/

        Verifica:
        - Imágenes cargan bien (sin errores 404 en la consola).
        - El catálogo y el carrito funcionan.
        - Envío a WhatsApp abre correctamente.