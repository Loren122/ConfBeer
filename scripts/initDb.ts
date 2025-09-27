import * as SQLite from "expo-sqlite";

export async function initDb() {
  const db = await SQLite.openDatabaseAsync("conferencias.db");

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS conferencias (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT,
      disertante TEXT,
      horaInicio TEXT,
      horaFin TEXT,
      descripcion TEXT,
      latitud REAL,
      longitud REAL,
      imagen TEXT
    );
  `);

//   const count = await db.getFirstAsync<{ total: number }>(
//     "SELECT COUNT(*) as total FROM conferencias"
//   );

//   if (count?.total === 0) {
    const conferencias = [
      {
        titulo: "La evolución de la IPA",
        disertante: "Juan Pérez",
        horaInicio: "10:00",
        horaFin: "11:00",
        descripcion: "Un recorrido histórico y técnico por la evolución de la India Pale Ale...",
        latitud: -34.6037,
        longitud: -58.3816,
        imagen: "https://picsum.photos/200/300?1",
      },
      {
        titulo: "Técnicas de fermentación",
        disertante: "María Gómez",
        horaInicio: "11:15",
        horaFin: "12:15",
        descripcion: "Se analizan las técnicas modernas de fermentación en la cerveza artesanal...",
        latitud: -34.6045,
        longitud: -58.3832,
        imagen: "https://picsum.photos/200/300?2",
      },
      {
        titulo: "Lúpulos y aromas",
        disertante: "Carlos Ramírez",
        horaInicio: "12:30",
        horaFin: "13:30",
        descripcion: "Estudio de los distintos tipos de lúpulo y cómo influyen en el aroma de la cerveza.",
        latitud: -34.6050,
        longitud: -58.3840,
        imagen: "https://picsum.photos/200/300?3",
      },
      {
        titulo: "Malteado artesanal",
        disertante: "Lucía Fernández",
        horaInicio: "14:00",
        horaFin: "15:00",
        descripcion: "Técnicas y secretos del malteado artesanal para cervezas especiales.",
        latitud: -34.6060,
        longitud: -58.3850,
        imagen: "https://picsum.photos/200/300?4",
      },
      {
        titulo: "Cerveza sin gluten",
        disertante: "Marcos Díaz",
        horaInicio: "15:15",
        horaFin: "16:15",
        descripcion: "Proceso de elaboración de cervezas libres de gluten manteniendo sabor y cuerpo.",
        latitud: -34.6070,
        longitud: -58.3860,
        imagen: "https://picsum.photos/200/300?5",
      },
      {
        titulo: "Maridaje con comida",
        disertante: "Ana Torres",
        horaInicio: "16:30",
        horaFin: "17:30",
        descripcion: "Cómo combinar distintos estilos de cerveza con platos y postres.",
        latitud: -34.6080,
        longitud: -58.3870,
        imagen: "https://picsum.photos/200/300?6",
      },
      {
        titulo: "Cerveza y microbiología",
        disertante: "Sofía López",
        horaInicio: "17:45",
        horaFin: "18:45",
        descripcion: "Microorganismos que intervienen en la fermentación y su control.",
        latitud: -34.6090,
        longitud: -58.3880,
        imagen: "https://picsum.photos/200/300?7",
      },
      {
        titulo: "Historia de la cerveza",
        disertante: "Fernando Ruiz",
        horaInicio: "19:00",
        horaFin: "20:00",
        descripcion: "De la antigüedad a la actualidad: cómo la cerveza se convirtió en arte.",
        latitud: -34.6100,
        longitud: -58.3890,
        imagen: "https://picsum.photos/200/300?8",
      },
      {
        titulo: "Cerveza artesanal y economía",
        disertante: "Claudia Méndez",
        horaInicio: "20:15",
        horaFin: "21:15",
        descripcion: "Impacto económico de la industria cervecera artesanal en Argentina.",
        latitud: -34.6110,
        longitud: -58.3900,
        imagen: "https://picsum.photos/200/300?9",
      },
      {
        titulo: "Cervezas internacionales",
        disertante: "Ricardo Gómez",
        horaInicio: "21:30",
        horaFin: "22:30",
        descripcion: "Exploración de estilos y técnicas cerveceras alrededor del mundo.",
        latitud: -34.6120,
        longitud: -58.3910,
        imagen: "https://picsum.photos/200/300?10",
      },
      {
        titulo: "IPA vs Pale Ale",
        disertante: "Patricia Moreno",
        horaInicio: "10:00",
        horaFin: "11:00",
        descripcion: "Comparación técnica y sensorial entre los estilos IPA y Pale Ale.",
        latitud: -34.6130,
        longitud: -58.3920,
        imagen: "https://picsum.photos/200/300?11",
      },
      {
        titulo: "Control de calidad",
        disertante: "Diego Herrera",
        horaInicio: "11:15",
        horaFin: "12:15",
        descripcion: "Métodos para garantizar la calidad constante en la cerveza artesanal.",
        latitud: -34.6140,
        longitud: -58.3930,
        imagen: "https://picsum.photos/200/300?12",
      },
      {
        titulo: "Cerveza de temporada",
        disertante: "Elena Sánchez",
        horaInicio: "12:30",
        horaFin: "13:30",
        descripcion: "Elaboración de cervezas especiales según estación del año.",
        latitud: -34.6150,
        longitud: -58.3940,
        imagen: "https://picsum.photos/200/300?13",
      },
      {
        titulo: "Innovación en lúpulos",
        disertante: "Martín Castro",
        horaInicio: "14:00",
        horaFin: "15:00",
        descripcion: "Nuevas variedades de lúpulo y su aplicación en sabores únicos.",
        latitud: -34.6160,
        longitud: -58.3950,
        imagen: "https://picsum.photos/200/300?14",
      },
      {
        titulo: "Fermentación mixta",
        disertante: "Laura Paredes",
        horaInicio: "15:15",
        horaFin: "16:15",
        descripcion: "Uso de diferentes levaduras y bacterias para fermentaciones complejas.",
        latitud: -34.6170,
        longitud: -58.3960,
        imagen: "https://picsum.photos/200/300?15",
      },
      {
        titulo: "Cerveza y marketing",
        disertante: "Andrés Molina",
        horaInicio: "16:30",
        horaFin: "17:30",
        descripcion: "Cómo posicionar y vender cervezas artesanales en el mercado actual.",
        latitud: -34.6180,
        longitud: -58.3970,
        imagen: "https://picsum.photos/200/300?16",
      },
      {
        titulo: "Recetas experimentales",
        disertante: "Verónica Torres",
        horaInicio: "17:45",
        horaFin: "18:45",
        descripcion: "Creación de cervezas únicas con ingredientes innovadores.",
        latitud: -34.6190,
        longitud: -58.3980,
        imagen: "https://picsum.photos/200/300?17",
      },
      {
        titulo: "Sostenibilidad en la cerveza",
        disertante: "Jorge Ramírez",
        horaInicio: "19:00",
        horaFin: "20:00",
        descripcion: "Prácticas sostenibles en la producción y distribución de cerveza.",
        latitud: -34.6200,
        longitud: -58.3990,
        imagen: "https://picsum.photos/200/300?18",
      },
      {
        titulo: "Cerveza y gastronomía",
        disertante: "Natalia Flores",
        horaInicio: "20:15",
        horaFin: "21:15",
        descripcion: "Cómo maridar distintos estilos de cerveza con la gastronomía local.",
        latitud: -34.6210,
        longitud: -58.4000,
        imagen: "https://picsum.photos/200/300?19",
      },
      {
        titulo: "Estilos antiguos",
        disertante: "Gustavo Herrera",
        horaInicio: "21:30",
        horaFin: "22:30",
        descripcion: "Exploración de estilos históricos de cerveza y su relevancia actual.",
        latitud: -34.6220,
        longitud: -58.4010,
        imagen: "https://picsum.photos/200/300?20",
      },
    ];

    for (const c of conferencias) {
      await db.runAsync(
        "INSERT INTO conferencias (titulo, disertante, horaInicio, horaFin, descripcion, latitud, longitud, imagen) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [
          c.titulo,
          c.disertante,
          c.horaInicio,
          c.horaFin,
          c.descripcion,
          c.latitud,
          c.longitud,
          c.imagen,
        ]
      );
    }
//   }

  return db;
}
