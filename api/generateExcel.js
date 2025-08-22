import XLSX from 'xlsx';
import { NextApiRequest, NextApiResponse } from 'next';

export default (req, res) => {
    // Crear un nuevo libro de trabajo (workbook)
    const workbook = XLSX.utils.book_new();

    // Crear los datos que queremos agregar
    const data = [
        {
            hora: "00:00:00",
            "21/4/2014": "El Emprendedor 15",
            "22/4/2014": "Entornos invisibles 12",
            "23/4/2014": "Entornos invisibles 13",
            "24/4/2014": "Entornos invisibles 14",
            "25/4/2014": "Entornos invisibles 2",
            "26/4/2014": "TEDx 13",
            "27/4/2014": "TEDx 13"
        },
        {
            hora: "00:30:00",
            "21/4/2014": "El Emprendedor 15",
            "22/4/2014": "Entornos invisibles 12",
            "23/4/2014": "Entornos invisibles 13",
            "24/4/2014": "Entornos invisibles 14",
            "25/4/2014": "Entornos invisibles 2",
            "26/4/2014": "TEDx 13",
            "27/4/2014": "TEDx 13"
        },
        {
            hora: "01:00:00",
            "21/4/2014": "El Emprendedor 16",
            "22/4/2014": "Entornos invisibles 11",
            "23/4/2014": "Entornos invisibles 12",
            "24/4/2014": "Entornos invisibles 13",
            "25/4/2014": "Entornos invisibles 1",
            "26/4/2014": "TEDx 14",
            "27/4/2014": "TEDx 14"
        },
        {
            hora: "01:30:00",
            "21/4/2014": "El Emprendedor 16",
            "22/4/2014": "Entornos invisibles 11",
            "23/4/2014": "Entornos invisibles 12",
            "24/4/2014": "Entornos invisibles 13",
            "25/4/2014": "Entornos invisibles 1",
            "26/4/2014": "TEDx 14",
            "27/4/2014": "TEDx 14"
        },
        {
            hora: "02:00:00",
            "21/4/2014": "Neurona 01",
            "22/4/2014": "Neurona 01",
            "23/4/2014": "Neurona 01",
            "24/4/2014": "Neurona 01",
            "25/4/2014": "Neurona 01",
            "26/4/2014": "Hemisferio sur 3",
            "27/4/2014": "Hemisferio sur 3"
        },
        {
            hora: "02:30:00",
            "21/4/2014": "Neurona 01",
            "22/4/2014": "Neurona 01",
            "23/4/2014": "Neurona 01",
            "24/4/2014": "Neurona 01",
            "25/4/2014": "Neurona 01",
            "26/4/2014": "Hemisferio sur 3",
            "27/4/2014": "Hemisferio sur 3"
        },
        {
            hora: "03:00:00",
            "21/4/2014": "Proyecto G 42",
            "22/4/2014": "Proyecto G 44",
            "23/4/2014": "Proyecto G 45",
            "24/4/2014": "Proyecto G 45",
            "25/4/2014": "Proyecto G 44",
            "26/4/2014": "RT Tecnología de punta 8",
            "27/4/2014": "RT Tecnología de punta 8"
        },
        {
            hora: "03:30:00",
            "21/4/2014": "Proyecto G 42",
            "22/4/2014": "Proyecto G 44",
            "23/4/2014": "Proyecto G 45",
            "24/4/2014": "Proyecto G 45",
            "25/4/2014": "Proyecto G 44",
            "26/4/2014": "RT Tecnología de punta 8",
            "27/4/2014": "RT Tecnología de punta 8"
        },
        {
            hora: "04:00:00",
            "21/4/2014": "Alterados por Pi 48",
            "22/4/2014": "Alterados por Pi 49",
            "23/4/2014": "Alterados por Pi 50",
            "24/4/2014": "Alterados por Pi 51",
            "25/4/2014": "Alterados por Pi 50",
            "26/4/2014": "El Emprendedor 10",
            "27/4/2014": "El Emprendedor 10"
        },
        {
            hora: "04:30:00",
            "21/4/2014": "Alterados por Pi 48",
            "22/4/2014": "Alterados por Pi 49",
            "23/4/2014": "Alterados por Pi 50",
            "24/4/2014": "Alterados por Pi 51",
            "25/4/2014": "Alterados por Pi 50",
            "26/4/2014": "El Emprendedor 10",
            "27/4/2014": "El Emprendedor 10"
        },
        {
            hora: "05:00:00",
            "21/4/2014": "Cómo y por qué 04",
            "22/4/2014": "Cómo y por qué 05",
            "23/4/2014": "Cómo y por qué 06",
            "24/4/2014": "Cómo y por qué 03",
            "25/4/2014": "Cómo y por qué 05",
            "26/4/2014": "Diverso 04",
            "27/4/2014": "Diverso 05"
        },
        {
            hora: "05:30:00",
            "21/4/2014": "Cómo y por qué 04",
            "22/4/2014": "Cómo y por qué 05",
            "23/4/2014": "Cómo y por qué 06",
            "24/4/2014": "Cómo y por qué 03",
            "25/4/2014": "Cómo y por qué 05",
            "26/4/2014": "Diverso 04",
            "27/4/2014": "Diverso 05"
        },
        {
            hora: "06:00:00",
            "21/4/2014": "TEDx 40",
            "22/4/2014": "TEDx 41",
            "23/4/2014": "TEDx 42",
            "24/4/2014": "TEDx 41",
            "25/4/2014": "TEDx 42",
            "26/4/2014": "TEDx 8",
            "27/4/2014": "TEDx 8"
        },
        {
            hora: "06:30:00",
            "21/4/2014": "TEDx 40",
            "22/4/2014": "TEDx 41",
            "23/4/2014": "TEDx 42",
            "24/4/2014": "TEDx 41",
            "25/4/2014": "TEDx 42",
            "26/4/2014": "TEDx 8",
            "27/4/2014": "TEDx 8"
        },
        {
            hora: "07:00:00",
            "21/4/2014": "Saber+ 12",
            "22/4/2014": "Saber+ 14",
            "23/4/2014": "Saber+ 13",
            "24/4/2014": "Saber+ 14",
            "25/4/2014": "Saber+ 13",
            "26/4/2014": "Saber+ 18",
            "27/4/2014": "Saber+ 18"
        },
        {
            hora: "07:30:00",
            "21/4/2014": "Saber+ 12",
            "22/4/2014": "Saber+ 14",
            "23/4/2014": "Saber+ 13",
            "24/4/2014": "Saber+ 14",
            "25/4/2014": "Saber+ 13",
            "26/4/2014": "Saber+ 18",
            "27/4/2014": "Saber+ 18"
        },
        {
            hora: "08:00:00",
            "21/4/2014": "Ciudades posibles 22",
            "22/4/2014": "Ciudades posibles 20",
            "23/4/2014": "Ciudades posibles 21",
            "24/4/2014": "Ciudades posibles 22",
            "25/4/2014": "Ciudades posibles 20",
            "26/4/2014": "Ciudades posibles 20",
            "27/4/2014": "Ciudades posibles 20"
        },
        {
            hora: "08:30:00",
            "21/4/2014": "Ciudades posibles 22",
            "22/4/2014": "Ciudades posibles 20",
            "23/4/2014": "Ciudades posibles 21",
            "24/4/2014": "Ciudades posibles 22",
            "25/4/2014": "Ciudades posibles 20",
            "26/4/2014": "Ciudades posibles 20",
            "27/4/2014": "Ciudades posibles 20"
        },
        {
            hora: "09:00:00",
            "21/4/2014": "RT Tecnología de punta 2",
            "22/4/2014": "RT Tecnología de punta 3",
            "23/4/2014": "RT Tecnología de punta 4",
            "24/4/2014": "RT Tecnología de punta 2",
            "25/4/2014": "RT Tecnología de punta 3",
            "26/4/2014": "Curiosity 2",
            "27/4/2014": "Curiosity 2"
        },
        {
            hora: "09:30:00",
            "21/4/2014": "RT Tecnología de punta 2",
            "22/4/2014": "RT Tecnología de punta 3",
            "23/4/2014": "RT Tecnología de punta 4",
            "24/4/2014": "RT Tecnología de punta 2",
            "25/4/2014": "RT Tecnología de punta 3",
            "26/4/2014": "Curiosity 2",
            "27/4/2014": "Curiosity 2"
        },
        {
            hora: "10:00:00",
            "21/4/2014": "Entornos invisibles 15",
            "22/4/2014": "Entornos invisibles 15",
            "23/4/2014": "Entornos invisibles 15",
            "24/4/2014": "Entornos invisibles 15",
            "25/4/2014": "Entornos invisibles 15",
            "26/4/2014": "El Emprendedor 18",
            "27/4/2014": "El Emprendedor 18"
        },
        {
            hora: "10:30:00",
            "21/4/2014": "Entornos invisibles 15",
            "22/4/2014": "Entornos invisibles 15",
            "23/4/2014": "Entornos invisibles 15",
            "24/4/2014": "Entornos invisibles 15",
            "25/4/2014": "Entornos invisibles 15",
            "26/4/2014": "El Emprendedor 18",
            "27/4/2014": "El Emprendedor 18"
        },
        {
            hora: "11:00:00",
            "21/4/2014": "Alterados por Pi 46",
            "22/4/2014": "Alterados por Pi 46",
            "23/4/2014": "Alterados por Pi 46",
            "24/4/2014": "Alterados por Pi 46",
            "25/4/2014": "Alterados por Pi 46",
            "26/4/2014": "TEDx 12",
            "27/4/2014": "TEDx 12"
        },
        {
            hora: "11:30:00",
            "21/4/2014": "Alterados por Pi 46",
            "22/4/2014": "Alterados por Pi 46",
            "23/4/2014": "Alterados por Pi 46",
            "24/4/2014": "Alterados por Pi 46",
            "25/4/2014": "Alterados por Pi 46",
            "26/4/2014": "TEDx 12",
            "27/4/2014": "TEDx 12"
        },
        {
            hora: "12:00:00",
            "21/4/2014": "Curiosity 21",
            "22/4/2014": "Curiosity 22",
            "23/4/2014": "Curiosity 23",
            "24/4/2014": "Curiosity 22",
            "25/4/2014": "Curiosity 23",
            "26/4/2014": "Hemisferio sur 9",
            "27/4/2014": "Hemisferio sur 9"
        },
        {
            hora: "12:30:00",
            "21/4/2014": "Curiosity 21",
            "22/4/2014": "Curiosity 22",
            "23/4/2014": "Curiosity 23",
            "24/4/2014": "Curiosity 22",
            "25/4/2014": "Curiosity 23",
            "26/4/2014": "Hemisferio sur 9",
            "27/4/2014": "Hemisferio sur 9"
        },
        {
            hora: "13:00:00",
            "21/4/2014": "Neurona 02",
            "22/4/2014": "Neurona 02",
            "23/4/2014": "Neurona 02",
            "24/4/2014": "Neurona 02",
            "25/4/2014": "Neurona 02",
            "26/4/2014": "Diverso 14",
            "27/4/2014": "Diverso 14"
        },
        {
            hora: "13:30:00",
            "21/4/2014": "Neurona 02",
            "22/4/2014": "Neurona 02",
            "23/4/2014": "Neurona 02",
            "24/4/2014": "Neurona 02",
            "25/4/2014": "Neurona 02",
            "26/4/2014": "Diverso 14",
            "27/4/2014": "Diverso 14"
        },
        {
            hora: "14:00:00",
            "21/4/2014": "El Emprendedor 01",
            "22/4/2014": "El Emprendedor 01",
            "23/4/2014": "El Emprendedor 01",
            "24/4/2014": "El Emprendedor 01",
            "25/4/2014": "El Emprendedor 01",
            "26/4/2014": "Hemisferio sur 13",
            "27/4/2014": "Hemisferio sur 13"
        },
        {
            hora: "14:30:00",
            "21/4/2014": "El Emprendedor 01",
            "22/4/2014": "El Emprendedor 01",
            "23/4/2014": "El Emprendedor 01",
            "24/4/2014": "El Emprendedor 01",
            "25/4/2014": "El Emprendedor 01",
            "26/4/2014": "Hemisferio sur 13",
            "27/4/2014": "Hemisferio sur 13"
        },
        {
            hora: "15:00:00",
            "21/4/2014": "Alterados por Pi 45",
            "22/4/2014": "Alterados por Pi 45",
            "23/4/2014": "Alterados por Pi 45",
            "24/4/2014": "Alterados por Pi 45",
            "25/4/2014": "Alterados por Pi 45",
            "26/4/2014": "El Emprendedor 12",
            "27/4/2014": "El Emprendedor 12"
        },
        {
            hora: "15:30:00",
            "21/4/2014": "Alterados por Pi 45",
            "22/4/2014": "Alterados por Pi 45",
            "23/4/2014": "Alterados por Pi 45",
            "24/4/2014": "Alterados por Pi 45",
            "25/4/2014": "Alterados por Pi 45",
            "26/4/2014": "El Emprendedor 12",
            "27/4/2014": "El Emprendedor 12"
        },
        {
            hora: "16:00:00",
            "21/4/2014": "Ciudades posibles 22",
            "22/4/2014": "Ciudades posibles 20",
            "23/4/2014": "Ciudades posibles 21",
            "24/4/2014": "Ciudades posibles 22",
            "25/4/2014": "Ciudades posibles 20",
            "26/4/2014": "El Emprendedor 14",
            "27/4/2014": "El Emprendedor 14"
        },
        {
            hora: "16:30:00",
            "21/4/2014": "Ciudades posibles 22",
            "22/4/2014": "Ciudades posibles 20",
            "23/4/2014": "Ciudades posibles 21",
            "24/4/2014": "Ciudades posibles 22",
            "25/4/2014": "Ciudades posibles 20",
            "26/4/2014": "El Emprendedor 14",
            "27/4/2014": "El Emprendedor 14"
        },
        {
            hora: "17:00:00",
            "21/4/2014": "Ciudades posibles 22",
            "22/4/2014": "Ciudades posibles 20",
            "23/4/2014": "Ciudades posibles 21",
            "24/4/2014": "Ciudades posibles 22",
            "25/4/2014": "Ciudades posibles 20",
            "26/4/2014": "El Emprendedor 14",
            "27/4/2014": "El Emprendedor 14"
        },
        {
            hora: "17:30:00",
            "21/4/2014": "Ciudades posibles 22",
            "22/4/2014": "Ciudades posibles 20",
            "23/4/2014": "Ciudades posibles 21",
            "24/4/2014": "Ciudades posibles 22",
            "25/4/2014": "Ciudades posibles 20",
            "26/4/2014": "El Emprendedor 14",
            "27/4/2014": "El Emprendedor 14"
        },
        {
            hora: "18:00:00",
            "21/4/2014": "Entornos invisibles 15",
            "22/4/2014": "Entornos invisibles 15",
            "23/4/2014": "Entornos invisibles 15",
            "24/4/2014": "Entornos invisibles 15",
            "25/4/2014": "Entornos invisibles 15",
            "26/4/2014": "TEDx 12",
            "27/4/2014": "TEDx 12"
        },
        {
            hora: "18:30:00",
            "21/4/2014": "Entornos invisibles 15",
            "22/4/2014": "Entornos invisibles 15",
            "23/4/2014": "Entornos invisibles 15",
            "24/4/2014": "Entornos invisibles 15",
            "25/4/2014": "Entornos invisibles 15",
            "26/4/2014": "TEDx 12",
            "27/4/2014": "TEDx 12"
        },
        {
            hora: "19:00:00",
            "21/4/2014": "Alterados por Pi 43",
            "22/4/2014": "Alterados por Pi 43",
            "23/4/2014": "Alterados por Pi 43",
            "24/4/2014": "Alterados por Pi 43",
            "25/4/2014": "Alterados por Pi 43",
            "26/4/2014": "TEDx 12",
            "27/4/2014": "TEDx 12"
        },
        {
            hora: "19:30:00",
            "21/4/2014": "Alterados por Pi 43",
            "22/4/2014": "Alterados por Pi 43",
            "23/4/2014": "Alterados por Pi 43",
            "24/4/2014": "Alterados por Pi 43",
            "25/4/2014": "Alterados por Pi 43",
            "26/4/2014": "TEDx 12",
            "27/4/2014": "TEDx 12"
        },
        {
            hora: "20:00:00",
            "21/4/2014": "Ciudades posibles 20",
            "22/4/2014": "Ciudades posibles 20",
            "23/4/2014": "Ciudades posibles 20",
            "24/4/2014": "Ciudades posibles 20",
            "25/4/2014": "Ciudades posibles 20",
            "26/4/2014": "TEDx 13",
            "27/4/2014": "TEDx 13"
        },
        {
            hora: "20:30:00",
            "21/4/2014": "Ciudades posibles 20",
            "22/4/2014": "Ciudades posibles 20",
            "23/4/2014": "Ciudades posibles 20",
            "24/4/2014": "Ciudades posibles 20",
            "25/4/2014": "Ciudades posibles 20",
            "26/4/2014": "TEDx 13",
            "27/4/2014": "TEDx 13"
        },
        {
            hora: "21:00:00",
            "21/4/2014": "TEDx 12",
            "22/4/2014": "TEDx 12",
            "23/4/2014": "TEDx 12",
            "24/4/2014": "TEDx 12",
            "25/4/2014": "TEDx 12",
            "26/4/2014": "TEDx 12",
            "27/4/2014": "TEDx 12"
        },
        {
            hora: "21:30:00",
            "21/4/2014": "TEDx 12",
            "22/4/2014": "TEDx 12",
            "23/4/2014": "TEDx 12",
            "24/4/2014": "TEDx 12",
            "25/4/2014": "TEDx 12",
            "26/4/2014": "TEDx 12",
            "27/4/2014": "TEDx 12"
        },
        {
            hora: "22:00:00",
            "21/4/2014": "El Emprendedor 18",
            "22/4/2014": "El Emprendedor 18",
            "23/4/2014": "El Emprendedor 18",
            "24/4/2014": "El Emprendedor 18",
            "25/4/2014": "El Emprendedor 18",
            "26/4/2014": "TEDx 13",
            "27/4/2014": "TEDx 13"
        },
        {
            hora: "22:30:00",
            "21/4/2014": "El Emprendedor 18",
            "22/4/2014": "El Emprendedor 18",
            "23/4/2014": "El Emprendedor 18",
            "24/4/2014": "El Emprendedor 18",
            "25/4/2014": "El Emprendedor 18",
            "26/4/2014": "TEDx 13",
            "27/4/2014": "TEDx 13"
        },
        {
            hora: "23:00:00",
            "21/4/2014": "Entornos invisibles 12",
            "22/4/2014": "Entornos invisibles 13",
            "23/4/2014": "Entornos invisibles 14",
            "24/4/2014": "Entornos invisibles 2",
            "25/4/2014": "TEDx 13",
            "26/4/2014": "TEDx 13",
            "27/4/2014": "TEDx 13"
        },
        {
            hora: "23:30:00",
            "21/4/2014": "Entornos invisibles 12",
            "22/4/2014": "Entornos invisibles 13",
            "23/4/2014": "Entornos invisibles 14",
            "24/4/2014": "Entornos invisibles 2",
            "25/4/2014": "TEDx 13",
            "26/4/2014": "TEDx 13",
            "27/4/2014": "TEDx 13"
        },
    ]

    // Convertir los datos en una hoja de trabajo (worksheet)
    const worksheet = XLSX.utils.aoa_to_sheet(data);

    // Agregar la hoja de trabajo al libro
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Programación');

    // Configurar las cabeceras de la respuesta para la descarga
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=programacion.xlsx');

    // Escribir el libro en un buffer
    const buffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });

    // Enviar el buffer al cliente
    res.status(200).send(buffer);
};
