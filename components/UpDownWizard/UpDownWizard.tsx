'use client';
import { useState, useRef } from 'react';
import { Button } from "@/components/ui/button";
import * as XLSX from 'xlsx';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Download, Upload, Check } from 'lucide-react';
import moment from 'moment';
import AceEditor from "react-ace";

// Importar estilos y configuraciones necesarias para AceEditor
import "ace-builds/src-noconflict/mode-xml";
import "ace-builds/src-noconflict/theme-github";

export default function UpDownWizard({ setXmlData }) {
    const [currentStep, setCurrentStep] = useState(1);
    const [isTemplateDownloaded, setIsTemplateDownloaded] = useState(false);
    const [isFileUploaded, setIsFileUploaded] = useState(false);
    const [isConversionComplete, setIsConversionComplete] = useState(false);
    const [xmlData, setXmlDataState] = useState('');
    const aceEditorRef = useRef(null);

    const handleDownloadTemplate = () => {
        const link = document.createElement('a');
        link.href = '/excel/ejemplo.xlsx'; // Ruta al archivo en la carpeta public
        link.download = 'ejemplo.xlsx'; // Nombre del archivo que se descargará
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setIsTemplateDownloaded(true);
    };

    const formatDateTime = (dateStr, timeStr) => {
        const dateTimeStr = `${dateStr} ${timeStr}`;
        const momentDate = moment(dateTimeStr, 'DD-MM-YYYY HH:mm:ss');

        if (!momentDate.isValid()) {
            console.error('Invalid date or time', dateTimeStr);
            return '00000000000000'; // Valor por defecto
        }

        return momentDate.format('YYYYMMDDHHmmss') + '00'; // Añadiendo '00' para los milisegundos
    };

    function convertirSerialAFechaExcel(serial) {
        const fechaBase = new Date(1899, 11, 30); // Base de Excel (30 de diciembre de 1899)
        const fecha = new Date(fechaBase.getTime() + serial * 24 * 60 * 60 * 1000);
        return fecha;
    }

    function fechaAFormatoNumerico(fecha) {
        const year = fecha.getFullYear();
        const month = String(fecha.getMonth() + 1).padStart(2, '0');
        const day = String(fecha.getDate()).padStart(2, '0');
        const hours = String(fecha.getHours()).padStart(2, '0');
        const minutes = String(fecha.getMinutes()).padStart(2, '0');
        const seconds = String(fecha.getSeconds()).padStart(2, '0');

        return `${year}${month}${day}${hours}${minutes}${seconds}`;
    }

    function sumarMinutos(fecha, minutos) {
        return new Date(fecha.getTime() + minutos * 60 * 1000);
    }

    const handleFileUpload = (e) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];

            const reader = new FileReader();
            reader.onload = (evt) => {
                const data = new Uint8Array(evt.target.result);
                const workbook = XLSX.read(data, { type: 'array' });
                const worksheet = workbook.Sheets[workbook.SheetNames[0]];
                const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

                const listDays = [];
                const programmesByDay = {};
                let xmlData = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<tv>\n';

                // Procesar cada fila del Excel
                jsonData.forEach((row, index) => {
                    if (row.length > 0) {
                        if (index === 0) {
                            // Obtener las fechas de los días
                            row.forEach((day) => {
                                if (typeof (day) !== "string") {
                                    const fecha = convertirSerialAFechaExcel(day);
                                    listDays.push(fecha);
                                    programmesByDay[fecha] = [];
                                }
                            });
                        } else {
                            // Procesar los programas y horas
                            const startTimeExcel = row[0];
                            let startTime = moment(convertirSerialAFechaExcel(startTimeExcel), "YYYY-MM-DDTHH:mm:ss").toDate();

                            row.forEach((epgProgram, colIndex) => {
                                if (colIndex > 0 && epgProgram) {
                                    const currentDate = listDays[colIndex - 1];
                                    const startDateTime = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate(), startTime.getHours(), startTime.getMinutes());
                                    const stopDateTime = sumarMinutos(startDateTime, 30);

                                    programmesByDay[currentDate].push({
                                        title: epgProgram,
                                        start: startDateTime,
                                        stop: stopDateTime
                                    });

                                    startTime = sumarMinutos(startTime, 30);
                                }
                            });
                        }
                    }
                });

                // Ordenar los programas por hora dentro de cada día
                for (const day in programmesByDay) {
                    programmesByDay[day].sort((a, b) => a.start - b.start);

                    // Generar XML para cada programa del día ya ordenado
                    programmesByDay[day].forEach(programme => {
                        const startFormatted = fechaAFormatoNumerico(programme.start);
                        const stopFormatted = fechaAFormatoNumerico(programme.stop);
                        xmlData += `  <programme start="${startFormatted}" stop="${stopFormatted}"><title>${programme.title}</title></programme>\n`;
                    });
                }

                xmlData += '</tv>';

                console.log("XML Data:", xmlData);
                setXmlData(xmlData);
                setXmlDataState(xmlData); // Actualizar estado con el contenido XML para el AceEditor
                setIsFileUploaded(true);
                setIsConversionComplete(true);
                setCurrentStep(3);
            };
            reader.readAsArrayBuffer(file);
        }
    };

    const handleDownloadConverted = () => {
        // Obtener contenido del AceEditor si está disponible
        const aceEditorContent = aceEditorRef.current?.editor.getValue() || xmlData;

        if (aceEditorContent) {
            const blob = new Blob([aceEditorContent], { type: 'text/xml' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = 'GrillaEPG.xml';

            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            setIsConversionComplete(true);
        } else {
            console.error('No hay datos XML para descargar');
        }
    };

    const handleFinish = () => {
        setCurrentStep(1);
        setIsTemplateDownloaded(false);
        setIsFileUploaded(false);
        setIsConversionComplete(false);
        setXmlDataState('');
        setXmlData('');
    };

    return (
        <Card className="w-mid max-w-3xl mx-auto p-4">
            <CardHeader>
                <CardTitle>Conversor de Excel a XML</CardTitle>
                <CardDescription>Sigue los pasos para convertir tus archivos</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex items-center justify-between mb-8">
                    {[1, 2, 3].map((step) => (
                        <div key={step} className="flex flex-col items-center">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${currentStep >= step ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                                {currentStep > step ? <Check className="w-6 h-6" /> : step}
                            </div>
                            <span className="mt-2 text-sm">Paso {step}</span>
                        </div>
                    ))}
                </div>

                {currentStep === 1 && (
                    <div className="text-center">
                        <h3 className="text-lg font-semibold mb-4">Descargar Archivo Excel</h3>
                        <Button onClick={handleDownloadTemplate} disabled={isTemplateDownloaded}>
                            <Download className="mr-2 h-4 w-4" /> Descargar
                        </Button>
                        {isTemplateDownloaded && (
                            <p className="mt-4 text-sm text-muted-foreground">Archivo descargado con éxito!</p>
                        )}
                        <p className="mt-4 text-sm cursor-pointer text-blue-900" onClick={() => setCurrentStep(2)}>
                            Si ya tienes el archivo, saltéate este paso
                        </p>
                    </div>
                )}

                {currentStep === 2 && (
                    <div className="text-center">
                        <h3 className="text-lg font-semibold mb-4">Sube tu archivo Excel modificado</h3>
                        <label htmlFor="file-upload">
                            <Button as="span" onClick={() => document.getElementById('file-upload').click()}>
                                <Upload className="mr-2 h-4 w-4" /> Subir archivo
                            </Button>
                            <input id="file-upload" type="file" accept=".xlsx, .xls" onChange={handleFileUpload} className="hidden" />
                        </label>
                        {isFileUploaded && (
                            <p className="mt-4 text-sm text-muted-foreground">Archivo subido y convertido con éxito!</p>
                        )}
                    </div>
                )}

                {currentStep === 3 && (
                    <div className="text-center">
                        <h3 className="text-lg font-semibold mb-4">Descarga tu archivo XML</h3>
                        <AceEditor
                            ref={aceEditorRef}
                            mode="xml"
                            theme="github"
                            name="xmlEditor"
                            value={xmlData}
                            fontSize={14}
                            width="0"
                            height="0"
                            setOptions={{ useWorker: false }}
                            editorProps={{ $blockScrolling: true }}
                            className="border rounded"
                        />
                        <Button onClick={handleDownloadConverted} className="mt-4">
                            <Download className="mr-2 h-4 w-4" /> Descargar XML
                        </Button>
                    </div>
                )}
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button variant="ghost" onClick={handleFinish}>
                    Reiniciar
                </Button>
                {currentStep < 3 && (
                    <Button onClick={() => setCurrentStep(currentStep + 1)} disabled={!isTemplateDownloaded && currentStep === 1}>
                        Siguiente <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                )}
            </CardFooter>
        </Card>
    );
}
