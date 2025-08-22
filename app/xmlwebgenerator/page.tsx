'use client';
import React, { useState } from 'react';
import { useForm, FieldValues } from 'react-hook-form';
import moment, { Moment } from 'moment';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { RiCloseLargeFill } from "react-icons/ri";
import { Flex, Tag, Tabs, Table, DatePicker, Select, Space, TimePicker, notification } from 'antd';
import { Button } from '@/components/ui/button';
import AceEditor from "react-ace";
import "ace-builds/src-noconflict/mode-xml";
import "ace-builds/src-noconflict/theme-kuroir";
import "ace-builds/src-noconflict/theme-cloud9_day";
import "ace-builds/src-noconflict/ext-language_tools";
import { v4 as uuidv4 } from 'uuid';
import Navbar from '@/components/NavBar/Navbar';

interface Program {
  id: string;
  title: string;
  start: string;
  stop: string;
}

interface FormData extends FieldValues {
  nombrePrograma: string;
  fechaInicio: string;
  startTime: string;
  diasRepeticion: string[];
  duration?: string;
  endTime?: string;
}

const columns = [
  { title: 'Dias/Hora', width: 67, dataIndex: 'dia', fixed: 'left' },
];

const XmlWebGenerator: React.FC = () => {
  const { register, handleSubmit, watch, setValue, reset } = useForm<FormData>();
  const [xmlOutput, setXmlOutput] = useState<string>('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<tv>\n</tv>');
  const [programas, setProgramas] = useState<Program[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [type, setType] = useState<PickerType>('time');
  const tagsData = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];

  const { Option } = Select;

  type PickerType = 'time' | 'date';

  const PickerWithType: React.FC<{
    type: PickerType;
    onChange: (value: Moment | null) => void;
    value: Moment | null;
  }> = ({ type, onChange, value }) => {
    if (type === 'time') {
      return (
        <TimePicker
          minuteStep={15}
          placeholder="Selecciona"
          format="HH:mm"
          showNow={false}
          onChange={onChange}
          value={value}
          style={{
            width: '100%',
            height: '35px',
            padding: '5px',
            cursor: 'pointer',
            borderRadius: '0px',
          }}
        />
      );
    }
    if (type === 'date') return <DatePicker placeholder="Selecciona" onChange={onChange} value={value} />;
    return <DatePicker picker={type} placeholder="Selecciona" onChange={onChange} value={value} />;
  };

  const openNotification = (): void => {
    notification.success({
      message: 'Programa Agregado con Éxito',
      duration: 2,
    });
  };

  const onSubmit = (data: FormData): void => {
    const id = uuidv4();
    const startDate = moment(data.fechaInicio, 'YYYY-MM-DD');

    let scheduleDates: Moment[] = [];

    if (selectedTags.length > 0) {
      scheduleDates = selectedTags.map((day) => {
        const dayIndex = tagsData.indexOf(day);
        const adjustedDate = startDate.clone().day(dayIndex);
        return adjustedDate.isBefore(startDate) ? adjustedDate.add(1, 'weeks') : adjustedDate;
      });
    } else {
      scheduleDates = [startDate];
    }

    const formattedStartTime = moment(data.startTime, 'HH:mm').format('HHmmss');

    const newProgramas = scheduleDates.map((date) => {
      const start = date.format(`YYYYMMDD${formattedStartTime}`);

      let end: string;
      if (data.duration) {
        end = moment(start, 'YYYYMMDDHHmmss').add(parseInt(data.duration), 'minutes').format('YYYYMMDDHHmmss');
      } else if (data.endTime) {
        const [endHour, endMinutes] = data.endTime.split(':');
        end = date.clone().hour(parseInt(endHour)).minute(parseInt(endMinutes)).format('YYYYMMDDHHmmss');
      } else {
        return null;
      }

      return {
        id,
        title: data.nombrePrograma,
        start,
        stop: end,
      } as Program;
    }).filter((programa): programa is Program => programa !== null);

    setProgramas([...programas, ...newProgramas]);

    const xmlContent = newProgramas.map(programa => (
      `<programme start="${programa.start}" stop="${programa.stop}"><title>${programa.title}</title></programme>`
    )).join('\n');

    setXmlOutput(prevXml => prevXml.replace('</tv>', `${xmlContent}\n</tv>`));

    openNotification();

    reset();
    setSelectedTags([]);
  };

  const downloadXML = (): void => {
    const blob = new Blob([xmlOutput], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'programas.xml';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };


  const generateGrid = () => {
    const gridData = tagsData.map(day => {
      const dayIndex = tagsData.indexOf(day);

      // Inicializar con un objeto que contiene todas las franjas horarias del día
      const dayData = {
        dia: day,
        ...Array.from({ length: 24 * 4 }, (_, index) => {
          const hour = Math.floor(index / 4).toString().padStart(2, '0');
          const minutes = (index % 4) * 15;
          const formattedTime = `${hour}:${minutes.toString().padStart(2, '0')}`;
          return { [formattedTime]: "" };
        }).reduce((acc, cur) => ({ ...acc, ...cur }), {})
      };

      programas.forEach(programa => {
        const startMoment = moment(programa.start, 'YYYYMMDDHHmmss');
        const endMoment = moment(programa.stop, 'YYYYMMDDHHmmss');

        if (startMoment.day() === dayIndex) {
          let currentMoment = startMoment.clone();

          while (currentMoment.isBefore(endMoment)) {
            const timeKey = currentMoment.format('HH:mm');
            if (timeKey in dayData) {
              dayData[timeKey] = programa.title;
            }
            currentMoment.add(15, 'minutes');
          }
        }
      });

      return dayData;
    });

    return gridData;
  };


  // Nueva tabla que incluye las horas en las columnas
  const columnsWithHours = [
    { title: 'Día/Hora', width: 100, dataIndex: 'dia', fixed: 'left' },
    ...Array.from({ length: 24 * 4 }, (_, index) => {
      const hour = Math.floor(index / 4).toString().padStart(2, '0');
      const minutes = (index % 4) * 15;
      const formattedTime = `${hour}:${minutes.toString().padStart(2, '0')}`;
      return {
        title: formattedTime,
        dataIndex: formattedTime,
        width: 100,
      };
    }),
  ];

  //eliminar registros


  return (

    <div className='xmlwebgenerator-container'>
      <Navbar />
      <ResizablePanelGroup direction="horizontal">
        <ResizablePanel>
          <div className="form-container">
            <div className="title-container">
              <h2>EPG Formulario</h2>
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className='inputbox'>
                <label htmlFor="nombrePrograma">Ingresa el nombre del programa</label>
                <div className='inputcontainer'>
                  <input
                    type="text"
                    {...register("nombrePrograma", { required: true })}
                  />
                  {watch("nombrePrograma") && (
                    <span onClick={() => setValue("nombrePrograma", "")} style={{ cursor: 'pointer' }}>
                      <RiCloseLargeFill color='red' />
                    </span>
                  )}
                </div>
              </div>

              <div className='inputbox'>
                <label htmlFor="fechaInicio">Ingresa la fecha de inicio</label>
                <div className='inputcontainer'>
                  <input
                    type="date"
                    {...register("fechaInicio", { required: true })}
                  />
                  {watch("fechaInicio") && (
                    <span onClick={() => setValue("fechaInicio", "")} style={{ cursor: 'pointer' }}>
                      <RiCloseLargeFill color='red' />
                    </span>
                  )}
                </div>
              </div>

              <div className='inputbox'>
                <label htmlFor="startTime">Hora de Inicio</label>
                <Space className="datePickerClass">
                  <PickerWithType
                    type={type}
                    value={watch("startTime") ? moment(watch("startTime"), "HH:mm") : null}
                    onChange={(value) => setValue("startTime", value ? value.format("HH:mm") : "")}
                  />
                </Space>
              </div>

              <div className='inputbox'>
                <p>Selecciona los días en que se repite el programa</p>
                <div className='tag-container'>
                  <Flex gap={7} wrap align="center">
                    {tagsData.map<React.ReactNode>((tag) => (
                      <Tag.CheckableTag
                        key={tag}
                        checked={selectedTags.includes(tag)}
                        onChange={(checked) => {
                          const nextSelectedTags = checked
                            ? [...selectedTags, tag]
                            : selectedTags.filter((t) => t !== tag);
                          setSelectedTags(nextSelectedTags);
                          setValue("diasRepeticion", nextSelectedTags);
                        }}
                      >
                        {tag}
                      </Tag.CheckableTag>
                    ))}
                  </Flex>
                </div>
                <input type="hidden" {...register("diasRepeticion")} />
              </div>

              <div className='inputbox tabs-content'>
                <p>Selecciona una opción u otra</p>
                <Tabs
                  defaultActiveKey="1"
                  size='large'
                  forceRender
                  items={[
                    {
                      label: "Por Duración del Programa",
                      key: "1",
                      children: (
                        <div className='inputbox'>
                          <label htmlFor="duration">¿Cuanto dura el Programa?</label>
                          <select id="duration" className="w-full p-2 border" {...register('duration')}>
                            <option value="">Seleccionar Duración</option>
                            {Array.from({ length: 8 }, (_, i) => (i + 1) * 15).map(duration => (
                              <option key={duration} value={duration}>
                                {duration} minutos
                              </option>
                            ))}
                          </select>
                        </div>
                      ),
                    },
                    {
                      label: "Por Hora de finalización",
                      key: "2",
                      children: (
                        <div className='inputbox'>
                          <label htmlFor="endTime">¿A qué hora termina el programa?</label>
                          <select id="endTime" className="w-full p-2 border" {...register('endTime')}>
                            <option value="">Seleccionar Hora de Finalización</option>
                            {Array.from({ length: 24 }, (_, i) => i).map(hour =>
                              Array.from({ length: 4 }, (_, j) => (
                                <option key={`${hour}-${j}`} value={`${String(hour).padStart(2, '0')}:${String(j * 15).padStart(2, '0')}`}>
                                  {`${String(hour).padStart(2, '0')}:${String(j * 15).padStart(2, '0')}`}
                                </option>
                              ))
                            )}
                          </select>
                        </div>
                      ),
                    },
                  ]}
                />
              </div>

              <div className='btn-container'>
                <Button type="submit" className='w-full p-2'>
                  Crear Programa
                </Button>
                <Button
                  type="button"
                  className="w-full p-2 bg-transparent border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white"
                  onClick={downloadXML}
                >
                  Descargar XML
                </Button>
              </div>
            </form>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel>
          <ResizablePanelGroup direction="vertical">
            <ResizablePanel>
              <div className="table-container">
                <div className="title-container">
                  <h2>Grilla</h2>
                </div>
                <Table
                  columns={columnsWithHours}
                  dataSource={generateGrid()}
                  scroll={{ x: 1300 }}
                  pagination={false}
                  bordered
                />
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel>
              <div className="xml-container">
                <div className="title-container">
                  <h2>Archivo XML</h2>
                </div>
                <AceEditor
                  width="100%"
                  mode="xml"
                  theme="cloud9_day"
                  value={xmlOutput}
                  name="xmlEditor"
                  editorProps={{ $blockScrolling: true }}
                  highlightActiveLine={true}
                  showPrintMargin={true}
                  showGutter={true}

                  setOptions={{
                    enableBasicAutocompletion: false,
                    enableLiveAutocompletion: false,
                    enableSnippets: false,
                    showLineNumbers: true,
                    tabSize: 2,
                  }}

                />
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>

  );
};

export default XmlWebGenerator;
