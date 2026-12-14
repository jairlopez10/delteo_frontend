
const productosdb = [
    {
        id: 378,
        titulo: "Tiburon o Delfin Control Remoto",
        preciomayorista: 74900,
        precio: 89900,
        descripcion: '',
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto378-tiburon1.webp"
            },
            {
                tipo: "imagen",
                url: "/producto378-letra.webp"
            },
            {
                tipo: "imagen",
                url: "/producto378-tiburon2.webp"
            },
            {
                tipo: "imagen",
                url: "/producto378-tiburon3.webp"
            },
            
            {
                tipo: "imagen",
                url: "/producto378-delfin1.webp"
            },
            {
                tipo: "video",
                url: "/producto378-video.mp4"
            }
            
        ],
        // El carrusel sale en este orden tal cual (el video va de tercero). Sin esta
        // bandera la galería sube el video al primer puesto, como en el resto del catálogo.
        ordenfijo: true,
        status: "disponible",
        colores: [
            {
                id: 378,
                texto: "Tiburon"
            },
            {
                id: 399,
                texto: "Delfin",
                // Variante agotada: el boton sale marcado y no se puede elegir.
                // Para volver a venderla, borra esta linea.
                status: "NoStock"
            }
        ],
        edad: ["+8"],
        edad2: "+8",
        categoria: "punteria",
        genero: "unisex"
    },
    {
        id: 387,
        titulo: "Perro Caminador, Repetidor y de Sensor",
        preciomayorista: 69900,
        precio: 79900,
        descripcion: [''],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto387-1.webp"
            },
            {
                tipo: "imagen",
                url: "/producto387-2.webp"
            },
            {
                tipo: "imagen",
                url: "/producto387-3.webp"
            },
            {
                tipo: "imagen",
                url: "/producto387-4.webp"
            },
            {
                tipo: "imagen",
                url: "/producto387-5.webp"
            },
            {
                tipo: "imagen",
                url: "/producto387-6.webp"
            }
        ],
        status: "disponible",
        colores: [
            {
                id: 407,
                texto: "Cafe",
                status: "NoStock"
            },
            {
                id: 408,
                texto: "Blanco"
            },
            {
                id: 406,
                texto: "Blanco con Negro",
                status: "NoStock"
            }
            ],
        edad: ["+3"],
        edad2: "+3",
        categoria: "punteria",
        genero: "unisex"
    },
    {
        id: 388,
        titulo: "Lego de Minecraft y Luz de 239pcs",
        preciomayorista: 89900,
        precio: 74900,
        descripcion: [''],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto388-todos.webp"
            },
            {
                tipo: "imagen",
                url: "/producto388-azul1.webp"
            },
            {
                tipo: "imagen",
                url: "/producto388-azul2.webp"
            },
            {
                tipo: "imagen",
                url: "/producto388-rojo1.webp"
            },
            {
                tipo: "imagen",
                url: "/producto388-rojo2.webp"
            },
            {
                tipo: "imagen",
                url: "/producto388-verde1.webp"
            },
            {
                tipo: "imagen",
                url: "/producto388-verde2.webp"
            },
            {
                tipo: "imagen",
                url: "/producto388-morado1.webp"
            },
            {
                tipo: "imagen",
                url: "/producto388-morado2.webp"
            },
            {
                tipo: "imagen",
                url: "/producto388-instrucciones.webp"
            },
            {
                tipo: "video",
                url: "/producto388-video.mp4"
            }
        ],
        // El carrusel sale en este orden tal cual (el video va de segundo). Sin esta
        // bandera la galería sube el video al primer puesto, como en el resto del catálogo.
        ordenfijo: true,
        status: "disponible",
        colores: [
            {
                id: 390,
                texto: "Azul"
            },
            {
                id: 391,
                texto: "Verde"
            },
            {
                id: 389,
                texto: "Rojo"
            },
            {
                id: 388,
                texto: "Morado"
            }
            ],
        edad: ["+8"],
        edad2: "+8",
        categoria: "armables",
        genero: "unisex"
    },
    {
        id: 381,
        titulo: "Computador con Pantalla y Mousee",
        preciomayorista: 34900,
        precio: 64900,
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto2a.webp"
            },
            {
                tipo: "imagen",
                url: "/producto2b.webp"
            },
            {
                tipo: "imagen",
                url: "/producto2c.webp"
            },
            {
                tipo: "imagen",
                url: "/producto2d.webp"
            },
            {
                tipo: "imagen",
                url: "/producto2e.webp"
            },
            {
                tipo: "video",
                url: "/producto2f.mp4"
            }
        ],
        // El carrusel sale en este orden tal cual. Sin esta bandera la galeria
        // sube el video al primer puesto, como en el resto del catalogo.
        ordenfijo: true,
        status: "disponible",
        colores: [
            {
                id: 386,
                texto: "Princesas"
            },
            {
                id: 400,
                texto: "Spiderman"
            }
        ],
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "educativo",
        genero: "unisex"
    },
    {
        id: 376,
        titulo: "M416 Hidrogel Recargable con Luz y Humo",
        preciomayorista: 89900,
        precio: 129900,
        descripcion: ['Luz en el cañon', 'Mira telescopica', 'Proveedor extendido', 'Proveedor mediano' , 'Cañon corto' ,'Lanzadora', 'Bateria recargable', 'Cargador USB', 'Proveedor', 'Duracion bateria: 2h'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto376e.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto376f.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto376g.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto376a.webp" 
            },
            
        ],
        status: "disponible",
        colores: "Unicolor",
        edad: ["+8"],
        edad2: "+8",
        categoria: "punteria",
        genero: "ninos"
    },
    {
        id: 373,
        titulo: "Subfusil Hidrogel MP5 Recargable",
        preciomayorista: 74900,
        precio: 84900,
        descripcion: ['Laser', 'Luz en el cañon', 'Linterna', 'Lanzadora', 'Bateria recargable', 'Cargador USB', 'Proveedor', 'Duracion bateria: 2h'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto373a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto373b.webp" 
            },
            {
                tipo: "video",
                url: "/producto373c.mp4" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+8"],
        edad2: "+8",
        categoria: "punteria",
        genero: "ninos"
    },
    {
        id: 380,
        titulo: "Velociraptor Dinosaurio a Control y Vapor",
        preciomayorista: 74900,
        precio: 74900,
        descripcion: '',
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto380-dino1.webp"
            },
            {
                tipo: "imagen",
                url: "/producto380-dino2.webp"
            },
            {
                tipo: "imagen",
                url: "/producto380-medidas.webp"
            },
            {
                tipo: "video",
                url: "/producto380c.mp4"
            }
        ],
        // El carrusel sale en este orden tal cual. Sin esta bandera la galeria
        // sube el video al primer puesto, como en el resto del catalogo.
        ordenfijo: true,
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+6"],
        edad2: "+6",
        categoria: "punteria",
        genero: "unisex"
    },
    {
        id: 409,
        titulo: "Juego Basta y Uno Flip GRATIS",
        preciomayorista: 74900,
        precio: 59900,
        descripcion: ['Laser', 'Luz en el cañon', 'Linterna', 'Lanzadora', 'Bateria recargable', 'Cargador USB', 'Proveedor', 'Duracion bateria: 2h'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/pro409a.webp" 
            },
            {
                tipo: "imagen",
                url: "/pro409e.webp" 
            },
            {
                tipo: "imagen",
                url: "/pro409c.webp" 
            },
            {
                tipo: "imagen",
                url: "/pro409b.webp" 
            },
            {
                tipo: "imagen",
                url: "/pro409d.webp" 
            },
            
        ],
        status: "disponible",
        colores: "Unicolor",
        edad: ["+8"],
        edad2: "+8",
        categoria: "punteria",
        genero: "unisex"
    },
    {
        id: 374,
        titulo: "AK Hidrogel Recargable",
        preciomayorista: 59900,
        precio: 79900,
        descripcion: ['Luz en el cañon', 'Lanzadora', 'Bateria recargable', 'Cargador USB', 'Proveedor', 'Duracion bateria: 2h'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto374a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto374b.webp" 
            },
            {
                tipo: "video",
                url: "/producto374c.mp4" 
            },
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+8"],
        edad2: "+8",
        categoria: "punteria",
        genero: "ninos"
    },
    {
        id: 377,
        titulo: "PKM Hidrogel Recargable",
        preciomayorista: 69900,
        precio: 79900,
        descripcion: ['Luz en el cañon', 'Tripode', 'Lanzadora', 'Bateria recargable', 'Cargador USB', 'Proveedor', 'Duracion bateria: 2h'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto377a.webp" 
            },
            {
                tipo: "video",
                url: "/producto374c.mp4" 
            },
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+8"],
        edad2: "+8",
        categoria: "punteria",
        genero: "ninos"
    },
    {
        id: 384,
        titulo: "Nutria Relajante Respira",
        preciomayorista: 69900,
        precio: 69900,
        descripcion: [''],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto384a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto384b.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto384c.webp" 
            },
        ],
        status: "No Stock",
        colores: "Rosada, Gris, Azul, Cafe",
        edad: ["+0", "+3", "+6", "+8"],
        edad2: "+8",
        categoria: "punteria",
        genero: "ninos"
    },
    {
        id: 395,
        titulo: "MP5 Hidrogel Recargable con Luz y Humo",
        preciomayorista: 89900,
        precio: 74900,
        descripcion: ['Luz en el cañon', 'Humo en el cañon', 'Proveedor granada','Lanzadora', 'Bateria recargable', 'Cargador USB', 'Duracion bateria: 2h'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto395-3.webp"
            },
            
            {
                tipo: "imagen",
                url: "/producto395-2.webp"
            },
            
            {
                tipo: "imagen",
                url: "/producto395-4.webp"
            },
            {
                tipo: "imagen",
                url: "/producto395-5.webp"
            },
            {
                tipo: "video",
                url: "/producto395f.mp4"
            }
        ],
        // El carrusel sale en este orden tal cual. Sin esta bandera la galeria
        // sube el video al primer puesto, como en el resto del catalogo.
        ordenfijo: true,
        status: "disponible",
        colores: "Azul",
        edad: ["+8"],
        edad2: "+8",
        categoria: "punteria",
        genero: "ninos"
    },
    {
        id: 385,
        titulo: "Consola Game Box Ultra Recargable",
        preciomayorista: 69900,
        precio: 64900,
        descripcion: [''],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto385a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto385b.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto385c.webp" 
            },
        ],
        status: "disponible",
        colores: "Roja, Negra, Gris, Azul, Amarilla",
        edad: ["+6", "+8"],
        edad2: "+6",
        categoria: "punteria",
        genero: "unisex"
    },
    {
        id: 371,
        titulo: "Pistola de Agua Recargable",
        preciomayorista: 39900,
        precio: 59900,
        descripcion: ['Lanzadora agua', 'Luz y sonido', 'Proveedor mediano', 'Proveedor grande', 'Bateria recargable', 'Cargador USB'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto371a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto371b.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto371c.webp" 
            },
            {
                tipo: "video",
                url: "/producto371d.mp4" 
            },
            
        ],
        status: "disponible",
        colores: "Unicolor",
        edad: ["+8"],
        edad2: "+8",
        categoria: "punteria",
        genero: "ninos"
    },
    
    {
        id: 379,
        titulo: "Drifter Lancha Control Remoto",
        preciomayorista: 74900,
        precio: 109900,
        descripcion: '',
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto379a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto379b.webp" 
            },
            {
                tipo: "video",
                url: "/producto379c.mp4" 
            }
            
        ],
        status: "No stock",
        colores: "Unicolor",
        edad: ["+8"],
        edad2: "+8",
        categoria: "punteria",
        genero: "unisex"
    },
    {
        id: 382,
        titulo: "Dinosaurio Za Za",
        preciomayorista: 74900,
        precio: 49900,
        descripcion: '',
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto382a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto382b.webp" 
            },
        ],
        status: "disponible",
        colores: "Unicolor",
        edad: ["+8"],
        edad2: "+8",
        categoria: "punteria",
        genero: "unisex"
    },
    {
        id: 401,
        titulo: "M16 Hidrogel Recargable con Luz y Humo",
        preciomayorista: 89900,
        precio: 119900,
        descripcion: ['Luz en el cañon', 'Humo en el cañon', 'Proveedor granada','Lanzadora', 'Bateria recargable', 'Cargador USB', 'Duracion bateria: 2h'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto401a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto401b.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto401c.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto401d.webp" 
            }
            
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+8"],
        edad2: "+8",
        categoria: "punteria",
        genero: "ninos"
    },
    {
        id: 13,
        titulo: "Gimnasio Musical Interactivo para Bebe",
        preciomayorista: 69999,
        precio: 99900,
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto13b.webp"
            },
            {
                tipo: "imagen",
                url: "/producto13c.webp"
            },
            {
                tipo: "imagen",
                url: "/producto13d.webp"
            },
            {
                tipo: "imagen",
                url: "/producto13e.webp"
            },
        ],
        status: "disponible",
        colores: "Azul, Rosado",
        edad: ["+0"],
        edad2: "+0",
        categoria: "didacticos",
        genero: "unisex"
    },
    {
        id: 372,
        titulo: "Terrenaitor Carro Control Sensor",
        preciomayorista: 79900,
        precio: 99900,
        descripcion: ['Carro control', 'Luces y sonido', 'Manilla sensor', 'Control remoto', 'Lanza vapor de agua','Bateria recargable', 'Cargador USB'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto372a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto372b.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto372c.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto372d.webp" 
            },
            {
                tipo: "video",
                url: "/producto372d.mp4" 
            },
            {
                tipo: "video",
                url: "/producto372e.mp4" 
            }
            
        ],
        status: "disponible",
        seccion: 'Terrenaitor',
        colores: "Unicolor",
        edad: ["+6", "+8"],
        edad2: "+6",
        categoria: "punteria",
        genero: "ninos"
    },
    {
        id: 375,
        titulo: "Minigun Hidrogel Recargable",
        preciomayorista: 114900,
        precio: 129900,
        descripcion: ['Cañon giratorio', 'Lanzadora', 'Bateria recargable', 'Cargador USB', 'Proveedor', 'Duracion bateria: 2h'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto375b.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto375c.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto375d.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto375e.webp" 
            },
            {
                tipo: "video",
                url: "/producto375b.mp4" 
            }
        ],
        status: "disponible",
        colores: "Unicolor",
        edad: ["+8"],
        edad2: "+8",
        categoria: "punteria",
        genero: "ninos"
    },
    {
        id: 370,
        titulo: "Fulsil de Agua Recargable",
        preciomayorista: 59900,
        precio: 79900,
        descripcion: ['Lanzadora agua', 'Mira tactica', 'Proveedor mediano', 'Proveedor grande', 'Empuñadura', 'Culata', 'Sonido', 'Bateria recargable', 'Cargador USB'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto370a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto370b.webp" 
            },
            {
                tipo: "video",
                url: "/producto370c.mp4" 
            },
            
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+8"],
        edad2: "+8",
        categoria: "punteria",
        genero: "ninos"
    },
    {
        id: 50,
        titulo: "Lanzador MP5 Recargable Hidrogel",
        preciomayorista: 71900,
        precio: 84900,
        descripcion: ['Lanzadora', 'Gafas de protección', 'Cable USB (la lanzadora se carga directamente en la parte inferior)', '2 paquetes de orvis = 6,000 bolitas de hidrogel (dejar mínimo 3 horas en agua)', 'Tanque de munición', 'Culata', 'Gafas de protección'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto50a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto50c.webp" 
            },
            {
                tipo: "video",
                url: "/producto50b.mp4"
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+8"],
        edad2: "+8",
        categoria: "punteria",
        genero: "ninos"
    },
    {
        id: 303,
        titulo: "Lanzador AK47 Recargable Hidrogel",
        preciomayorista: 69900,
        precio: 89900,
        descripcion: ['Lanzadora', 'Silenciador', 'Gafas de protección', 'Batería', 'Cargador USB', '1 paquete de Orvis = 1,000 bolitas de hidrogel (dejar mínimo 3 horas en agua)', 'Tanque de munición', 'Manual de instrucciones'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto303a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto303c.webp" 
            },
            {
                tipo: "video",
                url: "/producto303b.mp4"
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+8"],
        edad2: "+8",
        categoria: "punteria",
        genero: "ninos"
    },
    {
        id: 277,
        titulo: "Lanzadora Hidrogel Larga con Gafas y 1.500 Orvis",
        preciomayorista: 76900,
        precio: 94900,
        referencia: "568C",
        descripcion: ['Lanzadora', 'Silenciador', 'Gafas de protección', 'Batería Recargable', 'Cargador USB', 'Tanque de munición', '1 paquete de Orvis = 1,000 bolitas de hidrogel (dejar mínimo 3 horas en agua)', 'Bípode plegable', 'Correa para colgarse la lanzadora', 'Manual de instrucciones'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto277a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+8"],
        edad2: "+8",
        categoria: "punteria",
        genero: "ninos"
    },
    {
        id: 51,
        titulo: "Pistola Recargable Hidrogel",
        preciomayorista: 49900,
        precio: 69900,
        descripcion: ['Lanzadora', 'Batería recargable', 'Cargador USB', 'Silenciador', 'Tanque de munición', '1 paquete de Orvis = 3,000 bolitas de hidrogel (dejar mínimo 3 horas en agua)', 'Manual de instrucciones' ],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto51a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto51b.webp" 
            },
            {
                tipo: "video",
                url: "/producto51c.mp4" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+8"],
        edad2: "+8",
        categoria: "punteria",
        genero: "ninos"
    },
    {
        id: 58,
        titulo: "Carro Control Sensor con Control Remoto y Vapor de Agua",
        preciomayorista: 84999,
        precio: 109900,
        descripcion: `¡Prepárate para una experiencia de conducción única con el Carro Control Sensor, Este vehículo te ofrece lo mejor de ambos mundos, combinando tecnología avanzada con la diversión clásica de los carros a control remoto.

        El control de sensor de movimiento te permite dirigir el carro simplemente moviendo la mano, lo que añade un nivel de interacción y emoción sin precedentes. ¡Es como si estuvieras controlando el carro con gestos mágicos! Además, el control convencional también está incluido para una experiencia de conducción tradicional.
        
        Este carro está equipado con luces brillantes que iluminan tu camino y sonidos realistas que te sumergen en una experiencia de conducción auténtica. Pero eso no es todo, ¡también lanza vapor de agua, creando efectos visuales impresionantes que emulan el escape de un vehículo real!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto58a.webp" 
            },
            {
                tipo: "video",
                url: "/producto58b.mp4" 
            }
        ],
        status: "No Stock",
        colores: "Rojo",
        edad: ["+6", "+8"],
        edad2: "+6",
        categoria: "carros-control",
        genero: "ninos"
    },
    {
        id: 355,
        titulo: "Tablero Magico Digital de Conejo Unisex",
        preciomayorista: 24500,
        precio: 30900,
        referencia: "",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto355a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto355b.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "educativo",
        genero: "unisex"
    },
    {
        id: 383,
        titulo: "Lámpara Luna Esfera",
        preciomayorista: 89900,
        precio: 44900,
        descripcion: ['Luz en el cañon', 'Mira telescopica', 'Proveedor extendido', 'Proveedor mediano' , 'Cañon corto' ,'Lanzadora', 'Bateria recargable', 'Cargador USB', 'Proveedor', 'Duracion bateria: 2h'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto383a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto383b.webp" 
            }
            
        ],
        status: "disponible",
        colores: "Luna",
        edad: ["+8"],
        edad2: "+8",
        categoria: "punteria",
        genero: "unisex"
    },
    {
        id: 179,
        titulo: "Organeta Vaca con Luz y Sonido",
        preciomayorista: 19900,
        precio: 28900,
        referencia: "",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto179a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+0", "+3"],
        edad2: "+3",
        categoria: "organetas-guitarras",
        genero: "unisex"
    },
    {
        id: 62,
        titulo: "Maleta Veterinaria Mascota (Rosada y Azul)",
        preciomayorista: 42999,
        precio: 59999,
        descripcion: `
        ¡La Maleta Veterinaria es la elección perfecta para los amantes de los animales y los futuros veterinarios! Este juguete transformable permite a los niños explorar el emocionante mundo de cuidar y curar a sus amigos peludos.
        
        Dentro de la maleta veterinaria, encontrarás una gama de accesorios esenciales para cuidar al adorable perro de juguete. Esto incluye un plato de comida, un peine para acicalar al peludo amigo, 2 cajas de comida, tijeras para cortar su pelaje, shampoo para mantenerlo limpio y un lavabo para darle un buen baño!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto62c.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto62a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto62b.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto62d.webp" 
            }
        ],
        status: "No Stock",
        colores: "Rosada, Azul",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "mascotas",
        genero: "unisex"
    },
    {
        id: 70,
        titulo: "Cry Baby Sorpresa Huevo",
        preciomayorista: 69900,
        precio: 79900,
        descripcion: `
        ¡Inspira a tu pequeña estrella musical con el Conjunto de Guitarra Eléctrica, Parlante y Micrófono! Este juguete musical es perfecto para que las jóvenes artistas exploren la música de manera creativa y divertida.
        
        La guitarra eléctrica es fácil de tocar y tiene un diseño atractivo, mientras que el parlante y el micrófono amplifican el sonido, permitiendo a las niñas tocar y cantar con estilo. También pueden conectar sus dispositivos favoritos para tocar junto a sus canciones preferidas!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto70a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto70b.webp" 
            },
            {
                tipo: "video",
                url: "/producto70c.mp4" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "munecas",
        genero: "ninas"
    },
    {
        id: 413,
        titulo: "Pato Bailarín con Luces y Música",
        preciomayorista: 32900,
        precio: 42900,
        descripcion: ['Baila solo', 'Luces de colores', 'Música', 'Camina y mueve las alas', 'Funciona con pilas', 'Botonera sencilla'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto413-1.webp"
            },
            {
                tipo: "imagen",
                url: "/producto413-2.webp"
            },
            {
                tipo: "imagen",
                url: "/producto413-3.webp"
            }
        ],
        status: "disponible",
        edad: ["+3"],
        edad2: "+3",
        categoria: "mascotas",
        genero: "unisex"
    },
    {
        id: 416,
        titulo: "Moto Armable de Bloques con Casco, 402 Piezas",
        preciomayorista: 37900,
        precio: 47900,
        descripcion: ['402 piezas', 'Casco armable aparte', 'Soporte para exhibirla', 'Manual guía paso a paso', 'Mide 16,5 x 10,5 cm armada', 'Cuatro colores'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto416-1.webp"
            },
            {
                tipo: "imagen",
                url: "/producto416-2.webp"
            },
            {
                tipo: "imagen",
                url: "/producto416-3.webp"
            },
            {
                tipo: "imagen",
                url: "/producto416-4.webp"
            },
            {
                tipo: "imagen",
                url: "/producto416-5.webp"
            },
            {
                tipo: "imagen",
                url: "/producto416-6.webp"
            },
            {
                tipo: "imagen",
                url: "/producto416-7.webp"
            }
        ],
        status: "disponible",
        colores: [
            {
                id: 422,
                texto: "Negra"
            },
            {
                id: 423,
                texto: "Verde"
            },
            {
                id: 424,
                texto: "Naranja"
            },
            {
                id: 425,
                texto: "Roja"
            }
            ],
        edad: ["+6", "+8"],
        edad2: "+6",
        categoria: "legos",
        genero: "unisex"
    },
    {
        id: 100,
        titulo: "Frozen con Microfono Alumbra Cabello",
        preciomayorista: 59900,
        precio: 64900,
        referencia: "SR9878-1",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto100a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "munecas",
        genero: "ninas"
    },
    {
        id: 52,
        titulo: "Lanzador Hidrogel M416 Automatica Recargable con 3.000 Orvis Hidrogel",
        preciomayorista: 89999,
        precio: 119900,
        descripcion: `¡Entra en la acción con la Pistola Lanzadora Automática de Bolas de Hidrogel, inspirada en el estilo de un M416! Este emocionante juguete te lleva a un mundo lleno de emociones y diversión mientras te sumerges en batallas simuladas y aventuras imaginativas.

        La pistola lanzadora automática, con su diseño estilo M416, te permite disparar ráfagas de bolas de hidrogel de manera continua con solo mantener presionado el gatillo. Con 1500 bolas de hidrogel incluidas, estarás listo para enfrentar cualquier desafío y mantener la emoción durante horas.
        
        Las bolas de hidrogel son seguras y biodegradables, lo que garantiza un juego responsable y sin preocupaciones!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto52a.webp" 
            }
        ],
        status: "Out Stock",
        colores: "Unicolor",
        edad: ["+8"],
        edad2: "+8",
        categoria: "punteria",
        genero: "ninos"
    },
    {
        id: 275,
        titulo: "Play Doh Doctor Dientes",
        preciomayorista: 28500,
        precio: 34900,
        referencia: "JD1218",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto275a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "educativo",
        genero: "unisex"
    },
    {
        id: 74,
        titulo: "Registradora con Carrito Mercado y Accesorios",
        preciomayorista: 71900,
        precio: 79900,
        descripcion: `
        ¡Sumérgete en la diversión de las compras con la Registradora de Juguete con Carrito de Mercado! Esta registradora cuenta con luces y sonidos realistas que hacen que las compras simuladas sean emocionantes. Incluye un carrito de mercado, elementos de mercado, una tarjeta de crédito y un lector de códigos de barras. Los niños pueden jugar como cajeros, clientes o dueños de tiendas, fomentando la creatividad y las habilidades matemáticas. ¡Prepárate para horas de juego y aprendizaje mientras exploras el mundo de las compras y el comercio!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto74a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto74b.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "doctor-cocina",
        genero: "ninas"
    },
    {
        id: 115,
        titulo: "Peluche Minie Mouse",
        preciomayorista: 28900  ,
        precio: 39900,
        referencia: "HD028-40",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto115a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+0", "+3", "+6", "+8"],
        edad2: "+3",
        categoria: "peluches",
        genero: "ninas"
    },  
    {
        id: 349,
        titulo: "Cry Baby Caminadora en Caja",
        preciomayorista: 52900,
        precio: 65900,
        referencia: "L0426-1",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto349a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "munecas",
        genero: "ninas"
    },
    {
        id: 53,
        titulo: "Spiderman Bailarin, Luces y Sonido",
        preciomayorista: 29999,
        precio: 39999,
        descripcion: `¡Experimenta la emoción de Spider-Man en una nueva dimensión con el Spider-Man Bailarín con Luces y Sonido! Este juguete te llevará directamente al mundo del famoso superhéroe arácnido mientras se mueve, brilla y suena al ritmo de la acción.

        Spider-Man cobra vida con movimientos de baile divertidos y realistas que te harán sonreír. Sus luces brillantes añaden un toque de magia y emoción mientras iluminan el camino hacia la diversión. Además, con sonidos auténticos, te sentirás como si estuvieras en el corazón de una verdadera batalla contra villanos.
        
        Este Spider-Man bailarín es fácil de activar con solo colocar 3 pilas AA!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto53a.webp" 
            },
            {
                tipo: "video",
                url: "/producto53b.mp4" 
            }
        ],
        status: "No Stock",
        colores: "Rojo",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "carros-impulso",
        genero: "ninos"
    },
    {
        id: 76,
        titulo: "Maquillaje Luna Juguete",
        preciomayorista: 21999,
        precio: 39999,
        descripcion: `¡Deja que la creatividad brille como la luna con este Maquillaje para Niñas en Forma de Luna! Este set de maquillaje es una manera mágica de permitir que las jóvenes artistas exploren el mundo del maquillaje de manera segura y divertida.

        El maquillaje en forma de luna tiene un diseño encantador que hará que las niñas se sientan como auténticas artistas del maquillaje. Incluye una paleta de colores suaves y brillantes que les permite crear looks mágicos y creativos!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto76a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+6", "+8"],
        edad2: "+3",
        categoria: "maquillaje",
        genero: "ninas"
    },
    {
        id: 78,
        titulo: "Pista Carros Estilo Cocodrilo",
        preciomayorista: 59999,
        precio: 79999,
        descripcion: `¡Prepárate para una emocionante aventura en la Pista de Carros Cocodrilo! Esta pista de carreras es el lugar perfecto para que los amantes de la velocidad y la acción pongan a prueba sus habilidades.

        La pista incluye un carro de impulso que está listo para la carrera. Coloca el carro en la pista y dale un fuerte impulso para que comience a moverse a toda velocidad. La pista en sí tiene dos vueltas de 360 grados que agregarán emoción y giros alocados a la carrera.
        
        Pero eso no es todo, el desafío principal de la pista es el enorme obstáculo en forma de cabeza de cocodrilo que se interpone en el camino de los carros. Los pilotos deben navegar hábilmente alrededor del cocodrilo para evitar chocar y mantenerse en la pista!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto78a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto78b.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "carros-impulso",
        genero: "ninos"
    },
    {
        id: 101,
        titulo: "Muñeca Doctora Juguetes con Luz en El Cabello",
        preciomayorista: 57900,
        precio: 64900,
        referencia: "SR9885",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto101a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "munecas",
        genero: "ninas"
    },
    
    {
        id: 14,
        titulo: "Carro a Control Remoto con Efecto Vapor",
        preciomayorista: 77900,
        precio: 99900,
        descripcion: `¡Acelera hacia la diversión con nuestro Carro a Control Remoto con Efecto Vapor! Este impresionante vehículo combina la emoción de la velocidad con un toque de magia gracias a su capacidad para lanzar vapor de agua, ¡simulando un efecto de nitro!

        Equipado con luces brillantes y sonidos realistas, este carro se convierte en una experiencia multisensorial que cautivará a los entusiastas de todas las edades. Su diseño llamativo y su potente rendimiento hacen que cada giro sea una aventura emocionante.
        
        Y lo mejor de todo, este carro es de batería recargable. Conéctalo y carga para estar listo para la acción en poco tiempo!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto14a.webp"
            },
            {
                tipo: "imagen",
                url: "/producto14b.webp"
            },
            {
                tipo: "video",
                url: "/producto14c.mp4"
            }
        ],
        status: "No Stock",
        colores: "Rojo, Morado",
        edad: ["+6", "+8"],
        edad2: "+3",
        categoria: "carros-control",
        genero: "ninos"
    },
    {
        id: 69,
        titulo: "Kit Guitarra con Parlante y Microfono",
        preciomayorista: 135900,
        precio: 159900,
        descripcion: `
        ¡Inspira a tu pequeña estrella musical con el Conjunto de Guitarra Eléctrica, Parlante y Micrófono! Este juguete musical es perfecto para que las jóvenes artistas exploren la música de manera creativa y divertida.
        
        La guitarra eléctrica es fácil de tocar y tiene un diseño atractivo, mientras que el parlante y el micrófono amplifican el sonido, permitiendo a las niñas tocar y cantar con estilo. También pueden conectar sus dispositivos favoritos para tocar junto a sus canciones preferidas!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto69a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+6", "+8"],
        edad2: "+3",
        categoria: "educativo",
        genero: "ninas"
    },
    {
        id: 114,
        titulo: "Kit Maquillaje con Secador de Uñas",
        preciomayorista: 35000,
        precio: 41900,
        referencia: "3028-7",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto114a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+6", "+8"],
        edad2: "+3",
        categoria: "maquillaje",
        genero: "ninas"
    },
    {
        id: 131,
        titulo: "Playdoh de Pulpo",
        preciomayorista: 33900,
        precio: 44900,
        referencia: "2902B",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto131a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "didacticos",
        genero: "unisex"
    },
    {
        id: 15,
        titulo: "Carro a Control Remoto Estilo Ferrari",
        preciomayorista: 28990,
        precio: 53900,
        descripcion: `¡Experimenta la emoción de la velocidad con nuestro Carro a Control Remoto Ferrari! Este vehículo de alta calidad captura la elegancia y la potencia de un Ferrari, ofreciéndote una experiencia de conducción excepcional.

        Con detalles auténticos y un diseño elegante que emula la estética icónica de Ferrari, este carro a control remoto es un deleite visual y funcional. Equipado con batería recargable, simplemente conéctalo para recargarlo y estar listo para dominar la pista una vez más.
        
        Controla cada giro y maniobra con el control remoto intuitivo, permitiendo que te conviertas en el conductor de tu propia aventura!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto15b.webp"
            },
            {
                tipo: "imagen",
                url: "/producto15a.webp"
            }
        ],
        status: "No Stock",
        colores: "Amarillo, Rojo",
        edad: ["+6", "+8"],
        edad2: "+6",
        categoria: "carros-control",
        genero: "ninos"
    },
    {
        id: 118,
        titulo: "Bebe Sonido con Sleeping y Canguro",
        preciomayorista: 51900,
        precio: 62900,
        referencia: "XMY8024",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto118a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "munecas",
        genero: "ninas"
    },
    {
        id: 6,
        titulo: "Dinosaurio Rex con Movimiento Luces Sonido",
        preciomayorista: 29999,
        precio: 36999,
        descripcion: `¡Transporta a tu pequeño a la era de los dinosaurios con nuestro Dinosaurio Rex! Este magnífico amigo prehistórico está lleno de emocionantes luces brillantes, sonidos realistas y un movimiento fascinante en su cuerpo, garras y cola, este dinosaurio cobra vida en las manos de tu hijo. Cada paso es una aventura asombrosa mientras el dinosaurio camina y se balancea con autenticidad, creando momentos de maravilla y diversión.
        
        La interacción es clave: los niños adorarán activar los sonidos y movimientos con solo tocar un botón. Y para potenciar la diversión, este dinosaurio es fácil de alimentar. Simplemente coloca 3 pilas AA y estarás listo para la acción!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto6a.webp"
            },
            {
                tipo: "imagen",
                url: "/producto6b.webp"
            },
            {
                tipo: "video",
                url: "/producto6c.mp4"
            }
        ],
        status: "No Stock",
        colores: "Verde",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "dinosaurios",
        genero: "ninos"
    },
    {
        id: 77,
        titulo: "Maquillaje Unicornio Juguete",
        preciomayorista: 21900,
        precio: 32900,
        descripcion: `¡Deja que la creatividad de un Unicornio con este Maquillaje para Niñas en Forma de Unicornio! Este set de maquillaje es una manera mágica de permitir que las jóvenes artistas exploren el mundo del maquillaje de manera segura y divertida.

        El maquillaje en forma de luna tiene un diseño encantador que hará que las niñas se sientan como auténticas artistas del maquillaje. Incluye una paleta de colores suaves y brillantes que les permite crear looks mágicos y creativos!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto77a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+6", "+8"],
        edad2: "+3",
        categoria: "maquillaje",
        genero: "ninas"
    },
    {
        id: 59,
        titulo: "Maleta Tocador con Accesorios",
        preciomayorista: 29900,
        precio: 39999,
        descripcion: `¡Lleva la diversión y la belleza a un nivel superior con la Maleta Tocador para Niñas! Este juguete es perfecto para que las pequeñas exploren su creatividad y se sumerjan en el emocionante mundo de la moda y el maquillaje.

        Dentro de esta maleta mágica, encontrarán 3 esmaltes de uñas para crear manicuras encantadoras, 1 peinilla para peinar y arreglar su cabello, y 1 secador de juguete para simular el secado y el estilismo del cabello.
        
        Pero eso no es todo, también podrán disfrutar de 3 anillos, 3 pulseras y 1 collar para añadir un toque de glamour a su estilo. Con 2 labiales de juguete en tonos divertidos, podrán experimentar con colores y expresar su personalidad!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto59a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto59b.webp" 
            }
        ],
        status: "No Stock",
        colores: "Rosado",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "maquillaje",
        genero: "ninas"
    },
    {
        id: 1,
        titulo: "Kit de Uñas X12 con Brillos",
        preciomayorista: 4900,
        precio: 9900,
        descripcion: `¡Fusionamos diversión y creatividad en nuestro kit de uñas encantadoras! Diseñado especialmente para niñas de 3 a 7 años, este kit les brinda la oportunidad de explorar su lado artístico mientras se divierten.

        Con 12 uñas en colores vibrantes y diseños encantadores, cada uña es una pequeña obra maestra lista para ser creada. Desde delicadas flores hasta brillantes estrellas, ¡serán princesitas creativas!
        
        El kit incluye un tubito de pegamento suave y seguro para que las uñas permanezcan en su lugar durante todas las aventuras. Y para el toque final mágico, nuestro frasquito de brillo añade destellos y colores chispeantes a cada creación.`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto1b.webp"
            },
            {
                tipo: "imagen",
                url: "/producto1c.webp"
            },
            {
                tipo: "imagen",
                url: "/producto1d.webp"
            },
            {
                tipo: "imagen",
                url: "/producto1a.webp"
            }
        ],
        status: "No Stock",
        colores: "Rosado",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "maquillaje",
        genero: "ninas"
    },
    {
        id: 33,
        titulo: "Patito Burbujeante Bailarin",
        preciomayorista: 33900,
        precio: 49900,
        descripcion: `¡Conoce a nuestro Patito Bailarín Burbujeante, el compañero de diversión definitivo para tus pequeños! Este encantador juguete combina la magia de la música, el baile y las burbujas para brindar horas interminables de entretenimiento.

        Nuestro Patito Bailarín no solo se mueve al ritmo de melodías alegres, sino que también lanza burbujas mágicas que agregarán un toque de fantasía a cada juego. Imagina la emoción en los ojos de tus niños mientras ven cómo las burbujas flotan y giran a su alrededor!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto33a.webp" 
            },
            {
                tipo: "video",
                url: "/producto33b.mp4" 
            }
        ],
        status: "No Stock",
        colores: "Amarillo",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "carros-impulso",
        genero: "unisex"
    },
    {
        id: 54,
        titulo: "Iron Man Bailarin, Luces y Sonido",
        preciomayorista: 29999,
        precio: 39999,
        descripcion: `¡Lleva la acción de Iron Man a tu casa con el Iron Man Bailarín con Luces y Sonido! Este emocionante juguete te permite experimentar la elegancia tecnológica de Tony Stark mientras se mueve, se ilumina y suena al ritmo de la aventura.

        Iron Man cobra vida con movimientos de baile sorprendentes y auténticos, que te harán sentir como si estuvieras en medio de una batalla épica. Sus luces brillantes agregan un toque de magia y realismo a la experiencia, mientras que los sonidos te transportan al mundo del genio multimillonario y su traje tecnológico.
        
        Este Iron Man bailarín es fácil de activar, solo necesitas 3 pilas AA!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto54a.webp" 
            },
            {
                tipo: "video",
                url: "/producto54b.mp4" 
            }
        ],
        status: "No Stock",
        colores: "Amarillo",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "carros-impulso",
        genero: "ninos"
    },
    {
        id: 61,
        titulo: "Maleta Cocina con Accesorios",
        preciomayorista: 26999,
        precio: 39999,
        descripcion: `¡La Maleta Cocina es el sueño de todo chef! Este juguete versátil y emocionante permite a los pequeños cocineros llevar la diversión de la cocina a donde quieran.

        Esta maleta se convierte en una cocina completamente equipada en cuestión de segundos, lo que la hace perfecta para llevar a fiestas de juegos, a casa de amigos o a cualquier lugar donde la imaginación culinaria esté lista para despegar.
        
        Dentro de la maleta cocina, encontrarás una variedad de accesorios esenciales para preparar deliciosas comidas, incluyendo tenedores, cuchillos, cucharas, vasos y hasta un surtido de vegetales para cortar y cocinar. Además, algunas ollas y sartenes están listas para recibir ingredientes imaginarios!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto61a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto61b.webp" 
            }
        ],
        status: "No Stock",
        colores: "Rosada",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "doctor-cocina",
        genero: "ninas"
    },
    {
        id: 30,
        titulo: "Bumble Bee Bailarin, Luces y Sonido",
        preciomayorista: 29999,
        precio: 39999,
        descripcion: `¡Lleva la diversión a un nivel vibrante con nuestro Bumble Bee Bailarín! Este juguete encantador combina movimiento, luces y sonidos en una experiencia llena de alegría y entretenimiento.

        Observa con asombro mientras el Bumble Bee cobra vida con movimientos animados y cautivadores. Sus luces brillantes iluminan su camino mientras realiza sus pasos de baile únicos, y su sonido alegre añade una banda sonora emocionante a cada movimiento.
        
        Este Bumble Bee Bailarín es impulsado por 3 pilas AA.`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto30a.webp" 
            },
            {
                tipo: "video",
                url: "/producto30b.mp4" 
            }
        ],
        status: "No Stock",
        colores: "Amarillo",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "carros-impulso",
        genero: "ninos"
    },
    {
        id: 60,
        titulo: "Maleta Tocador con Luz y Sonido",
        preciomayorista: 70999,
        precio: 86999,
        descripcion: `¡La Maleta Tocador de Luces, Sonido y Accesorios es el sueño de toda niña hecho realidad! Este versátil y encantador juguete proporciona horas de diversión creativa mientras permite a las pequeñas explorar el mundo de la moda y la belleza.

        Esta maleta única se transforma en un tocador brillante y mágico con solo un par de pasos. Cuando se abre, revela un mundo de luces brillantes y sonidos encantadores que hacen que la experiencia sea aún más emocionante. El espejo incorporado agrega un toque de autenticidad a la diversión.
        
        Dentro de la maleta tocador, encontrarás una gama de accesorios que incluyen un secador, un cepillo, 3 pulseras, 3 esmaltes de uñas en colores deslumbrantes, 1 collar y 4 anillos!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto60a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto60b.webp" 
            }
        ],
        status: "No Stock",
        colores: "Rosada",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "maquillaje",
        genero: "ninas"
    },
    {
        id: 176,
        titulo: "Sonajero Digital Musical",
        preciomayorista: 14999,
        precio: 19999,
        referencia: "",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto176a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+0"],
        edad2: "+3",
        categoria: "didacticos",
        genero: "unisex"
    },
    {
        id: 31,
        titulo: "Mesa Proyector con Tanque de Agua, 8 Rompecabezas, 12 Marcadores, Sellos",
        preciomayorista: 81900,
        precio: 94900,
        descripcion: `¡Despierta la creatividad y la diversión con nuestro Set de Mesa Proyector y Actividades Todo en Uno! Este conjunto emocionante ofrece una amplia gama de experiencias interactivas y creativas, perfectas para horas de entretenimiento y aprendizaje.

        Con el proyector integrado, los niños podrán sumergirse en un mundo de imágenes y sonidos sorprendentes y emocionantes. El set incluye 12 marcadores que les permitirán crear obras maestras únicas, así como un tablero borrable para dar rienda suelta a su creatividad una y otra vez. Ademas, para una pausa refrescante, el set también incluye un tanque de agua con una copa para servirla, añadiendo un toque de realismo y diversión. Los 8 rompecabezas, 2 sellos con tinta y 4 discos de proyección ofrecen una amplia variedad de actividades para mantener a los niños comprometidos y estimulados!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto31a.webp" 
            },
            {
                tipo: "video",
                url: "/producto31b.mp4" 
            }
        ],
        status: "No Stock",
        colores: "Amarillo",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "didacticos",
        genero: "unisex"
    },
    {
        id: 56,
        titulo: "Carro Abre Puertas Recargable Control Remoto",
        preciomayorista: 61999,
        precio: 72999,
        descripcion: `¡Experimenta la elegancia y la diversión de la carretera con el Carro a Control Remoto Estilo Mini Cooper! Este vehículo de juguete te ofrece una experiencia de conducción realista con un toque de lujo y estilo.

        El diseño detallado y auténtico de este carro estilo Mini Cooper te hará sentir como si estuvieras al volante de un vehículo de lujo. Pero la diversión no se detiene ahí. Con el control remoto incluido, puedes abrir y cerrar las puertas del carro, añadiendo un nivel adicional de realismo y juego interactivo.
        
        Las luces brillantes y los sonidos realistas hacen que tu experiencia de conducción sea aún más emocionante. Puedes encender los faros para iluminar tu camino y escuchar los sonidos del motor mientras te desplazas por la pista!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto56a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto56b.webp" 
            }
        ],
        status: "No Stock",
        colores: "Rojo, Amarillo",
        edad: ["+6", "+8"],
        edad2: "+6",
        categoria: "carros-control",
        genero: "ninos"
    },
    {
        id: 75,
        titulo: "Maleta Constructor con Accesorios",
        preciomayorista: 41999,
        precio: 54900,
        descripcion: `¡Lleva la emoción de la construcción a cualquier lugar con la Maleta Constructora 2 en 1! Este innovador juguete es perfecto para los jóvenes constructores que desean llevar su taller a donde quieran.

        La maleta se abre para revelar un taller completo con herramientas, tornillos y todo lo que los niños necesitan para construir sus propias creaciones. Incluso incluye una sierra de juguete para proyectos de "corte". Los niños pueden explorar su creatividad y aprender sobre la construcción mientras juegan.
        
        Cuando terminan de jugar, el taller se cierra y se convierte en una maleta que pueden cargar en la espalda como una mochila. Es perfecta para llevarla a casa de un amigo, al parque o a cualquier lugar donde la imaginación de los niños los lleve!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto75a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto75b.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "didacticos",
        genero: "ninos"
    },
    {
        id: 79,
        titulo: "Pista Carros Estilo Tiburon",
        preciomayorista: 59999,
        precio: 79999,
        descripcion: `¡Prepárate para una emocionante aventura en la Pista de Carros Tiburon! Esta pista de carreras es el lugar perfecto para que los amantes de la velocidad y la acción pongan a prueba sus habilidades.

        La pista incluye un carro de impulso que está listo para la carrera. Coloca el carro en la pista y dale un fuerte impulso para que comience a moverse a toda velocidad. La pista en sí tiene dos vueltas de 360 grados que agregarán emoción y giros alocados a la carrera.
        
        Pero eso no es todo, el desafío principal de la pista es el enorme obstáculo en forma de cabeza de Tiburon que se interpone en el camino de los carros. Los pilotos deben navegar hábilmente alrededor del tiburon para evitar chocar y mantenerse en la pista!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto79a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto79b.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "carros-impulso",
        genero: "ninos"
    },
    {
        id: 105,
        titulo: "Shakira Mediana",
        preciomayorista: 28900,
        precio: 39900,
        referencia: "XW155-35",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto105a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+6", "+8"],
        edad2: "+3",
        categoria: "maquillaje",
        genero: "ninas"
    },
    
    {
        id: 116,
        titulo: "Peluche Mario Bros",
        preciomayorista: 29900,
        precio: 39900,
        referencia: "8901",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto116a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+0", "+3", "+6", "+8"],
        edad2: "+3",
        categoria: "peluches",
        genero: "ninas"
    },
    {
        id: 108,
        titulo: "Kit de Belleza 52 Piezas",
        preciomayorista: 68900,
        precio: 99900,
        referencia: "",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto108a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto108b.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+6", "+8"],
        edad2: "+3",
        categoria: "maquillaje",
        genero: "ninas"
    },
    {
        id: 148,
        titulo: "Vengadores X4 Blister",
        preciomayorista: 29900,
        precio: 39900,
        referencia: "63215",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto148a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "munecos",
        genero: "ninos"
    },
    
    {
        id: 168,
        titulo: "Peluche Chimuelo",
        preciomayorista: 15900,
        precio: 29900,
        referencia: "845212",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto168a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+0", "+3", "+6", "+8"],
        edad2: "+3",
        categoria: "peluches",
        genero: "unisex"
    },
    {
        id: 167,
        titulo: "Boquitoqui de Personajes",
        preciomayorista: 19900,
        precio: 29900,
        referencia: "",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto167a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Avengers, Mickey Mouse, Cars, Frozen",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "munecos",
        genero: "unisex"
    },
    {
        id: 174,
        titulo: "Lego X1 de Personajes",
        preciomayorista: 3500,
        precio: 5900,
        referencia: "",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto174a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "legos",
        genero: "ninos"
    },
    {
        id: 181,
        titulo: "Cry Baby Doctora",
        preciomayorista: 31900,
        precio: 39900,
        referencia: "KQ508",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto181a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "munecas",
        genero: "ninas"
    },
    {
        id: 178,
        titulo: "Triceratops con Movimiento, Luces y Sonido",
        preciomayorista: 31900,
        precio: 37900,
        referencia: "",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto178a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3"],
        edad2: "+3",
        categoria: "dinosaurios",
        genero: "unisex"
    },
    {
        id: 180,
        titulo: "Organeta Gusano con Luz y Sonido",
        preciomayorista: 19900,
        precio: 28900,
        referencia: "3019",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto180a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+0", "+3"],
        edad2: "+3",
        categoria: "organetas-guitarras",
        genero: "unisex"
    },
    {
        id: 182,
        titulo: "Organeta Granja con Luz y Sonido",
        preciomayorista: 17900,
        precio: 25900,
        referencia: "",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto182a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+0", "+3"],
        edad2: "+3",
        categoria: "organetas-guitarras",
        genero: "unisex"
    },
    {
        id: 186,
        titulo: "Organeta Perro con Luz y Sonido",
        preciomayorista: 32900,
        precio: 42900,
        referencia: "5577",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto186a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+0", "+3"],
        edad2: "+3",
        categoria: "organetas-guitarras",
        genero: "unisex"
    },
    {
        id: 187,
        titulo: "Organeta Caballo con Luz y Sonido",
        preciomayorista: 32900,
        precio: 42900,
        referencia: "5577",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto187a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+0", "+3"],
        edad2: "+3",
        categoria: "organetas-guitarras",
        genero: "unisex"
    },
    {
        id: 188,
        titulo: "Pistola con Laser Lanza Dardos e Hidrogel",
        preciomayorista: 16900,
        precio: 29900,
        referencia: "M138-C",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto188a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+6", "+8"],
        edad2: "+3",
        categoria: "punteria",
        genero: "ninos"
    },
    {
        id: 359,
        titulo: "Registradora Musical con Mercado, Dinero y Canasta",
        preciomayorista: 79900,
        precio: 94900,
        referencia: "5911",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto359a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "doctor-cocina",
        genero: "ninas"
    },
    {
        id: 354,
        titulo: "Tablero Magico Digital de Dinosaurio",
        preciomayorista: 28900,
        precio: 34900,
        referencia: "TB25",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto354a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "educativo",
        genero: "unisex"
    },
    {
        id: 218,
        titulo: "Lego Transformer 527 Pcs",
        preciomayorista: 66900,
        precio: 78900,
        referencia: "55031",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto218a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto218b.webp" 
            } 
        ],
        status: "No Stock",
        colores: "Optimus Prime, Bumblee Bee",
        edad: ["+6", "+8"],
        edad2: "+3",
        categoria: "legos",
        genero: "ninos"
    },
    {
        id: 271,
        titulo: "Lego Transformers de 816 Piezas",
        preciomayorista: 69900,
        precio: 84900,
        referencia: "98271/72",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto271a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto271a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+6", "+8"],
        edad2: "+3",
        categoria: "legos",
        genero: "ninos"
    },
    {
        id: 281,
        titulo: "Lego Avengers de 273 Piezas",
        preciomayorista: 29900,
        precio: 39900,
        referencia: "",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto281a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+6", "+8"],
        edad2: "+3",
        categoria: "legos",
        genero: "ninos"
    },
    {
        id: 107,
        titulo: "Muñeca Cry Baby Orina con Pañal y Tetero",
        preciomayorista: 34900,
        precio: 49900,
        referencia: "KQ-508",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto107a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "munecas",
        genero: "ninas"
    },
    {
        id: 248,
        titulo: "LOL con Huevo Sorpresa Blister",
        preciomayorista: 19900,
        precio: 24900,
        referencia: "2018-35-2B",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto248a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "munecas",
        genero: "ninas"
    },
    {
        id: 135,
        titulo: "Barbie Sirena con Luz y Sonido",
        preciomayorista: 17900,
        precio: 23900,
        referencia: "SR3390",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto135a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "munecas",
        genero: "ninas"
    },
    {
        id: 249,
        titulo: "Dinosaurio para Pintar",
        preciomayorista: 13900,
        precio: 21900,
        referencia: "AN808",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto249a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "educativo",
        genero: "ninos"
    },
    {
        id: 170,
        titulo: "Baby Yoda X3 en Blister",
        preciomayorista: 14900,
        precio: 21900,
        referencia: "19011",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto170a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "munecos",
        genero: "ninos"
    },
    {
        id: 256,
        titulo: "Peluche Iron Man",
        preciomayorista: 32900,
        precio: 49900,
        referencia: "RW-2",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto256a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+0", "+3", "+6", "+8"],
        edad2: "+6",
        categoria: "peluches",
        genero: "ninos"
    },
    {
        id: 160,
        titulo: "Play Doh X12",
        preciomayorista: 37900,
        precio: 44900,
        referencia: "JD1204",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto160a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "didacticos",
        genero: "unisex"
    },
    {
        id: 223,
        titulo: "Peluche Sonic",
        preciomayorista: 24900,
        precio: 31900,
        referencia: "",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto223a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+0", "+3", "+6", "+8"],
        edad2: "+3",
        categoria: "peluches",
        genero: "unisex"
    },
    {
        id: 63,
        titulo: "Maleta Tocador 3 en 1",
        preciomayorista: 36999,
        precio: 54999,
        descripcion: `¡Lleva la diversión y la belleza a un nivel superior con la Maleta Tocador 3 en 1! Este juguete es perfecto para que las pequeñas exploren su creatividad y se sumerjan en el emocionante mundo de la moda y el maquillaje.

        Dentro de esta maleta mágica, encontrarán 3 esmaltes de uñas para crear manicuras encantadoras, 1 peinilla para peinar y arreglar su cabello, y 1 secador de juguete para simular el secado y el estilismo del cabello.
        
        Pero eso no es todo, también podrán disfrutar de 3 anillos, 3 pulseras y 1 collar para añadir un toque de glamour a su estilo. Con 2 labiales de juguete en tonos divertidos, podrán experimentar con colores y expresar su personalidad!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto63a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto63b.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto63c.webp" 
            }
        ],
        status: "No Stock",
        colores: "Rosada",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "maquillaje",
        genero: "ninas"
    },
    
    {
        id: 55,
        titulo: "Carro Loco Grafiti Control Bateria Recargable",
        preciomayorista: 33900,
        precio: 39900,
        descripcion: `
        ¡Prepárate para la diversión extrema con el Carro Loco a Control Remoto! Este vehículo todo terreno te brinda una experiencia emocionante y llena de acción con luces y sonidos que te dejarán asombrado.
        
        Con su control remoto intuitivo, puedes llevar este carro loco a donde quieras con facilidad. Su batería recargable te proporciona horas de diversión ininterrumpida, lo que significa que no tendrás que preocuparte por quedarte sin energía en medio de la diversión.
        
        Las luces brillantes y los sonidos realistas añaden un toque extra de emoción a tus aventuras. Ya sea que estés conduciendo en interiores o explorando terrenos al aire libre, este carro loco está diseñado para emocionar y deleitar!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto55a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Grafiti",
        edad: ["+6", "+8"],
        edad2: "+6",
        categoria: "carros-control",
        genero: "ninos"
    },
    {
        id: 64,
        titulo: "Maleta Cocina 3 en 1",
        preciomayorista: 36999,
        precio: 54999,
        descripcion: `¡La Maleta Cocina 3 en 1 es el sueño de todo chef! Este juguete versátil y emocionante permite a los pequeños cocineros llevar la diversión de la cocina a donde quieran.

        Esta maleta se convierte en una cocina completamente equipada en cuestión de segundos, lo que la hace perfecta para llevar a fiestas de juegos, a casa de amigos o a cualquier lugar donde la imaginación culinaria esté lista para despegar.
        
        Dentro de la maleta cocina, encontrarás una variedad de accesorios esenciales para preparar deliciosas comidas, incluyendo tenedores, cuchillos, cucharas, vasos y hasta un surtido de vegetales para cortar y cocinar. Además, algunas ollas y sartenes están listas para recibir ingredientes imaginarios!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto64a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto64b.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto64c.webp" 
            }
        ],
        status: "No Stock",
        colores: "Rosada",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "doctor-cocina",
        genero: "ninas"
    },
    {
        id: 23,
        titulo: "Excavadora con Movimiento, Luces y Sonido",
        preciomayorista: 32999,
        precio: 37999,
        descripcion: `¡Embárcate en una emocionante expedición con nuestra Camioneta Jeep a Control Remoto Estilo Safari! Este vehículo excepcional combina la emoción de la aventura con el estilo icónico de un safari, brindándote una experiencia de juego llena de diversión y imaginación.

        Diseñada con detalles realistas y colores vibrantes que capturan la esencia del safari, esta camioneta Jeep a control remoto es más que un simple juguete. Equipada con batería recargable, simplemente conéctala para recargarla y estar lista para explorar nuevas tierras.
        
        El control remoto intuitivo te permite dirigir tu camioneta Jeep con facilidad, mientras te sumerges en una aventura llena de giros, curvas y emocionantes desafíos!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto23a.webp" 
            },
            {
                tipo: "video",
                url: "/producto23b.mp4" 
            }
        ],
        status: "No Stock",
        colores: "Amarilla",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "carros-impulso",
        genero: "unisex"
    },
    {
        id: 32,
        titulo: "Computador Interactivo Unisex",
        preciomayorista: 21900,
        precio: 29900,
        descripcion: `¡Descubre el emocionante mundo del aprendizaje con nuestro Computador Interactivo, diseñado para preescolares, este juguete cautivante es más que un juego.

        Explora números del 1 al 10, el abecedario y palabras esenciales, operaciones matematicas con diversión interactiva. Con canciones animadas y actividades intuitivas de suma y resta, cada momento se convierte en una lección emocionante.
        
        Colores vibrantes y personajes adorables hacen que el aprendizaje sea divertido. Este computador educativo es una herramienta valiosa que fomenta el desarrollo cognitivo. ¡Cada toque en las teclas crea un futuro de conocimiento!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto32a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto32b.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto32c.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto32d.webp" 
            },
            {
                tipo: "video",
                url: "/producto32e.mp4" 
            }
        ],
        status: "No Stock",
        colores: "Rosado, Azul",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "educativo",
        genero: "unisex"
    },
    {
        id: 18,
        titulo: "Maleta Doctor@ Azul & Rosado",
        preciomayorista: 17999,
        precio: 23999,
        descripcion: `¡Inspira el juego creativo y el aprendizaje con nuestra Maleta de Doctor para Niñ@s! Este emocionante conjunto brinda a los pequeños médicos y médicas en ciernes la oportunidad de explorar el emocionante mundo de la medicina y el cuidado de la salud.

        La maleta está diseñada con colores vibrantes y detalles realistas que capturan la atención y fomentan la imaginación. Dentro de ella, encontrarás herramientas esenciales para el juego de roles médicos, como un estetoscopio de juguete, un termómetro y otros accesorios que les permiten a los niñ@s asumir el papel de médico o enfermero mientras atienden a sus pacientes imaginarios!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto18a.webp"
            },
            {
                tipo: "imagen",
                url: "/producto18b.webp"
            }
        ],
        status: "Out Stock",
        colores: "Azul, Rosada",
        edad: ["+3"],
        edad2: "+3",
        categoria: "doctor-cocina",
        genero: "unisex"
    },
    {
        id: 280,
        titulo: "Perro Fino Saca la Lengua con Movimiento y Sonido",
        preciomayorista: 62999,
        precio: 74999,
        referencia: "",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto280a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto280b.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "mascotas",
        genero: "unisex"
    },
    {
        id: 313,
        titulo: "Perro Paw Patrol con Movimiento y Sonido",
        preciomayorista: 52999,
        precio: 64999,
        referencia: "YC806",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto313a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "mascotas",
        genero: "unisex"
    },
    {
        id: 48,
        titulo: "Pez con Movimiento, Luces y Sonido",
        preciomayorista: 32999,
        precio: 39999,
        descripcion: `¡Sumérgete en la diversión acuática con el increíble Pez Interactivo con Luces y Sonido! Este juguete cautivador te transportará a un mundo submarino lleno de emoción y asombro.

        Observa cómo este pez cobra vida con movimientos realistas en su cuerpo, imitando el suave aleteo y la gracia de los peces reales. Sus ojos brillantes con luces añaden un toque mágico mientras exploras aventuras submarinas. Además, el sonido realista completa la experiencia, creando una atmósfera inmersiva!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto48a.webp" 
            },
            {
                tipo: "video",
                url: "/producto48b.mp4" 
            }
        ],
        status: "No Stock",
        colores: "Amarillo",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "mascotas",
        genero: "unisex"
    },
    {
        id: 47,
        titulo: "Gato Tom Repetidor con Luces y Sonido",
        preciomayorista: 29999,
        precio: 36999,
        descripcion: `¡Conoce a tu nuevo compañero parlante, el Gato Tom Repetidor con Luces y Sonido! Este adorable gato interactivo te proporcionará horas de risas y entretenimiento mientras repite todo lo que dices con su propio toque único.

        Este juguete ingenioso no solo imita tus palabras, sino que también añade luces y sonidos para una experiencia de juego aún más emocionante. Sus expresiones y movimientos hacen que las conversaciones con Tom sean divertidas y realistas, como si estuvieras hablando con un amigo peludo de verdad!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto47a.webp" 
            },
            {
                tipo: "video",
                url: "/producto47b.mp4" 
            }
        ],
        status: "No Stock",
        colores: "Unicas",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "mascotas",
        genero: "unisex"
    },
    {
        id: 10,
        titulo: "Carro Lanza Vapor, Movimiento, Luces y Sonido",
        preciomayorista: 24900,
        precio: 29900,
        descripcion: `¡Desata la emoción con nuestro Carro de Pila Nitro Xtreme! Este vehículo de próxima generación combina estilo y rendimiento en una experiencia única.

        Con luces brillantes y sonidos realistas, este carro cobra vida en tus manos. Pero aquí está la verdadera maravilla: la parte trasera del carro emite vapor de agua, creando un efecto asombroso similar al nitro. La adrenalina se dispara cuando ves cómo este carro se desplaza con velocidad y estilo, dejando un rastro de vapor en su estela.
        
        Este Carro de Pila Nitro Xtreme funciona con 3 pilas AA (no incluidas), y ya sea en interiores o en exteriores, te lleva a un mundo de acción y aventura!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto10a.webp"
            },
            {
                tipo: "imagen",
                url: "/producto10b.webp"
            },
            {
                tipo: "video",
                url: "/producto10c.mp4"
            }
        ],
        status: "No Stock",
        colores: "Rojo, Amarillo",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "carros-impulso",
        genero: "ninos"
    },
    {
        id: 17,
        titulo: "Coche Plastico con Muñeca Baby y Tetero",
        preciomayorista: 36999,
        precio: 47999,
        descripcion: `¡Lleva la diversión en movimiento a un nivel superior con nuestro Coche Paseador de Plástico con Muñeca y Tetero Incluidos! Este conjunto encantador combina la emoción del juego con la imaginación, permitiendo a los niños crear sus propias historias mientras se embarcan en emocionantes aventuras.

        El coche paseador de plástico está diseñado con detalles realistas y colores vibrantes que capturan la atención y la creatividad. Y lo mejor de todo, viene con una muñeca incluida, perfecta para sentarla en el coche, además de un tetero para cuidar y alimentar a la muñeca durante los paseos!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto17a.webp"
            }
        ],
        status: "No Stock",
        colores: "Rosada",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "munecas",
        genero: "ninas"
    },
    {
        id: 8,
        titulo: "Barbie +6 Vestidos con 2 Hijas y Pony",
        preciomayorista: 27999,
        precio: 34999,
        descripcion: `¡Crea mágicas historias con nuestro Set de Barbie Familia y Amigos! Este encantador conjunto incluye una Barbie radiante con una selección de 6 elegantes vestidos, ¡siempre lista para cualquier ocasión!

        Pero eso no es todo, ¡también presentamos a las adorables hijas de Barbie! Con 2 hijas llenas de personalidad y estilo, las posibilidades de juego se multiplican. Desde aventuras familiares hasta tardes de diversión, esta familia está lista para todo.
        
        Y para añadir un toque aún más especial, el set incluye un pony encantador para las hijas. Paseos en la naturaleza o puro juego imaginativo, este pony es la compañía perfecta para las pequeñas!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto8a.webp"
            }
        ],
        status: "No Stock",
        colores: "Rosado",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "munecas",
        genero: "ninas"
    },
    {
        id: 11,
        titulo: "Perro con Sensor de Movimiento, Ladra",
        preciomayorista: 39999,
        precio: 47999,
        descripcion: `¡Trae a casa la alegría con nuestro Perro Interactivo Ladra y Juega! Este adorable compañero peludo está listo para llenar tu hogar de risas y diversión.

        Acariciar o aplaudir desencadena una respuesta emocionante: este perro ladra alegremente y mueve su cola con entusiasmo. ¡Cada interacción es una muestra de afecto y amistad!
        
        Pero eso no es todo, nuestro perro tiene más trucos bajo la manga. Con un botón especial, puedes activar su modo de movimiento. Prepárate para verlo caminar con gracia, mover la cola y emitir ladridos juguetones mientras se desplaza por la habitación! (Funciona con 3 Pilas AA)`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto11a.webp"
            },
            {
                tipo: "imagen",
                url: "/producto11b.webp"
            },
            {
                tipo: "video",
                url: "/producto11c.mp4"
            }
        ],
        status: "No Stock",
        colores: "Amarillo, Negro",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "mascotas",
        genero: "unisex"
    },
    {
        id: 34,
        titulo: "Carro Loco con Movimiento, Luces y Sonido",
        preciomayorista: 22999,
        precio: 29900,
        descripcion: `¡Presentamos el Carro Loco de Pila, la máxima aventura sobre ruedas para los pequeños exploradores! Este carro innovador lleva la diversión a un nivel completamente nuevo con su capacidad de girar las llantas delanteras a 360 grados, lo que significa giros emocionantes y maniobras sorprendentes en todas direcciones.

        Con luces brillantes y sonidos cautivadores, el Carro Loco de Pila crea un espectáculo visual y auditivo que cautivará la imaginación de tus niños!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto34a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto34b.webp" 
            },
            {
                tipo: "video",
                url: "/producto34c.mp4"
            }
        ],
        status: "No Stock",
        colores: "Azul, Naranja",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "carros-impulso",
        genero: "ninos"
    },
    {
        id: 20,
        titulo: "Perro Colores con Movimiento y Sonido",
        preciomayorista: 1000,
        precio: 18999,
        descripcion: `¡Trae a casa la alegría y la compañía con nuestro Perro con Movimiento! Este adorable compañero peludo está listo para llenar tu hogar de risas y diversión.

        Con movimientos realistas en su cuerpo y cola, este perro cobra vida en tus manos. ¡Cada movimiento y giro es una muestra de afecto y entusiasmo! Y no te pierdas su toque final: el perro también ladra con emoción, creando una experiencia de juego verdaderamente inmersiva.
        
        Este Perro funciona con 2 pilas AA, lo que lo convierte en un juguete listo para la diversión en cualquier momento!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto20a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto20b.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto20c.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto20d.webp"
            },
            {
                tipo: "video",
                url: "/producto20e.mp4"
            }
        ],
        status: "Out Stock",
        colores: "Rosado, Morado, Azul",
        edad: ["+3"],
        edad2: "+3",
        categoria: "mascotas",
        genero: "unisex"
    },
    {
        id: 12,
        titulo: "Pista de Carros Neon Xtreme",
        preciomayorista: 81999,
        precio: 92999,
        descripcion: `¡Sumérgete en la emoción de la velocidad y la luz con nuestra Pista de Carros Neon Xtreme! Esta pista asombrosa lleva la diversión al siguiente nivel con su diseño iluminado que brilla intensamente en la oscuridad.

        Cada giro y vuelta en la pista se convierte en un espectáculo visual emocionante mientras los carros recorren las curvas resplandecientes, ¡incluyendo 3 vueltas de 360 grados que aumentarán la adrenalina! Y lo mejor de todo, el set incluye un carro eléctrico incluido que es recargable por USB. Simplemente conecta y carga para estar listo para la acción. Prepárate para carreras emocionantes y momentos inolvidables!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto12a.webp"
            }
        ],
        status: "No Stock",
        colores: "Neon",
        edad: ["+6", "+8"],
        edad2: "+3",
        categoria: "carros-impulso",
        genero: "ninos"
    },
    {
        id: 3,
        titulo: "Computador Interactivo 130 Actividades",
        preciomayorista: 82900,
        precio: 99900,
        descripcion: `Descubre un mundo de aprendizaje interactivo con nuestro Computador Interactivo 130 Actividades. Diseñado para inspirar y enseñar, este juguete educativo es una experiencia completa.

        Desde letras y música hasta un reloj funcional, los niños explorarán un abanico de habilidades. Rellena palabras, deletrea, sumérgete en matemáticas y disfruta de juegos educativos, todo con el uso del mouse y el teclado interactivo. Este computador, con conexión a corriente, brinda horas de diversión y aprendizaje sin fin.
        
        Con su pantalla digital interactiva y actividades atractivas, tu pequeño estará inmerso en un mundo educativo emocionante. Prepárate para ver cómo su conocimiento y confianza se expanden mientras exploran este maravilloso mundo de oportunidades!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto3a.webp"
            },
            {
                tipo: "imagen",
                url: "/producto3b.webp"
            },
            {
                tipo: "imagen",
                url: "producto3c.webp"
            }
        ],
        status: "No Stock",
        colores: "Azul, Rosado",
        edad: ["+6", "+8"],
        edad2: "+3",
        categoria: "educativo",
        genero: "unisex"
    },
    {
        id: 5,
        titulo: "Pistola de Burbujas Dinosaurio Rex",
        preciomayorista: 59999,
        precio: 69999,
        descripcion: `¡Diversión prehistórica te espera con nuestra Pistola de Burbujas Dinosaurio Rex! Este juguete único combina la emoción de las burbujas con el estilo del legendario tiranosaurio rex.

        Con su diseño de dinosaurio rex en colores vibrantes, esta pistola de burbujas ofrece una experiencia mágica para niños de todas las edades. Incluye dos frascos de burbujas para que la diversión comience de inmediato. Y lo mejor de todo, ¡puedes recargarla fácilmente con jabón de la casa para que la diversión nunca termine!
        
        El juego interactivo se vuelve más emocionante a medida que los niños disparan burbujas y ven cómo flotan en el aire, creando momentos de asombro y risas. Además, esta increíble pistola de burbujas viene en una maleta en forma de cabeza de dinosaurio rex, que no solo es un almacenamiento conveniente, sino también un accesorio impresionante para la habitación de tu pequeño!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto5a.webp"
            },
            {
                tipo: "video",
                url: "producto5b.mp4"
            }
            
        ],
        status: "No Stock",
        colores: "Verde, Azul",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "punteria",
        genero: "ninos"
    },
    {
        id: 7,
        titulo: "Dinosaurio Huevo Sorpresa, Luces, Movimiento y Sonido",
        preciomayorista: 1000,
        precio: 17000,
        descripcion: `¡Sumérgete en una emocionante expedición prehistórica con nuestro Dinosaurio Huevo Sorpresa con luces brillantes, sonidos realistas y movimientos cautivadores que cobran vida en su cuerpo y cabeza. Pero aquí está la verdadera maravilla: este dinosaurio también tiene una sorpresa bajo la manga (o en este caso, bajo sus patas). ¡Bota huevos de plástico en cada paso, creando momentos de anticipación y emoción!

        Este dinosaurio es una fuente inagotable de diversión. Además, para que la diversión nunca termine, funciona con 3 pilas AA. Ideal para los apasionados por los dinosaurios y los amantes de la aventura!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto7a.webp"
            },
            {
                tipo: "video",
                url: "producto7b.mp4"
            }
        ],
        status: "Out Stock",
        colores: "Amarillo, Verde",
        edad: ["+3"],
        edad2: "+3",
        categoria: "dinosaurios",
        genero: "ninos"
    },
    {
        id: 9,
        titulo: "Coleccion de 4 Carros de Impulso y Choque",
        preciomayorista: 1000,
        precio: 17000,
        descripcion: `¡Prepárate para la emoción con nuestro Set de 4 Carros Saltarines de Impulso! Este conjunto es la definición de diversión y acción en cada vuelta.

        Cada carro de impulso está diseñado para la velocidad y la adrenalina. Cuando chocan con obstáculos, ¡prepárate para el asombro! Estos carros saltan y dan vueltas en el aire, llevando la emoción al siguiente nivel.
        
        Desafía la gravedad y crea tu propia pista de acrobacias. Con cada choque, los carros te sorprenderán con su capacidad para realizar saltos increíbles y vueltas emocionantes!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto9a.webp"
            },
            {
                tipo: "video",
                url: "/producto9b.mp4"
            }
        ],
        status: "Out Stock",
        colores: "Azul, Morado, Naranja, Negro",
        edad: ["+3"],
        edad2: "+3",
        categoria: "carros-impulso",
        genero: "ninos"
    },
    {
        id: 16,
        titulo: "Carro a Control Remoto (Bidireccional)",
        preciomayorista: 14900,
        precio: 24900,
        descripcion: `¡Experimenta la emoción de la velocidad y el lujo con nuestro Carro a Control Remoto Estilo Ferrari! Este vehículo excepcional captura la elegancia y la potencia en un diseño compacto y emocionante.

        Con detalles auténticos y un diseño que emula la icónica estética de Ferrari, este carro a control remoto es un deleite visual y funcional. Equipado con batería recargable, simplemente conéctalo para recargarlo y estar listo para desafiar la pista una vez más. Este carro solo se mueve hacia adelante o hacia atrás, brindando una experiencia de conducción única.`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto16a.webp"
            },
            {
                tipo: "imagen",
                url: "/producto16b.webp"
            }
        ],
        status: "No Stock",
        colores: "Grafiti, Negro",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "carros-control",
        genero: "ninos"
    },
    
    {
        id: 35,
        titulo: "Lego Mario Bros",
        preciomayorista: 1000,
        precio: 17000,
        descripcion: `¡Embárcate en una emocionante aventura de construcción con el set Lego Super Mario: Desierto de los Ladrillos! Con 207 piezas, este set te sumergirá en el mundo icónico de Mario Bros mientras exploras el emocionante nivel del desierto.

        Recrea tus escenas favoritas del juego con los bloques Lego y crea un desierto lleno de desafíos y diversión interactiva. Utiliza las piezas especiales y los elementos de acción para construir un emocionante recorrido que incluye dunas de arena, cactus y obstáculos únicos. ¡Pero cuidado con los enemigos!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto35a.webp" 
            }
        ],
        status: "Out Stock",
        colores: "Unicolor",
        edad: ["+3"],
        edad2: "+6",
        categoria: "didacticos",
        genero: "ninos"
    },
    {
        id: 36,
        titulo: "Maleta Doctora con Accesorios Sonido y Luces",
        preciomayorista: 1000,
        precio: 17000,
        descripcion: `¡Bienvenidos a la Maleta Doctora Sonido y Luces Este set de juego emocionante trae la diversión de la medicina a tus manos. Con un estetoscopio que emite luces y sonidos realistas para escuchar los latidos del corazón, y un celular interactivo que te sumerge en situaciones médicas emocionantes, este set ofrece una experiencia de juego única.

        Además, el set incluye elementos como un termómetro, jeringas y otros accesorios para explorar y aprender mientras te diviertes. Los niños pueden sumergirse en un mundo de juego de roles, donde se convierten en médicos valientes que cuidan de sus amigos de juguete.
        
        Con la Maleta de Doctora con Estetoscopio y Celular de Luces y Sonido, la diversión y el aprendizaje se combinan de manera emocionante en cada juego. ¡Prepárate para un emocionante diagnóstico y tratamiento imaginario en cada rincón de tu hogar!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto36a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto36b.webp" 
            }
        ],
        status: "Out Stock",
        colores: "Morado",
        edad: ["+3"],
        edad2: "+3",
        categoria: "doctor-cocina",
        genero: "ninas"
    },
    {
        id: 37,
        titulo: "Cartas UNO H2O!",
        preciomayorista: 1000,
        precio: 17000,
        descripcion: `¡Sumérgete en la diversión acuática con el emocionante juego de cartas UNO H2O! Inspirado en la clásica y querida experiencia de UNO, esta versión presenta un emocionante giro relacionado con el agua que brinda un nuevo nivel de entretenimiento para toda la familia.

        Las cartas UNO H2O están diseñadas para resistir el agua, lo que significa que puedes disfrutar de tus juegos favoritos incluso en la piscina, en la playa o bajo la lluvia. ¡No hay límites para dónde y cuándo puedes jugar! Ya sea que estés chapoteando en la piscina o disfrutando de un día soleado en la playa, estas cartas te acompañarán con risas y diversión sin preocupaciones!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto37a.webp" 
            }
        ],
        status: "Out Stock",
        colores: "Transparente",
        edad: ["+3"],
        edad2: "+6",
        categoria: "didacticos",
        genero: "unisex"
    },
    {
        id: 38,
        titulo: "Cartas DOS !",
        preciomayorista: 1000,
        precio: 17000,
        descripcion: `¡El emocionante juego de cartas DOS te sumerge en una carrera llena de diversión por deshacerte de tus cartas antes que tus oponentes! Cada jugador busca emparejar sus cartas con las que están en la mesa, ya sea con el mismo número o sumando para obtener el mismo número. El juego contiene un total de 108 cartas en diferentes colores y números, además de cartas especiales con habilidades únicas.

        Para empezar, se reparten 7 cartas a cada jugador y se colocan dos cartas boca arriba en la mesa. El objetivo es formar parejas y descartar cartas, y el jugador activo hará parejas hasta que no pueda formar más. Las cartas emparejadas se retiran y forman un mazo de descarte. Si el jugador no puede hacer parejas, debe robar una carta del mazo.
        
        Las cartas especiales, como el comodín '2' y los comodines numéricos, añaden estrategia al juego. El jugador que tenga solo dos cartas debe gritar "¡DOS!" para advertir a los demás. Si no lo hace y otro jugador lo dice primero, debe robar cartas adicionales. El juego continúa hasta que alguien alcanza 200 puntos.`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto38a.webp" 
            }
        ],
        status: "Out Stock",
        colores: "Unicolor",
        edad: ["+3"],
        edad2: "+6",
        categoria: "didacticos",
        genero: "unisex"
    },
    {
        id: 39,
        titulo: "Cartas UNO !",
        preciomayorista: 1000,
        precio: 17000,
        descripcion: `¡Explora un mundo lleno de emoción y estrategia con el juego de cartas UNO! Este clásico juego de cartas es una experiencia emocionante y divertida que ha entretenido a familias y amigos durante generaciones.

        Las cartas UNO presentan una mezcla colorida de números y colores vibrantes, cada uno con un propósito único en el juego. El objetivo es simple pero desafiante: deshacerte de todas tus cartas antes que los demás jugadores. Pero cuidado, ¡las cartas especiales pueden cambiar el rumbo del juego en un abrir y cerrar de ojos!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto39a.webp" 
            }
        ],
        status: "Out Stock",
        colores: "Unicolor",
        edad: ["+3"],
        edad2: "+6",
        categoria: "didacticos",
        genero: "unisex"
    },
    {
        id: 40,
        titulo: "Set Minecraft con Accesorios",
        preciomayorista: 1000,
        precio: 17000,
        descripcion: `¡Sumérgete en el mundo pixelado de Minecraft con el emocionante set de construcción! Este set te trae algunos de los personajes más emblemáticos del juego directamente a tus manos como el Creeper, el temible Zombie, el enigmático Enderman y el imponente Golem de Hierro. ¡Pero eso no es todo! El personaje principal, reconocible por su atuendo único, también está incluido, listo para enfrentar los desafíos que tú le diseñes. Cada figura ha sido meticulosamente diseñada para capturar la esencia de Minecraft, con detalles que harán que los fanáticos del juego se sientan como si estuvieran dentro del mundo del juego!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto40a.webp" 
            }
        ],
        status: "Out Stock",
        colores: "Unicolor",
        edad: ["+3"],
        edad2: "+3",
        categoria: "accion",
        genero: "unisex"
    },
    {
        id: 43,
        titulo: "Cartas de Poker Asequibles",
        preciomayorista: 1000,
        precio: 17000,
        descripcion: `¡Introduce una dosis de diversión en tus partidas con este set de Cartas de Poker asequibles! Este set incluye dos barajas completas, lo que te brinda la oportunidad de disfrutar de una variedad de juegos de cartas sin invertir mucho.

        Cada carta está fabricada con plástico de calidad, lo que asegura su durabilidad y permite que sigan siendo funcionales en varias sesiones de juego. Aunque no son las cartas más lujosas del mercado, cumplen su propósito y son ideales para juegos casuales y reuniones entre amigos!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto43a.webp" 
            }
        ],
        status: "Out Stock",
        colores: "Unicas",
        edad: ["+3"],
        edad2: "+6",
        categoria: "educativo",
        genero: "unisex"
    },
    {
        id: 44,
        titulo: "Cartas de Poker Intermedio",
        preciomayorista: 1000,
        precio: 17000,
        descripcion: `¡Potencia tus partidas de cartas con este juego de Cartas de Poker de Plástico de Nivel Intermedio! Este set, que incluye dos barajas completas, te brinda una experiencia de juego que equilibra calidad y accesibilidad.

        Cada carta ha sido confeccionada con plástico de nivel intermedio, lo que asegura su durabilidad y resistencia a lo largo de múltiples partidas. Estas cartas están diseñadas para un rendimiento sólido y constante, perfecto para disfrutar de noches de juego en casa o reuniones sociales!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto44a.webp" 
            }
        ],
        status: "Out Stock",
        colores: "Unicas",
        edad: ["+3"],
        edad2: "+6",
        categoria: "educativo",
        genero: "unisex"
    },
    {
        id: 45,
        titulo: "Cartas de Poker Alta",
        preciomayorista: 1000,
        precio: 17000,
        descripcion: `¡Potencia tus partidas de cartas con este juego de Cartas de Poker de Plástico de Nivel Intermedio! Este set, que incluye dos barajas completas, te brinda una experiencia de juego que equilibra calidad y accesibilidad.

        Cada carta ha sido confeccionada con plástico de nivel intermedio, lo que asegura su durabilidad y resistencia a lo largo de múltiples partidas. Estas cartas están diseñadas para un rendimiento sólido y constante, perfecto para disfrutar de noches de juego en casa o reuniones sociales!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto45a.webp" 
            }
        ],
        status: "Out Stock",
        colores: "Unicas",
        edad: ["+3"],
        edad2: "+6",
        categoria: "educativo",
        genero: "unisex"
    },
    {
        id: 386,
        titulo: "Computador con Pantalla Interactivo",
        preciomayorista: 69900,
        precio: 59900,
        descripcion: [''],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto386a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto386b.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto386c.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto386d.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto386e.webp" 
            },
            {
                tipo: "video",
                url: "/producto2f.mp4"
            }
        ],
        status: "No Stock",
        colores: [
            {
                id: 386,
                texto: "Rosado"
            },
            {
                id: 400,
                texto: "Azul"
            }
        ],
        edad: ["+3"],
        edad2: "+8",
        categoria: "punteria",
        genero: "unisex"
    },
    {
        id: 193,
        titulo: "Dinosaurio Lanza Vapor y Pone Huevos",
        preciomayorista: 58900,
        precio: 69900,
        referencia: "NY019B",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto193a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "dinosaurios",
        genero: "ninos"
    },
    {
        id: 361,
        titulo: "Tanque Control Remoto y Manilla Lanza Hidrogel y Vapor de Agua Recargable",
        preciomayorista: 119900,
        precio: 149900,
        referencia: "8818B",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto361a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+6", "+8"],
        edad2: "+3",
        categoria: "carros-control",
        genero: "ninos"
    },
    {
        id: 290,
        titulo: "Carro Control Vengadores Recargable",
        preciomayorista: 69900,
        precio: 99900,
        referencia: "8587-2A",
        descripcion: ['Carro con alcance de 25 metros', 'Bateria Recargable', 'Control remoto', 'Cargador USB', ],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto290a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto290b.webp" 
            }
        ],
        status: "No Stock",
        colores: "Spiderman, Capitan America, Hulk",
        edad: ["+6", "+8"],
        edad2: "+6",
        categoria: "carros-control",
        genero: "ninos"
    },
    {
        id: 288,
        titulo: "Carro Paw Patrol Recargable Control Remoto",
        preciomayorista: 7199,
        precio: 38000,
        referencia: "DY1853",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto288a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+6", "+8"],
        edad2: "+6",
        categoria: "carros-control",
        genero: "ninos"
    },
    {
        id: 304,
        titulo: "Pista Electrica en 8 con 2 Carros",
        preciomayorista: 109900,
        precio: 129900,
        referencia: "LVT12112",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto304a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+6", "+8"],
        edad2: "+6",
        categoria: "legos",
        genero: "ninos"
    },
    {
        id: 341,
        titulo: "Bebe Sentidos",
        preciomayorista: 99900,
        precio: 119900,
        referencia: "XMY8048",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto341a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "munecas",
        genero: "ninas"
    },
    {
        id: 192,
        titulo: "Carro Transformer a Control Remoto",
        preciomayorista: 59999,
        precio: 79999,
        referencia: "",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto192a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto192b.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+6", "+8"],
        edad2: "+3",
        categoria: "carros-control",
        genero: "ninos"
    },
    {
        id: 291,
        titulo: "Excavadora Control Remoto Recargable",
        preciomayorista: 74999,
        precio: 89999,
        referencia: "8034E",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto291a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+6", "+8"],
        edad2: "+6",
        categoria: "carros-control",
        genero: "ninos"
    },
    {
        id: 296,
        titulo: "Carro Control Todo Terreno Recargable (Grande)",
        preciomayorista: 104999,
        precio: 116999,
        referencia: "",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto296a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+6", "+8"],
        edad2: "+6",
        categoria: "carros-control",
        genero: "ninos"
    },
    {
        id: 221,
        titulo: "Pista Paw Patrol con 2 Carros",
        preciomayorista: 69999,
        precio: 79999,
        referencia: "G2016",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto221a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "carros-impulso",
        genero: "unisex"
    },
    {
        id: 198,
        titulo: "Dinosaurio Lanza Ping Pong",
        preciomayorista: 51500,
        precio: 59999,
        referencia: "6632B",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto198a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "dinosaurios",
        genero: "ninos"
    },
    {
        id: 298,
        titulo: "Carro Control Mario Kart Recargable",
        preciomayorista: 67999,
        precio: 74999,
        referencia: "055404",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto298a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+6", "+8"],
        edad2: "+6",
        categoria: "carros-control",
        genero: "ninos"
    },
    
    {
        id: 301,
        titulo: "Carro Control Transformer Grande Recargable con Sensor",
        preciomayorista: 89999,
        precio: 114999,
        referencia: "96-1K",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto301a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto301b.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+6", "+8"],
        edad2: "+6",
        categoria: "carros-control",
        genero: "ninos"
    },
    {
        id: 269,
        titulo: "Pista Mario Karts",
        preciomayorista: 69999,
        precio: 84999,
        referencia: "111-163A",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto269a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "munecos",
        genero: "unisex"
    },
    {
        id: 4,
        titulo: "Barbie +10 Vestidos con Hija, Bicicleta y Accesorios",
        preciomayorista: 54999,
        precio: 69999,
        descripcion: `¡Diversión sin fin espera con este set único de Barbie con 10 vestidos impresionantes, para que ella pueda deslumbrar en cualquier ocasión. Pero eso no es todo, ¡también viene con su hija lista para un emocionante paseo en bicicleta!

        Explora un mundo de moda y creatividad mientras vistes a Barbie en los vestidos más elegantes y a la moda. Cada vestido está diseñado para reflejar su estilo único y personalidad. Además, el set incluye accesorios esenciales como cepillos y espejos, ¡para que Barbie y su hija estén siempre listas para el día!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto4a.webp"
            }
        ],
        status: "No Stock",
        colores: "Rosado",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "munecas",
        genero: "ninas"
    },
    {
        id: 270,
        titulo: "Lego Mario Bros 3 en 1",
        preciomayorista: 48999,
        precio: 64999,
        referencia: "",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto270a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "legos",
        genero: "unisex"
    },
    {
        id: 219,
        titulo: "Lego Barco Dragon de 335 Pcs",
        preciomayorista: 45900,
        precio: 59900,
        referencia: "",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto219a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "munecos",
        genero: "ninos"
    },
    {
        id: 133,
        titulo: "Barbie con Mascota",
        preciomayorista: 29999,
        precio: 39999,
        referencia: "JF019",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto133a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "munecas",
        genero: "ninas"
    },
    {
        id: 411,
        titulo: "Bolso Tocador de Maquillaje con Espejo y Secador",
        preciomayorista: 34900,
        precio: 44900,
        descripcion: ['Se abre y se vuelve tocador', 'Espejo', 'Secador de juguete', 'Set de maquillaje de juguete', 'Cepillo y accesorios', 'Correa para colgar'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto411-1.webp"
            },
            {
                tipo: "imagen",
                url: "/producto411-2.webp"
            },
            {
                tipo: "imagen",
                url: "/producto411-3.webp"
            }
        ],
        status: "disponible",
        edad: ["+3"],
        edad2: "+3",
        categoria: "maquillaje",
        genero: "ninas"
    },
    {
        id: 426,
        titulo: "Vector Hidrogel Recargable con Luz y Humo",
        preciomayorista: 89900,
        precio: 74900,
        descripcion: ['Luz en el cañon', 'Humo en el cañon', 'Proveedor granada', 'Lanzadora', 'Laser', 'Bateria recargable', 'Cargador USB'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto426-1.webp"
            },
            {
                tipo: "imagen",
                url: "/producto426-2.webp"
            },
            {
                tipo: "imagen",
                url: "/producto426-medidas.webp"
            },
            {
                tipo: "imagen",
                url: "/producto426-3.webp"
            }
        ],
        status: "disponible",
        colores: "Rojo",
        edad: ["+8"],
        edad2: "+8",
        categoria: "punteria",
        genero: "ninos"
    },
    {
        id: 410,
        titulo: "Set de Pádel para Niños, 2 Raquetas y 2 Pelotas",
        preciomayorista: 36900,
        precio: 46900,
        descripcion: ['2 raquetas de pádel', '2 pelotas', 'Funda para cada raqueta', 'Raqueta de 41 x 23 cm', 'Mango acolchado', 'Liviana para maños pequeñas'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto410-1.webp"
            },
            {
                tipo: "imagen",
                url: "/producto410-2.webp"
            },
            {
                tipo: "imagen",
                url: "/producto410-3.webp"
            }
        ],
        status: "disponible",
        edad: ["+6"],
        edad2: "+6",
        categoria: "accion",
        genero: "unisex"
    },
    {
        id: 417,
        titulo: "Karaoke Portátil con Micrófono y Luces",
        preciomayorista: 42900,
        precio: 52900,
        descripcion: ['Micrófono incluido', 'Parlante con luces', 'Bluetooth', 'Batería recargable', 'Asa para cargarlo', 'Mide 15 x 15 cm'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto417-1.webp"
            },
            {
                tipo: "imagen",
                url: "/producto417-2.webp"
            },
            {
                tipo: "imagen",
                url: "/producto417-3.webp"
            },
            {
                tipo: "imagen",
                url: "/producto417-4.webp"
            }
        ],
        status: "disponible",
        edad: ["+3"],
        edad2: "+3",
        categoria: "organetas-guitarras",
        genero: "ninas"
    },
    {
        id: 414,
        titulo: "Set de 4 Carros de Construcción",
        preciomayorista: 20900,
        precio: 30900,
        descripcion: ['4 carros distintos', 'Grúa, mezcladora, volqueta y retroexcavadora', 'Partes que se mueven', 'Bordes redondeados', 'No necesita pilas', 'Vienen en bolsa'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto414-1.webp"
            },
            {
                tipo: "imagen",
                url: "/producto414-2.webp"
            },
            {
                tipo: "imagen",
                url: "/producto414-3.webp"
            }
        ],
        status: "disponible",
        edad: ["+3"],
        edad2: "+3",
        categoria: "carros-impulso",
        genero: "unisex"
    },
    {
        id: 106,
        titulo: "Mario o Luigi X1 Blister",
        preciomayorista: 12999,
        precio: 20999,
        referencia: "BX-49853",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto106a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "munecos",
        genero: "ninas"
    },
    {
        id: 136,
        titulo: "Muñecas Encanto X2",
        preciomayorista: 27999,
        precio: 34999,
        referencia: "2048",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto136a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "munecas",
        genero: "ninas"
    },
    {
        id: 196,
        titulo: "Dinosaurio Chimuelo con Ginete",
        preciomayorista: 39999,
        precio: 49999,
        referencia: "3308",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto196a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "dinosaurios",
        genero: "ninos"
    },
    {
        id: 420,
        titulo: "Fábrica de Helados de Plastilina",
        preciomayorista: 36900,
        precio: 46900,
        descripcion: ['Maquina de helado suave', 'Maquina de waffles', 'Moldes y accesorios', 'Plastilina de varios colores', 'No necesita pilas', 'Plástico no tóxico'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto420-1.webp"
            },
            {
                tipo: "imagen",
                url: "/producto420-2.webp"
            }
        ],
        status: "disponible",
        edad: ["+3"],
        edad2: "+3",
        categoria: "doctor-cocina",
        genero: "unisex"
    },
    {
        id: 300,
        titulo: "Carro Control Dinosaurio Recargable",
        preciomayorista: 47999,
        precio: 54999,
        referencia: "008-206",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto300a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+6", "+8"],
        edad2: "+6",
        categoria: "carros-control",
        genero: "ninos"
    },
    {
        id: 142,
        titulo: "Muñeca Encanto X1",
        preciomayorista: 14999,
        precio: 19999,
        referencia: "",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto142a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "munecas",
        genero: "ninas"
    },
    
    {
        id: 124,
        titulo: "Barbie Individual Maciza",
        preciomayorista: 7999,
        precio: 11999,
        referencia: "181A2",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto124a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Amarillo, Rosado, Rojo",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "munecas",
        genero: "ninas"
    },
    {
        id: 42,
        titulo: "Juego Jenga con Dados",
        preciomayorista: 12999,
        precio: 18999,
        descripcion: `¡Eleva la emoción del clásico juego de Jenga con Dados Numéricos! En esta emocionante variante, los dados añaden un elemento de sorpresa y estrategia mientras intentas mantener la torre en pie.

        En lugar de retirar bloques físicos, los dados numéricos te indican qué bloque retirar según el número que rueden. ¿Serás lo suficientemente hábil para retirar el bloque correcto sin derribar la torre? Cada lanzamiento de dados añade una dosis de incertidumbre y anticipación, ya que el destino de la torre está en tus manos y en los números que obtengas!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto42a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Beige",
        edad: ["+6", "+8"],
        edad2: "+6",
        categoria: "didacticos",
        genero: "unisex"
    },
    {
        id: 19,
        titulo: "Dragon a Control Remoto con Vapor y Huevos",
        preciomayorista: 74999,
        precio: 84999,
        descripcion: `¡Desata la magia y la emoción con nuestro Dragón Control Remoto Interactivo! Este majestuoso ser escamoso trae consigo una experiencia llena de asombro y aventura.

        Con solo un toque en el control remoto, este dragón cobra vida. Sus movimientos fluidos y realistas te transportarán a un mundo de fantasía. Pero aquí está lo increíble: este dragón también lanza huevos por su cola y emite humo por su boca, añadiendo un toque de sorpresa y emoción a cada momento.
        
        Las luces brillantes en sus alas y cuerpo iluminan el camino mientras el dragón se desplaza. Este no es solo un juguete, es una experiencia sensorial y visual que lleva la imaginación a nuevas alturas!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto19a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Naranja, Verde",
        edad: ["+3", "+6"],
        edad2: "+6",
        categoria: "dinosaurios",
        genero: "ninos"
    },
    {
        id: 21,
        titulo: "Trailer Dinosaurio con Vapor con Dinosaurios y Herramientas",
        preciomayorista: 1000,
        precio: 17000,
        descripcion: `¡Embárcate en una emocionante aventura prehistórica con nuestro Trailer Dinosaurio! Este conjunto único combina la diversión del juego de dinosaurios con un toque de magia y acción.

        El trailer está diseñado con una cabeza de dinosaurio que emana vapor de agua por la boca, creando un efecto asombroso que transporta a los niños a tiempos antiguos. Pero eso no es todo: dentro del trailer, encontrarás 7 diferentes dinosaurios listos para explorar, cada uno con detalles realistas que estimulan la imaginación.
        
        Incluso mejor, este conjunto incluye una herramienta especial que permite a los niños armar y desarmar todo el trailer, fomentando habilidades de construcción y juego creativo!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto21a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto21b.webp" 
            },
            {
                tipo: "video",
                url: "/producto21c.mp4"
            }
        ],
        status: "Out Stock",
        colores: "Cafe",
        edad: ["+3"],
        edad2: "+3",
        categoria: "dinosaurios",
        genero: "ninos"
    },
    {
        id: 22,
        titulo: "Camioneta Jeep a Control Remoto Safari",
        preciomayorista: 1000,
        precio: 17000,
        descripcion: `¡Embárcate en una emocionante expedición con nuestra Camioneta Jeep a Control Remoto Estilo Safari! Este vehículo excepcional combina la emoción de la aventura con el estilo icónico de un safari, brindándote una experiencia de juego llena de diversión y imaginación.

        Diseñada con detalles realistas y colores vibrantes que capturan la esencia del safari, esta camioneta Jeep a control remoto es más que un simple juguete. Equipada con batería recargable, simplemente conéctala para recargarla y estar lista para explorar nuevas tierras.
        
        El control remoto intuitivo te permite dirigir tu camioneta Jeep con facilidad, mientras te sumerges en una aventura llena de giros, curvas y emocionantes desafíos!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto22a.webp" 
            }
        ],
        status: "Out Stock",
        colores: "Safari",
        edad: ["+3"],
        edad2: "+6",
        categoria: "carros-control",
        genero: "ninos"
    },
    {
        id: 57,
        titulo: "Carro Tanque Lanza Granadas",
        preciomayorista: 33999,
        precio: 44999,
        descripcion: `¡Prepárate para una aventura de combate épica con el Tanque de Pila Lanzagranadas de Juguete! Este formidable vehículo de batalla te llevará a emocionantes misiones y batallas imaginarias.

        El tanque cuenta con un lanzagranadas de juguete que agrega un nivel adicional de emoción al juego. ¡Lanza las granadas hacia tus objetivos y observa cómo avanzas hacia la victoria! Las luces brillantes y los sonidos realistas completan la experiencia de combate, creando una atmósfera inmersiva.
        
        Este tanque es perfecto para recrear escenarios de guerra, participar en batallas estratégicas y disfrutar de aventuras llenas de acción!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto57a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto57b.webp" 
            },
            {
                tipo: "video",
                url: "/producto57c.mp4" 
            }
        ],
        status: "No Stock",
        colores: "Verde, Gris",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "carros-impulso",
        genero: "ninos"
    },
    {
        id: 66,
        titulo: "Camion con 3 Carritos de Plants VS Zombies",
        preciomayorista: 30999,
        precio: 39900,
        descripcion: `¡Prepárate para la diversión de la construcción con el Camión de Carritos Estilo Plantas vs. Zombies! Este juego de construcción te lleva al emocionante mundo de Plantas vs. Zombies mientras creas tu propio escenario de batalla.

        El camión es la herramienta perfecta para transportar y desplegar a tus carritos de construcción, cada uno con el estilo único de Plantas vs. Zombies. Puedes llevarlos a la acción y construir tu propio escenario de batalla, ¡donde las plantas defensoras se enfrentarán a los traviesos zombies!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto66a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto66b.webp" 
            }
        ],
        status: "No Stock",
        colores: "Unicolor",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "carros-impulso",
        genero: "ninos"
    },
    
    {
        id: 25,
        titulo: "Slime con Sorpresa de Mario Bros",
        preciomayorista: 3499,
        precio: 7999,
        descripcion: `¡Doble diversión en un solo frasco con nuestro Frasco de Slime con Sorpresa de Mario Bros! Este emocionante paquete combina la satisfacción sensorial del slime con la emoción de desenterrar una sorpresa especial.

        Dentro del frasco, encontrarás una textura de slime suave y colorida que brinda una experiencia táctil única y relajante. Pero eso no es todo: ¡sumérgete en la emoción cuando descubras una sorpresa especial de Mario Bros en su interior! Este juguete también funciona como un llamativo llavero que podrás llevar contigo a donde quieras.`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto25a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Surtidos (Mario, Luigi)",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "didacticos",
        genero: "unisex"
    },
    {
        id: 24,
        titulo: "Slime con Sorpresa de los Vengadores",
        preciomayorista: 3499,
        precio: 7999,
        descripcion: `¡Doble diversión en un solo frasco con nuestro Frasco de Slime con Sorpresa de los Vengadores! Este emocionante paquete combina la satisfacción sensorial del slime con la emoción de desenterrar una sorpresa especial.

        Dentro del frasco, encontrarás una textura de slime suave y colorida que brinda una experiencia táctil única y relajante. Pero eso no es todo: ¡sumérgete en la emoción cuando descubras una sorpresa especial de los Vengadores en su interior! Este juguete también funciona como un llamativo llavero que podrás llevar contigo a donde quieras.`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto24a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Surtidos (Thor, Spiderman, Capitan America, Iron Man, Hulk, Batman)",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "didacticos",
        genero: "ninos"
    },
    {
        id: 26,
        titulo: "Slime con Sorpresa de Paw Patrol",
        preciomayorista: 3499,
        precio: 7999,
        descripcion: `¡Doble diversión en un solo frasco con nuestro Frasco de Slime con Sorpresa de Paw Patrol! Este emocionante paquete combina la satisfacción sensorial del slime con la emoción de desenterrar una sorpresa especial.

        Dentro del frasco, encontrarás una textura de slime suave y colorida que brinda una experiencia táctil única y relajante. Pero eso no es todo: ¡sumérgete en la emoción cuando descubras una sorpresa especial de Paw Patrol en su interior! Este juguete también funciona como un llamativo llavero que podrás llevar contigo a donde quieras.`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto26a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Surtidos (Zuma, Marshall, Chase, Skay, Rubble)",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "didacticos",
        genero: "unisex"
    },
    {
        id: 2,
        titulo: "Computador con Pantalla y Mouse",
        preciomayorista: 34900,
        precio: 59900,
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto2a.webp"
            },
            {
                tipo: "imagen",
                url: "/producto2b.webp"
            },
            {
                tipo: "imagen",
                url: "/producto2c.webp"
            },
            {
                tipo: "imagen",
                url: "/producto2d.webp"
            },
            {
                tipo: "imagen",
                url: "/producto2e.webp"
            },
            {
                tipo: "video",
                url: "/producto2f.mp4"
            }
        ],
        // El carrusel sale en este orden tal cual. Sin esta bandera la galeria
        // sube el video al primer puesto, como en el resto del catalogo.
        ordenfijo: true,
        status: "No Stock",
        colores: "Spiderman y Princesas",
        edad: ["+3", "+6", "+8"],
        edad2: "+3",
        categoria: "educativo",
        genero: "ninas"
    },
    {
        id: 29,
        titulo: "Slime con Sorpresa de Princesas Disney",
        preciomayorista: 3499,
        precio: 7999,
        descripcion: `¡Doble diversión en un solo frasco con nuestro Frasco de Slime con Sorpresa de Princesas de Disney! Este emocionante paquete combina la satisfacción sensorial del slime con la emoción de desenterrar una sorpresa especial.

        Dentro del frasco, encontrarás una textura de slime suave y colorida que brinda una experiencia táctil única y relajante. Pero eso no es todo: ¡sumérgete en la emoción cuando descubras una sorpresa especial de Princesas de Disney en su interior! Este juguete también funciona como un llamativo llavero que podrás llevar contigo a donde quieras.`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto29a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Surtidos (Sirenita, Blanca Nieves, Rapunzel, Cenicienta, Bella)",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "didacticos",
        genero: "ninas"
    },
    {
        id: 27,
        titulo: "Slime con Sorpresa de Princesas Grande",
        preciomayorista: 5999,
        precio: 14999,
        descripcion: `¡Doble diversión en un solo frasco con nuestro Frasco de Slime con Sorpresa de Princesas! Este emocionante paquete combina la satisfacción sensorial del slime con la emoción de desenterrar una sorpresa especial.

        Dentro del frasco, encontrarás una textura de slime suave y colorida que brinda una experiencia táctil única y relajante. Pero eso no es todo: ¡sumérgete en la emoción cuando descubras una sorpresa especial de Princesas en su interior! Este juguete también funciona como un llamativo llavero que podrás llevar contigo a donde quieras.`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto27a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Amarillo, Rosado, Verde, Rojo, Morado, Azul",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "didacticos",
        genero: "ninas"
    },
    {
        id: 28,
        titulo: "Slime con Sorpresa de Vengadores Grande",
        preciomayorista: 5999,
        precio: 14999,
        descripcion: `¡Doble diversión en un solo frasco con nuestro Frasco de Slime con Sorpresa de Vengadores! Este emocionante paquete combina la satisfacción sensorial del slime con la emoción de desenterrar una sorpresa especial.

        Dentro del frasco, encontrarás una textura de slime suave y colorida que brinda una experiencia táctil única y relajante. Pero eso no es todo: ¡sumérgete en la emoción cuando descubras una sorpresa especial de Vengadores en su interior! Este juguete también funciona como un llamativo llavero que podrás llevar contigo a donde quieras.`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto28a.webp" 
            }
        ],
        status: "No Stock",
        colores: "Morado, Rojo, Rosado, Azul, Verde, Amarillo",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "didacticos",
        genero: "ninos"
    },
    {
        id: 65,
        titulo: "Carros Impulso Grafiti",
        preciomayorista: 7199,
        precio: 9999,
        descripcion: `¡Prepárate para la acción con el Carro de Impulso Estilo Cuatrimoto y Camión Destructor Grafiti! Este diminuto vehículo de carreras te ofrece emocionantes aventuras en la palma de tu mano.

        A pesar de su tamaño compacto, este carro es un verdadero titán en la pista. Su diseño estilo cuatrimoto y camión destructor grafiti le da una apariencia única y audaz que lo distingue de los demás. Sus ruedas resistentes y su capacidad de impulso le permiten desafiar cualquier terreno y superar obstáculos.
        
        Lánzalo con fuerza y observa cómo alcanza velocidades impresionantes en distancias cortas. Este carro es perfecto para carreras de alta velocidad en espacios reducidos, como tu escritorio, una mesa o incluso la palma de tu mano!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto65c.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto65a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto65b.webp" 
            }
        ],
        status: "No Stock",
        colores: "Grafiti",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "carros-impulso",
        genero: "ninos"
    },
    {
        id: 71,
        titulo: "Tetris Hello Kitty & Spiderman",
        preciomayorista: 10500,
        precio: 14999,
        descripcion: `¡Lleva la diversión de Hello Kitty y Spider-Man a un nuevo nivel con estos emocionantes Tetris en forma de tus personajes favoritos!

        Tetris de Hello Kitty: Este encantador Tetris presenta los adorables personajes de Hello Kitty en un juego de rompecabezas clásico. Coloca las piezas de Tetris de manera estratégica para completar filas y acumular puntos.
        
        Tetris de Spider-Man: Únete a Spider-Man en una emocionante aventura de Tetris. Coloca las icónicas formas de Tetris de manera inteligente para ayudar a Spider-Man a derrotar a los villanos y salvar la ciudad. `,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto71a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto71b.webp" 
            }
        ],
        status: "No Stock",
        colores: "Rosado, Rojo",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "didacticos",
        genero: "unisex"
    },
    {
        id: 415,
        titulo: "Carro Armable de Carreras con Control Remoto",
        preciomayorista: 47900,
        precio: 57900,
        descripcion: ['678 piezas', 'Se arma y después se maneja', 'Control remoto incluido', 'Batería recargable', 'Manual guía', 'Piezas compatibles con bloques'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto415-1.webp"
            },
            {
                tipo: "imagen",
                url: "/producto415-2.webp"
            },
            {
                tipo: "imagen",
                url: "/producto415-3.webp"
            }
        ],
        status: "disponible",
        edad: ["+6", "+8"],
        edad2: "+6",
        categoria: "legos",
        genero: "unisex"
    },


    {
        id: 419,
        titulo: "Guitarra Infantil con Micrófono y Gafas",
        preciomayorista: 42900,
        precio: 52900,
        descripcion: ['Guitarra de 47,7 x 18 cm', 'Micrófono incluido', 'Gafas de estrella', 'Correa ajustable', 'Cable auxiliar', 'Luces y melodias'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto419-1.webp"
            },
            {
                tipo: "imagen",
                url: "/producto419-2.webp"
            },
            {
                tipo: "imagen",
                url: "/producto419-3.webp"
            }
        ],
        status: "disponible",
        edad: ["+3"],
        edad2: "+3",
        categoria: "organetas-guitarras",
        genero: "ninas"
    },
    {
        id: 412,
        titulo: "Set de Dos Arcos de Fútbol con Balón e Inflador",
        preciomayorista: 52900,
        precio: 62900,
        descripcion: ['2 arcos armables', 'Mallas incluidas', 'Balón de fútbol', 'Inflador', 'Se arma y se desarma', 'Para patio, parque o sala'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto412-1.webp"
            },
            {
                tipo: "imagen",
                url: "/producto412-2.webp"
            },
            {
                tipo: "imagen",
                url: "/producto412-3.webp"
            }
        ],
        status: "disponible",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "accion",
        genero: "unisex"
    },
    {
        id: 418,
        titulo: "Pistola de Burbujas de 10 Huecos",
        preciomayorista: 26900,
        precio: 36900,
        descripcion: ['10 huecos a la vez', 'Automática, solo se oprime', 'Tarro de jabón incluido', 'Batería recargable', 'Liviana', 'Para fiestas y parque'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto418-1.webp"
            },
            {
                tipo: "imagen",
                url: "/producto418-2.webp"
            }
        ],
        status: "disponible",
        edad: ["+3"],
        edad2: "+3",
        categoria: "accion",
        genero: "unisex"
    },
    {
        id: 421,
        titulo: "Repuesto de Plastilina x 4 Tarros",
        preciomayorista: 16900,
        precio: 26900,
        descripcion: ['4 tarros', 'Colores surtidos', 'Tapa hermética', 'Sirve para cualquier set de plastilina', 'Material no tóxico'],
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto421-1.webp"
            },
            {
                tipo: "imagen",
                url: "/producto421-2.webp"
            }
        ],
        status: "disponible",
        edad: ["+3"],
        edad2: "+3",
        categoria: "doctor-cocina",
        genero: "unisex"
    },
    {
        id: 72,
        titulo: "Burbujero con Silbato de Personajes",
        preciomayorista: 1900,
        precio: 3900,
        descripcion: `
        ¡Prepárate para una doble dosis de diversión con estos increíbles Burbujeros Silbato! Estos juguetes versátiles ofrecen horas de entretenimiento en una sola mano.
        
        Estos burbujeros están diseñados para hacer burbujas espectaculares con un simple soplido. Llena la cámara de burbujas con tu solución de burbujas favorita, sopla suavemente y observa cómo se crean burbujas gigantes y brillantes que flotan en el aire, añadiendo una dosis de magia a cualquier día.
        
        Pero eso no es todo, ¡estos burbujeros son también silbatos! Conviértelos en tu herramienta para llamar la atención o simplemente para jugar y hacer ruidos divertidos!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto72a.webp" 
            }
        ],
        status: "disponible",
        colores: "Rojo, Verde, Azul, Amarillo",
        edad: ["+3", "+6"],
        edad2: "+3",
        categoria: "didacticos",
        genero: "unisex"
    },
    {
        id: 67,
        titulo: "Cubo Rubik 3X3 Fino",
        preciomayorista: 6900,
        precio: 14900,
        descripcion: `¡Eleva el desafío con el Cubo Rubik 3x3 Fino! Este cubo de fama mundial ha sido reinventado con un material de alta calidad y diseño de vanguardia para una experiencia de resolución aún más emocionante y ágil.

        El material fino proporciona un giro suave y rápido en cada movimiento, lo que te permite avanzar a través de las complejas combinaciones de colores con facilidad y destreza. Cada giro es satisfactorio y preciso, lo que agrega una capa adicional de emoción a la resolución del cubo!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto67a.webp" 
            }
        ],
        status: "disponible",
        colores: "Unicolor",
        edad: ["+6", "+8"],
        edad2: "+6",
        categoria: "educativo",
        genero: "unisex"
    },
    {
        id: 68,
        titulo: "Cubo Rubik 2X2 Fino",
        preciomayorista: 6500,
        precio: 13900,
        descripcion: `¡Eleva el desafío con el Cubo Rubik 2x2 Fino! Este cubo de fama mundial ha sido reinventado con un material de alta calidad y diseño de vanguardia para una experiencia de resolución aún más emocionante y ágil.

        El material fino proporciona un giro suave y rápido en cada movimiento, lo que te permite avanzar a través de las complejas combinaciones de colores con facilidad y destreza. Cada giro es satisfactorio y preciso, lo que agrega una capa adicional de emoción a la resolución del cubo!`,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto68a.webp" 
            }
        ],
        status: "disponible",
        colores: "Unicolor",
        edad: ["+6", "+8"],
        edad2: "+6",
        categoria: "educativo",
        genero: "unisex"
    },
    {
        id: 267,
        titulo: "Cubo Rubik 4x4",
        preciomayorista: 16999,
        precio: 29999,
        referencia: "EQY769",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto267a.webp" 
            },
            {
                tipo: "imagen",
                url: "/producto267b.webp" 
            }
        ],
        status: "disponible",
        colores: "Unicolor",
        edad: ["+6", "+8"],
        edad2: "+6",
        categoria: "educativo",
        genero: "unisex"
    },
    {
        id: 268,
        titulo: "Cubo Rubik 5x5",
        preciomayorista: 22900,
        precio: 34999,
        referencia: "EQY905",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto268a.webp" 
            }
        ],
        status: "disponible",
        colores: "Unicolor",
        edad: ["+6", "+8"],
        edad2: "+6",
        categoria: "educativo",
        genero: "unisex"
    },
    {
        id: 224,
        titulo: "Twist Juego",
        preciomayorista: 25999,
        precio: 34999,
        referencia: "",
        descripcion: ``,
        imagenes: [
            {
                tipo: "imagen",
                url: "/producto224a.webp" 
            }
        ],
        status: "disponible",
        colores: "Unicolor",
        edad: ["+6", "+8"],
        edad2: "+6",
        categoria: "educativo",
        genero: "unisex"
    },
    {
        id: 362,
        titulo: "Orvis Hidrogel X 10.000 Unds",
        preciomayorista: 5900,
        precio: 7900,
        referencia: "",
        descripcion: `Orvis de hidrogel para lanzadoras, debes dejarlas minimo 3 horas en agua completamente sumergidas, luego las escurres y las agregas al cargador `,
        imagenes: [
            {
                tipo: "imagen",
                url: "/orvishidro.webp" 
            }
        ],
        status: "disponible",
        colores: "Unicolor",
        edad: ["+8"],
        edad2: "+8",
        categoria: "punteria",
        genero: "ninos"
    },
    {
        id: 402,
        titulo: "Orvis Hidrogel Fluorescentes X 10.000 Unds",
        preciomayorista: 5900,
        precio: 8900,
        referencia: "",
        descripcion: `Orvis de hidrogel para lanzadoras, debes dejarlas minimo 3 horas en agua completamente sumergidas, luego las escurres y las agregas al cargador `,
        imagenes: [
            {
                tipo: "imagen",
                url: "/orvishidro.webp" 
            }
        ],
        status: "disponible",
        colores: "Unicolor",
        edad: ["+8"],
        edad2: "+8",
        categoria: "punteria",
        genero: "ninos"
    },

];


export default productosdb;