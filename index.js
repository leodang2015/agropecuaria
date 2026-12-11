// AgroControl - Sistema Agropecuario y Gestión de Cultivos
// Basado en los Mockups Oficiales de AgroControl (Omar Dangond, Deyner Herrera, Hervis Castellano, Daniel Vesga)

// Initial Data Seeds
const initialUsers = [
  { id: 'usr-superadmin-1', nombre: 'Cuenta Maestra (MongoDB)', documento: '9000000000', correo: 'master.mongo@agrocontrol.io', telefono: '3000000000', rol: 'superadmin', estado: 'activo' },
  { id: 'usr-admin-1', nombre: 'Administrador AgroControl', documento: '9000000001', correo: 'admin@agrocontrol.io', telefono: '3204567890', rol: 'admin', estado: 'activo' },
  { id: 'usr-tecnico-1', nombre: 'Juan Pérez Velásquez', documento: '71987654', correo: 'juan.perez@agrocontrol.io', telefono: '3109876543', rol: 'tecnico', estado: 'activo' }
];

const initialFincas = [
  {
    id: 'ter-1',
    nombre: 'Finca Las Palmas',
    ubicacion: 'Valle del Cauca, Colombia',
    areaTotal: 120,
    responsable: 'Ing. Juan Díaz',
    cultivosActivos: 12,
    sensoresActivos: 24,
    estado: 'Saludable',
    imagen: '/images/finca_palmas.jpg',
    descripcion: 'Finca insignia tecnificada con sistema de riego automatizado y telemetría IoT en tiempo real.'
  },
  {
    id: 'ter-2',
    nombre: 'Finca El Paraíso',
    ubicacion: 'Santander, Colombia',
    areaTotal: 85,
    responsable: 'Ing. Carlos Mario Restrepo',
    cultivosActivos: 6,
    sensoresActivos: 18,
    estado: 'Saludable',
    imagen: '/images/finca_paraiso.jpg',
    descripcion: 'Predio hortícola con módulos de invernadero tecnificado para tomate chonto y frutales.'
  },
  {
    id: 'ter-3',
    nombre: 'Finca La Esperanza',
    ubicacion: 'Antioquia, Colombia',
    areaTotal: 150,
    responsable: 'Dra. Elena Gómez Duque',
    cultivosActivos: 8,
    sensoresActivos: 32,
    estado: 'Monitoreo',
    imagen: '/images/finca_aerial_map.jpg',
    descripcion: 'Plantación cafetera tradicional en proceso de certificación de agricultura regenerativa.'
  },
  {
    id: 'ter-4',
    nombre: 'Finca San José',
    ubicacion: 'Tolima, Colombia',
    areaTotal: 62,
    responsable: 'Pedro Nel Gómez',
    cultivosActivos: 4,
    sensoresActivos: 14,
    estado: 'Estado: Alerta',
    imagen: '/images/finca_palmas.jpg',
    descripcion: 'Área agroforestal de cacao fino y plátano con déficit hídrico estacional bajo monitoreo.'
  },
  {
    id: 'ter-5',
    nombre: 'Finca Los Naranjos',
    ubicacion: 'Caldas, Colombia',
    areaTotal: 95,
    responsable: 'María Fernanda Ruiz',
    cultivosActivos: 5,
    sensoresActivos: 20,
    estado: 'Saludable',
    imagen: '/images/finca_paraiso.jpg',
    descripcion: 'Predio citricola y aguacate Hass con sistema de fertirriego por microaspersión.'
  }
];


const initialLotes = [
  // Finca Las Palmas (ter-1)
  {
    id: 'lot-p1',
    terrenoId: 'ter-1',
    identificador: 'Lote P1 - Cafetal Alto',
    cultivoNombre: 'Café Geisha',
    area: 35.0,
    estado: 'Saludable',
    humedadSuelo: 64,
    sensoresCount: 6,
    ultimaActualizacion: 'hoy 11:15',
    tipoSuelo: 'Franco-Arcilloso',
    color: '#22c55e',
    notas: 'Café especial de altura con microclima óptimo.',
    polygon: '130,220 290,190 330,280 170,320',
    labelPos: 'top-[44%] left-[24%]'
  },
  {
    id: 'lot-p2',
    terrenoId: 'ter-1',
    identificador: 'Lote P2 - Cítricos Valle',
    cultivoNombre: 'Naranja Valencia',
    area: 30.0,
    estado: 'Saludable',
    humedadSuelo: 59,
    sensoresCount: 5,
    ultimaActualizacion: 'hoy 10:50',
    tipoSuelo: 'Franco',
    color: '#22c55e',
    notas: 'Cítricos tecnificados con fertirriego por microaspersión.',
    polygon: '350,170 550,150 590,260 380,290',
    labelPos: 'top-[26%] left-[46%]'
  },
  {
    id: 'lot-p3',
    terrenoId: 'ter-1',
    identificador: 'Lote P3 - Platanera Sur',
    cultivoNombre: 'Plátano Hartón',
    area: 25.0,
    estado: 'Saludable',
    humedadSuelo: 68,
    sensoresCount: 5,
    ultimaActualizacion: 'hoy 09:40',
    tipoSuelo: 'Aluvial',
    color: '#22c55e',
    notas: 'Alta materia orgánica y drenaje natural.',
    polygon: '180,330 380,300 430,410 230,440',
    labelPos: 'top-[68%] left-[32%]'
  },
  {
    id: 'lot-p4',
    terrenoId: 'ter-1',
    identificador: 'Lote P4 - Aguacate Hass',
    cultivoNombre: 'Aguacate Hass',
    area: 30.0,
    estado: 'Monitoreo',
    humedadSuelo: 47,
    sensoresCount: 8,
    ultimaActualizacion: 'hoy 08:20',
    tipoSuelo: 'Franco-Arenoso',
    color: '#eab308',
    notas: 'Monitoreo de humedad radicular preventivo en ladera.',
    polygon: '560,150 720,140 760,260 610,280',
    labelPos: 'top-[22%] left-[68%]'
  },

  // Finca El Paraíso (ter-2 - Mockup Page 4)
  {
    id: 'lot-a',
    terrenoId: 'ter-2',
    identificador: 'Lote A',
    cultivoNombre: 'Café',
    area: 12.0,
    estado: 'Saludable',
    humedadSuelo: 62,
    sensoresCount: 6,
    ultimaActualizacion: 'hoy 10:45',
    tipoSuelo: 'Franco-Arcilloso',
    color: '#22c55e',
    notas: 'Excelente retención de humedad, microclima óptimo.',
    polygon: '140,240 280,210 320,290 180,330',
    labelPos: 'top-[48%] left-[24%]'
  },
  {
    id: 'lot-b',
    terrenoId: 'ter-2',
    identificador: 'Lote B',
    cultivoNombre: 'Tomate',
    area: 8.0,
    estado: 'Advertencia',
    humedadSuelo: 35,
    sensoresCount: 4,
    ultimaActualizacion: 'hoy 10:30',
    tipoSuelo: 'Franco',
    color: '#eab308',
    notas: 'Humedad por debajo del umbral mínimo del 40%. Se recomienda riego en 24h.',
    polygon: '340,180 540,160 590,270 370,300',
    labelPos: 'top-[28%] left-[45%]'
  },
  {
    id: 'lot-c',
    terrenoId: 'ter-2',
    identificador: 'Lote C',
    cultivoNombre: 'Maíz',
    area: 15.0,
    estado: 'Saludable',
    humedadSuelo: 58,
    sensoresCount: 5,
    ultimaActualizacion: 'hoy 09:15',
    tipoSuelo: 'Franco-Arenoso',
    color: '#22c55e',
    notas: 'Etapa vegetativa normal, sin estrés biótico detectado.',
    polygon: '190,340 370,310 420,410 240,440',
    labelPos: 'top-[68%] left-[34%]'
  },
  {
    id: 'lot-d',
    terrenoId: 'ter-2',
    identificador: 'Lote D',
    cultivoNombre: 'Cacao',
    area: 10.0,
    estado: 'Saludable',
    humedadSuelo: 60,
    sensoresCount: 4,
    ultimaActualizacion: 'hoy 08:30',
    tipoSuelo: 'Franco',
    color: '#22c55e',
    notas: 'Sombra semidensa eficiente y drenaje balanceado.',
    polygon: '550,150 710,140 750,260 600,280',
    labelPos: 'top-[22%] left-[66%]'
  },

  // Finca Los Naranjos (ter-5 - Caldas · Cítricos y Aguacate)
  {
    id: 'lot-n1',
    terrenoId: 'ter-5',
    identificador: 'Lote N1 - Cítricos Norte',
    cultivoNombre: 'Mandarina Oneco',
    area: 25.0,
    estado: 'Saludable',
    humedadSuelo: 61,
    sensoresCount: 6,
    ultimaActualizacion: 'hoy 10:20',
    tipoSuelo: 'Volcánico Franco',
    color: '#22c55e',
    notas: 'Cítricos de ladera con alta retención de nutrientes y buen drenaje.',
    polygon: '140,210 320,180 360,280 180,310',
    labelPos: 'top-[36%] left-[26%]'
  },
  {
    id: 'lot-n2',
    terrenoId: 'ter-5',
    identificador: 'Lote N2 - Naranja Valencia',
    cultivoNombre: 'Naranja Valencia',
    area: 30.0,
    estado: 'Saludable',
    humedadSuelo: 58,
    sensoresCount: 5,
    ultimaActualizacion: 'hoy 09:30',
    tipoSuelo: 'Franco',
    color: '#22c55e',
    notas: 'Riego por aspersión tecnificado funcionando en horario nocturno.',
    polygon: '350,160 560,150 600,260 380,280',
    labelPos: 'top-[25%] left-[47%]'
  },
  {
    id: 'lot-n3',
    terrenoId: 'ter-5',
    identificador: 'Lote N3 - Limón Tahití',
    cultivoNombre: 'Limón Tahití',
    area: 20.0,
    estado: 'Saludable',
    humedadSuelo: 64,
    sensoresCount: 4,
    ultimaActualizacion: 'hoy 08:50',
    tipoSuelo: 'Franco-Arcilloso',
    color: '#22c55e',
    notas: 'Lote certificado para exportación a mercado europeo.',
    polygon: '190,320 390,290 440,400 240,430',
    labelPos: 'top-[66%] left-[33%]'
  },
  {
    id: 'lot-n4',
    terrenoId: 'ter-5',
    identificador: 'Lote N4 - Aguacate Caldas',
    cultivoNombre: 'Aguacate Hass',
    area: 20.0,
    estado: 'Monitoreo',
    humedadSuelo: 52,
    sensoresCount: 5,
    ultimaActualizacion: 'hoy 08:15',
    tipoSuelo: 'Andisol Franco',
    color: '#eab308',
    notas: 'Control fitosanitario preventivo para trips y ácaros.',
    polygon: '570,160 740,150 770,270 610,290',
    labelPos: 'top-[25%] left-[70%]'
  },

  // Finca La Esperanza (ter-3 - Antioquia)
  {
    id: 'lot-e1',
    terrenoId: 'ter-3',
    identificador: 'Lote E1 - Cafetal Tradicional',
    cultivoNombre: 'Café Castillo',
    area: 60.0,
    estado: 'Monitoreo',
    humedadSuelo: 49,
    sensoresCount: 12,
    ultimaActualizacion: 'hoy 10:10',
    tipoSuelo: 'Franco-Arcilloso',
    color: '#eab308',
    notas: 'Pendiente pronunciada con sombrío regulado de guamo.',
    polygon: '140,200 340,170 380,290 190,320',
    labelPos: 'top-[36%] left-[27%]'
  },
  {
    id: 'lot-e2',
    terrenoId: 'ter-3',
    identificador: 'Lote E2 - Reserva Forestal',
    cultivoNombre: 'Bosque Protector',
    area: 45.0,
    estado: 'Saludable',
    humedadSuelo: 75,
    sensoresCount: 8,
    ultimaActualizacion: 'hoy 09:20',
    tipoSuelo: 'Orgánico',
    color: '#22c55e',
    notas: 'Zona de amortiguamiento y protección de fuentes hídricas.',
    polygon: '360,160 560,140 600,250 390,280',
    labelPos: 'top-[24%] left-[48%]'
  },
  {
    id: 'lot-e3',
    terrenoId: 'ter-3',
    identificador: 'Lote E3 - Maíz Ladera',
    cultivoNombre: 'Maíz Híbrido',
    area: 45.0,
    estado: 'Saludable',
    humedadSuelo: 56,
    sensoresCount: 12,
    ultimaActualizacion: 'hoy 08:40',
    tipoSuelo: 'Franco',
    color: '#22c55e',
    notas: 'Cultivo establecido en curvas a nivel para control de erosión.',
    polygon: '210,330 410,290 460,420 260,450',
    labelPos: 'top-[67%] left-[35%]'
  },

  // Finca San José (ter-4 - Tolima)
  {
    id: 'lot-s1',
    terrenoId: 'ter-4',
    identificador: 'Lote S1 - Cacaotal Bajo',
    cultivoNombre: 'Cacao Fino',
    area: 22.0,
    estado: 'Estado: Alerta',
    humedadSuelo: 29,
    sensoresCount: 5,
    ultimaActualizacion: 'hoy 10:05',
    tipoSuelo: 'Franco-Arenoso',
    color: '#ef4444',
    notas: 'Alerta por déficit hídrico prolongado y temperatura elevada.',
    polygon: '150,210 340,180 390,290 200,320',
    labelPos: 'top-[38%] left-[28%]'
  },
  {
    id: 'lot-s2',
    terrenoId: 'ter-4',
    identificador: 'Lote S2 - Platanal San José',
    cultivoNombre: 'Plátano Dominico',
    area: 20.0,
    estado: 'Advertencia',
    humedadSuelo: 38,
    sensoresCount: 4,
    ultimaActualizacion: 'hoy 09:10',
    tipoSuelo: 'Franco',
    color: '#eab308',
    notas: 'Riego de auxilio programado para las próximas 12 horas.',
    polygon: '360,170 560,150 610,260 400,280',
    labelPos: 'top-[26%] left-[49%]'
  },
  {
    id: 'lot-s3',
    terrenoId: 'ter-4',
    identificador: 'Lote S3 - Frutales de Secano',
    cultivoNombre: 'Mango Tommy',
    area: 20.0,
    estado: 'Saludable',
    humedadSuelo: 55,
    sensoresCount: 5,
    ultimaActualizacion: 'hoy 08:30',
    tipoSuelo: 'Franco',
    color: '#22c55e',
    notas: 'Excelente cuajado de floración y resistencia al calor.',
    polygon: '220,330 420,300 470,420 270,450',
    labelPos: 'top-[68%] left-[36%]'
  }
];


const initialCultivos = [
  {
    id: 'cul-tomate',
    terrenoId: 'ter-2',
    fincaNombre: 'Finca El Paraíso',
    loteId: 'lot-b',
    loteNombre: 'Lote B',
    nombre: 'Tomate',
    tipoCultivo: 'Hortaliza',
    variedad: 'Chonto Santa Cruz',
    fechaSiembra: '2024-08-02',
    fechaCosechaEstimada: '2024-10-25',
    areaSembrada: 8.0,
    densidadPlantas: 24000,
    etapaCrecimiento: 'Desarrollo',
    estado: 'Advertencia',
    humedad: 35,
    temperatura: '28°C / 24°C',
    radiacion: '720 W/m²',
    ph: 6.2,
    notas: 'Monitoreo de riego prioritario por sensor en 35%.'
  },
  {
    id: 'cul-cafe',
    terrenoId: 'ter-1',
    fincaNombre: 'Finca Las Palmas',
    loteId: 'lot-p1',
    loteNombre: 'Lote P1 - Cafetal Alto',
    nombre: 'Café Geisha',
    tipoCultivo: 'Perenne',
    variedad: 'Geisha Altura',
    fechaSiembra: '2024-05-15',
    fechaCosechaEstimada: '2024-10-10',
    areaSembrada: 35.0,
    densidadPlantas: 54000,
    etapaCrecimiento: 'Producción',
    estado: 'Saludable',
    humedad: 64,
    temperatura: '24°C / 20°C',
    radiacion: '610 W/m²',
    ph: 5.9,
    notas: 'Grano en maduración homogénea con alta carga.'
  },
  {
    id: 'cul-aguacate',
    terrenoId: 'ter-1',
    fincaNombre: 'Finca Las Palmas',
    loteId: 'lot-p4',
    loteNombre: 'Lote P4 - Aguacate Hass',
    nombre: 'Aguacate Hass',
    tipoCultivo: 'Perenne',
    variedad: 'Hass Exportación',
    fechaSiembra: '2024-04-12',
    fechaCosechaEstimada: '2024-11-18',
    areaSembrada: 30.0,
    densidadPlantas: 9600,
    etapaCrecimiento: 'Desarrollo',
    estado: 'Advertencia',
    humedad: 47,
    temperatura: '23°C / 17°C',
    radiacion: '640 W/m²',
    ph: 6.1,
    notas: 'Monitoreo de humedad radicular preventivo en ladera.'
  },
  {
    id: 'cul-maiz',
    terrenoId: 'ter-3',
    fincaNombre: 'Finca La Esperanza',
    loteId: 'lot-e3',
    loteNombre: 'Lote E3 - Maíz Ladera',
    nombre: 'Maíz',
    tipoCultivo: 'Cereal',
    variedad: 'Pioneer Híbrido 30F35',
    fechaSiembra: '2024-07-20',
    fechaCosechaEstimada: '2024-12-25',
    areaSembrada: 45.0,
    densidadPlantas: 75000,
    etapaCrecimiento: 'Desarrollo',
    estado: 'Saludable',
    humedad: 56,
    temperatura: '26°C / 22°C',
    radiacion: '680 W/m²',
    ph: 6.4,
    notas: 'Floración proyectada en dos semanas.'
  },
  {
    id: 'cul-cafe-esperanza',
    terrenoId: 'ter-3',
    fincaNombre: 'Finca La Esperanza',
    loteId: 'lot-e1',
    loteNombre: 'Lote E1 - Cafetal Tradicional',
    nombre: 'Café Castillo',
    tipoCultivo: 'Perenne',
    variedad: 'Castillo Tambo',
    fechaSiembra: '2024-03-10',
    fechaCosechaEstimada: '2024-11-12',
    areaSembrada: 60.0,
    densidadPlantas: 48000,
    etapaCrecimiento: 'Producción',
    estado: 'Advertencia',
    humedad: 49,
    temperatura: '22°C / 17°C',
    radiacion: '590 W/m²',
    ph: 5.8,
    notas: 'Pendiente pronunciada con sombrío regulado de guamo.'
  },
  {
    id: 'cul-cacao',
    terrenoId: 'ter-4',
    fincaNombre: 'Finca San José',
    loteId: 'lot-s1',
    loteNombre: 'Lote S1 - Cacaotal Bajo',
    nombre: 'Cacao Fino',
    tipoCultivo: 'Perenne',
    variedad: 'CCN-51 / TSH 565',
    fechaSiembra: '2024-07-10',
    fechaCosechaEstimada: '2024-12-20',
    areaSembrada: 22.0,
    densidadPlantas: 11000,
    etapaCrecimiento: 'Mantenimiento',
    estado: 'Crítico',
    humedad: 29,
    temperatura: '31°C / 24°C',
    radiacion: '760 W/m²',
    ph: 6.0,
    notas: 'Déficit hídrico estacional bajo monitoreo prioritario.'
  },
  {
    id: 'cul-papa',
    terrenoId: 'ter-2',
    fincaNombre: 'Finca El Paraíso',
    loteId: 'lot-c',
    loteNombre: 'Lote C',
    nombre: 'Maíz Dulce',
    tipoCultivo: 'Cereal',
    variedad: 'Criollo Santander',
    fechaSiembra: '2024-09-01',
    fechaCosechaEstimada: '2024-11-30',
    areaSembrada: 15.0,
    densidadPlantas: 22000,
    etapaCrecimiento: 'Vegetativa',
    estado: 'Saludable',
    humedad: 58,
    temperatura: '25°C / 19°C',
    radiacion: '660 W/m²',
    ph: 6.3,
    notas: 'Desarrollo foliar uniforme y humedad equilibrada.'
  },
  {
    id: 'cul-mandarina',
    terrenoId: 'ter-5',
    fincaNombre: 'Finca Los Naranjos',
    loteId: 'lot-n1',
    loteNombre: 'Lote N1 - Cítricos Norte',
    nombre: 'Mandarina Oneco',
    tipoCultivo: 'Perenne',
    variedad: 'Oneco Caldas',
    fechaSiembra: '2024-04-05',
    fechaCosechaEstimada: '2024-12-10',
    areaSembrada: 25.0,
    densidadPlantas: 12500,
    etapaCrecimiento: 'Producción',
    estado: 'Saludable',
    humedad: 61,
    temperatura: '24°C / 18°C',
    radiacion: '650 W/m²',
    ph: 6.1,
    notas: 'Cítricos de ladera con alta retención de nutrientes.'
  },
  {
    id: 'cul-limon',
    terrenoId: 'ter-5',
    fincaNombre: 'Finca Los Naranjos',
    loteId: 'lot-n3',
    loteNombre: 'Lote N3 - Limón Tahití',
    nombre: 'Limón Tahití',
    tipoCultivo: 'Perenne',
    variedad: 'Tahití Exportación',
    fechaSiembra: '2024-06-18',
    fechaCosechaEstimada: '2024-12-18',
    areaSembrada: 20.0,
    densidadPlantas: 9200,
    etapaCrecimiento: 'Desarrollo',
    estado: 'Saludable',
    humedad: 64,
    temperatura: '25°C / 19°C',
    radiacion: '670 W/m²',
    ph: 6.2,
    notas: 'Lote certificado para exportación con fertirriego activo.'
  }
];

const initialSensores = [
  {
    id: 'sens-1',
    codigo: 'SEN-S01',
    tipo: 'Humedad de Suelo',
    lote: 'Lote B (Tomate)',
    loteId: 'lot-b',
    terrenoId: 'ter-2',
    cultivoId: 'cul-tomate',
    cultivoNombre: 'Tomate Chonto',
    valor: '35%',
    estado: 'Advertencia',
    bateria: 92,
    senal: 'Fuerte (-68 dBm)',
    ubicacionPin: { x: 32, y: 42 },
    zonaPuntos: [{ x: 18, y: 28 }, { x: 44, y: 26 }, { x: 46, y: 54 }, { x: 20, y: 56 }],
    notaUbicacion: 'Sector norte junto a línea principal de goteo'
  },
  {
    id: 'sens-2',
    codigo: 'SEN-T01',
    tipo: 'Temperatura Suelo',
    lote: 'Lote B (Tomate)',
    loteId: 'lot-b',
    terrenoId: 'ter-2',
    cultivoId: 'cul-tomate',
    cultivoNombre: 'Tomate Chonto',
    valor: '24°C',
    estado: 'Normal',
    bateria: 95,
    senal: 'Fuerte (-65 dBm)',
    ubicacionPin: { x: 58, y: 46 },
    zonaPuntos: [{ x: 47, y: 34 }, { x: 70, y: 34 }, { x: 69, y: 58 }, { x: 48, y: 58 }],
    notaUbicacion: 'Surco central bajo invernadero 2'
  },
  {
    id: 'sens-3',
    codigo: 'SEN-R01',
    tipo: 'Radiación Solar',
    lote: 'Lote B (Tomate)',
    loteId: 'lot-b',
    terrenoId: 'ter-2',
    cultivoId: 'cul-tomate',
    cultivoNombre: 'Tomate Chonto',
    valor: '720 W/m²',
    estado: 'Normal',
    bateria: 88,
    senal: 'Excelente (-58 dBm)',
    ubicacionPin: { x: 48, y: 22 },
    zonaPuntos: [{ x: 33, y: 12 }, { x: 63, y: 12 }, { x: 63, y: 31 }, { x: 33, y: 31 }],
    notaUbicacion: 'Cubierta alta sector central'
  },
  {
    id: 'sens-4',
    codigo: 'SEN-P01',
    tipo: 'pH y Conductividad',
    lote: 'Lote B (Tomate)',
    loteId: 'lot-b',
    terrenoId: 'ter-2',
    cultivoId: 'cul-tomate',
    cultivoNombre: 'Tomate Chonto',
    valor: '6.2 pH',
    estado: 'Normal',
    bateria: 90,
    senal: 'Fuerte (-70 dBm)',
    ubicacionPin: { x: 72, y: 68 },
    zonaPuntos: [{ x: 58, y: 56 }, { x: 84, y: 56 }, { x: 82, y: 80 }, { x: 60, y: 80 }],
    notaUbicacion: 'Salida de fertirriego sur'
  },
  {
    id: 'sens-5',
    codigo: 'SEN-S02',
    tipo: 'Humedad de Suelo',
    lote: 'Lote P1 - Cafetal Alto',
    loteId: 'lot-p1',
    terrenoId: 'ter-1',
    cultivoId: 'cul-cafe',
    cultivoNombre: 'Café Caturra',
    valor: '64%',
    estado: 'Saludable',
    bateria: 97,
    senal: 'Excelente (-52 dBm)',
    ubicacionPin: { x: 46, y: 48 },
    zonaPuntos: [{ x: 30, y: 34 }, { x: 62, y: 34 }, { x: 64, y: 64 }, { x: 32, y: 64 }],
    notaUbicacion: 'Terraza media bajo sombrío'
  },
  {
    id: 'sens-6',
    codigo: 'SEN-C01',
    tipo: 'Estación Meteorológica',
    lote: 'Lote P4 - Aguacate Hass',
    loteId: 'lot-p4',
    terrenoId: 'ter-1',
    cultivoId: 'cul-aguacate',
    cultivoNombre: 'Aguacate Hass',
    valor: '47% Hum / 8 km/h',
    estado: 'Saludable',
    bateria: 100,
    senal: 'Excelente (-48 dBm)',
    ubicacionPin: { x: 52, y: 44 },
    zonaPuntos: [{ x: 36, y: 28 }, { x: 68, y: 28 }, { x: 66, y: 60 }, { x: 38, y: 60 }],
    notaUbicacion: 'Parte alta de la ladera de aguacate'
  }
];

const initialAlertas = [
  { id: 'alt-1', severidad: 'Advertencia', titulo: 'Baja humedad del suelo en Lote B', detalle: 'Humedad al 35% en cultivo de Tomate. Riego recomendado en las próximas 24 horas.', fecha: 'Hoy 08:30', lote: 'Lote B', loteId: 'lot-b', terrenoId: 'ter-2' },
  { id: 'alt-2', severidad: 'Advertencia', titulo: 'Monitoreo diario sugerido', detalle: 'Variación térmica nocturna superior a 6°C en Lote B.', fecha: 'Ayer 22:15', lote: 'Lote B', loteId: 'lot-b', terrenoId: 'ter-2' },
  { id: 'alt-3', severidad: 'Info', titulo: 'Mantenimiento completado en Las Palmas', detalle: 'Calibración trimestral completada en Cafetal Alto y estación principal.', fecha: 'Hace 2 días', lote: 'Lote P1 - Cafetal Alto', loteId: 'lot-p1', terrenoId: 'ter-1' },
  { id: 'alt-4', severidad: 'Info', titulo: 'Fertirriego programado en Los Naranjos', detalle: 'Ciclo nocturno de microaspersión aplicado sin novedades en Mandarina Oneco.', fecha: 'Hoy 06:00', lote: 'Lote N1 - Cítricos Norte', loteId: 'lot-n1', terrenoId: 'ter-5' },
  { id: 'alt-5', severidad: 'Advertencia', titulo: 'Revisión de pendiente en La Esperanza', detalle: 'Humedad del cafetal en 49%; se recomienda mantener sombrío activo.', fecha: 'Hoy 07:45', lote: 'Lote E1 - Cafetal Tradicional', loteId: 'lot-e1', terrenoId: 'ter-3' }
];

const initialActividades = [
  { id: 'act-1', cultivoId: 'cul-tomate', loteId: 'lot-b', terrenoId: 'ter-2', tipoActividad: 'Riego aplicado', descripcion: 'Riego por goteo con electrobomba automatizada', fecha: 'Hoy 08:15', responsable: 'Juan Díaz', estado: 'realizada' },
  { id: 'act-2', cultivoId: 'cul-tomate', loteId: 'lot-b', terrenoId: 'ter-2', tipoActividad: 'Fertilización', descripcion: 'Fertilización foliar balanceada con micronutrientes', fecha: 'Ayer 14:30', responsable: 'María Ruiz', estado: 'realizada' },
  { id: 'act-3', cultivoId: 'cul-tomate', loteId: 'lot-b', terrenoId: 'ter-2', tipoActividad: 'Inspección visual', descripcion: 'Monitoreo de vigor vegetativo en tomate', fecha: '3 días atrás', responsable: 'Juan Díaz', estado: 'realizada' },
  { id: 'act-4', cultivoId: 'cul-cafe', loteId: 'lot-p1', terrenoId: 'ter-1', tipoActividad: 'Muestreo de Plagas', descripcion: 'Control focalizado de broca y roya en cafetal alto', fecha: '4 días atrás', responsable: 'Carlos Restrepo', estado: 'realizada' },
  { id: 'act-5', cultivoId: 'cul-mandarina', loteId: 'lot-n1', terrenoId: 'ter-5', tipoActividad: 'Poda de formación', descripcion: 'Aclareo de copa para mejorar entrada de luz en cítricos', fecha: 'Ayer 10:15', responsable: 'María Fernanda Ruiz', estado: 'realizada' },
  { id: 'act-6', cultivoId: 'cul-cafe-esperanza', loteId: 'lot-e1', terrenoId: 'ter-3', tipoActividad: 'Control de sombrío', descripcion: 'Regulación de guamo y limpieza de drenajes en ladera', fecha: 'Hace 2 días', responsable: 'Elena Gómez', estado: 'realizada' }
];

const initialQuejas = [
  { id: 'queja-1', clienteId: 'usr-admin-1', cliente: 'María Fernanda Ruiz', fincaId: 'ter-2', asunto: 'Baja presión en el sistema de riego', descripcion: 'El riego por goteo del Lote B tiene poca presión desde esta mañana.', fecha: 'Hoy 09:20', estado: 'Pendiente' },
  { id: 'queja-2', clienteId: 'usr-tecnico-1', cliente: 'Pedro Nel Gómez', fincaId: 'ter-4', asunto: 'Revisión de sensor de humedad', descripcion: 'El sensor del lote de cacao muestra la misma lectura desde ayer.', fecha: 'Ayer 16:40', estado: 'En revisión' }
];

const initialProduccion = [
  { id: 'prod-1', cultivoId: 'cul-cafe', loteId: 'lot-p1', terrenoId: 'ter-1', cantidad: 3400, unidadMedida: 'Kg', fechaCosecha: '2024-05-02', calidad: 'Alta (Primera / Exportación)', compradorDestino: 'Cooperativa de Caficultores', rendimientoHa: 283.3 },
  { id: 'prod-2', cultivoId: 'cul-tomate', loteId: 'lot-b', terrenoId: 'ter-2', cantidad: 12000, unidadMedida: 'Kg', fechaCosecha: '2024-05-18', calidad: 'Alta (Primera / Exportación)', compradorDestino: 'Cadena de Supermercados Nacional', rendimientoHa: 1500.0 },
  { id: 'prod-3', cultivoId: 'cul-mandarina', loteId: 'lot-n1', terrenoId: 'ter-5', cantidad: 8600, unidadMedida: 'Kg', fechaCosecha: '2024-06-11', calidad: 'Alta (Primera / Exportación)', compradorDestino: 'Central Mayorista de Caldas', rendimientoHa: 344.0 },
  { id: 'prod-4', cultivoId: 'cul-cafe-esperanza', loteId: 'lot-e1', terrenoId: 'ter-3', cantidad: 5200, unidadMedida: 'Kg', fechaCosecha: '2024-06-22', calidad: 'Especial (Origen Certificado)', compradorDestino: 'Tostadora Regional Antioquia', rendimientoHa: 86.7 }
];

// App State Manager
class StateManager {
  constructor() {
    let savedUsers = [];
    try {
      savedUsers = JSON.parse(localStorage.getItem('agro_users')) || [];
    } catch (e) {
      savedUsers = [];
    }

    if (!Array.isArray(savedUsers) || savedUsers.length === 0) {
      savedUsers = [...initialUsers];
    } else {
      initialUsers.forEach(initU => {
        if (!savedUsers.some(u => u.documento === initU.documento || (u.correo && u.correo.toLowerCase() === initU.correo.toLowerCase()))) {
          savedUsers.push(initU);
        }
      });
    }
    savedUsers = savedUsers
      .filter(u => u && u.id !== 'usr-cliente-1' && u.id !== 'usr-cliente-2' && (u.rol === 'superadmin' || u.rol === 'admin' || u.rol === 'tecnico' || u.rol === 'cliente' || u.authProvider))
      .map(u => {
        const normalizedRole = u.rol === 'superadmin'
          ? 'superadmin'
          : (u.rol === 'tecnico' ? 'tecnico' : 'admin');
        const cleaned = { ...u, rol: normalizedRole };
        delete cleaned.fincaId;
        delete cleaned.fincaIds;
        return cleaned;
      });
    localStorage.setItem('agro_users', JSON.stringify(savedUsers));
    this.users = savedUsers;

    let savedSession = null;
    try {
      savedSession = JSON.parse(localStorage.getItem('agro_session'));
    } catch (e) {
      savedSession = null;
    }
    if (savedSession && savedSession.id) {
      const targetSessionId = savedSession.id === 'usr-cliente-1' ? 'usr-admin-1' : savedSession.id;
      const matchedUser = this.users.find(u =>
        u.id === targetSessionId || (u.authUid && savedSession.authUid && u.authUid === savedSession.authUid)
      );
      this.currentUser = matchedUser && matchedUser.estado !== 'inactivo' ? matchedUser : null;
    } else {
      this.currentUser = null;
    }
    if (this.currentUser) {
      localStorage.setItem('agro_session', JSON.stringify(this.currentUser));
    } else {
      localStorage.removeItem('agro_session');
    }

    let savedFincas = [];
    try {
      savedFincas = JSON.parse(localStorage.getItem('agro_fincas')) || [];
    } catch (e) {
      savedFincas = [];
    }

    if (!Array.isArray(savedFincas) || savedFincas.length === 0) {
      this.fincas = [...initialFincas];
    } else {
      // Auto-migrate any old paths stored in browser localStorage and include any missing seeded fincas
      const fincasMap = new Map();
      initialFincas.forEach(f => fincasMap.set(f.id, { ...f }));
      savedFincas.forEach(f => {
        const mapped = { ...f };
        if (!mapped.imagen || mapped.imagen.includes('/src/assets/images/')) {
          if (mapped.id === 'ter-1' || mapped.id === 'ter-4') mapped.imagen = '/images/finca_palmas.jpg';
          else if (mapped.id === 'ter-2' || mapped.id === 'ter-5') mapped.imagen = '/images/finca_paraiso.jpg';
          else mapped.imagen = '/images/finca_aerial_map.jpg';
        }
        fincasMap.set(mapped.id, { ...(fincasMap.get(mapped.id) || {}), ...mapped });
      });
      this.fincas = Array.from(fincasMap.values());
    }
    this.terrenos = this.fincas; // Backwards compatible alias

    const mergeSeedRecords = (storageKey, seedList) => {
      let saved = [];
      try {
        saved = JSON.parse(localStorage.getItem(storageKey)) || [];
      } catch (e) {
        saved = [];
      }
      if (!Array.isArray(saved) || saved.length === 0) return seedList.map(item => ({ ...item }));
      const recordMap = new Map();
      seedList.forEach(item => recordMap.set(item.id, { ...item }));
      saved.forEach(item => {
        if (!item || !item.id) return;
        const seedItem = recordMap.get(item.id);
        recordMap.set(item.id, seedItem ? { ...item, loteId: seedItem.loteId || item.loteId, loteNombre: seedItem.loteNombre || item.loteNombre, terrenoId: seedItem.terrenoId || item.terrenoId, fincaNombre: seedItem.fincaNombre || item.fincaNombre } : item);
      });
      return Array.from(recordMap.values());
    };

    // Merge saved lotes and module records with seeded items so all fincas have complete data
    this.lotes = mergeSeedRecords('agro_lotes', initialLotes);
    this.cultivos = mergeSeedRecords('agro_cultivos', initialCultivos);
    this.sensores = mergeSeedRecords('agro_sensores', initialSensores).map(sensor => {
      const seedSensor = initialSensores.find(item => item.id === sensor.id);
      const linkedCultivo = this.cultivos.find(c => c.id === sensor.cultivoId)
        || this.cultivos.find(c => c.loteId === sensor.loteId)
        || this.cultivos.find(c => c.id === seedSensor?.cultivoId);
      const fallbackPin = seedSensor?.ubicacionPin || { x: 50, y: 50 };
      const validPin = sensor.ubicacionPin && Number.isFinite(Number(sensor.ubicacionPin.x)) && Number.isFinite(Number(sensor.ubicacionPin.y))
        ? { x: Number(sensor.ubicacionPin.x), y: Number(sensor.ubicacionPin.y) }
        : fallbackPin;
      const validZona = Array.isArray(sensor.zonaPuntos) && sensor.zonaPuntos.length >= 3
        ? sensor.zonaPuntos.map(pt => ({ x: Number(pt.x), y: Number(pt.y) }))
        : (seedSensor?.zonaPuntos || []);
      return {
        ...sensor,
        cultivoId: sensor.cultivoId || linkedCultivo?.id || '',
        cultivoNombre: sensor.cultivoNombre || linkedCultivo?.nombre || seedSensor?.cultivoNombre || 'Cultivo asignado',
        ubicacionPin: validPin,
        zonaPuntos: validZona,
        notaUbicacion: sensor.notaUbicacion ?? seedSensor?.notaUbicacion ?? ''
      };
    });
    this.alertas = mergeSeedRecords('agro_alertas', initialAlertas);
    this.actividades = mergeSeedRecords('agro_actividades', initialActividades);
    this.produccion = mergeSeedRecords('agro_produccion', initialProduccion);
    this.quejas = JSON.parse(localStorage.getItem('agro_quejas')) || initialQuejas;
    this.bitacoraAudit = JSON.parse(localStorage.getItem('agro_audit')) || [];

    const savedSelectedFincaId = localStorage.getItem('agro_selected_finca');
    this.selectedFincaId = (savedSelectedFincaId === 'all' || this.fincas.some(f => f.id === savedSelectedFincaId))
      ? savedSelectedFincaId
      : 'all';
    const fincaLotes = this.getLotesForFinca(this.selectedFincaId);
    this.selectedLoteId = (fincaLotes[0] && fincaLotes[0].id) || 'lot-p1';
    this.selectedCultivoId = 'cul-tomate';
    this.activeView = this.currentUser?.rol === 'superadmin' ? 'admins' : 'dashboard';
    this.searchQuery = '';
    this.fincasViewMode = 'tarjetas'; // 'tarjetas' | 'lista'
    this.lotesViewMode = 'mapa'; // 'mapa' | 'lista'
    this.loteEstadoFilter = '';
    this.loteCultivoFilter = '';
    this.cultivoNameFilter = '';
    this.cultivoLoteFilter = '';
    this.cultivoTipoFilter = '';
    this.cultivoEtapaFilter = '';
    this.tecnicoLoteFilter = '';
    this.tecnicoCultivoFilter = '';
    this.fincaUbicacionFilter = '';
    this.fincaEstadoFilter = '';
    this.userSearchFilter = '';
    this.userRoleFilter = '';
    this.userEstadoFilter = '';
    this.adminSearchFilter = '';
    this.adminEstadoFilter = '';
    this.selectedMongoCollection = 'users';
    this.adminDashboardMode = 'admin';
  }

  get currentRole() {
    if (this.currentUser?.rol === 'superadmin') return 'superadmin';
    return this.currentUser?.rol === 'tecnico' ? 'tecnico' : 'admin';
  }

  get activeFinca() {
    if (this.selectedFincaId === 'all') return null;
    return this.fincas.find(f => f.id === this.selectedFincaId) || this.fincas[0];
  }

  getLotesForFinca(fincaId) {
    const targetId = fincaId || this.selectedFincaId;
    if (targetId === 'all') return this.lotes;
    const filtered = this.lotes.filter(l => l.terrenoId === targetId);
    return filtered.length > 0 ? filtered : initialLotes.filter(l => l.terrenoId === targetId);
  }

  addAuditLog(modulo, accion, detalle) {
    const newLog = {
      id: 'audit-' + Date.now(),
      fecha: new Date().toISOString().replace('T', ' ').substring(0, 19),
      usuario: this.currentUser ? this.currentUser.nombre : 'Sistema',
      modulo,
      accion,
      detalle
    };
    this.bitacoraAudit.unshift(newLog);
    if (this.bitacoraAudit.length > 100) this.bitacoraAudit.pop();
    localStorage.setItem('agro_audit', JSON.stringify(this.bitacoraAudit));
  }

  save() {
    localStorage.setItem('agro_fincas', JSON.stringify(this.fincas));
    localStorage.setItem('agro_lotes', JSON.stringify(this.lotes));
    localStorage.setItem('agro_cultivos', JSON.stringify(this.cultivos));
    localStorage.setItem('agro_sensores', JSON.stringify(this.sensores));
    localStorage.setItem('agro_alertas', JSON.stringify(this.alertas));
    localStorage.setItem('agro_actividades', JSON.stringify(this.actividades));
    localStorage.setItem('agro_produccion', JSON.stringify(this.produccion));
    localStorage.setItem('agro_quejas', JSON.stringify(this.quejas));
    localStorage.setItem('agro_users', JSON.stringify(this.users));
    localStorage.setItem('agro_selected_finca', this.selectedFincaId);
  }

  login(identifier) {
    const cleanId = (identifier || '').toString().trim().toLowerCase();
    let foundUser = this.users.find(u =>
      (u.correo && u.correo.toLowerCase() === cleanId) ||
      (u.documento && u.documento.toString().toLowerCase() === cleanId) ||
      (u.nombre && u.nombre.toLowerCase().includes(cleanId))
    );

    if (!foundUser && cleanId.length === 0) {
      foundUser = this.users.find(u => u.rol === 'admin' && u.estado !== 'inactivo')
        || this.users.find(u => u.estado !== 'inactivo')
        || this.users[0];
    }

    if (!foundUser) {
      return { success: false, message: 'Usuario no registrado. Usa admin@agrocontrol.io o juan.perez@agrocontrol.io' };
    }
    if (foundUser.estado === 'inactivo') {
      return { success: false, message: 'Esta cuenta está inactiva. Contacta al administrador.' };
    }

    this.currentUser = foundUser;
    this.activeView = foundUser.rol === 'superadmin' ? 'admins' : 'dashboard';
    this.loteEstadoFilter = '';
    this.loteCultivoFilter = '';
    this.cultivoNameFilter = '';
    this.cultivoLoteFilter = '';
    this.cultivoTipoFilter = '';
    this.cultivoEtapaFilter = '';
    this.tecnicoLoteFilter = '';
    this.tecnicoCultivoFilter = '';
    this.fincaUbicacionFilter = '';
    this.fincaEstadoFilter = '';
    this.userSearchFilter = '';
    this.userRoleFilter = '';
    this.userEstadoFilter = '';
    this.adminSearchFilter = '';
    this.adminEstadoFilter = '';
    this.selectedMongoCollection = 'users';
    this.adminDashboardMode = 'admin';
    this.selectedFincaId = 'all';
    this.selectedLoteId = this.lotes[0]?.id || '';
    localStorage.setItem('agro_session', JSON.stringify(foundUser));
    this.save();
    this.addAuditLog('Autenticación', 'Inicio de Sesión', `Usuario ${foundUser.nombre} ingresó a AgroControl.`);
    return { success: true, user: foundUser };
  }

  setAuthenticatedUser(authUser, provider = 'google-emulator') {
    const email = (authUser?.email || '').trim().toLowerCase();
    const user = this.users.find(existing =>
      (email && existing.correo && existing.correo.toLowerCase() === email) ||
      (authUser?.uid && existing.authUid && existing.authUid === authUser.uid)
    );

    if (!user) {
      throw new Error('Acceso denegado: este correo de Google no está autorizado en esta plataforma privada.');
    }

    if (user.estado === 'inactivo') {
      throw new Error('Tu cuenta está inactiva. Contacta al administrador para habilitar el acceso.');
    }

    user.authUid = user.authUid || authUser.uid || `google-${user.id}`;
    user.authProvider = provider;
    if (!user.rol || !['superadmin', 'admin', 'tecnico'].includes(user.rol)) {
      user.rol = 'admin';
    }
    this.currentUser = user;
    this.activeView = user.rol === 'superadmin' ? 'admins' : 'dashboard';
    this.loteEstadoFilter = '';
    this.loteCultivoFilter = '';
    this.cultivoNameFilter = '';
    this.cultivoLoteFilter = '';
    this.cultivoTipoFilter = '';
    this.cultivoEtapaFilter = '';
    this.tecnicoLoteFilter = '';
    this.tecnicoCultivoFilter = '';
    this.fincaUbicacionFilter = '';
    this.fincaEstadoFilter = '';
    this.userSearchFilter = '';
    this.userRoleFilter = '';
    this.userEstadoFilter = '';
    this.adminSearchFilter = '';
    this.adminEstadoFilter = '';
    this.selectedMongoCollection = 'users';
    this.adminDashboardMode = 'admin';
    this.selectedFincaId = 'all';
    this.selectedLoteId = this.lotes[0]?.id || '';
    localStorage.setItem('agro_session', JSON.stringify(user));
    this.save();
    this.addAuditLog('Autenticación', 'Acceso Google', `Usuario ${user.nombre} (${user.correo}) ingresó mediante Google.`);
    return user;
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem('agro_session');
  }
}

const state = new StateManager();

function getRecordFincaId(record) {
  const lotReferences = [record.loteId, record.lote, record.loteNombre].filter(Boolean);
  for (const lotReference of lotReferences) {
    const normalizedReference = String(lotReference).toLowerCase();
    const lot = state.lotes.find(item =>
      item.id === lotReference ||
      normalizedReference === item.identificador.toLowerCase() ||
      normalizedReference.startsWith(`${item.identificador.toLowerCase()} (`)
    );
    if (lot) return lot.terrenoId;
  }
  return record.terrenoId || record.fincaId || '';
}

function getVisibleRecords(records) {
  if (!state.selectedFincaId || state.selectedFincaId === 'all') return records;
  return getRecordsForFinca(records, state.selectedFincaId);
}

function getRecordsForFinca(records, fincaId) {
  if (!fincaId) return [];
  return records.filter(record => getRecordFincaId(record) === fincaId);
}

function doesRecordMatchLote(record, targetLoteId) {
  if (!targetLoteId) return true;
  const lot = state.lotes.find(item => item.id === targetLoteId);
  const refValues = [record.loteId, record.lote, record.loteNombre].filter(Boolean).map(v => String(v).toLowerCase());
  const targetLower = String(targetLoteId).toLowerCase();
  if (refValues.includes(targetLower)) return true;
  if (!lot) return false;
  const lotNameLower = lot.identificador.toLowerCase();
  return refValues.some(val => val === lotNameLower || val.startsWith(`${lotNameLower} (`));
}

function getLotDisplayLabel(loteRef) {
  if (!loteRef) return '—';
  const lot = state.lotes.find(item => item.id === loteRef || item.identificador === loteRef);
  return lot ? lot.identificador : loteRef;
}

function getFilterableLotesForTechnician() {
  return state.getLotesForFinca(state.selectedFincaId === 'all' ? 'all' : state.selectedFincaId);
}

function getFarmCropNames(fincaId) {
  return [...new Set(getRecordsForFinca(state.cultivos, fincaId)
    .map(cultivo => String(cultivo.nombre || '').trim())
    .filter(Boolean))];
}

function getFarmMainProduct(finca) {
  const cropNames = getFarmCropNames(finca.id);
  return cropNames.includes(finca.productoPrincipal) ? finca.productoPrincipal : '';
}

function getVisibleFincas() {
  return state.fincas;
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

function validateForm(event) {
  const form = event.currentTarget;
  const invalidField = Array.from(form.elements).find(field =>
    field.willValidate && (
      !field.validity.valid ||
      (field.required && typeof field.value === 'string' && !field.value.trim())
    )
  );
  let feedback = form.querySelector('[data-form-feedback]');

  if (!feedback) {
    feedback = document.createElement('p');
    feedback.dataset.formFeedback = '';
    feedback.className = 'text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2';
    feedback.setAttribute('role', 'alert');
    form.prepend(feedback);
  }

  if (invalidField) {
    const label = invalidField.labels?.[0]?.textContent.trim().replace(/\s*\*$/, '');
    feedback.textContent = label ? `Revisa el campo "${label}".` : 'Revisa los campos obligatorios.';
    invalidField.focus();
    return false;
  }

  feedback.remove();
  return true;
}

// Global Window Helpers & Interactions
window.handleFincaChange = function(fincaId) {
  state.selectedFincaId = fincaId;
  state.loteEstadoFilter = '';
  state.loteCultivoFilter = '';
  state.cultivoNameFilter = '';
  state.cultivoLoteFilter = '';
  state.cultivoTipoFilter = '';
  state.cultivoEtapaFilter = '';
  state.tecnicoLoteFilter = '';
  state.tecnicoCultivoFilter = '';
  const fincaLotes = state.getLotesForFinca(fincaId);
  if (fincaLotes.length > 0) {
    state.selectedLoteId = fincaLotes[0].id;
  }
  state.save();
  renderHeader();
  initNavigation();
  renderCurrentView();
};

window.handleGlobalSearch = function(query) {
  if (state.currentRole === 'superadmin') return;
  state.searchQuery = (query || '').toLowerCase().trim();
  renderGlobalSearchResults();
};

window.openGlobalSearchResult = function(type, id) {
  if (state.currentRole === 'superadmin') return;
  const searchInput = document.getElementById('topbar-search-input');
  if (searchInput) searchInput.value = '';
  state.searchQuery = '';
  const results = document.getElementById('global-search-results');
  if (results) results.innerHTML = '';

  if (type === 'finca') {
    if (state.currentRole === 'tecnico') return;
    window.handleFincaChange(id);
    window.switchView('fincas');
  } else if (type === 'lote') {
    if (state.currentRole === 'tecnico') return;
    const lote = state.lotes.find(item => item.id === id);
    if (!lote) return;
    state.selectedFincaId = lote.terrenoId;
    state.selectedLoteId = lote.id;
    state.save();
    renderHeader();
    window.switchView('terrenos');
  } else if (type === 'cultivo') {
    window.switchView('ficha_cultivo', id);
  } else if (type === 'sensor') {
    if (state.currentRole === 'superadmin') return;
    window.switchView('sensores');
  }
};

function renderGlobalSearchResults() {
  const container = document.getElementById('global-search-results');
  if (!container) return;
  if (state.currentRole === 'superadmin') {
    container.innerHTML = '';
    return;
  }
  const query = state.searchQuery;
  if (!query) {
    container.innerHTML = '';
    return;
  }

  const isTecnico = state.currentRole === 'tecnico';
  const searchableItems = [
    ...(!isTecnico ? getVisibleFincas()
      .map(item => ({ type: 'finca', id: item.id, label: item.nombre, detail: item.ubicacion, icon: 'home' })) : []),
    ...(!isTecnico ? getVisibleRecords(state.lotes)
      .map(item => ({ type: 'lote', id: item.id, label: item.identificador, detail: item.cultivoNombre, icon: 'map' })) : []),
    ...getVisibleRecords(state.cultivos)
      .map(item => ({ type: 'cultivo', id: item.id, label: item.nombre, detail: item.tipoCultivo, icon: 'sprout' })),
    ...getVisibleRecords(state.sensores).map(item => ({ type: 'sensor', id: item.id, label: item.codigo, detail: `${item.tipo} · ${item.cultivoNombre || item.lote}`, icon: 'cpu' }))
  ];
  const matches = searchableItems.filter(item =>
    `${item.label} ${item.detail}`.toLowerCase().includes(query)
  ).slice(0, 6);

  container.innerHTML = matches.length
    ? matches.map(item => `
      <button type="button" onclick="window.openGlobalSearchResult('${item.type}', '${item.id}')" class="w-full flex items-center gap-3 px-3 py-2 text-left hover:bg-emerald-50">
        <i data-lucide="${item.icon}" class="w-4 h-4 text-emerald-700 shrink-0"></i>
        <span class="min-w-0">
          <span class="block text-xs font-semibold text-slate-800 truncate">${escapeHtml(item.label)}</span>
          <span class="block text-[10px] text-slate-500 truncate">${escapeHtml(item.detail)}</span>
        </span>
      </button>
    `).join('')
    : '<p class="px-3 py-3 text-xs text-slate-500" role="status">No se encontraron resultados para esta búsqueda.</p>';
  if (window.lucide) window.lucide.createIcons();
}

window.showToast = function(message) {
  let toast = document.getElementById('app-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'app-toast';
    toast.className = 'fixed bottom-4 right-4 z-[60] max-w-sm rounded-xl border border-emerald-200 bg-white px-4 py-3 text-sm font-medium text-emerald-800 shadow-lg';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.append(toast);
  }
  toast.textContent = message;
  toast.classList.remove('hidden');
  window.clearTimeout(toast.dismissTimer);
  toast.dismissTimer = window.setTimeout(() => toast.classList.add('hidden'), 3500);
};

function getAllowedViewsForRole(role = state.currentRole) {
  if (role === 'superadmin') {
    return ['admins', 'mongodb'];
  }
  if (role === 'tecnico') {
    return ['dashboard', 'sensores', 'quejas', 'actividades', 'produccion', 'cultivos', 'ficha_cultivo'];
  }
  const baseViews = ['dashboard', 'fincas', 'terrenos', 'cultivos', 'ficha_cultivo', 'sensores', 'clima', 'alertas', 'actividades', 'produccion', 'quejas'];
  return role === 'admin' ? [...baseViews, 'usuarios'] : baseViews;
}

window.switchView = function(viewId, param = null) {
  if (!getAllowedViewsForRole().includes(viewId)) return;
  state.activeView = viewId;
  if (viewId === 'ficha_cultivo' && param) {
    state.selectedCultivoId = param;
  }
  initNavigation();
  renderCurrentView();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

window.selectLote = function(loteId) {
  state.selectedLoteId = loteId;
  renderCurrentView();
};

window.setFincasViewMode = function(mode) {
  state.fincasViewMode = mode;
  renderCurrentView();
};

window.setLotesViewMode = function(mode) {
  state.lotesViewMode = mode;
  renderCurrentView();
};

window.setLoteFilters = function(status, crop) {
  state.loteEstadoFilter = status;
  state.loteCultivoFilter = crop;
  renderCurrentView();
};

window.setCultivoFilter = function(key, value) {
  if (key === 'nombre') state.cultivoNameFilter = value;
  else if (key === 'lote') state.cultivoLoteFilter = value;
  else if (key === 'tipo') state.cultivoTipoFilter = value;
  else if (key === 'etapa') state.cultivoEtapaFilter = value;
  else if (key === 'reset') {
    state.cultivoNameFilter = '';
    state.cultivoLoteFilter = '';
    state.cultivoTipoFilter = '';
    state.cultivoEtapaFilter = '';
  }
  renderCurrentView();
};

window.setTecnicoLoteFilter = function(loteId) {
  state.tecnicoLoteFilter = loteId || '';
  renderCurrentView();
};

window.setTecnicoCultivoFilter = function(cultivoId) {
  state.tecnicoCultivoFilter = cultivoId || '';
  renderCurrentView();
};

window.setAdminDashboardMode = function(mode) {
  if (state.currentRole !== 'admin') return;
  state.adminDashboardMode = mode === 'tecnico' ? 'tecnico' : 'admin';
  renderCurrentView();
};

window.setFincaFilter = function(key, value) {
  if (key === 'ubicacion') state.fincaUbicacionFilter = value;
  else if (key === 'estado') state.fincaEstadoFilter = value;
  else if (key === 'reset') {
    state.fincaUbicacionFilter = '';
    state.fincaEstadoFilter = '';
  }
  renderCurrentView();
};

window.setUserFilter = function(key, value) {
  if (key === 'search') state.userSearchFilter = value;
  else if (key === 'rol') state.userRoleFilter = value;
  else if (key === 'estado') state.userEstadoFilter = value;
  else if (key === 'reset') {
    state.userSearchFilter = '';
    state.userRoleFilter = '';
    state.userEstadoFilter = '';
  }
  renderCurrentView();
};

window.setAdminFilter = function(key, value) {
  if (key === 'search') state.adminSearchFilter = value;
  else if (key === 'estado') state.adminEstadoFilter = value;
  else if (key === 'reset') {
    state.adminSearchFilter = '';
    state.adminEstadoFilter = '';
  }
  renderCurrentView();
};

window.selectMongoCollection = function(collectionKey) {
  state.selectedMongoCollection = collectionKey;
  renderCurrentView();
};

window.copyMongoCollectionJson = function() {
  const collections = getMongoCollectionsMap();
  const activeKey = state.selectedMongoCollection && collections[state.selectedMongoCollection]
    ? state.selectedMongoCollection
    : 'users';
  const payload = JSON.stringify(collections[activeKey].docs, null, 2);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(payload)
      .then(() => window.showToast(`JSON de la colección "${activeKey}" copiado.`))
      .catch(() => window.showToast('No se pudo copiar automáticamente el JSON.'));
  } else {
    window.showToast('Copiado disponible en navegadores modernos.');
  }
};

window.openComplaintModal = function() {
  if (state.currentRole !== 'admin') return;
  const container = document.getElementById('modal-container');
  if (!container) return;
  const fincas = getVisibleFincas();
  const activeFinca = state.activeFinca;
  const fincaFieldHTML = activeFinca
    ? renderFarmNameField('complaint-finca', activeFinca.nombre)
    : `
      <div>
        <label for="complaint-finca-id" class="block text-xs font-semibold text-slate-700 mb-1">Finca asociada</label>
        <select id="complaint-finca-id" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs">
          <option value="">General (Todas las fincas)</option>
          ${fincas.map(f => `<option value="${f.id}">${escapeHtml(f.nombre)}</option>`).join('')}
        </select>
      </div>
    `;
  const bodyHTML = `
    <form novalidate onsubmit="window.submitComplaint(event)" class="space-y-4">
      ${fincaFieldHTML}
      <div>
        <label for="complaint-subject" class="block text-xs font-semibold text-slate-700 mb-1">Asunto *</label>
        <input id="complaint-subject" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" placeholder="Describe brevemente el problema" />
      </div>
      <div>
        <label for="complaint-description" class="block text-xs font-semibold text-slate-700 mb-1">Detalle *</label>
        <textarea id="complaint-description" required minlength="10" rows="4" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" placeholder="Cuéntanos qué sucede en la finca"></textarea>
      </div>
      <div class="flex justify-end gap-2 pt-3 border-t border-slate-100">
        <button type="button" onclick="window.closeModal()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">Cancelar</button>
        <button type="submit" class="px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white font-semibold text-xs rounded-xl">Enviar solicitud</button>
      </div>
    </form>
  `;
  container.innerHTML = renderModalWrapper('Nueva solicitud de soporte', 'message-square', bodyHTML);
  if (window.lucide) window.lucide.createIcons();
};

window.openClientProductModal = function() {
  if (state.currentRole !== 'admin') return;
  const finca = state.activeFinca;
  if (!finca) {
    window.showToast('Selecciona una finca para indicar su producto principal.');
    return;
  }
  const cropNames = getFarmCropNames(finca.id);
  const currentProduct = getFarmMainProduct(finca);
  const bodyHTML = `
    <form novalidate onsubmit="window.saveClientProductSubmit(event)" class="space-y-4">
      ${renderFarmNameField('client-product-finca', finca.nombre)}
      <div>
        <label for="client-product-name" class="block text-xs font-semibold text-slate-700 mb-1">Producto principal *</label>
        <select id="client-product-name" name="producto" required ${cropNames.length ? '' : 'disabled'} class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs">
          <option value="">${cropNames.length ? 'Selecciona un cultivo' : 'No hay cultivos registrados en esta finca'}</option>
          ${cropNames.map(cropName => `<option value="${escapeHtml(cropName)}" ${cropName === currentProduct ? 'selected' : ''}>${escapeHtml(cropName)}</option>`).join('')}
        </select>
        ${cropNames.length ? '' : '<p class="text-[11px] text-amber-700 mt-1" role="status">Primero deben registrar cultivos en esta finca.</p>'}
      </div>
      <div class="flex justify-end gap-2 pt-3 border-t border-slate-100">
        <button type="button" onclick="window.closeModal()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">Cancelar</button>
        <button type="submit" ${cropNames.length ? '' : 'disabled'} class="px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white font-semibold text-xs rounded-xl disabled:opacity-50 disabled:cursor-not-allowed">Guardar producto</button>
      </div>
    </form>
  `;
  openRegistrationModal('Producto principal de la finca', 'sprout', bodyHTML);
};

window.saveClientProductSubmit = function(event) {
  event.preventDefault();
  if (state.currentRole !== 'admin') return;
  const finca = state.fincas.find(item => item.id === state.selectedFincaId);
  if (!finca) {
    window.showToast('No se encontró la finca seleccionada.');
    return;
  }
  const product = event.currentTarget.elements.producto.value;
  if (!getFarmCropNames(finca.id).includes(product)) {
    window.showToast('Selecciona un cultivo registrado en esta finca.');
    return;
  }
  if (!validateForm(event)) return;
  finca.productoPrincipal = product;
  state.save();
  window.closeModal();
  renderCurrentView();
  window.showToast('Producto principal actualizado correctamente.');
};

window.submitComplaint = function(event) {
  event.preventDefault();
  if (state.currentRole !== 'admin') return;
  if (!validateForm(event)) return;
  const selectedFincaInput = document.getElementById('complaint-finca-id');
  const finca = state.activeFinca || (selectedFincaInput?.value ? state.fincas.find(item => item.id === selectedFincaInput.value) : null);
  if (!state.currentUser) return;
  state.quejas.unshift({
    id: 'queja-' + Date.now(),
    clienteId: state.currentUser.id,
    cliente: state.currentUser.nombre,
    fincaId: finca?.id || '',
    fincaNombre: finca?.nombre || 'Administración general',
    asunto: document.getElementById('complaint-subject').value.trim(),
    descripcion: document.getElementById('complaint-description').value.trim(),
    fecha: new Date().toLocaleString('es-CO', { dateStyle: 'short', timeStyle: 'short' }),
    estado: 'Pendiente'
  });
  state.save();
  window.closeModal();
  renderCurrentView();
  initNavigation();
  window.showToast('Solicitud creada correctamente.');
};

window.updateComplaintStatus = function(complaintId, status) {
  const complaint = state.quejas.find(item => item.id === complaintId);
  if (!complaint) return;
  complaint.estado = status;
  state.save();
  renderCurrentView();
  initNavigation();
  window.showToast(status === 'Resuelta' ? 'Queja marcada como resuelta.' : 'Queja tomada para revisión.');
};

window.handleLogout = function() {
  state.logout();
  updateUIState();
};

window.closeModal = function() {
  const container = document.getElementById('modal-container');
  if (container) container.innerHTML = '';
};

// Update Topbar and Layout
function renderHeader() {
  const container = document.getElementById('header-user-controls');
  const fincaSelect = document.getElementById('topbar-finca-select');
  const fincaWrapper = document.getElementById('topbar-finca-wrapper');
  const searchWrapper = document.getElementById('topbar-search-wrapper');
  const masterBadge = document.getElementById('topbar-master-badge');
  const searchInput = document.getElementById('topbar-search-input');
  const isSuperAdmin = state.currentRole === 'superadmin';

  if (fincaWrapper) fincaWrapper.classList.toggle('hidden', isSuperAdmin);
  if (searchWrapper) searchWrapper.classList.toggle('hidden', isSuperAdmin);
  if (masterBadge) {
    masterBadge.classList.toggle('hidden', !isSuperAdmin);
    masterBadge.classList.toggle('inline-flex', isSuperAdmin);
  }

  if (searchInput && !isSuperAdmin) {
    const isTecnico = state.currentRole === 'tecnico';
    searchInput.placeholder = isTecnico
      ? 'Buscar cultivos, sensores...'
      : 'Buscar fincas, lotes, cultivos...';
    searchInput.setAttribute('aria-label', searchInput.placeholder);
  }

  if (fincaSelect && !isSuperAdmin) {
    const availableFincas = state.fincas;
    if (availableFincas.length === 0) {
      fincaSelect.innerHTML = '<option value="">Sin fincas registradas</option>';
      fincaSelect.value = '';
      fincaSelect.disabled = true;
    } else {
      fincaSelect.disabled = false;
      const allOption = `<option value="all" ${state.selectedFincaId === 'all' ? 'selected' : ''}>Todas las fincas</option>`;
      fincaSelect.innerHTML = allOption + availableFincas.map(f => `
        <option value="${f.id}" ${f.id === state.selectedFincaId ? 'selected' : ''}>
          ${escapeHtml(f.nombre)}
        </option>
      `).join('');
      fincaSelect.value = state.selectedFincaId || 'all';
    }
  }

  if (!container) return;

  if (state.currentUser) {
    const initials = state.currentUser.nombre
      .split(' ')
      .map(n => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
    const roleLabel = state.currentUser.rol === 'superadmin'
      ? 'Cuenta Maestra'
      : (state.currentUser.rol === 'tecnico' ? 'Técnico' : 'Administrador');

    container.innerHTML = `
      <div class="flex items-center gap-3">
        <!-- User Profile Pill -->
        <div class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-full ${isSuperAdmin ? 'bg-amber-600' : 'bg-[#1B794B]'} text-white flex items-center justify-center font-bold text-xs shadow-xs">
            ${escapeHtml(initials)}
          </div>
          <div class="hidden sm:block text-left">
            <p class="text-xs font-bold text-slate-900 leading-tight">${escapeHtml(state.currentUser.nombre)}</p>
            <p class="text-[10px] text-slate-500">${roleLabel}</p>
          </div>
          <button onclick="window.handleLogout()" title="Cerrar Sesión" class="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors ml-1">
            <i data-lucide="log-out" class="w-4 h-4"></i>
          </button>
        </div>
      </div>
    `;
  } else {
    container.innerHTML = `
      <button onclick="window.handleGoogleSignIn()" class="px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-xs font-semibold rounded-xl shadow-xs transition-all flex items-center gap-2">
        <svg aria-hidden="true" viewBox="0 0 48 48" class="w-3.5 h-3.5"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.75 7.18l7.7 5.98c4.5-4.16 7.09-10.3 7.09-17.63z"/><path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.82l-7.7-5.98c-2.14 1.44-4.89 2.3-8.2 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
        <span>Continuar con Google</span>
      </button>
    `;
  }

  if (window.lucide) window.lucide.createIcons();
}

// Navigation Bar
function initNavigation() {
  const navContainer = document.getElementById('sidebar-nav');
  if (!navContainer) return;

  const isSuperAdmin = state.currentRole === 'superadmin';
  const isTecnico = state.currentRole === 'tecnico';
  const navItems = isSuperAdmin
    ? [
        { id: 'admins', label: 'Administradores', icon: 'shield-check', badge: state.users.filter(u => u.rol === 'admin').length },
        { id: 'mongodb', label: 'MongoDB (Ejemplo)', icon: 'database' }
      ]
    : [
        { id: 'dashboard', label: isTecnico ? 'Panel técnico' : 'Panel Principal', icon: 'layout-dashboard' },
        ...(!isTecnico
          ? [
            { id: 'fincas', label: 'Fincas', icon: 'home' },
            { id: 'terrenos', label: 'Terrenos y Lotes', icon: 'map' },
            { id: 'cultivos', label: 'Cultivos', icon: 'sprout' },
            { id: 'sensores', label: 'Sensores', icon: 'cpu', badge: getVisibleRecords(state.sensores).length },
            { id: 'clima', label: 'Clima', icon: 'cloud-sun' },
            { id: 'alertas', label: 'Alertas', icon: 'bell', badge: getVisibleRecords(state.alertas).length },
            { id: 'actividades', label: 'Actividades', icon: 'calendar-check' },
            { id: 'produccion', label: 'Producción', icon: 'package' },
            { id: 'quejas', label: 'Quejas y Solicitudes', icon: 'message-square', badge: getVisibleRecords(state.quejas).filter(q => q.estado !== 'Resuelta').length },
            { id: 'usuarios', label: 'Usuarios', icon: 'users', badge: state.users.filter(u => u.rol === 'tecnico').length }
          ]
          : [
            { id: 'cultivos', label: 'Cultivos', icon: 'sprout' },
            { id: 'sensores', label: 'Sensores', icon: 'cpu', badge: getVisibleRecords(state.sensores).length },
            { id: 'actividades', label: 'Actividades', icon: 'calendar-check' },
            { id: 'produccion', label: 'Producción', icon: 'package' },
            { id: 'quejas', label: 'Solicitudes y reportes', icon: 'message-square', badge: getVisibleRecords(state.quejas).filter(q => q.estado !== 'Resuelta').length }
          ])
      ];

  navContainer.innerHTML = navItems.map(item => {
    const isActive = state.activeView === item.id || (state.activeView === 'ficha_cultivo' && item.id === 'cultivos');
    return `
      <button
        onclick="window.switchView('${item.id}')"
        class="w-max md:w-full shrink-0 flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
          isActive
            ? 'bg-[#1B794B] text-white shadow-xs font-bold'
            : 'text-emerald-100/75 hover:text-white hover:bg-white/10'
        }"
      >
        <div class="flex items-center gap-3">
          <i data-lucide="${item.icon}" class="w-4 h-4 ${isActive ? 'text-white' : 'text-emerald-300/80'}"></i>
          <span>${item.label}</span>
        </div>
        ${item.badge ? `
          <span class="text-[10px] font-bold px-1.5 py-0.2 rounded-full ${isActive ? 'bg-white text-[#1B794B]' : 'bg-amber-500 text-white'}">
            ${item.badge}
          </span>
        ` : ''}
      </button>
    `;
  }).join('');

  if (window.lucide) window.lucide.createIcons();
}

function updateUIState() {
  const appLayout = document.getElementById('app-layout');
  const loginContainer = document.getElementById('login-container');

  renderHeader();

  if (state.currentUser) {
    if (loginContainer) loginContainer.classList.add('hidden');
    if (appLayout) appLayout.classList.remove('hidden');
    initNavigation();
    renderCurrentView();
  } else {
    if (appLayout) appLayout.classList.add('hidden');
    if (loginContainer) loginContainer.classList.remove('hidden');
    renderLoginScreen();
  }
}

// Main View Router
function renderCurrentView() {
  const main = document.getElementById('main-content');
  if (!main) return;

  const allowedViews = getAllowedViewsForRole();
  if (!allowedViews.includes(state.activeView)) {
    state.activeView = allowedViews[0] || 'dashboard';
  }

  switch (state.activeView) {
    case 'admins':
      main.innerHTML = renderSuperAdminAdminsView();
      break;
    case 'mongodb':
      main.innerHTML = renderMongoExampleView();
      break;
    case 'dashboard':
      main.innerHTML = renderDashboardView();
      break;
    case 'fincas':
      main.innerHTML = renderFincasView();
      break;
    case 'terrenos':
      main.innerHTML = renderTerrenosView();
      break;
    case 'cultivos':
      main.innerHTML = renderCultivosView();
      break;
    case 'ficha_cultivo':
      main.innerHTML = renderFichaCultivoView();
      break;
    case 'sensores':
      main.innerHTML = renderSensoresView();
      break;
    case 'clima':
      main.innerHTML = renderClimaView();
      break;
    case 'alertas':
      main.innerHTML = renderAlertasView();
      break;
    case 'quejas':
      main.innerHTML = renderQuejasView();
      break;
    case 'actividades':
      main.innerHTML = renderActividadesView();
      break;
    case 'produccion':
      main.innerHTML = renderProduccionView();
      break;
    case 'usuarios':
      main.innerHTML = renderUsuariosView();
      break;
    default:
      main.innerHTML = renderDashboardView();
  }

  if (window.lucide) window.lucide.createIcons();
}

// ----------------------------------------------------
// SCREEN 1: DASHBOARD GENERAL (Administrador y Técnico)
// ----------------------------------------------------
function renderDashboardView() {
  if (state.currentRole === 'tecnico') return renderTechnicianDashboardView();
  const isTechMode = state.adminDashboardMode === 'tecnico';
  return `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl shadow-2xs" role="tablist" aria-label="Modo de panel para Administrador">
          <button
            type="button"
            role="tab"
            aria-selected="${!isTechMode ? 'true' : 'false'}"
            onclick="window.setAdminDashboardMode('admin')"
            class="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
              !isTechMode ? 'bg-[#1B794B] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }"
          >
            Panel administrativo
          </button>
          <button
            type="button"
            role="tab"
            aria-selected="${isTechMode ? 'true' : 'false'}"
            onclick="window.setAdminDashboardMode('tecnico')"
            class="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
              isTechMode ? 'bg-[#1B794B] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }"
          >
            Panel técnico
          </button>
        </div>
        <button type="button" onclick="window.openSensorModal()" class="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl shadow-xs transition-all flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
          <span>Agregar dispositivo</span>
        </button>
      </div>
      ${isTechMode ? renderTechnicianDashboardView() : renderAdminDashboardView()}
    </div>
  `;
}

function renderAdminDashboardView() {
  const visibleFincas = getVisibleFincas();
  const finca = state.activeFinca;

  const scopedFincas = finca ? [finca] : visibleFincas;
  const totalArea = scopedFincas.reduce((sum, item) => sum + Number(item.areaTotal || 0), 0);
  const lots = finca ? state.getLotesForFinca(finca.id) : getVisibleRecords(state.lotes);
  const cultivos = getVisibleRecords(state.cultivos);
  const sensores = getVisibleRecords(state.sensores);
  const actividades = getVisibleRecords(state.actividades);
  const produccion = getVisibleRecords(state.produccion);
  const alertas = getVisibleRecords(state.alertas);
  const complaints = getVisibleRecords(state.quejas);
  const openComplaints = complaints.filter(item => item.estado !== 'Resuelta').length;
  const scopeLabel = finca ? `${escapeHtml(finca.nombre)} · ${escapeHtml(finca.ubicacion)}` : `Todas las fincas (${scopedFincas.length})`;
  const activeUsersCount = state.users.filter(u => u.estado !== 'inactivo').length;

  return `
    <div class="space-y-5">
      <header class="bg-white rounded-2xl p-5 sm:p-7 border border-slate-200 shadow-sm">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-emerald-700">Panel de administración</p>
            <h1 class="text-2xl font-bold text-slate-900 mt-1">Hola, ${escapeHtml(state.currentUser.nombre)}</h1>
            <p class="text-sm text-slate-600 mt-1">${scopeLabel}</p>
          </div>
          <div class="text-left sm:text-right text-xs text-slate-500">
            <p class="font-semibold text-slate-800">${totalArea} Ha administradas</p>
            <p class="mt-0.5">${lots.length} lotes · ${sensores.length} sensores · ${alertas.length} alertas activas</p>
          </div>
        </div>
      </header>

      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        ${[
          [finca ? 'Área de la finca' : 'Fincas activas', finca ? `${finca.areaTotal} Ha` : scopedFincas.length, 'land-plot', finca ? `${lots.length} lotes registrados` : `${totalArea} Ha totales · ${lots.length} lotes`],
          ['Cultivos y Sensores', `${cultivos.length} / ${sensores.length}`, 'cpu', `${cultivos.length} cultivos · ${sensores.length} sensores IoT`],
          ['Actividades / Cosechas', actividades.length + produccion.length, 'calendar-check', `${actividades.length} ${actividades.length === 1 ? 'actividad' : 'actividades'} · ${produccion.length} ${produccion.length === 1 ? 'cosecha' : 'cosechas'}`],
          ['Usuarios autorizados', state.users.filter(u => u.rol === 'tecnico').length, 'users', `${activeUsersCount} activos · ${openComplaints} solicitudes abiertas`]
        ].map(([label, value, icon, detail]) => `
          <article class="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
            <i data-lucide="${icon}" class="w-4 h-4 text-emerald-700"></i>
            <p class="mt-3 text-xl font-bold tabular-nums text-slate-900">${value}</p>
            <p class="text-[11px] font-medium text-slate-600">${label}</p>
            <p class="text-[10px] text-slate-400 mt-0.5 truncate">${detail}</p>
          </article>
        `).join('')}
      </div>

      ${finca ? `
      <section class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p class="text-xs font-semibold text-slate-500">Producto principal de la finca</p>
          <p class="text-lg font-bold text-slate-900 mt-1">${escapeHtml(getFarmMainProduct(finca) || 'Aún no indicado')}</p>
        </div>
        <button onclick="window.openClientProductModal()" class="inline-flex items-center justify-center gap-2 px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold rounded-xl">
          <i data-lucide="sprout" class="w-4 h-4"></i> Indicar producto
        </button>
      </section>
      ` : ''}

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <h2 class="font-bold text-slate-900 text-sm">${finca ? `Resumen de lotes · ${escapeHtml(finca.nombre)}` : 'Resumen de lotes por finca'}</h2>
          <div class="mt-4 space-y-3">
            ${lots.slice(0, 5).map(lot => `
              <div class="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div class="min-w-0">
                  <p class="text-xs font-semibold text-slate-800 truncate">${escapeHtml(lot.identificador)}</p>
                  <p class="text-[11px] text-slate-500">${finca ? '' : `${escapeHtml(getFincaNombreForLote(lot))} · `}${escapeHtml(lot.cultivoNombre)} · ${lot.area} Ha</p>
                </div>
                <span class="text-xs font-semibold ${lot.humedadSuelo < 40 ? 'text-amber-700' : 'text-emerald-700'}">${lot.humedadSuelo}% humedad</span>
              </div>
            `).join('') || '<p class="text-xs text-slate-500">No hay lotes registrados.</p>'}
          </div>
        </section>

        <section class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <div>
            <h2 class="font-bold text-slate-900 text-sm">Solicitudes y quejas recientes</h2>
            <p class="text-xs text-slate-500 mt-1">Seguimiento administrativo de solicitudes y estado de atención.</p>
          </div>
          ${complaints.length ? complaints.slice(0, 4).map(complaint => `
            <div class="mt-4 border-t border-slate-100 pt-3">
              <div class="flex justify-between gap-2">
                <p class="text-xs font-semibold text-slate-800">${escapeHtml(complaint.asunto)}</p>
                <span class="shrink-0 text-[10px] font-bold text-emerald-800">${escapeHtml(complaint.estado)}</span>
              </div>
              <p class="text-[11px] text-slate-500 mt-1">${escapeHtml(complaint.cliente)} · ${escapeHtml(complaint.fincaNombre || state.fincas.find(f => f.id === complaint.fincaId)?.nombre || 'Finca')} · ${escapeHtml(complaint.fecha)}</p>
            </div>
          `).join('') : '<p class="text-xs text-slate-500 mt-4">Aún no hay solicitudes registradas.</p>'}
        </section>
      </div>
    </div>
  `;
}

function renderTechnicianDashboardView() {
  const sensores = getVisibleRecords(state.sensores);
  const cultivos = getVisibleRecords(state.cultivos);
  const actividades = getVisibleRecords(state.actividades);
  const produccion = getVisibleRecords(state.produccion);
  const quejas = getVisibleRecords(state.quejas);
  const openCount = quejas.filter(complaint => complaint.estado !== 'Resuelta').length;
  const scopeLabel = state.activeFinca ? escapeHtml(state.activeFinca.nombre) : 'Todas las fincas';
  return `
    <div class="space-y-5">
      <header class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p class="text-xs font-semibold uppercase tracking-wider text-indigo-700">Atención y monitoreo técnico</p>
          <h1 class="text-2xl font-bold text-slate-900">Panel técnico</h1>
          <p class="text-xs text-slate-500 mt-1">Resumen de sensores, cultivos, actividades de producción y quejas · <strong class="text-slate-700">${scopeLabel}</strong>.</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" onclick="window.switchView('sensores')" class="px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-semibold rounded-xl shadow-2xs transition-all flex items-center gap-1.5 whitespace-nowrap">
            <i data-lucide="cpu" class="w-4 h-4 text-emerald-700"></i>
            <span>Ver sensores</span>
          </button>
          <button type="button" onclick="window.openSensorModal()" class="px-3.5 py-2 bg-[#1B794B] hover:bg-[#166534] text-white text-xs font-semibold rounded-xl shadow-xs transition-all flex items-center gap-1.5 whitespace-nowrap">
            <i data-lucide="pencil" class="w-4 h-4"></i>
            <span>Ubicar dispositivo</span>
          </button>
        </div>
      </header>
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <article class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm"><p class="text-xs text-slate-500">Quejas abiertas</p><p class="text-3xl font-bold tabular-nums text-amber-600 mt-2">${openCount}</p><p class="text-[11px] text-slate-400 mt-1">${scopeLabel}</p></article>
        <article class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm"><p class="text-xs text-slate-500">Sensores activos</p><p class="text-3xl font-bold tabular-nums text-indigo-700 mt-2">${sensores.length}</p><p class="text-[11px] text-slate-400 mt-1">${scopeLabel}</p></article>
        <article class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm"><p class="text-xs text-slate-500">Cultivos monitoreados</p><p class="text-3xl font-bold tabular-nums text-emerald-700 mt-2">${cultivos.length}</p><p class="text-[11px] text-slate-400 mt-1">${scopeLabel}</p></article>
        <article class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm"><p class="text-xs text-slate-500">Actividades / Cosechas</p><p class="text-3xl font-bold tabular-nums text-slate-900 mt-2">${actividades.length + produccion.length}</p><p class="text-[11px] text-slate-500 mt-1">${actividades.length} ${actividades.length === 1 ? 'actividad' : 'actividades'} · ${produccion.length} ${produccion.length === 1 ? 'cosecha' : 'cosechas'}</p></article>
      </div>
      <section class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <h2 class="font-bold text-slate-900 text-sm mb-3">Últimas quejas</h2>
        ${quejas.length ? quejas.slice(0, 3).map(complaint => `
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3 border-t border-slate-100">
            <div>
              <p class="text-xs font-semibold text-slate-900">${escapeHtml(complaint.asunto)}</p>
              <p class="text-[11px] text-slate-500">${escapeHtml(complaint.cliente)} · ${escapeHtml(complaint.fincaNombre || state.fincas.find(f => f.id === complaint.fincaId)?.nombre || 'Finca')}</p>
            </div>
            <span class="text-[10px] font-bold text-slate-600">${escapeHtml(complaint.estado)}</span>
          </div>
        `).join('') : '<p class="text-xs text-slate-500">No hay quejas registradas.</p>'}
      </section>
    </div>
  `;
}

function renderQuejasView() {
  const isAdmin = state.currentRole === 'admin';
  const complaints = getVisibleRecords(state.quejas);
  return `
    <div class="space-y-5">
      <header class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 class="text-2xl font-bold text-slate-900">${isAdmin ? 'Quejas y Solicitudes' : 'Solicitudes y reportes'}</h1>
          <p class="text-xs text-slate-500 mt-1">Atiende y actualiza las solicitudes registradas en las fincas.</p>
        </div>
        ${isAdmin ? `<button onclick="window.openComplaintModal()" class="inline-flex justify-center items-center gap-2 px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white text-xs font-semibold rounded-xl whitespace-nowrap"><i data-lucide="plus" class="w-4 h-4"></i>Nueva solicitud</button>` : ''}
      </header>
      <div class="space-y-3">
        ${complaints.length ? complaints.map(complaint => `
          <article class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5">
            <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-2">
                  <h2 class="font-bold text-sm text-slate-900">${escapeHtml(complaint.asunto)}</h2>
                  <span class="rounded-full px-2 py-1 text-[10px] font-bold ${complaint.estado === 'Resuelta' ? 'bg-emerald-100 text-emerald-800' : complaint.estado === 'En revisión' ? 'bg-indigo-100 text-indigo-800' : 'bg-amber-100 text-amber-800'}">${escapeHtml(complaint.estado)}</span>
                </div>
                <p class="text-xs text-slate-600 mt-2">${escapeHtml(complaint.descripcion)}</p>
                <p class="text-[11px] text-slate-500 mt-3">${escapeHtml(complaint.cliente)} · ${escapeHtml(complaint.fincaNombre || state.fincas.find(f => f.id === complaint.fincaId)?.nombre || 'Finca')} · ${escapeHtml(complaint.fecha)}</p>
              </div>
              ${complaint.estado !== 'Resuelta' ? `
                <div class="flex gap-2 shrink-0">
                  ${complaint.estado === 'Pendiente' ? `<button onclick="window.updateComplaintStatus('${complaint.id}', 'En revisión')" class="px-3 py-2 rounded-lg bg-indigo-50 text-indigo-700 text-[11px] font-semibold">Tomar caso</button>` : ''}
                  <button onclick="window.updateComplaintStatus('${complaint.id}', 'Resuelta')" class="px-3 py-2 rounded-lg bg-emerald-50 text-emerald-700 text-[11px] font-semibold">Resolver</button>
                </div>
              ` : ''}
            </div>
          </article>
        `).join('') : `<div class="bg-white rounded-2xl border border-slate-200 p-8 text-center"><i data-lucide="inbox" class="w-8 h-8 text-slate-300 mx-auto"></i><p class="text-sm font-semibold text-slate-700 mt-3">No hay solicitudes pendientes</p><p class="text-xs text-slate-500 mt-1">Cuando se reporte una solicitud en las fincas, aparecerá aquí.</p></div>`}
      </div>
    </div>
  `;
}

// ----------------------------------------------------
// SCREEN 2: MIS FINCAS (Mockup Page 3)
// ----------------------------------------------------
function renderFincasView() {
  const isTarjetas = state.fincasViewMode === 'tarjetas';
  const baseFincas = getVisibleFincas();
  const ubicaciones = [...new Set(baseFincas.map(f => f.ubicacion).filter(Boolean))];
  const fincas = baseFincas.filter(f =>
    (!state.fincaUbicacionFilter || f.ubicacion === state.fincaUbicacionFilter) &&
    (!state.fincaEstadoFilter || f.estado === state.fincaEstadoFilter)
  );
  const hasFilter = Boolean(state.fincaUbicacionFilter || state.fincaEstadoFilter);

  return `
    <div class="space-y-5">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-bold tracking-tight text-slate-900">Mis Fincas</h1>
          <p class="text-xs text-slate-500 mt-0.5">
            Administra y consulta la información general de las fincas registradas.
          </p>
        </div>

        <button onclick="window.openNewFincaModal()" class="px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white text-xs font-semibold rounded-xl shadow-xs transition-all flex items-center gap-2 self-start sm:self-auto">
          <i data-lucide="plus" class="w-4 h-4"></i>
          <span>Registrar nueva finca</span>
        </button>
      </div>

      <!-- Filters & View Switcher Bar -->
      <div class="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div class="flex flex-wrap items-center gap-2">
          <select onchange="window.setFincaFilter('ubicacion', this.value)" aria-label="Filtrar fincas por ubicación" class="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-medium focus:outline-none">
            <option value="">Ubicación (Todas)</option>
            ${ubicaciones.map(u => `<option value="${escapeHtml(u)}" ${state.fincaUbicacionFilter === u ? 'selected' : ''}>${escapeHtml(u)}</option>`).join('')}
          </select>

          <select onchange="window.setFincaFilter('estado', this.value)" aria-label="Filtrar fincas por estado" class="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-medium focus:outline-none">
            <option value="">Estado (Todos)</option>
            <option value="Saludable" ${state.fincaEstadoFilter === 'Saludable' ? 'selected' : ''}>Saludable</option>
            <option value="Monitoreo" ${state.fincaEstadoFilter === 'Monitoreo' ? 'selected' : ''}>Monitoreo</option>
            <option value="Alerta" ${state.fincaEstadoFilter === 'Alerta' ? 'selected' : ''}>Alerta</option>
          </select>

          ${hasFilter ? `<button type="button" onclick="window.setFincaFilter('reset', '')" class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-colors">Limpiar</button>` : ''}
          <span class="text-xs font-semibold text-emerald-700 ml-1">${fincas.length} ${fincas.length === 1 ? 'finca' : 'fincas'}</span>
        </div>

        <!-- View Switcher Toggle -->
        <div class="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
          <button onclick="window.setFincasViewMode('tarjetas')" class="px-3 py-1 rounded-lg text-xs font-semibold transition-all ${isTarjetas ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-800'}">
            Tarjetas
          </button>
          <button onclick="window.setFincasViewMode('lista')" class="px-3 py-1 rounded-lg text-xs font-semibold transition-all ${!isTarjetas ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-800'}">
            Lista
          </button>
        </div>
      </div>

      <!-- Content: Grid of Farm Cards, Empty State, or Table -->
      ${fincas.length === 0 ? `
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-8 text-center space-y-4">
          <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
            <i data-lucide="home" class="w-6 h-6"></i>
          </div>
          <div class="space-y-1 max-w-md mx-auto">
            <h2 class="text-base font-bold text-slate-900">${hasFilter ? 'No hay fincas con esos filtros' : 'Aún no tienes fincas registradas'}</h2>
            <p class="text-xs text-slate-500">${hasFilter ? 'Prueba limpiando los filtros para ver todas las fincas.' : 'Registra una finca para visualizar su área, lotes y cultivos.'}</p>
          </div>
          ${hasFilter ? `<button onclick="window.setFincaFilter('reset', '')" class="inline-flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl">Limpiar filtros</button>` : `<button onclick="window.openNewFincaModal()" class="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white text-xs font-semibold rounded-xl shadow-xs transition-colors"><i data-lucide="house-plus" class="w-4 h-4"></i><span>Registrar nueva finca</span></button>`}
        </div>
      ` : isTarjetas ? `
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          ${fincas.map(f => {
            const isSelected = f.id === state.selectedFincaId;
            const statusClass = f.estado.includes('Saludable')
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : f.estado.includes('Monitoreo')
                ? 'bg-amber-50 text-amber-700 border-amber-200'
                : 'bg-rose-50 text-rose-700 border-rose-200';
            const farmCultivosCount = getRecordsForFinca(state.cultivos, f.id).length;

            return `
              <div class="bg-white rounded-2xl border ${isSelected ? 'border-emerald-600 ring-2 ring-emerald-600/20' : 'border-slate-200/80'} overflow-hidden shadow-2xs flex flex-col justify-between transition-all hover:shadow-md">
                <div class="relative h-40 bg-gradient-to-br from-[#123625] via-[#1a4a34] to-[#0d2a1c] overflow-hidden">
                  <img
                    src="${f.imagen}"
                    alt="${escapeHtml(f.nombre)}"
                    loading="lazy"
                    class="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    onerror="this.onerror=null; this.src='/images/finca_palmas.jpg';"
                  />
                  <span class="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusClass}">
                    ${escapeHtml(f.estado)}
                  </span>
                  ${isSelected ? `
                    <span class="absolute bottom-2 left-2 bg-[#1B794B] text-white text-[10px] font-bold px-2 py-0.5 rounded-lg shadow-sm">
                      Finca Activa
                    </span>
                  ` : ''}
                </div>

                <div class="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 class="font-bold text-slate-900 text-sm">${escapeHtml(f.nombre)}</h3>
                    <p class="text-xs text-slate-500 mt-0.5">${escapeHtml(f.ubicacion)}</p>
                    <p class="text-xs font-medium text-slate-700 mt-2">Área: <strong>${f.areaTotal} hectáreas</strong></p>
                    <p class="text-[11px] text-slate-500 mt-0.5">${farmCultivosCount} ${farmCultivosCount === 1 ? 'cultivo activo' : 'cultivos activos'}</p>
                    <p class="text-[11px] text-slate-500 mt-1">Producto principal: <strong class="text-slate-700">${escapeHtml(getFarmMainProduct(f) || 'No indicado')}</strong></p>
                  </div>

                  <div class="flex items-center justify-between pt-2 border-t border-slate-100">
                    <button onclick="window.handleFincaChange('${f.id}')" class="text-xs font-semibold text-emerald-700 hover:text-emerald-800 transition-colors">
                      ${isSelected ? 'Seleccionada' : 'Seleccionar finca'}
                    </button>
                    <button onclick="window.openFincaDetailModal('${f.id}')" class="p-2 text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer" title="Ver información de ${escapeHtml(f.nombre)}" aria-label="Ver detalles de ${escapeHtml(f.nombre)}">
                      <i data-lucide="eye" class="w-4 h-4"></i>
                    </button>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      ` : `
        <div class="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-2xs">
        <div class="overflow-x-auto">
        <table class="w-full min-w-[760px] text-left text-xs">
            <thead class="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th class="p-3.5">Finca</th>
                <th class="p-3.5">Ubicación</th>
                <th class="p-3.5">Área Total</th>
                <th class="p-3.5">Cultivos</th>
                <th class="p-3.5">Producto principal</th>
                <th class="p-3.5">Estado</th>
                <th class="p-3.5 text-right">Acción</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${fincas.map(f => `
                <tr class="hover:bg-slate-50/80 transition-colors">
                  <td class="p-3.5 font-bold text-slate-900">${escapeHtml(f.nombre)}</td>
                  <td class="p-3.5 text-slate-600">${escapeHtml(f.ubicacion)}</td>
                  <td class="p-3.5 font-mono tabular-nums">${f.areaTotal} Ha</td>
                  <td class="p-3.5 font-mono tabular-nums">${getRecordsForFinca(state.cultivos, f.id).length}</td>
                  <td class="p-3.5 text-slate-600">${escapeHtml(getFarmMainProduct(f) || 'No indicado')}</td>
                  <td class="p-3.5">
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${f.estado.includes('Saludable') ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}">
                      ${escapeHtml(f.estado)}
                    </span>
                  </td>
                  <td class="p-3.5 text-right space-x-1">
                    <button onclick="window.openFincaDetailModal('${f.id}')" class="p-2 text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors" title="Ver detalles" aria-label="Ver detalles de ${escapeHtml(f.nombre)}">
                      <i data-lucide="eye" class="w-4 h-4"></i>
                    </button>
                    <button onclick="window.handleFincaChange('${f.id}')" class="p-2 ${f.id === state.selectedFincaId ? 'text-emerald-700 bg-emerald-50' : 'text-slate-600 bg-slate-100 hover:bg-slate-200'} rounded-lg transition-colors" title="${f.id === state.selectedFincaId ? 'Finca activa' : 'Seleccionar finca'}" aria-label="${f.id === state.selectedFincaId ? 'Finca activa' : `Seleccionar ${escapeHtml(f.nombre)}`}">
                      <i data-lucide="${f.id === state.selectedFincaId ? 'check' : 'check-circle'}" class="w-4 h-4"></i>
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          </div>
        </div>
      `}

    </div>
  `;
}

// ----------------------------------------------------
// SCREEN 3: TERRENOS Y LOTES (Mockup Page 4)
// ----------------------------------------------------
function renderTerrenosView() {
  const visibleFincas = getVisibleFincas();
  const currentFinca = state.activeFinca || visibleFincas[0] || null;
  if (!currentFinca) {
    return `
      <div class="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-8 text-center space-y-4">
        <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
          <i data-lucide="map" class="w-6 h-6"></i>
        </div>
        <div class="space-y-1 max-w-md mx-auto">
          <h1 class="text-lg font-bold text-slate-900">Agrega una finca para ver tus lotes</h1>
          <p class="text-xs text-slate-500">Cuando registres una finca, podrás visualizar su mapa y la información de cada lote.</p>
        </div>
        <button onclick="window.openNewFincaModal()" class="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white text-xs font-semibold rounded-xl shadow-xs transition-colors">
          <i data-lucide="house-plus" class="w-4 h-4"></i>
          <span>Registrar nueva finca</span>
        </button>
      </div>
    `;
  }
  const fincaLotes = state.getLotesForFinca(currentFinca.id);
  const visibleLotes = fincaLotes.filter(l =>
    (!state.loteEstadoFilter ||
      (state.loteEstadoFilter === 'critico' ? l.estado.includes('Alerta') || l.estado === 'Crítico' : l.estado === state.loteEstadoFilter)) &&
    (!state.loteCultivoFilter || l.cultivoNombre === state.loteCultivoFilter)
  );

  let selectedLote = visibleLotes.find(l => l.id === state.selectedLoteId);
  if (!selectedLote) {
    selectedLote = visibleLotes[0] || null;
    if (selectedLote) {
      state.selectedLoteId = selectedLote.id;
    }
  }

  const lotCrops = Array.from(new Set(fincaLotes.map(l => l.cultivoNombre))).filter(Boolean);
  const fincaCultivos = getRecordsForFinca(state.cultivos, currentFinca.id);
  const relatedCultivo = selectedLote
    ? (fincaCultivos.find(c => c.loteId === selectedLote.id) || fincaCultivos[0])
    : fincaCultivos[0];

  return `
    <div class="space-y-5">
      <!-- Header with Active Farm details -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h1 class="text-2xl font-bold tracking-tight text-slate-900">Terrenos y Lotes</h1>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
              ${escapeHtml(currentFinca.nombre)}
            </span>
          </div>
          <p class="text-xs text-slate-500 mt-0.5">
            Visualiza y administra la delimitación satelital de lotes para <strong class="text-slate-700">${escapeHtml(currentFinca.nombre)}</strong> (${escapeHtml(currentFinca.ubicacion)} · ${currentFinca.areaTotal} Ha · ${fincaLotes.length} lotes).
          </p>
        </div>

        <button onclick="window.openNewLoteModal('${currentFinca.id}')" class="px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white text-xs font-semibold rounded-xl shadow-xs transition-all flex items-center gap-2 self-start sm:self-auto">
          <i data-lucide="plus" class="w-4 h-4"></i>
          <span>Registrar nuevo lote</span>
        </button>
      </div>

      <!-- Filters & View Switcher Bar -->
      <div class="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div class="flex flex-wrap items-center gap-2">
          ${visibleFincas.length > 1 ? `
            <select onchange="window.handleFincaChange(this.value)" aria-label="Cambiar finca en mapa" class="px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 font-semibold focus:outline-none">
              ${visibleFincas.map(f => `<option value="${f.id}" ${f.id === currentFinca.id ? 'selected' : ''}>${escapeHtml(f.nombre)}</option>`).join('')}
            </select>
          ` : ''}

          <!-- Dynamic Lot Selector -->
          <select onchange="if(this.value) window.selectLote(this.value)" class="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-medium focus:outline-none">
            <option value="">Lotes (${fincaLotes.length} en ${escapeHtml(currentFinca.nombre)})</option>
            ${fincaLotes.map(l => `
              <option value="${l.id}" ${l.id === selectedLote?.id ? 'selected' : ''}>
                ${escapeHtml(l.identificador)} · ${escapeHtml(l.cultivoNombre)}
              </option>
            `).join('')}
          </select>

          <!-- Status Filter -->
          <select id="lote-estado-filter" onchange="window.setLoteFilters(this.value, document.getElementById('lote-cultivo-filter').value)" class="w-full sm:w-auto px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-medium focus:outline-none">
            <option value="" ${!state.loteEstadoFilter ? 'selected' : ''}>Estado (Todos)</option>
            <option value="Saludable" ${state.loteEstadoFilter === 'Saludable' ? 'selected' : ''}>Saludable</option>
            <option value="Advertencia" ${state.loteEstadoFilter === 'Advertencia' ? 'selected' : ''}>Advertencia</option>
            <option value="critico" ${state.loteEstadoFilter === 'critico' ? 'selected' : ''}>Crítico / Alerta</option>
          </select>

          <!-- Dynamic Crop Filter -->
          <select id="lote-cultivo-filter" onchange="window.setLoteFilters(document.getElementById('lote-estado-filter').value, this.value)" class="w-full sm:w-auto px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-medium focus:outline-none">
            <option value="" ${!state.loteCultivoFilter ? 'selected' : ''}>Cultivo (Todos)</option>
            ${lotCrops.map(crop => `
              <option value="${escapeHtml(crop)}" ${state.loteCultivoFilter === crop ? 'selected' : ''}>${escapeHtml(crop)}</option>
            `).join('')}
          </select>
        </div>

        <div class="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
          <button onclick="window.setLotesViewMode('mapa')" class="px-3 py-1 rounded-lg text-xs font-semibold ${state.lotesViewMode === 'mapa' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'}">
            Mapa
          </button>
          <button onclick="window.setLotesViewMode('lista')" class="px-3 py-1 rounded-lg text-xs font-semibold ${state.lotesViewMode === 'lista' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'}">
            Lista
          </button>
        </div>
      </div>

      ${visibleLotes.length === 0 ? '<p class="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800" role="status">No se encontraron lotes con los filtros seleccionados.</p>' : ''}

      ${state.lotesViewMode === 'lista' ? `
        <!-- Lots Table View -->
        <div class="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-2xs">
          <div class="overflow-x-auto">
          <table class="w-full min-w-[760px] text-left text-xs">
            <thead class="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th class="p-3.5">Lote / Parcela</th>
                <th class="p-3.5">Cultivo Sembrado</th>
                <th class="p-3.5">Área (Ha)</th>
                <th class="p-3.5">Humedad Suelo</th>
                <th class="p-3.5">Tipo de Suelo</th>
                <th class="p-3.5">Estado</th>
                <th class="p-3.5 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${visibleLotes.map(l => {
                const isSel = l.id === selectedLote?.id;
                return `
                  <tr class="hover:bg-slate-50/80 transition-colors ${isSel ? 'bg-emerald-50/40' : ''}">
                    <td class="p-3.5">
                      <div class="font-bold text-slate-900">${escapeHtml(l.identificador)}</div>
                      <div class="text-[10px] text-slate-400">Actualizado: ${escapeHtml(l.ultimaActualizacion)}</div>
                    </td>
                    <td class="p-3.5 font-medium text-slate-700">${escapeHtml(l.cultivoNombre)}</td>
                    <td class="p-3.5 font-mono tabular-nums">${l.area} Ha</td>
                    <td class="p-3.5">
                      <span class="font-mono font-bold tabular-nums ${l.humedadSuelo < 40 ? 'text-amber-600' : 'text-emerald-600'}">
                        ${l.humedadSuelo}%
                      </span>
                    </td>
                    <td class="p-3.5 text-slate-600">${escapeHtml(l.tipoSuelo)}</td>
                    <td class="p-3.5">
                      <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        l.estado === 'Saludable'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : l.estado.includes('Alerta') || l.estado === 'Crítico'
                            ? 'bg-rose-50 text-rose-700 border border-rose-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }">
                        ${escapeHtml(l.estado)}
                      </span>
                    </td>
                    <td class="p-3.5 text-right space-x-1">
                      <button onclick="window.selectLote('${l.id}'); window.setLotesViewMode('mapa');" class="p-2 text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors" title="Ver en mapa" aria-label="Ver ${escapeHtml(l.identificador)} en el mapa">
                        <i data-lucide="map" class="w-4 h-4"></i>
                      </button>
                      <button onclick="window.openProgramarRiegoModal('${escapeHtml(l.identificador)}', '${currentFinca.id}')" class="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors" title="Programar riego" aria-label="Programar riego para ${escapeHtml(l.identificador)}">
                        <i data-lucide="droplets" class="w-4 h-4"></i>
                      </button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
          </div>
        </div>
      ` : `
        <!-- Main Layout: Map Canvas (Left) + Selected Lot Drawer (Right) -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div class="lg:col-span-2 bg-[#0D2E20] rounded-2xl overflow-hidden relative shadow-md min-h-[460px] flex flex-col justify-between border border-[#184832]">
            <div class="absolute inset-0 bg-gradient-to-br from-[#0e2c1c] via-[#143e29] to-[#0a1e14]">
              <img
                src="${currentFinca.imagen || '/images/finca_aerial_map.jpg'}"
                alt="Mapa satelital de lotes de ${escapeHtml(currentFinca.nombre)}"
                class="w-full h-full object-cover opacity-85 transition-opacity duration-300"
                onerror="this.onerror=null; this.src='/images/finca_aerial_map.jpg';"
              />
            </div>

            <div class="relative z-20 p-4 flex items-center justify-between pointer-events-none">
              <div class="bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/20 text-white flex items-center gap-2 text-xs shadow-md">
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span class="font-bold">${escapeHtml(currentFinca.nombre)}</span>
                <span class="text-white/60">·</span>
                <span class="text-white/80">${visibleLotes.length} lotes mapeados</span>
              </div>
            </div>

            <svg class="absolute inset-0 w-full h-full cursor-pointer z-10" viewBox="0 0 800 500" preserveAspectRatio="none">
              ${visibleLotes.map(lote => {
                const isSel = lote.id === selectedLote?.id;
                let strokeColor = '#16a34a';
                let fillColor = 'rgba(34, 197, 94, 0.45)';

                if (lote.estado === 'Advertencia' || lote.estado === 'Monitoreo') {
                  strokeColor = '#ca8a04';
                  fillColor = 'rgba(234, 179, 8, 0.55)';
                } else if (lote.estado.includes('Alerta') || lote.estado === 'Crítico') {
                  strokeColor = '#e11d48';
                  fillColor = 'rgba(244, 63, 94, 0.55)';
                }

                if (isSel) {
                  strokeColor = '#ffffff';
                }

                return `
                  <polygon
                    points="${lote.polygon || '150,200 350,180 390,280 190,300'}"
                    fill="${fillColor}"
                    stroke="${strokeColor}"
                    stroke-width="${isSel ? '4' : '2'}"
                    onclick="window.selectLote('${lote.id}')"
                    class="hover:opacity-95 transition-all"
                  >
                    <title>${escapeHtml(lote.identificador)} - ${escapeHtml(lote.cultivoNombre)} (${escapeHtml(lote.estado)})</title>
                  </polygon>
                `;
              }).join('')}
            </svg>

            <div class="relative z-20 p-4 flex flex-col justify-between h-full pointer-events-none">
              <div class="space-y-2 pointer-events-auto">
                ${visibleLotes.map(lote => {
                  const isSel = lote.id === selectedLote?.id;
                  let borderClass = 'border-emerald-300';
                  let dotColor = 'bg-emerald-500';

                  if (lote.estado === 'Advertencia' || lote.estado === 'Monitoreo') {
                    borderClass = 'border-amber-400';
                    dotColor = 'bg-amber-500';
                  } else if (lote.estado.includes('Alerta') || lote.estado === 'Crítico') {
                    borderClass = 'border-rose-400';
                    dotColor = 'bg-rose-500';
                  }

                  return `
                    <div
                      onclick="window.selectLote('${lote.id}')"
                      class="absolute ${lote.labelPos || 'top-[40%] left-[40%]'} -translate-x-1/2 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl border ${borderClass} shadow-md text-xs cursor-pointer hover:scale-105 transition-all ${
                        isSel ? 'ring-2 ring-emerald-500 scale-105 shadow-lg' : ''
                      }"
                    >
                      <span class="font-bold text-slate-900 block leading-tight flex items-center gap-1.5">
                        <span class="w-2 h-2 rounded-full ${dotColor}"></span>
                        ${escapeHtml(lote.identificador)}
                      </span>
                      <span class="text-[10px] text-slate-600 block mt-0.5">
                        ${escapeHtml(lote.cultivoNombre)} · ${lote.area} ha · ${escapeHtml(lote.estado)} · Humedad ${lote.humedadSuelo}%
                      </span>
                    </div>
                  `;
                }).join('')}
              </div>

              <div class="mt-auto bg-slate-900/85 backdrop-blur-md p-3 rounded-xl border border-slate-700/80 w-max text-xs space-y-1.5 pointer-events-auto">
                <div class="flex items-center gap-2">
                  <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span class="text-slate-200 text-[11px]">Saludable</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                  <span class="text-slate-200 text-[11px]">Advertencia / Monitoreo</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                  <span class="text-slate-200 text-[11px]">Crítico / Alerta</span>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs space-y-5 flex flex-col justify-between">
            <div class="space-y-4">
              <div class="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Detalle del Lote</span>
                  <h3 class="text-xl font-bold text-slate-900">${selectedLote ? escapeHtml(selectedLote.identificador) : 'Sin lote'}</h3>
                </div>
                ${selectedLote ? `
                  <span class="text-xs font-bold px-2.5 py-1 rounded-full ${
                    selectedLote.estado === 'Saludable'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : selectedLote.estado.includes('Alerta') || selectedLote.estado === 'Crítico'
                        ? 'bg-rose-50 text-rose-700 border border-rose-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                  }">
                    ${escapeHtml(selectedLote.estado)}
                  </span>
                ` : ''}
              </div>

              ${selectedLote ? `
                <div class="space-y-2.5 text-xs">
                  <div class="flex justify-between py-1.5 border-b border-slate-100">
                    <span class="text-slate-500">Finca:</span>
                    <span class="font-bold text-slate-900">${escapeHtml(currentFinca.nombre)}</span>
                  </div>

                  <div class="flex justify-between py-1.5 border-b border-slate-100">
                    <span class="text-slate-500">Cultivo:</span>
                    <span class="font-bold text-slate-900">${escapeHtml(selectedLote.cultivoNombre)}</span>
                  </div>

                  <div class="flex justify-between py-1.5 border-b border-slate-100">
                    <span class="text-slate-500">Área:</span>
                    <span class="font-bold text-slate-900 font-mono">${selectedLote.area} hectáreas</span>
                  </div>

                  <div class="flex justify-between py-1.5 border-b border-slate-100">
                    <span class="text-slate-500">Estado:</span>
                    <span class="font-bold ${
                      selectedLote.estado === 'Saludable'
                        ? 'text-emerald-700'
                        : selectedLote.estado.includes('Alerta') || selectedLote.estado === 'Crítico'
                          ? 'text-rose-700'
                          : 'text-amber-700'
                    }">${escapeHtml(selectedLote.estado)}</span>
                  </div>

                  <div class="flex justify-between py-1.5 border-b border-slate-100">
                    <span class="text-slate-500">Humedad del suelo:</span>
                    <span class="font-bold font-mono ${selectedLote.humedadSuelo < 40 ? 'text-amber-600' : 'text-emerald-600'}">${selectedLote.humedadSuelo}%</span>
                  </div>

                  <div class="flex justify-between py-1.5 border-b border-slate-100">
                    <span class="text-slate-500">Tipo de suelo:</span>
                    <span class="font-bold text-slate-900">${escapeHtml(selectedLote.tipoSuelo)}</span>
                  </div>

                  <div class="flex justify-between py-1.5 text-slate-400 text-[11px]">
                    <span>Última actualización:</span>
                    <span>${escapeHtml(selectedLote.ultimaActualizacion)}</span>
                  </div>

                  ${selectedLote.notas ? `
                    <div class="p-2.5 bg-slate-50 rounded-xl border border-slate-200/70 text-[11px] text-slate-600">
                      <strong>Observaciones:</strong> ${escapeHtml(selectedLote.notas)}
                    </div>
                  ` : ''}
                </div>
              ` : `
                <p class="text-xs text-slate-500 py-4">Selecciona un lote en el mapa satelital para ver sus métricas detalladas.</p>
              `}
            </div>

            <div class="space-y-2 pt-4 border-t border-slate-100">
              ${relatedCultivo ? `<button onclick="window.switchView('ficha_cultivo', '${relatedCultivo.id}')" class="w-full py-2.5 bg-[#1B794B] hover:bg-[#166534] text-white font-semibold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5">
                <i data-lucide="eye" class="w-4 h-4"></i>
                <span>Ver en detalle</span>
              </button>` : ''}

              ${selectedLote ? `<button onclick="window.openProgramarRiegoModal('${escapeHtml(selectedLote.identificador)}', '${currentFinca.id}')" class="w-full py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold text-xs rounded-xl border border-slate-200 transition-all flex items-center justify-center gap-1.5">
                <i data-lucide="droplets" class="w-4 h-4 text-emerald-600"></i>
                <span>Programar riego</span>
              </button>` : ''}
            </div>
          </div>
        </div>
      `}
    </div>
  `;
}

// ----------------------------------------------------
// SCREEN 4: CULTIVOS (Mockup Page 5)
// ----------------------------------------------------
function renderCultivosView() {
  const baseCultivos = getVisibleRecords(state.cultivos);
  const availableLotes = getFilterableLotesForTechnician();
  const cropNames = [...new Set(baseCultivos.map(c => c.nombre).filter(Boolean))];
  const cropTypes = [...new Set(baseCultivos.map(c => c.tipoCultivo).filter(Boolean))];
  const cropStages = [...new Set(baseCultivos.map(c => c.etapaCrecimiento).filter(Boolean))];

  const cultivos = baseCultivos.filter(c =>
    (!state.cultivoNameFilter || c.nombre === state.cultivoNameFilter) &&
    (!state.cultivoLoteFilter || doesRecordMatchLote(c, state.cultivoLoteFilter)) &&
    (!state.cultivoTipoFilter || c.tipoCultivo === state.cultivoTipoFilter) &&
    (!state.cultivoEtapaFilter || c.etapaCrecimiento === state.cultivoEtapaFilter)
  );
  const hasActiveFilter = Boolean(state.cultivoNameFilter || state.cultivoLoteFilter || state.cultivoTipoFilter || state.cultivoEtapaFilter);

  return `
    <div class="space-y-5">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-bold tracking-tight text-slate-900">Cultivos</h1>
          <p class="text-xs text-slate-500 mt-0.5">
            Administra y supervisa el estado de los cultivos.
          </p>
        </div>

        <button onclick="window.openNewCultivoModal()" class="px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white text-xs font-semibold rounded-xl shadow-xs transition-all flex items-center gap-2 self-start sm:self-auto">
          <i data-lucide="plus" class="w-4 h-4"></i>
          <span>Registrar cultivo</span>
        </button>
      </div>

      <!-- Filters Toolbar -->
      <div class="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div class="flex flex-wrap items-center gap-2">
          <select onchange="window.setCultivoFilter('nombre', this.value)" aria-label="Filtrar por cultivo" class="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-medium focus:outline-none">
            <option value="">Cultivo (Todos)</option>
            ${cropNames.map(name => `<option value="${escapeHtml(name)}" ${state.cultivoNameFilter === name ? 'selected' : ''}>${escapeHtml(name)}</option>`).join('')}
          </select>

          <select onchange="window.setCultivoFilter('lote', this.value)" aria-label="Filtrar por lote" class="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-medium focus:outline-none">
            <option value="">Lote (Todos)</option>
            ${availableLotes.map(l => {
              const fincaTag = state.selectedFincaId === 'all' ? ` (${getFincaNombreForLote(l)})` : '';
              return `<option value="${l.id}" ${state.cultivoLoteFilter === l.id ? 'selected' : ''}>${escapeHtml(l.identificador + fincaTag)}</option>`;
            }).join('')}
          </select>

          <select onchange="window.setCultivoFilter('tipo', this.value)" aria-label="Filtrar por tipo de cultivo" class="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-medium focus:outline-none hidden md:inline-block">
            <option value="">Tipos de cultivo (Todos)</option>
            ${cropTypes.map(tipo => `<option value="${escapeHtml(tipo)}" ${state.cultivoTipoFilter === tipo ? 'selected' : ''}>${escapeHtml(tipo)}</option>`).join('')}
          </select>

          <select onchange="window.setCultivoFilter('etapa', this.value)" aria-label="Filtrar por etapa" class="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-medium focus:outline-none hidden md:inline-block">
            <option value="">Etapa (Todas)</option>
            ${cropStages.map(etapa => `<option value="${escapeHtml(etapa)}" ${state.cultivoEtapaFilter === etapa ? 'selected' : ''}>${escapeHtml(etapa)}</option>`).join('')}
          </select>

          ${hasActiveFilter ? `<button type="button" onclick="window.setCultivoFilter('reset', '')" class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-colors">Limpiar</button>` : ''}
        </div>
      </div>

      <!-- Main Layout: Table (Left) + Comparative Bar Graphic (Right - Page 5) -->
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <!-- Cultivos Table (Page 5) -->
        <div class="lg:col-span-3 bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50/80 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th class="p-3.5">Cultivo</th>
                  <th class="p-3.5">Tipo</th>
                  <th class="p-3.5">Finca</th>
                  <th class="p-3.5">Lote</th>
                  <th class="p-3.5">Fecha Siembra</th>
                  <th class="p-3.5">Estado</th>
                  <th class="p-3.5">Cosecha Est.</th>
                  <th class="p-3.5 text-right">Acción</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${cultivos.length ? cultivos.map(c => {
                  const estadoBadge = c.estado === 'Saludable'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : c.estado === 'Advertencia'
                      ? 'bg-amber-50 text-amber-700 border-amber-200'
                      : 'bg-rose-50 text-rose-700 border-rose-200';
                  const lote = state.lotes.find(item => item.id === c.loteId);
                  const fincaNombre = getFincaNombreForLote(lote) || c.fincaNombre;

                  return `
                    <tr class="hover:bg-slate-50/70 transition-colors">
                      <td class="p-3.5 font-bold text-slate-900">
                        <button onclick="window.switchView('ficha_cultivo', '${c.id}')" class="hover:text-emerald-700 hover:underline text-left">
                          ${c.nombre}
                        </button>
                        <span class="block text-[10px] text-slate-400 font-normal">${c.variedad}</span>
                      </td>
                      <td class="p-3.5 text-slate-600">${c.tipoCultivo}</td>
                      <td class="p-3.5 text-slate-600">${fincaNombre}</td>
                      <td class="p-3.5 font-mono text-slate-700">${c.loteNombre}</td>
                      <td class="p-3.5 font-mono text-slate-500">${c.fechaSiembra}</td>
                      <td class="p-3.5">
                        <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${estadoBadge}">
                          ${c.estado}
                        </span>
                      </td>
                      <td class="p-3.5 font-mono text-slate-600">${c.fechaCosechaEstimada}</td>
                      <td class="p-3.5 text-right">
                        <div class="flex items-center justify-end gap-1.5">
                          <button onclick="window.switchView('ficha_cultivo', '${c.id}')" class="p-1 text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors" title="Ver ficha de cultivo" aria-label="Ver ficha de ${escapeHtml(c.nombre)}">
                            <i data-lucide="eye" class="w-4 h-4"></i>
                          </button>
                          <button onclick="window.editCultivoModal('${c.id}')" class="p-1 text-slate-400 hover:text-indigo-600 rounded-lg" title="Editar Cultivo (RF-019)">
                            <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('') : '<tr><td colspan="8" class="p-5 text-center text-slate-500">No hay cultivos registrados para esta finca.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Comparative Chart Widget (Right side of Page 5) -->
        <div class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs space-y-4">
          <div class="border-b border-slate-100 pb-2">
            <h4 class="font-bold text-slate-900 text-xs">Comparativa de Cultivos</h4>
            <p class="text-[11px] text-slate-400 mt-0.5">Vigor y distribución por lote</p>
          </div>

          <div class="space-y-3 pt-1">
            ${cultivos.length ? cultivos.slice(0, 5).map(cultivo => {
              const lote = state.lotes.find(item => item.id === cultivo.loteId);
              const humedad = Number(cultivo.humedad ?? lote?.humedadSuelo ?? 0);
              const color = humedad < 40 ? 'bg-amber-400' : 'bg-emerald-500';
              return `
                <div>
                  <div class="flex justify-between text-xs mb-1">
                    <span class="font-semibold text-slate-700">${cultivo.nombre} (${cultivo.loteNombre})</span>
                    <span class="text-slate-600 font-bold font-mono">${humedad}% Hum</span>
                  </div>
                  <div class="w-full bg-slate-100 rounded-full h-2">
                    <div class="${color} h-2 rounded-full" style="width: ${Math.max(0, Math.min(100, humedad))}%"></div>
                  </div>
                </div>
              `;
            }).join('') : '<p class="text-xs text-slate-500">No hay cultivos registrados para esta finca.</p>'}
          </div>
        </div>
      </div>
    </div>
  `;
}

// ----------------------------------------------------
// SCREEN 5: FICHA DE CULTIVO (Mockup Page 6)
// ----------------------------------------------------
function renderFichaCultivoView() {
  const cultivos = getVisibleRecords(state.cultivos);
  const c = cultivos.find(item => item.id === state.selectedCultivoId) || cultivos[0];
  if (!c) {
    return '<div class="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">No hay cultivos registrados para esta finca.</div>';
  }
  const cultivoLote = state.lotes.find(item => item.id === c.loteId);
  const fincaObj = state.fincas.find(f => f.id === (cultivoLote?.terrenoId || c.terrenoId));
  const fincaNombre = getFincaNombreForLote(cultivoLote) || c.fincaNombre;
  const isTecnico = state.currentRole === 'tecnico';
  const canManageDevices = state.currentRole === 'admin' || state.currentRole === 'tecnico';
  const actividades = getVisibleRecords(state.actividades).filter(item =>
    item.cultivoId === c.id || item.loteId === c.loteId || item.loteId === c.loteNombre
  );
  const alertas = getVisibleRecords(state.alertas).filter(alerta => {
    const referenciaLote = alerta.loteId || alerta.lote;
    return referenciaLote === c.loteId ||
      referenciaLote === c.loteNombre ||
      String(referenciaLote || '').startsWith(`${c.loteNombre} (`);
  });
  const cultivoSensors = state.sensores.filter(s =>
    s.cultivoId === c.id || (!s.cultivoId && s.loteId === c.loteId)
  );
  const lotRefPolygon = cultivoLote?.polygon
    ? `<polygon points="${escapeHtml(cultivoLote.polygon)}" fill="rgba(27, 121, 75, 0.16)" stroke="rgba(167, 243, 208, 0.45)" stroke-width="1.5" stroke-dasharray="5,5" />`
    : '';

  return `
    <div class="space-y-6">
      <!-- Title & Actions Bar (Page 6) -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs">
        <div class="space-y-1">
          <div class="flex flex-wrap items-center gap-3">
            <h1 class="text-2xl font-extrabold text-slate-900 tracking-tight">${escapeHtml(c.nombre)}</h1>
            <span class="text-xs font-bold px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 flex items-center gap-1.5">
              <i data-lucide="alert-triangle" class="w-3.5 h-3.5"></i>
              Estado actual: ${escapeHtml(c.estado)}
            </span>
          </div>
          <p class="text-xs text-slate-500">
            ${escapeHtml(fincaNombre)} · ${escapeHtml(c.loteNombre)} · Variedad: <strong>${escapeHtml(c.variedad)}</strong>
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <button onclick="window.switchView('cultivos')" class="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap">
            <i data-lucide="arrow-left" class="w-4 h-4"></i>
            <span>Volver a lista</span>
          </button>

          <button onclick="window.editCultivoModal('${c.id}')" class="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap">
            <i data-lucide="edit-3" class="w-4 h-4"></i>
            <span>Editar</span>
          </button>

          ${canManageDevices ? `<button type="button" onclick="window.openSensorModal('', '${c.id}')" class="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 whitespace-nowrap">
            <i data-lucide="pencil" class="w-4 h-4"></i>
            <span>Agregar dispositivo</span>
          </button>` : ''}

          ${!isTecnico ? `<button onclick="window.openNewActividadModal('${c.id}')" class="px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white font-semibold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 whitespace-nowrap">
            <i data-lucide="plus" class="w-4 h-4"></i>
            <span>Registrar actividad</span>
          </button>` : ''}
        </div>
      </div>

      <!-- 4 Metric Chips (Page 6) -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
          <p class="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">Fecha de siembra</p>
          <p class="text-base font-bold text-slate-900 font-mono tabular-nums mt-1">${escapeHtml(c.fechaSiembra)}</p>
        </div>

        <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
          <p class="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">Área cultivada</p>
          <p class="text-base font-bold text-slate-900 font-mono tabular-nums mt-1">${c.areaSembrada} hectáreas</p>
        </div>

        <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
          <p class="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">Etapa de crecimiento</p>
          <p class="text-base font-bold text-slate-900 font-mono tabular-nums mt-1">plantas: ${c.densidadPlantas.toLocaleString()}</p>
        </div>

        <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
          <p class="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">Etapa estimada / Cosecha</p>
          <p class="text-base font-bold text-emerald-700 font-mono tabular-nums mt-1">${escapeHtml(c.etapaCrecimiento)} (${escapeHtml(c.fechaCosechaEstimada)})</p>
        </div>
      </div>

      <!-- Section: Dispositivos y Ubicación en el Cultivo -->
      <section class="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-2xs space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2 class="font-bold text-slate-900 text-sm">Mapa de Dispositivos en el Cultivo</h2>
            <p class="text-xs text-slate-500 mt-0.5">Visualiza el punto exacto y la zona de cobertura trazada con lápiz para cada dispositivo en ${escapeHtml(c.nombre)}.</p>
          </div>
          ${canManageDevices ? `
            <button type="button" onclick="window.openSensorModal('', '${c.id}')" class="px-3.5 py-2 bg-[#1B794B] hover:bg-[#166534] text-white font-semibold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap">
              <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
              <span>Ubicar dispositivo con lápiz</span>
            </button>
          ` : ''}
        </div>

        ${cultivoSensors.length ? `
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div class="lg:col-span-7 bg-[#0D2E20] rounded-2xl overflow-hidden relative border border-[#184832] aspect-[16/10] min-h-[260px]">
              <img
                src="${escapeHtml(fincaObj?.imagen || '/images/finca_aerial_map.jpg')}"
                alt="Plano aéreo de dispositivos en ${escapeHtml(c.nombre)}"
                class="w-full h-full object-cover opacity-65"
                onerror="this.onerror=null; this.src='/images/finca_aerial_map.jpg';"
              />
              <svg class="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 800 500" preserveAspectRatio="none">
                ${lotRefPolygon}
              </svg>
              <svg class="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                ${[20, 40, 60, 80].map(pos => `
                  <line x1="${pos}" y1="0" x2="${pos}" y2="100" stroke="rgba(255,255,255,0.08)" stroke-width="0.25" />
                  <line x1="0" y1="${pos}" x2="100" y2="${pos}" stroke="rgba(255,255,255,0.08)" stroke-width="0.25" />
                `).join('')}
                ${cultivoSensors.map((sensor, idx) => {
                  const zonePts = Array.isArray(sensor.zonaPuntos) ? sensor.zonaPuntos : [];
                  const zoneStr = zonePts.map(pt => `${pt.x},${pt.y}`).join(' ');
                  const pin = sensor.ubicacionPin || { x: 50, y: 50 };
                  const isWarn = sensor.estado === 'Advertencia' || sensor.estado === 'Crítico';
                  const strokeCol = isWarn ? '#f59e0b' : '#34d399';
                  const fillCol = isWarn ? 'rgba(245, 158, 11, 0.24)' : 'rgba(52, 211, 153, 0.22)';
                  return `
                    <g class="cursor-pointer" onclick="window.openSensorModal('${sensor.id}', '${c.id}')">
                      ${zonePts.length >= 3 ? `
                        <polygon points="${zoneStr}" fill="${fillCol}" stroke="${strokeCol}" stroke-width="0.6" stroke-linejoin="round" />
                      ` : ''}
                      <circle cx="${pin.x}" cy="${pin.y}" r="3.2" fill="${fillCol}" stroke="${strokeCol}" stroke-width="0.45" />
                      <circle cx="${pin.x}" cy="${pin.y}" r="1.6" fill="${strokeCol}" stroke="#ffffff" stroke-width="0.45" />
                      <text x="${Math.min(pin.x + 2.5, 86)}" y="${Math.max(pin.y - 2, 6)}" fill="#ffffff" font-size="3.4" font-weight="700" font-family="JetBrains Mono, monospace">
                        ${escapeHtml(sensor.codigo || `S-${idx + 1}`)}
                      </text>
                    </g>
                  `;
                }).join('')}
              </svg>
              <div class="absolute bottom-3 left-3 bg-slate-950/85 backdrop-blur-xs px-3 py-1.5 rounded-xl border border-white/15 text-[11px] text-slate-200 pointer-events-none">
                ${escapeHtml(c.loteNombre)} · ${cultivoSensors.length} ${cultivoSensors.length === 1 ? 'dispositivo ubicado' : 'dispositivos ubicados'}
              </div>
            </div>

            <div class="lg:col-span-5 space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
              ${cultivoSensors.map(sensor => {
                const pin = sensor.ubicacionPin || { x: 50, y: 50 };
                const hasZone = Array.isArray(sensor.zonaPuntos) && sensor.zonaPuntos.length >= 3;
                const isNominal = sensor.estado === 'Saludable' || sensor.estado === 'Normal';
                return `
                  <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
                    <div class="flex items-start justify-between gap-2">
                      <div class="min-w-0">
                        <div class="flex items-center gap-2 text-xs">
                          <span class="font-mono font-bold text-slate-900">${escapeHtml(sensor.codigo)}</span>
                          <span class="text-slate-400">·</span>
                          <span class="font-semibold ${isNominal ? 'text-emerald-700' : 'text-amber-700'}">${escapeHtml(sensor.estado)}</span>
                        </div>
                        <p class="text-xs font-semibold text-slate-800 mt-0.5">${escapeHtml(sensor.tipo)}</p>
                      </div>
                      <span class="font-mono tabular-nums text-xs font-bold text-slate-900">${escapeHtml(sensor.valor)}</span>
                    </div>
                    <p class="text-[11px] text-slate-500">
                      ${escapeHtml(sensor.notaUbicacion || 'Sin referencia escrita')} · <span class="font-mono tabular-nums">Pin (${pin.x}%, ${pin.y}%)</span>${hasZone ? ` · Zona trazada (${sensor.zonaPuntos.length} pts)` : ''}
                    </p>
                    ${canManageDevices ? `
                      <div class="flex items-center justify-end gap-2 pt-1.5 border-t border-slate-200/70">
                        <button type="button" onclick="window.openSensorModal('${sensor.id}', '${c.id}')" class="px-2.5 py-1 bg-white hover:bg-emerald-50 text-emerald-800 border border-slate-200 text-[11px] font-semibold rounded-lg transition-colors flex items-center gap-1 whitespace-nowrap">
                          <i data-lucide="pencil" class="w-3 h-3"></i>
                          <span>Editar con lápiz</span>
                        </button>
                      </div>
                    ` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        ` : `
          <div class="p-6 rounded-2xl bg-slate-50 border border-dashed border-slate-300 text-center space-y-3">
            <p class="text-xs text-slate-600">Este cultivo aún no tiene dispositivos registrados o ubicados sobre su plano.</p>
            ${canManageDevices ? `
              <button type="button" onclick="window.openSensorModal('', '${c.id}')" class="inline-flex items-center gap-2 px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white text-xs font-semibold rounded-xl shadow-xs transition-all">
                <i data-lucide="pencil" class="w-4 h-4"></i>
                <span>Ubicar primer dispositivo con lápiz</span>
              </button>
            ` : ''}
          </div>
        `}
      </section>

      <!-- Section: Condiciones Actuales (Page 6) -->
      <div class="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs space-y-4">
        <h3 class="font-bold text-slate-900 text-sm">Condiciones actuales del cultivo</h3>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div class="p-3 bg-amber-50/60 border border-amber-200 rounded-xl">
            <span class="text-xs text-amber-800 font-semibold">Humedad del suelo</span>
            <p class="text-2xl font-black text-amber-700 font-mono tabular-nums mt-1">${c.humedad}%</p>
            <span class="text-[10px] text-amber-600">Bajo umbral (mín 40%)</span>
          </div>

          <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
            <span class="text-xs text-slate-500 font-semibold">Temperatura</span>
            <p class="text-2xl font-black text-slate-800 font-mono tabular-nums mt-1">${escapeHtml(c.temperatura)}</p>
            <span class="text-[10px] text-slate-400">Rango diurno / nocturno</span>
          </div>

          <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
            <span class="text-xs text-slate-500 font-semibold">Radiación solar</span>
            <p class="text-2xl font-black text-slate-800 font-mono tabular-nums mt-1">${escapeHtml(c.radiacion)}</p>
            <span class="text-[10px] text-slate-400">Piranómetro activo</span>
          </div>

          <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
            <span class="text-xs text-slate-500 font-semibold">pH del suelo</span>
            <p class="text-2xl font-black text-slate-800 font-mono tabular-nums mt-1">pH ${c.ph}</p>
            <span class="text-[10px] text-emerald-600">Rango óptimo</span>
          </div>
        </div>

        <!-- Trend Graph (Page 6) -->
        <div class="pt-4 border-t border-slate-100">
          <div class="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Tendencia histórica de humedad y radiación solar</span>
            <span class="font-mono">Últimos 14 días</span>
          </div>
          <div class="h-32 w-full">
            <svg class="w-full h-full overflow-visible" viewBox="0 0 600 120" preserveAspectRatio="none">
              <line x1="0" y1="30" x2="600" y2="30" stroke="#f1f5f9" stroke-width="1" />
              <line x1="0" y1="70" x2="600" y2="70" stroke="#f1f5f9" stroke-width="1" />
              <line x1="0" y1="110" x2="600" y2="110" stroke="#f1f5f9" stroke-width="1" />
              <path
                d="M 0,50 Q 100,40 200,60 T 350,90 T 500,105 T 600,100"
                fill="none"
                stroke="#ca8a04"
                stroke-width="2.5"
              />
              <line x1="0" y1="65" x2="600" y2="65" stroke="#22c55e" stroke-width="1.5" stroke-dasharray="4,4" />
            </svg>
          </div>
          <div class="flex items-center gap-4 text-[11px] text-slate-400 mt-1">
            <div class="flex items-center gap-1.5"><span class="w-3 h-0.5 bg-amber-500"></span> Humedad real (descendiente)</div>
            <div class="flex items-center gap-1.5"><span class="w-3 h-0.5 bg-emerald-500 border-dashed"></span> Umbral deseado (45%-60%)</div>
          </div>
        </div>
      </div>

      <!-- Two Side-by-Side Cards: Actividades Recientes & Alertas Relacionadas (Page 6) -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs space-y-3">
          <h4 class="font-bold text-slate-900 text-xs border-b border-slate-100 pb-2 flex items-center gap-2">
            <i data-lucide="calendar" class="w-4 h-4 text-emerald-600"></i>
            Actividades recientes
          </h4>
          <div class="space-y-2 text-xs">
            ${actividades.length ? actividades.slice(0, 5).map(activity => `
              <div class="flex items-center justify-between gap-3 p-2 rounded-lg bg-slate-50">
                <span class="font-semibold text-slate-800">${escapeHtml(activity.tipoActividad)} · ${escapeHtml(activity.descripcion)}</span>
                <span class="shrink-0 text-slate-400 font-mono">${escapeHtml(activity.fecha)}</span>
              </div>
            `).join('') : '<p class="text-slate-500">No hay actividades registradas para este cultivo.</p>'}
          </div>
        </div>

        <div class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs space-y-3">
          <h4 class="font-bold text-slate-900 text-xs border-b border-slate-100 pb-2 flex items-center gap-2">
            <i data-lucide="bell" class="w-4 h-4 text-amber-500"></i>
            Alertas relacionadas
          </h4>
          <div class="space-y-2 text-xs">
            ${alertas.length ? alertas.slice(0, 5).map(alerta => `
              <div class="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200">
                <p class="font-bold text-amber-900">${escapeHtml(alerta.titulo)}</p>
                <p class="text-[11px] text-amber-800 mt-0.5">${escapeHtml(alerta.detalle)}</p>
              </div>
            `).join('') : '<p class="text-slate-500">No hay alertas para esta finca.</p>'}
          </div>
        </div>
      </div>
    </div>
  `;
}

// ----------------------------------------------------
// OTHER MODULE VIEWS: SENSORES, CLIMA, ALERTAS, ETC.
// ----------------------------------------------------
function renderSensorMiniLocationSVG(sensor) {
  const pin = sensor.ubicacionPin || { x: 50, y: 50 };
  const zonePts = Array.isArray(sensor.zonaPuntos) ? sensor.zonaPuntos : [];
  const zoneStr = zonePts.map(pt => `${pt.x},${pt.y}`).join(' ');
  const isWarn = sensor.estado === 'Advertencia' || sensor.estado === 'Crítico';
  const strokeCol = isWarn ? '#f59e0b' : '#34d399';
  const fillCol = isWarn ? 'rgba(245, 158, 11, 0.25)' : 'rgba(52, 211, 153, 0.22)';
  return `
    <div class="relative rounded-xl overflow-hidden bg-[#0D2E20] border border-slate-200/70 h-24">
      <svg class="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        ${[25, 50, 75].map(pos => `
          <line x1="${pos}" y1="0" x2="${pos}" y2="100" stroke="rgba(255,255,255,0.08)" stroke-width="0.4" />
          <line x1="0" y1="${pos}" x2="100" y2="${pos}" stroke="rgba(255,255,255,0.08)" stroke-width="0.4" />
        `).join('')}
        ${zonePts.length >= 3 ? `<polygon points="${zoneStr}" fill="${fillCol}" stroke="${strokeCol}" stroke-width="1" stroke-linejoin="round" />` : ''}
        <circle cx="${pin.x}" cy="${pin.y}" r="5" fill="${fillCol}" stroke="${strokeCol}" stroke-width="0.8" />
        <circle cx="${pin.x}" cy="${pin.y}" r="2.2" fill="${strokeCol}" stroke="#ffffff" stroke-width="0.7" />
      </svg>
      <span class="absolute bottom-1.5 left-2 text-[10px] font-mono tabular-nums text-emerald-100/90">
        Pin ${pin.x}%, ${pin.y}%${zonePts.length >= 3 ? ' · Zona trazada' : ''}
      </span>
    </div>
  `;
}

function renderSensoresView() {
  const baseSensores = getVisibleRecords(state.sensores);
  const availableLotes = getFilterableLotesForTechnician();
  const availableCultivos = getVisibleRecords(state.cultivos);
  const canManageDevices = state.currentRole === 'admin' || state.currentRole === 'tecnico';
  const sensores = baseSensores.filter(s => {
    const matchesLote = doesRecordMatchLote(s, state.tecnicoLoteFilter);
    const matchesCultivo = !state.tecnicoCultivoFilter || s.cultivoId === state.tecnicoCultivoFilter;
    return matchesLote && matchesCultivo;
  });

  return `
    <div class="space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-bold tracking-tight text-slate-900">Red de Sensores y Dispositivos IoT</h1>
          <p class="text-xs text-slate-500 mt-0.5">Registra dispositivos, traza su zona en el cultivo con el lápiz y supervisa sus lecturas.</p>
        </div>
        <div class="flex flex-wrap items-center gap-2 text-xs">
          <select onchange="window.setTecnicoCultivoFilter(this.value)" aria-label="Filtrar sensores por cultivo" class="w-full sm:w-auto max-w-xs px-3 py-2 bg-white border border-slate-200 rounded-xl text-slate-700 font-medium focus:outline-none">
            <option value="">Todos los cultivos</option>
            ${availableCultivos.map(c => `
              <option value="${c.id}" ${state.tecnicoCultivoFilter === c.id ? 'selected' : ''}>${escapeHtml(c.nombre)} (${escapeHtml(c.loteNombre)})</option>
            `).join('')}
          </select>
          <select onchange="window.setTecnicoLoteFilter(this.value)" aria-label="Filtrar sensores por lote" class="w-full sm:w-auto max-w-xs px-3 py-2 bg-white border border-slate-200 rounded-xl text-slate-700 font-medium focus:outline-none">
            <option value="">Todos los lotes</option>
            ${availableLotes.map(l => {
              const fincaTag = state.selectedFincaId === 'all' ? ` (${getFincaNombreForLote(l)})` : '';
              return `<option value="${l.id}" ${state.tecnicoLoteFilter === l.id ? 'selected' : ''}>${escapeHtml(l.identificador + fincaTag)}</option>`;
            }).join('')}
          </select>
          ${canManageDevices ? `
            <button type="button" onclick="window.openSensorModal('', '${escapeHtml(state.tecnicoCultivoFilter || '')}')" class="px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white text-xs font-semibold rounded-xl shadow-xs transition-all flex items-center gap-2 whitespace-nowrap">
              <i data-lucide="pencil" class="w-4 h-4"></i>
              <span>Agregar dispositivo</span>
            </button>
          ` : ''}
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        ${sensores.length ? sensores.map(s => {
          const isNominal = s.estado === 'Saludable' || s.estado === 'Normal';
          const linkedCultivo = state.cultivos.find(c => c.id === s.cultivoId) || state.cultivos.find(c => c.loteId === s.loteId);
          return `
            <article class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs space-y-3 flex flex-col justify-between">
              <div class="space-y-3">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-mono font-bold text-slate-500">${escapeHtml(s.codigo)}</span>
                  <span class="font-semibold ${isNominal ? 'text-emerald-700' : 'text-amber-700'}">
                    ${escapeHtml(s.estado)}
                  </span>
                </div>
                <div>
                  <h3 class="font-bold text-slate-900 text-sm">${escapeHtml(s.tipo)}</h3>
                  <p class="text-xs text-slate-500 mt-0.5">${escapeHtml(s.cultivoNombre || linkedCultivo?.nombre || 'Cultivo asignado')} · ${escapeHtml(s.lote)}</p>
                </div>
                ${renderSensorMiniLocationSVG(s)}
                ${s.notaUbicacion ? `<p class="text-[11px] text-slate-500 truncate" title="${escapeHtml(s.notaUbicacion)}">${escapeHtml(s.notaUbicacion)}</p>` : ''}
                <div class="p-3 bg-slate-50 rounded-xl flex items-center justify-between">
                  <span class="text-xs text-slate-500">Lectura actual:</span>
                  <span class="text-lg font-bold font-mono tabular-nums text-slate-900">${escapeHtml(s.valor)}</span>
                </div>
              </div>
              <div class="pt-2.5 border-t border-slate-100 space-y-2">
                <div class="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Batería: <strong class="font-mono tabular-nums text-slate-600">${s.bateria}%</strong></span>
                  <span>${escapeHtml(s.senal)}</span>
                </div>
                <div class="flex items-center justify-between gap-2 pt-1">
                  ${linkedCultivo ? `
                    <button type="button" onclick="window.switchView('ficha_cultivo', '${linkedCultivo.id}')" class="text-[11px] font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap">
                      Ver cultivo →
                    </button>
                  ` : '<span></span>'}
                  ${canManageDevices ? `
                    <div class="flex items-center gap-1.5">
                      <button type="button" onclick="window.openSensorModal('${s.id}')" class="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold rounded-lg transition-colors flex items-center gap-1 whitespace-nowrap">
                        <i data-lucide="pencil" class="w-3 h-3 text-emerald-700"></i>
                        <span>Editar con lápiz</span>
                      </button>
                      <button type="button" onclick="window.deleteSensor('${s.id}')" title="Eliminar dispositivo" aria-label="Eliminar dispositivo ${escapeHtml(s.codigo)}" class="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-lg transition-colors">
                        <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                      </button>
                    </div>
                  ` : ''}
                </div>
              </div>
            </article>
          `;
        }).join('') : `
          <div class="col-span-full rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-3">
            <p class="text-xs text-slate-500">No hay dispositivos registrados para el filtro seleccionado.</p>
            ${canManageDevices ? `
              <button type="button" onclick="window.openSensorModal('', '${escapeHtml(state.tecnicoCultivoFilter || '')}')" class="inline-flex items-center gap-2 px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white text-xs font-semibold rounded-xl shadow-xs">
                <i data-lucide="pencil" class="w-4 h-4"></i>
                <span>Agregar primer dispositivo</span>
              </button>
            ` : ''}
          </div>
        `}
      </div>
    </div>
  `;
}

function renderClimaView() {
  return `
    <div class="space-y-6">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-slate-900">Estación Agroclimática</h1>
        <p class="text-xs text-slate-500 mt-0.5">Monitoreo meteorológico para programación de riego y labores de campo.</p>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
          <p class="text-xs text-slate-400">Temperatura</p>
          <p class="text-3xl font-extrabold text-slate-900 font-mono mt-1">24°C</p>
          <p class="text-[11px] text-slate-500 mt-1">Mín 18°C / Máx 28°C</p>
        </div>
        <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
          <p class="text-xs text-slate-400">Humedad Relativa</p>
          <p class="text-3xl font-extrabold text-slate-900 font-mono mt-1">68%</p>
          <p class="text-[11px] text-slate-500 mt-1">Rocío matutino normal</p>
        </div>
        <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
          <p class="text-xs text-slate-400">Precipitación 24h</p>
          <p class="text-3xl font-extrabold text-emerald-700 font-mono mt-1">12 mm</p>
          <p class="text-[11px] text-slate-500 mt-1">Lluvia ligera registrada</p>
        </div>
        <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
          <p class="text-xs text-slate-400">Radiación Solar</p>
          <p class="text-3xl font-extrabold text-amber-600 font-mono mt-1">120 W/m²</p>
          <p class="text-[11px] text-slate-500 mt-1">Nubosidad variable</p>
        </div>
      </div>
    </div>
  `;
}

function renderAlertasView() {
  const alertas = getVisibleRecords(state.alertas);
  return `
    <div class="space-y-5">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-slate-900">Centro de Alertas</h1>
        <p class="text-xs text-slate-500 mt-0.5">Notificaciones críticas y recomendaciones técnicas registradas en las fincas.</p>
      </div>

      <div class="space-y-3">
        ${alertas.length ? alertas.map(a => `
          <div class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs flex items-start justify-between gap-4">
            <div class="flex items-start gap-3">
              <span class="w-3 h-3 rounded-full mt-1.5 ${a.severidad === 'Advertencia' ? 'bg-amber-500' : 'bg-emerald-500'}"></span>
              <div>
                <div class="flex items-center gap-2">
                  <h3 class="font-bold text-slate-900 text-sm">${escapeHtml(a.titulo)}</h3>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${a.severidad === 'Advertencia' ? 'bg-amber-50 text-amber-800' : 'bg-emerald-50 text-emerald-800'}">
                    ${escapeHtml(a.severidad)}
                  </span>
                </div>
                <p class="text-xs text-slate-600 mt-1">${escapeHtml(a.detalle)}</p>
                <p class="text-[11px] text-slate-400 mt-2 font-mono">Ubicación: ${escapeHtml(a.lote)} · Registrado: ${escapeHtml(a.fecha)}</p>
              </div>
            </div>
            <button onclick="window.resolverAlerta('${a.id}')" class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl whitespace-nowrap">
              Marcar Atendida
            </button>
          </div>
        `).join('') : '<p class="rounded-xl border border-slate-200 bg-white p-5 text-xs text-slate-500">No hay alertas para esta finca.</p>'}
      </div>
    </div>
  `;
}

function renderActividadesView() {
  const baseActividades = getVisibleRecords(state.actividades);
  const isTecnico = state.currentRole === 'tecnico';
  const availableLotes = getFilterableLotesForTechnician();
  const actividades = baseActividades.filter(a => doesRecordMatchLote(a, state.tecnicoLoteFilter));
  return `
    <div class="space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-bold tracking-tight text-slate-900">Bitácora de Actividades Agrícolas</h1>
          <p class="text-xs text-slate-500 mt-0.5">Registro cronológico de riego, fertilización, podas y labores fitosanitarias.</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <select onchange="window.setTecnicoLoteFilter(this.value)" aria-label="Filtrar actividades por lote" class="w-full sm:w-auto max-w-xs px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-700 font-medium focus:outline-none">
            <option value="">Todos los lotes</option>
            ${availableLotes.map(l => {
              const fincaTag = state.selectedFincaId === 'all' ? ` (${getFincaNombreForLote(l)})` : '';
              return `<option value="${l.id}" ${state.tecnicoLoteFilter === l.id ? 'selected' : ''}>${escapeHtml(l.identificador + fincaTag)}</option>`;
            }).join('')}
          </select>
          ${!isTecnico ? `<button onclick="window.openNewActividadModal()" class="px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white text-xs font-semibold rounded-xl shadow-xs transition-all flex items-center gap-2">
            <i data-lucide="plus" class="w-4 h-4"></i>
            <span>Registrar Actividad</span>
          </button>` : ''}
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
        <div class="overflow-x-auto">
        <table class="w-full min-w-[720px] text-left text-xs">
          <thead class="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
            <tr>
              <th class="p-3.5">Labor</th>
              <th class="p-3.5">Cultivo / Lote</th>
              <th class="p-3.5">Descripción</th>
              <th class="p-3.5">Responsable</th>
              <th class="p-3.5">Fecha</th>
              <th class="p-3.5">Estado</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${actividades.length ? actividades.map(a => `
              <tr class="hover:bg-slate-50/70 transition-colors">
                <td class="p-3.5 font-bold text-slate-900">${escapeHtml(a.tipoActividad)}</td>
                <td class="p-3.5 text-slate-600">${escapeHtml(getLotDisplayLabel(a.loteId))}</td>
                <td class="p-3.5 text-slate-600">${escapeHtml(a.descripcion)}</td>
                <td class="p-3.5 text-slate-700">${escapeHtml(a.responsable)}</td>
                <td class="p-3.5 font-mono text-slate-500">${escapeHtml(a.fecha)}</td>
                <td class="p-3.5">
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                    ${escapeHtml(a.estado)}
                  </span>
                </td>
              </tr>
            `).join('') : '<tr><td colspan="6" class="p-5 text-center text-slate-500">No hay actividades registradas para el filtro seleccionado.</td></tr>'}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  `;
}

function renderProduccionView() {
  const baseProduccion = getVisibleRecords(state.produccion);
  const availableLotes = getFilterableLotesForTechnician();
  const produccion = baseProduccion.filter(p => doesRecordMatchLote(p, state.tecnicoLoteFilter));
  return `
    <div class="space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="min-w-0">
          <h1 class="text-2xl font-bold tracking-tight text-slate-900">Producción y Cosecha</h1>
          <p class="text-xs text-slate-500 mt-0.5">Control de cosechas, rendimientos por hectárea y compradores de destino.</p>
        </div>
        <div class="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0 self-start sm:self-auto">
          <button type="button" onclick="window.exportCSVAction()" class="px-3.5 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold text-xs rounded-xl shadow-2xs flex items-center gap-1.5 whitespace-nowrap transition-colors">
            <i data-lucide="download" class="w-4 h-4 text-emerald-700"></i>
            <span>Exportar CSV</span>
          </button>
          <button type="button" onclick="window.openNewProduccionModal()" class="px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white text-xs font-semibold rounded-xl shadow-xs transition-all flex items-center gap-2 whitespace-nowrap">
            <i data-lucide="plus" class="w-4 h-4"></i>
            <span>Registrar Cosecha</span>
          </button>
        </div>
      </div>

      <div class="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-wrap items-center gap-2 text-xs">
        <select onchange="window.setTecnicoLoteFilter(this.value)" aria-label="Filtrar producción por lote" class="w-full sm:w-auto max-w-xs px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-medium focus:outline-none">
          <option value="">Todos los lotes</option>
          ${availableLotes.map(l => {
            const fincaTag = state.selectedFincaId === 'all' ? ` (${getFincaNombreForLote(l)})` : '';
            return `<option value="${l.id}" ${state.tecnicoLoteFilter === l.id ? 'selected' : ''}>${escapeHtml(l.identificador + fincaTag)}</option>`;
          }).join('')}
        </select>
        ${state.tecnicoLoteFilter ? `<button type="button" onclick="window.setTecnicoLoteFilter('')" class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-colors">Limpiar</button>` : ''}
      </div>

      <div class="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
        <div class="overflow-x-auto">
        <table class="w-full min-w-[760px] text-left text-xs">
          <thead class="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
            <tr>
              <th class="p-3.5">Fecha</th>
              <th class="p-3.5">Lote</th>
              <th class="p-3.5">Cantidad</th>
              <th class="p-3.5">Rendimiento</th>
              <th class="p-3.5">Calidad</th>
              <th class="p-3.5">Comprador Destino</th>
              <th class="p-3.5 text-right">Acción (RF-034)</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${produccion.length ? produccion.map(p => `
              <tr class="hover:bg-slate-50/70 transition-colors">
                <td class="p-3.5 font-mono text-slate-500">${escapeHtml(p.fechaCosecha)}</td>
                <td class="p-3.5 font-bold text-slate-900">${escapeHtml(getLotDisplayLabel(p.loteId))}</td>
                <td class="p-3.5 font-mono font-bold text-emerald-700 tabular-nums">${p.cantidad} ${escapeHtml(p.unidadMedida)}</td>
                <td class="p-3.5 font-mono text-slate-700 tabular-nums">${p.rendimientoHa ? p.rendimientoHa.toFixed(1) : '—'} Kg/Ha</td>
                <td class="p-3.5 text-slate-600">${escapeHtml(p.calidad)}</td>
                <td class="p-3.5 text-slate-600">${escapeHtml(p.compradorDestino)}</td>
                <td class="p-3.5 text-right">
                  <button onclick="window.editProduccionModal('${p.id}')" class="p-2 bg-slate-100 hover:bg-slate-200 text-emerald-800 rounded-lg transition-colors" title="Actualizar producción" aria-label="Actualizar producción de ${escapeHtml(p.loteId)}">
                    <i data-lucide="edit-3" class="w-4 h-4 text-emerald-600"></i>
                  </button>
                </td>
              </tr>
            `).join('') : `<tr><td colspan="7" class="p-5 text-center text-slate-500">No hay cosechas registradas para el filtro seleccionado.</td></tr>`}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  `;
}

function renderUsuariosView() {
  if (state.currentRole !== 'admin') return '';
  const allTecnicos = state.users.filter(user => user.rol === 'tecnico');
  const searchQuery = (state.userSearchFilter || '').trim().toLowerCase();
  const filteredUsers = allTecnicos.filter(user => {
    const matchesSearch = !searchQuery ||
      `${user.nombre} ${user.correo} ${user.documento || ''} ${user.telefono || ''}`.toLowerCase().includes(searchQuery);
    const userStatus = user.estado === 'inactivo' ? 'inactivo' : 'activo';
    const matchesStatus = !state.userEstadoFilter || userStatus === state.userEstadoFilter;
    return matchesSearch && matchesStatus;
  });

  const totalTecnicos = allTecnicos.length;
  const activeTecnicos = allTecnicos.filter(u => u.estado !== 'inactivo').length;
  const inactiveTecnicos = totalTecnicos - activeTecnicos;
  const hasFilter = Boolean(state.userSearchFilter || state.userEstadoFilter);

  return `
    <div class="space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="min-w-0">
          <h1 class="text-2xl font-bold tracking-tight text-slate-900">Gestión de Usuarios (Técnicos)</h1>
          <p class="text-xs text-slate-500 mt-0.5">Autoriza correos de Google exclusivamente para el equipo de técnicos y controla su acceso privado a la plataforma.</p>
        </div>
        <button type="button" onclick="window.openUserModal()" class="px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white text-xs font-semibold rounded-xl shadow-xs transition-all flex items-center gap-2 self-start sm:self-auto whitespace-nowrap">
          <i data-lucide="user-plus" class="w-4 h-4"></i>
          <span>Agregar técnico</span>
        </button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <article class="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs">
          <p class="text-[11px] font-medium text-slate-500">Total técnicos</p>
          <p class="text-2xl font-bold tabular-nums text-slate-900 mt-1">${totalTecnicos}</p>
          <p class="text-[10px] text-slate-400 mt-0.5">Registrados en plataforma</p>
        </article>
        <article class="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs">
          <p class="text-[11px] font-medium text-slate-500">Técnicos activos</p>
          <p class="text-2xl font-bold tabular-nums text-emerald-700 mt-1">${activeTecnicos}</p>
          <p class="text-[10px] text-slate-400 mt-0.5">Habilitados para ingresar con Google</p>
        </article>
        <article class="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs">
          <p class="text-[11px] font-medium text-slate-500">Técnicos inactivos</p>
          <p class="text-2xl font-bold tabular-nums text-rose-600 mt-1">${inactiveTecnicos}</p>
          <p class="text-[10px] text-slate-400 mt-0.5">Acceso bloqueado temporalmente</p>
        </article>
      </div>

      <div class="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div class="flex flex-wrap items-center gap-2 flex-1 min-w-[240px]">
          <div class="relative flex-1 min-w-[200px] max-w-xs">
            <i data-lucide="search" class="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"></i>
            <input
              type="text"
              value="${escapeHtml(state.userSearchFilter)}"
              oninput="window.setUserFilter('search', this.value)"
              placeholder="Buscar técnico por nombre, correo o documento..."
              aria-label="Buscar técnicos"
              class="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          <select onchange="window.setUserFilter('estado', this.value)" aria-label="Filtrar técnicos por estado" class="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-medium focus:outline-none">
            <option value="">Estado (Todos)</option>
            <option value="activo" ${state.userEstadoFilter === 'activo' ? 'selected' : ''}>Activo</option>
            <option value="inactivo" ${state.userEstadoFilter === 'inactivo' ? 'selected' : ''}>Inactivo</option>
          </select>

          ${hasFilter ? `<button type="button" onclick="window.setUserFilter('reset', '')" class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-colors">Limpiar</button>` : ''}
        </div>
        <span class="text-xs font-semibold text-slate-600 tabular-nums">${filteredUsers.length} ${filteredUsers.length === 1 ? 'técnico' : 'técnicos'}</span>
      </div>

      <div class="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full min-w-[700px] text-left text-xs">
            <thead class="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th class="p-3.5">Técnico</th>
                <th class="p-3.5">Documento / Teléfono</th>
                <th class="p-3.5">Rol</th>
                <th class="p-3.5">Estado</th>
                <th class="p-3.5 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${filteredUsers.length ? filteredUsers.map(u => {
                const isActive = u.estado !== 'inactivo';
                return `
                  <tr class="hover:bg-slate-50/80 transition-colors">
                    <td class="p-3.5">
                      <div class="flex items-center gap-2">
                        <span class="font-bold text-slate-900">${escapeHtml(u.nombre)}</span>
                      </div>
                      <div class="text-[11px] text-slate-500 mt-0.5">${escapeHtml(u.correo)}</div>
                    </td>
                    <td class="p-3.5 font-mono text-slate-600 tabular-nums">
                      <div>${escapeHtml(u.documento || '—')}</div>
                      <div class="text-[11px] text-slate-400">${escapeHtml(u.telefono || 'Sin teléfono')}</div>
                    </td>
                    <td class="p-3.5">
                      <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-md border bg-indigo-50 text-indigo-800 border-indigo-200">
                        Técnico
                      </span>
                    </td>
                    <td class="p-3.5">
                      <span class="text-[10px] font-bold px-2 py-0.5 rounded-md ${isActive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}">
                        ${isActive ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td class="p-3.5 text-right space-x-1 whitespace-nowrap">
                      <button type="button" onclick="window.openUserModal('${u.id}')" class="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors" title="Editar técnico" aria-label="Editar a ${escapeHtml(u.nombre)}">
                        <i data-lucide="edit-3" class="w-4 h-4 text-emerald-700"></i>
                      </button>
                      <button type="button" onclick="window.toggleUserStatus('${u.id}')" class="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors" title="${isActive ? 'Desactivar técnico' : 'Activar técnico'}" aria-label="${isActive ? 'Desactivar' : 'Activar'} a ${escapeHtml(u.nombre)}">
                        <i data-lucide="${isActive ? 'user-x' : 'user-check'}" class="w-4 h-4 ${isActive ? 'text-amber-600' : 'text-emerald-700'}"></i>
                      </button>
                      <button type="button" onclick="window.deleteUser('${u.id}')" class="p-2 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-lg transition-colors" title="Eliminar técnico" aria-label="Eliminar a ${escapeHtml(u.nombre)}">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                      </button>
                    </td>
                  </tr>
                `;
              }).join('') : '<tr><td colspan="5" class="p-6 text-center text-slate-500">No hay técnicos que coincidan con los filtros seleccionados.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function renderSuperAdminAdminsView() {
  if (state.currentRole !== 'superadmin') return '';
  const allAdmins = state.users.filter(user => user.rol === 'admin');
  const searchQuery = (state.adminSearchFilter || '').trim().toLowerCase();
  const filteredAdmins = allAdmins.filter(user => {
    const matchesSearch = !searchQuery ||
      `${user.nombre} ${user.correo} ${user.documento || ''} ${user.telefono || ''}`.toLowerCase().includes(searchQuery);
    const userStatus = user.estado === 'inactivo' ? 'inactivo' : 'activo';
    const matchesStatus = !state.adminEstadoFilter || userStatus === state.adminEstadoFilter;
    return matchesSearch && matchesStatus;
  });

  const totalAdmins = allAdmins.length;
  const activeAdmins = allAdmins.filter(u => u.estado !== 'inactivo').length;
  const inactiveAdmins = totalAdmins - activeAdmins;
  const hasFilter = Boolean(state.adminSearchFilter || state.adminEstadoFilter);

  return `
    <div class="space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="min-w-0">
          <h1 class="text-2xl font-bold tracking-tight text-slate-900">Gestión de Administradores</h1>
          <p class="text-xs text-slate-500 mt-0.5">Esta cuenta maestra tiene como única función crear, editar y controlar el acceso de las cuentas de Administrador.</p>
        </div>
        <button type="button" onclick="window.openAdminAccountModal()" class="px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white text-xs font-semibold rounded-xl shadow-xs transition-all flex items-center gap-2 self-start sm:self-auto whitespace-nowrap">
          <i data-lucide="user-plus" class="w-4 h-4"></i>
          <span>Agregar administrador</span>
        </button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <article class="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs">
          <p class="text-[11px] font-medium text-slate-500">Total administradores</p>
          <p class="text-2xl font-bold tabular-nums text-slate-900 mt-1">${totalAdmins}</p>
          <p class="text-[10px] text-slate-400 mt-0.5">Almacenados en colección users</p>
        </article>
        <article class="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs">
          <p class="text-[11px] font-medium text-slate-500">Administradores activos</p>
          <p class="text-2xl font-bold tabular-nums text-emerald-700 mt-1">${activeAdmins}</p>
          <p class="text-[10px] text-slate-400 mt-0.5">Habilitados para ingresar con Google</p>
        </article>
        <article class="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs">
          <p class="text-[11px] font-medium text-slate-500">Administradores inactivos</p>
          <p class="text-2xl font-bold tabular-nums text-rose-600 mt-1">${inactiveAdmins}</p>
          <p class="text-[10px] text-slate-400 mt-0.5">Acceso bloqueado temporalmente</p>
        </article>
      </div>

      <div class="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div class="flex flex-wrap items-center gap-2 flex-1 min-w-[240px]">
          <div class="relative flex-1 min-w-[200px] max-w-xs">
            <i data-lucide="search" class="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"></i>
            <input
              type="text"
              value="${escapeHtml(state.adminSearchFilter)}"
              oninput="window.setAdminFilter('search', this.value)"
              placeholder="Buscar administrador por nombre, correo o documento..."
              aria-label="Buscar administradores"
              class="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          <select onchange="window.setAdminFilter('estado', this.value)" aria-label="Filtrar administradores por estado" class="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-medium focus:outline-none">
            <option value="">Estado (Todos)</option>
            <option value="activo" ${state.adminEstadoFilter === 'activo' ? 'selected' : ''}>Activo</option>
            <option value="inactivo" ${state.adminEstadoFilter === 'inactivo' ? 'selected' : ''}>Inactivo</option>
          </select>

          ${hasFilter ? `<button type="button" onclick="window.setAdminFilter('reset', '')" class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-colors">Limpiar</button>` : ''}
        </div>
        <span class="text-xs font-semibold text-slate-600 tabular-nums">${filteredAdmins.length} ${filteredAdmins.length === 1 ? 'administrador' : 'administradores'}</span>
      </div>

      <div class="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full min-w-[700px] text-left text-xs">
            <thead class="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th class="p-3.5">Administrador</th>
                <th class="p-3.5">Documento / Teléfono</th>
                <th class="p-3.5">Rol</th>
                <th class="p-3.5">Estado</th>
                <th class="p-3.5 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${filteredAdmins.length ? filteredAdmins.map(u => {
                const isActive = u.estado !== 'inactivo';
                return `
                  <tr class="hover:bg-slate-50/80 transition-colors">
                    <td class="p-3.5">
                      <div class="flex items-center gap-2">
                        <span class="font-bold text-slate-900">${escapeHtml(u.nombre)}</span>
                      </div>
                      <div class="text-[11px] text-slate-500 mt-0.5">${escapeHtml(u.correo)}</div>
                    </td>
                    <td class="p-3.5 font-mono text-slate-600 tabular-nums">
                      <div>${escapeHtml(u.documento || '—')}</div>
                      <div class="text-[11px] text-slate-400">${escapeHtml(u.telefono || 'Sin teléfono')}</div>
                    </td>
                    <td class="p-3.5">
                      <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-md border bg-emerald-50 text-emerald-800 border-emerald-200">
                        Administrador
                      </span>
                    </td>
                    <td class="p-3.5">
                      <span class="text-[10px] font-bold px-2 py-0.5 rounded-md ${isActive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}">
                        ${isActive ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td class="p-3.5 text-right space-x-1 whitespace-nowrap">
                      <button type="button" onclick="window.openAdminAccountModal('${u.id}')" class="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors" title="Editar administrador" aria-label="Editar a ${escapeHtml(u.nombre)}">
                        <i data-lucide="edit-3" class="w-4 h-4 text-emerald-700"></i>
                      </button>
                      <button type="button" onclick="window.toggleAdminAccountStatus('${u.id}')" class="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors" title="${isActive ? 'Desactivar administrador' : 'Activar administrador'}" aria-label="${isActive ? 'Desactivar' : 'Activar'} a ${escapeHtml(u.nombre)}">
                        <i data-lucide="${isActive ? 'user-x' : 'user-check'}" class="w-4 h-4 ${isActive ? 'text-amber-600' : 'text-emerald-700'}"></i>
                      </button>
                      <button type="button" onclick="window.deleteAdminAccount('${u.id}')" class="p-2 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-lg transition-colors" title="Eliminar administrador" aria-label="Eliminar a ${escapeHtml(u.nombre)}">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                      </button>
                    </td>
                  </tr>
                `;
              }).join('') : '<tr><td colspan="5" class="p-6 text-center text-slate-500">No hay administradores que coincidan con los filtros seleccionados.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function getMongoCollectionsMap() {
  return {
    users: { label: 'users', desc: 'Cuentas autorizadas (Cuenta Maestra, Administradores y Técnicos)', docs: state.users },
    fincas: { label: 'fincas', desc: 'Predios agrícolas registrados en la plataforma', docs: state.fincas },
    lotes: { label: 'lotes', desc: 'Parcelas y lotes asociados a cada finca', docs: state.lotes },
    cultivos: { label: 'cultivos', desc: 'Cultivos activos y su etapa fenológica', docs: state.cultivos },
    sensores: { label: 'sensores', desc: 'Dispositivos de monitoreo por lote', docs: state.sensores },
    actividades: { label: 'actividades', desc: 'Labores agronómicas y seguimiento de campo', docs: state.actividades },
    produccion: { label: 'produccion', desc: 'Cosechas y registros de rendimiento', docs: state.produccion },
    alertas: { label: 'alertas', desc: 'Alertas operativas y umbrales agronómicos', docs: state.alertas },
    quejas: { label: 'quejas', desc: 'Solicitudes y reportes internos', docs: state.quejas },
    bitacoraAudit: { label: 'bitacoraAudit', desc: 'Historial de cambios realizados en el sistema', docs: state.bitacoraAudit }
  };
}

function renderMongoExampleView() {
  if (state.currentRole !== 'superadmin') return '';
  const collections = getMongoCollectionsMap();
  const collectionKeys = Object.keys(collections);
  const activeKey = collections[state.selectedMongoCollection] ? state.selectedMongoCollection : 'users';
  const activeCollection = collections[activeKey];
  const totalDocuments = collectionKeys.reduce((sum, key) => sum + collections[key].docs.length, 0);
  const formattedJson = JSON.stringify(activeCollection.docs, null, 2);

  return `
    <div class="space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="min-w-0">
          <h1 class="text-2xl font-bold tracking-tight text-slate-900">Base de Datos MongoDB (Ejemplo)</h1>
          <p class="text-xs text-slate-500 mt-0.5">Vista simulada de la base de datos <span class="font-mono font-semibold text-slate-700">agrocontrol_db</span> con todos los documentos actuales almacenados localmente como ejemplo.</p>
        </div>
        <button type="button" onclick="window.copyMongoCollectionJson()" class="px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-semibold rounded-xl shadow-xs transition-all flex items-center gap-2 self-start sm:self-auto whitespace-nowrap">
          <i data-lucide="copy" class="w-4 h-4 text-emerald-700"></i>
          <span>Copiar JSON de ${escapeHtml(activeKey)}</span>
        </button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <article class="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs">
          <p class="text-[11px] font-medium text-slate-500">Base de datos ejemplo</p>
          <p class="text-lg font-bold font-mono text-slate-900 mt-1">agrocontrol_db</p>
          <p class="text-[10px] text-slate-400 mt-0.5">Modo ejemplo local (solo lectura)</p>
        </article>
        <article class="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs">
          <p class="text-[11px] font-medium text-slate-500">Colecciones totales</p>
          <p class="text-2xl font-bold tabular-nums text-emerald-700 mt-1">${collectionKeys.length}</p>
          <p class="text-[10px] text-slate-400 mt-0.5">Entidades del ecosistema AgroControl</p>
        </article>
        <article class="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs">
          <p class="text-[11px] font-medium text-slate-500">Documentos totales</p>
          <p class="text-2xl font-bold tabular-nums text-slate-900 mt-1">${totalDocuments}</p>
          <p class="text-[10px] text-slate-400 mt-0.5">Incluye administradores, fincas y registros</p>
        </article>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <aside class="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-3 space-y-1.5">
          <p class="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">Colecciones (${collectionKeys.length})</p>
          ${collectionKeys.map(key => {
            const col = collections[key];
            const isSelected = key === activeKey;
            return `
              <button
                type="button"
                onclick="window.selectMongoCollection('${key}')"
                class="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left text-xs transition-all ${
                  isSelected
                    ? 'bg-emerald-50 text-emerald-900 border border-emerald-200 font-bold'
                    : 'text-slate-700 hover:bg-slate-50 border border-transparent font-medium'
                }"
              >
                <div class="flex items-center gap-2.5 min-w-0">
                  <i data-lucide="folder" class="w-4 h-4 shrink-0 ${isSelected ? 'text-[#1B794B]' : 'text-slate-400'}"></i>
                  <span class="font-mono truncate">${escapeHtml(col.label)}</span>
                </div>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold tabular-nums ${isSelected ? 'bg-[#1B794B] text-white' : 'bg-slate-100 text-slate-600'}">
                  ${col.docs.length}
                </span>
              </button>
            `;
          }).join('')}
        </aside>

        <section class="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden flex flex-col">
          <div class="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 bg-slate-50/70">
            <div>
              <h2 class="text-sm font-bold text-slate-900 font-mono">agrocontrol_db.${escapeHtml(activeKey)}</h2>
              <p class="text-[11px] text-slate-500 mt-0.5">${escapeHtml(activeCollection.desc)}</p>
            </div>
            <span class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-slate-700 tabular-nums">
              ${activeCollection.docs.length} ${activeCollection.docs.length === 1 ? 'documento' : 'documentos'}
            </span>
          </div>
          <div class="p-4 bg-slate-950 text-emerald-200 overflow-auto max-h-[520px]">
            <pre class="text-[11px] font-mono leading-relaxed whitespace-pre-wrap break-words">${escapeHtml(formattedJson)}</pre>
          </div>
        </section>
      </div>
    </div>
  `;
}



// ----------------------------------------------------
// PRIVATE ACCESS SCREEN & GOOGLE SIGN-IN EMULATOR
// ----------------------------------------------------
const googleEmulatorState = {
  activeTab: 'accounts', // 'accounts' | 'other' | 'consent'
  selectedEmail: '',
  showPassword: false,
  errorMessage: ''
};

function renderLoginScreen() {
  const container = document.getElementById('login-container');
  if (!container) return;

  const activeMembersCount = state.users.filter(u => u.estado !== 'inactivo').length;

  container.innerHTML = `
    <div class="w-full max-w-4xl bg-white rounded-3xl shadow-xl border border-slate-200/80 overflow-hidden grid grid-cols-1 md:grid-cols-2 min-h-[520px]">
      <!-- Left Column: Private Google-Only Access -->
      <div class="p-8 sm:p-10 flex flex-col justify-between space-y-6">
        <div class="space-y-6">
          <!-- Logo Header -->
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <div class="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-600">
                <i data-lucide="sprout" class="w-5 h-5"></i>
              </div>
              <span class="font-bold text-lg text-slate-900 tracking-tight">AgroControl</span>
            </div>
            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-semibold">
              <i data-lucide="lock" class="w-3.5 h-3.5 text-emerald-700"></i>
              <span>Acceso Privado</span>
            </span>
          </div>

          <div class="space-y-2">
            <h2 class="text-2xl font-bold tracking-tight text-slate-900">Portal Privado AgroControl</h2>
            <p class="text-xs text-slate-500 leading-relaxed">
              Esta plataforma es privada y de acceso restringido. No existe registro público ni inicio de sesión con contraseña; únicamente pueden ingresar personas autorizadas mediante su cuenta de Google.
            </p>
          </div>

          <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
            <div class="flex items-center gap-2 text-xs font-semibold text-slate-800">
              <i data-lucide="shield-check" class="w-4 h-4 text-emerald-700 shrink-0"></i>
              <span>Acceso exclusivo por lista autorizada</span>
            </div>
            <p class="text-[11px] text-slate-600 leading-relaxed">
              Solo ${activeMembersCount} ${activeMembersCount === 1 ? 'cuenta habilitada tiene' : 'cuentas habilitadas tienen'} permiso activo para ingresar según su rol asignado (Cuenta Maestra, Administrador o Técnico).
            </p>
          </div>
        </div>

        <div class="space-y-4">
          <button
            type="button"
            onclick="window.handleGoogleSignIn()"
            class="w-full py-3 px-4 bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-800 font-semibold text-sm rounded-xl border border-slate-300 shadow-xs transition-all flex items-center justify-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            <svg aria-hidden="true" viewBox="0 0 48 48" class="w-5 h-5 shrink-0">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.75 7.18l7.7 5.98c4.5-4.16 7.09-10.3 7.09-17.63z"/>
              <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19z"/>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.82l-7.7-5.98c-2.14 1.44-4.89 2.3-8.2 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
            </svg>
            <span>Continuar con Google</span>
          </button>

          <p id="login-feedback" class="hidden text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2" role="status" aria-live="polite"></p>
        </div>

        <div class="pt-3 text-center text-[11px] text-slate-500 border-t border-slate-100">
          ¿Necesitas acceso? Solicita al administrador que habilite tu correo de Google en el módulo de <span class="font-semibold text-slate-700">Usuarios</span>.
        </div>
      </div>

      <!-- Right Column: Precision Agriculture Illustration -->
      <div class="relative bg-slate-900 hidden md:block overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-[#0e2c1c] via-[#184833] to-[#0a1e14]">
          <img
            src="/images/login_precision_agri.jpg"
            alt="Agricultura de precisión e IoT"
            class="w-full h-full object-cover opacity-90"
            onerror="this.onerror=null; this.src='/images/finca_paraiso.jpg';"
          />
        </div>
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 text-white space-y-2">
          <span class="inline-block text-[10px] uppercase font-bold tracking-widest text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-500/30 w-max">
            Acceso Privado · Solo Autorizados
          </span>
          <h3 class="text-lg font-bold">Monitoreo Satelital & Sensores IoT</h3>
          <p class="text-xs text-slate-300 leading-relaxed">
            Optimiza el rendimiento de tus lotes y controla el uso eficiente del agua con datos en tiempo real.
          </p>
        </div>
      </div>
    </div>
  `;

  if (window.lucide) window.lucide.createIcons();
}

function renderGoogleEmulatorModal() {
  const container = document.getElementById('modal-container');
  if (!container) return;

  const roleLabels = {
    superadmin: 'Cuenta Maestra',
    admin: 'Administrador',
    tecnico: 'Técnico'
  };
  const roleBadgeClasses = {
    superadmin: 'bg-amber-50 text-amber-800 border-amber-200',
    admin: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    tecnico: 'bg-indigo-50 text-indigo-800 border-indigo-200'
  };
  const avatarPalette = [
    'bg-emerald-100 text-emerald-800',
    'bg-blue-100 text-blue-800',
    'bg-amber-100 text-amber-800',
    'bg-indigo-100 text-indigo-800'
  ];

  const selectedUser = googleEmulatorState.selectedEmail
    ? state.users.find(u => u.correo && u.correo.toLowerCase() === googleEmulatorState.selectedEmail.toLowerCase())
    : null;

  const isConsentStep = googleEmulatorState.activeTab === 'consent' && selectedUser;
  const isOtherTab = googleEmulatorState.activeTab === 'other';

  const accountsTabHTML = `
    <div class="space-y-3">
      <div class="flex items-center justify-between text-[11px] text-slate-500">
        <span>Selecciona una cuenta autorizada para continuar a <strong class="text-slate-700">AgroControl</strong></span>
        <span class="font-semibold text-slate-600">${state.users.filter(u => u.estado !== 'inactivo').length} activas</span>
      </div>
      <div class="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden bg-white max-h-64 overflow-y-auto">
        ${state.users.map((acc, idx) => {
          const isActive = acc.estado !== 'inactivo';
          const initials = (acc.nombre || 'AC').split(' ').map(p => p[0]).join('').substring(0, 2).toUpperCase();
          const roleName = roleLabels[acc.rol] || 'Administrador';
          const badgeClass = roleBadgeClasses[acc.rol] || roleBadgeClasses.admin;
          const avatarClass = avatarPalette[idx % avatarPalette.length];
          return `
            <button
              type="button"
              data-email="${escapeHtml(acc.correo)}"
              onclick="window.selectGoogleEmulatorAccount(this.dataset.email)"
              class="w-full flex items-center justify-between gap-3 p-3.5 text-left transition-colors ${isActive ? 'hover:bg-slate-50 cursor-pointer' : 'bg-slate-50/70 opacity-75 cursor-pointer'}"
            >
              <div class="flex items-center gap-3 min-w-0">
                <div class="w-9 h-9 rounded-full ${avatarClass} font-bold text-xs flex items-center justify-center shrink-0">
                  ${escapeHtml(initials)}
                </div>
                <div class="min-w-0">
                  <div class="flex items-center gap-2">
                    <p class="text-xs font-bold text-slate-900 truncate">${escapeHtml(acc.nombre)}</p>
                    ${isActive ? '' : '<span class="px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 text-[9px] font-bold">Inactiva</span>'}
                  </div>
                  <p class="text-[11px] text-slate-500 truncate">${escapeHtml(acc.correo)}</p>
                </div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <span class="px-2 py-0.5 rounded-md border text-[10px] font-bold ${badgeClass}">
                  ${roleName}
                </span>
                <i data-lucide="chevron-right" class="w-4 h-4 text-slate-400"></i>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;

  const otherTabHTML = `
    <form novalidate onsubmit="window.submitGoogleEmulatorEmail(event)" class="space-y-4">
      <div class="space-y-1">
        <p class="text-xs font-semibold text-slate-800">Verificar cuenta de Google autorizada</p>
        <p class="text-[11px] text-slate-500 leading-relaxed">
          Simula el ingreso con otro correo y contraseña de Google. Solo las cuentas activas registradas en AgroControl pueden pasar este control privado.
        </p>
      </div>
      <div>
        <label for="google-emu-email" class="block text-xs font-semibold text-slate-700 mb-1.5">Correo de Google *</label>
        <div class="relative">
          <i data-lucide="mail" class="w-4 h-4 text-slate-400 absolute inset-y-0 left-3 my-auto pointer-events-none"></i>
          <input
            id="google-emu-email"
            name="correo"
            type="email"
            required
            autocomplete="email"
            value="${escapeHtml(googleEmulatorState.selectedEmail || '')}"
            class="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
            placeholder="ejemplo@gmail.com"
          />
        </div>
      </div>
      <div>
        <label for="google-emu-password" class="block text-xs font-semibold text-slate-700 mb-1.5">Contraseña *</label>
        <div class="relative">
          <i data-lucide="lock" class="w-4 h-4 text-slate-400 absolute inset-y-0 left-3 my-auto pointer-events-none"></i>
          <input
            id="google-emu-password"
            name="password"
            type="password"
            required
            minlength="4"
            autocomplete="current-password"
            class="w-full pl-9 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
            placeholder="Ingresa tu contraseña de Google"
          />
          <button
            type="button"
            id="google-emu-password-toggle"
            onclick="window.toggleGoogleEmulatorPassword()"
            aria-label="Mostrar contraseña"
            aria-pressed="false"
            class="absolute inset-y-0 right-2.5 my-auto p-1 text-slate-400 hover:text-slate-700 rounded-lg"
          >
            <span id="google-emu-password-icon-wrap" class="flex items-center justify-center">
              <i data-lucide="eye" class="w-4 h-4"></i>
            </span>
          </button>
        </div>
      </div>
      <div class="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
        <button type="button" onclick="window.switchGoogleEmulatorTab('accounts')" class="text-xs font-semibold text-slate-600 hover:text-slate-900">
          ← Ver cuentas guardadas
        </button>
        <button type="submit" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors">
          Siguiente
        </button>
      </div>
    </form>
  `;

  const consentStepHTML = selectedUser ? `
    <div class="space-y-4">
      <div class="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
        <div class="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center shrink-0">
          ${escapeHtml((selectedUser.nombre || 'AC').split(' ').map(p => p[0]).join('').substring(0, 2).toUpperCase())}
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-xs font-bold text-slate-900 truncate">${escapeHtml(selectedUser.nombre)}</p>
          <p class="text-[11px] text-slate-500 truncate">${escapeHtml(selectedUser.correo)}</p>
        </div>
        <span class="px-2 py-0.5 rounded-md border text-[10px] font-bold ${roleBadgeClasses[selectedUser.rol] || roleBadgeClasses.admin}">
          ${roleLabels[selectedUser.rol] || 'Administrador'}
        </span>
      </div>

      <div class="p-4 rounded-2xl border border-slate-200 bg-white space-y-2.5">
        <p class="text-xs font-semibold text-slate-800">AgroControl solicita verificación privada</p>
        <ul class="space-y-2 text-[11px] text-slate-600">
          <li class="flex items-center gap-2">
            <i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-emerald-600 shrink-0"></i>
            <span>Confirmar identidad de correo Google autorizado</span>
          </li>
          <li class="flex items-center gap-2">
            <i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-emerald-600 shrink-0"></i>
            <span>Cargar permisos del rol <strong>${roleLabels[selectedUser.rol] || 'Administrador'}</strong></span>
          </li>
        </ul>
      </div>

      <div class="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
        <button type="button" onclick="window.switchGoogleEmulatorTab('accounts')" class="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">
          Cambiar cuenta
        </button>
        <button type="button" onclick="window.confirmGoogleEmulatorSignIn()" class="px-5 py-2 bg-[#1B794B] hover:bg-[#166534] text-white font-semibold text-xs rounded-xl shadow-xs transition-colors">
          Permitir y continuar
        </button>
      </div>
    </div>
  ` : '';

  const bodyHTML = `
    <div class="space-y-4">
      <!-- Simulated Google Account Bar -->
      <div class="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div class="flex items-center gap-2">
          <svg aria-hidden="true" viewBox="0 0 48 48" class="w-4 h-4 shrink-0">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.75 7.18l7.7 5.98c4.5-4.16 7.09-10.3 7.09-17.63z"/>
            <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19z"/>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.82l-7.7-5.98c-2.14 1.44-4.89 2.3-8.2 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
          </svg>
          <span class="text-xs font-semibold text-slate-700">Acceso con Google (Emulador)</span>
        </div>
        <span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
          Privado
        </span>
      </div>

      ${isConsentStep ? '' : `
      <!-- Emulator Tabs -->
      <div class="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected="${!isOtherTab ? 'true' : 'false'}"
          onclick="window.switchGoogleEmulatorTab('accounts')"
          class="py-1.5 px-3 rounded-lg text-xs font-semibold transition-all ${!isOtherTab ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'}"
        >
          Elegir cuenta
        </button>
        <button
          type="button"
          role="tab"
          aria-selected="${isOtherTab ? 'true' : 'false'}"
          onclick="window.switchGoogleEmulatorTab('other')"
          class="py-1.5 px-3 rounded-lg text-xs font-semibold transition-all ${isOtherTab ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'}"
        >
          Usar otra cuenta
        </button>
      </div>
      `}

      ${googleEmulatorState.errorMessage ? `
        <div class="flex items-start gap-2 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2.5" role="alert">
          <i data-lucide="shield-alert" class="w-4 h-4 shrink-0 mt-0.5"></i>
          <span>${escapeHtml(googleEmulatorState.errorMessage)}</span>
        </div>
      ` : ''}

      ${isConsentStep ? consentStepHTML : (isOtherTab ? otherTabHTML : accountsTabHTML)}
    </div>
  `;

  container.innerHTML = renderModalWrapper('Continuar con Google', 'shield-check', bodyHTML);
  if (window.lucide) window.lucide.createIcons();
}

window.handleGoogleSignIn = function() {
  googleEmulatorState.activeTab = 'accounts';
  googleEmulatorState.selectedEmail = '';
  googleEmulatorState.showPassword = false;
  googleEmulatorState.errorMessage = '';
  renderGoogleEmulatorModal();
};

window.switchGoogleEmulatorTab = function(tabName) {
  googleEmulatorState.activeTab = tabName === 'other' ? 'other' : 'accounts';
  googleEmulatorState.showPassword = false;
  googleEmulatorState.errorMessage = '';
  if (googleEmulatorState.activeTab === 'accounts') {
    googleEmulatorState.selectedEmail = '';
  }
  renderGoogleEmulatorModal();
};

window.toggleGoogleEmulatorPassword = function() {
  const input = document.getElementById('google-emu-password');
  const iconWrap = document.getElementById('google-emu-password-icon-wrap');
  const toggleBtn = document.getElementById('google-emu-password-toggle');
  if (!input) return;
  const nextVisible = input.type === 'password';
  input.type = nextVisible ? 'text' : 'password';
  googleEmulatorState.showPassword = nextVisible;
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-pressed', nextVisible ? 'true' : 'false');
    toggleBtn.setAttribute('aria-label', nextVisible ? 'Ocultar contraseña' : 'Mostrar contraseña');
  }
  if (iconWrap) {
    iconWrap.innerHTML = `<i data-lucide="${nextVisible ? 'eye-off' : 'eye'}" class="w-4 h-4"></i>`;
    if (window.lucide) window.lucide.createIcons();
  }
};

window.selectGoogleEmulatorAccount = function(email) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const matched = state.users.find(u => u.correo && u.correo.toLowerCase() === cleanEmail);
  if (!matched) {
    googleEmulatorState.errorMessage = 'Acceso denegado: este correo no está autorizado en AgroControl.';
    renderGoogleEmulatorModal();
    return;
  }
  if (matched.estado === 'inactivo') {
    googleEmulatorState.errorMessage = `La cuenta ${matched.correo} está inactiva. Contacta al administrador.`;
    renderGoogleEmulatorModal();
    return;
  }
  googleEmulatorState.selectedEmail = matched.correo;
  googleEmulatorState.activeTab = 'consent';
  googleEmulatorState.errorMessage = '';
  renderGoogleEmulatorModal();
};

window.submitGoogleEmulatorEmail = function(event) {
  event.preventDefault();
  if (!validateForm(event)) return;
  const email = (event.currentTarget.elements.correo?.value || '').trim().toLowerCase();
  const password = event.currentTarget.elements.password?.value || '';
  googleEmulatorState.selectedEmail = email;
  if (password.trim().length < 4) {
    googleEmulatorState.errorMessage = 'Ingresa una contraseña de al menos 4 caracteres para continuar.';
    renderGoogleEmulatorModal();
    return;
  }
  const matched = state.users.find(u => u.correo && u.correo.toLowerCase() === email);
  if (!matched) {
    googleEmulatorState.errorMessage = `Acceso restringido: "${email}" no pertenece a los usuarios autorizados de esta página privada.`;
    renderGoogleEmulatorModal();
    return;
  }
  if (matched.estado === 'inactivo') {
    googleEmulatorState.errorMessage = `La cuenta "${email}" se encuentra inactiva. Solicita al administrador reactivarla.`;
    renderGoogleEmulatorModal();
    return;
  }
  googleEmulatorState.activeTab = 'consent';
  googleEmulatorState.showPassword = false;
  googleEmulatorState.errorMessage = '';
  renderGoogleEmulatorModal();
};

window.confirmGoogleEmulatorSignIn = function() {
  const cleanEmail = (googleEmulatorState.selectedEmail || '').trim().toLowerCase();
  const matched = state.users.find(u => u.correo && u.correo.toLowerCase() === cleanEmail);
  if (!matched) {
    googleEmulatorState.errorMessage = 'Acceso denegado: este correo no está autorizado.';
    googleEmulatorState.activeTab = 'accounts';
    renderGoogleEmulatorModal();
    return;
  }
  try {
    const loggedUser = state.setAuthenticatedUser({
      uid: `google-${matched.id}`,
      email: matched.correo,
      displayName: matched.nombre
    }, 'google-emulator');
    window.closeModal();
    updateUIState();
    window.showToast(`Bienvenido, ${loggedUser.nombre}.`);
  } catch (error) {
    googleEmulatorState.errorMessage = error?.message || 'No fue posible validar el acceso privado.';
    googleEmulatorState.activeTab = 'accounts';
    renderGoogleEmulatorModal();
  }
};


window.showLoginMessage = function(message, isError = true) {
  const feedback = document.getElementById('login-feedback');
  if (feedback) {
    feedback.textContent = message;
    feedback.className = isError
      ? 'text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2'
      : 'text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2';
    feedback.classList.remove('hidden');
  }
};

// ----------------------------------------------------
// MODALS & ACTIONS (Cultivo Edit, Producción Edit, etc.)
// ----------------------------------------------------
function renderModalWrapper(title, iconName, bodyHTML, maxWidthClass = 'max-w-lg') {
  return `
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div class="bg-white rounded-3xl shadow-2xl border border-slate-200/80 w-full ${maxWidthClass} overflow-hidden flex flex-col max-h-[92vh]">
        <div class="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div class="flex items-center gap-2.5">
            <div class="p-2 bg-emerald-50 text-emerald-700 rounded-xl">
              <i data-lucide="${iconName}" class="w-4 h-4"></i>
            </div>
            <h3 class="text-sm font-bold text-slate-900">${title}</h3>
          </div>
          <button onclick="window.closeModal()" class="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors">
            <i data-lucide="x" class="w-4 h-4"></i>
          </button>
        </div>
        <div class="p-4 sm:p-6 overflow-y-auto flex-1">
          ${bodyHTML}
        </div>
      </div>
    </div>
  `;
}

window.openFincaDetailModal = function(fincaId) {
  const container = document.getElementById('modal-container');
  if (!container) return;

  const f = state.fincas.find(item => item.id === fincaId);
  if (!f) return;
  const cultivoCount = getRecordsForFinca(state.cultivos, f.id).length;

  const isSelected = f.id === state.selectedFincaId;
  const statusClass = f.estado.includes('Saludable')
    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
    : f.estado.includes('Monitoreo')
      ? 'bg-amber-50 text-amber-700 border-amber-200'
      : 'bg-rose-50 text-rose-700 border-rose-200';

  const fincaLotes = state.getLotesForFinca(f.id);

  const bodyHTML = `
    <div class="space-y-5">
      <!-- Finca Photo Banner -->
      <div class="relative h-48 rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/80 shadow-inner">
        <img
          src="${f.imagen}"
          alt="${escapeHtml(f.nombre)}"
          class="w-full h-full object-cover"
          onerror="this.onerror=null; this.src='/images/finca_palmas.jpg';"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-5 text-white">
          <div class="flex items-center justify-between gap-2 mb-1">
            <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${statusClass}">
              ${escapeHtml(f.estado)}
            </span>
            ${isSelected ? `
              <span class="bg-[#1B794B] text-white text-[10px] font-bold px-2.5 py-1 rounded-lg shadow-sm">
                Finca Activa
              </span>
            ` : ''}
          </div>
          <h2 class="text-xl font-bold tracking-tight text-white">${escapeHtml(f.nombre)}</h2>
          <p class="text-xs text-slate-300 flex items-center gap-1 mt-0.5">
            <i data-lucide="map-pin" class="w-3.5 h-3.5 text-emerald-400"></i>
            ${escapeHtml(f.ubicacion)} · Responsable: ${escapeHtml(f.responsable)}
          </p>
        </div>
      </div>

      <!-- Quick Stats -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
        <div class="p-3 bg-slate-50 border border-slate-200/80 rounded-xl">
          <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Área Total</span>
          <p class="text-lg font-black text-slate-900 font-mono mt-0.5">${f.areaTotal} Ha</p>
        </div>
        <div class="p-3 bg-slate-50 border border-slate-200/80 rounded-xl">
          <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Cultivos</span>
          <p class="text-lg font-black text-slate-900 font-mono mt-0.5">${cultivoCount} Activos</p>
        </div>
        <div class="p-3 bg-slate-50 border border-slate-200/80 rounded-xl">
          <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Salud Finca</span>
          <p class="text-xs font-bold text-emerald-700 mt-1">${escapeHtml(f.estado)}</p>
        </div>
      </div>

      <!-- Technical Description -->
      <div class="p-3.5 bg-emerald-50/50 border border-emerald-100 rounded-2xl text-xs text-slate-700 space-y-1">
        <span class="font-bold text-emerald-900 flex items-center gap-1.5 text-xs">
          <i data-lucide="info" class="w-3.5 h-3.5 text-emerald-700"></i>
          Resumen Técnico del Predio
        </span>
        <p class="text-slate-600 text-[11px] leading-relaxed">
          ${f.descripcion || 'Predio tecnificado registrado en la plataforma AgroControl con telemetría continua.'}
        </p>
        <p class="text-slate-600 text-[11px]"><strong>Producto principal:</strong> ${escapeHtml(getFarmMainProduct(f) || 'No indicado')}</p>
      </div>

      <!-- Lotes en esta Finca -->
      <div class="space-y-2.5">
        <div class="flex items-center justify-between border-b border-slate-100 pb-1.5">
          <h4 class="font-bold text-slate-900 text-xs flex items-center gap-1.5">
            <i data-lucide="layers" class="w-3.5 h-3.5 text-emerald-700"></i>
            Lotes y Parcelas Asociadas (${fincaLotes.length})
          </h4>
          <span class="text-[10px] text-slate-400">Monitoreo activo</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          ${fincaLotes.map(l => `
            <div class="p-3 rounded-xl border border-slate-200/90 bg-white hover:bg-slate-50 transition-colors flex items-center justify-between">
              <div>
                <span class="font-bold text-xs text-slate-900 block">${l.identificador}</span>
                <span class="text-[11px] text-slate-500">${l.cultivoNombre} · ${l.area} Ha</span>
              </div>
              <div class="text-right">
                <span class="text-xs font-mono font-bold ${l.humedadSuelo < 40 ? 'text-amber-600' : 'text-emerald-600'}">
                  ${l.humedadSuelo}% Hum
                </span>
                <span class="block text-[9px] uppercase font-bold text-slate-400">${l.estado}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Actions -->
      <div class="flex flex-col sm:flex-row items-center justify-between gap-2 pt-4 border-t border-slate-100">
        <button type="button" onclick="window.closeModal()" class="w-full sm:w-auto px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-colors">
          Cerrar
        </button>

        <div class="flex items-center gap-2 w-full sm:w-auto">
          <button type="button" onclick="window.selectFincaAndClose('${f.id}')" class="flex-1 sm:flex-none px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white font-semibold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5">
            <i data-lucide="check" class="w-3.5 h-3.5"></i>
            <span>${isSelected ? 'Finca ya activa' : 'Seleccionar como Activa'}</span>
          </button>
        </div>
      </div>
    </div>
  `;

  container.innerHTML = renderModalWrapper(`Detalles de ${escapeHtml(f.nombre)}`, 'home', bodyHTML, 'max-w-2xl');
  if (window.lucide) window.lucide.createIcons();
};

window.selectFincaAndClose = function(fincaId) {
  state.selectedFincaId = fincaId;
  const fincaLotes = state.getLotesForFinca(fincaId);
  if (fincaLotes.length > 0) {
    state.selectedLoteId = fincaLotes[0].id;
  }
  state.save();
  window.closeModal();
  renderHeader();
  initNavigation();
  renderCurrentView();
};


window.openNewFincaModal = function() {
  const container = document.getElementById('modal-container');
  if (!container) return;

  const bodyHTML = `
    <form novalidate onsubmit="window.saveNewFincaSubmit(event)" class="space-y-4">
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Nombre de la Finca *</label>
        <input type="text" id="new-finca-nombre" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600" placeholder="ej. Finca Santa Bárbara" />
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Ubicación / Departamento *</label>
          <input type="text" id="new-finca-ubicacion" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600" placeholder="ej. Santander, Colombia" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Área Total (Ha) *</label>
          <input type="number" min="0.5" step="0.5" id="new-finca-area" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600" placeholder="100" />
        </div>
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Responsable / Administrador *</label>
        <input type="text" id="new-finca-resp" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600" value="${escapeHtml(state.currentUser ? state.currentUser.nombre : '')}" />
      </div>
      <div class="flex justify-end gap-2 pt-3 border-t border-slate-100">
        <button type="button" onclick="window.closeModal()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">Cancelar</button>
        <button type="submit" class="px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white font-semibold text-xs rounded-xl shadow-xs">Guardar Finca</button>
      </div>
    </form>
  `;

  container.innerHTML = renderModalWrapper('Registrar Nueva Finca', 'home', bodyHTML);
  if (window.lucide) window.lucide.createIcons();
};

window.saveNewFincaSubmit = function(event) {
  event.preventDefault();
  if (!state.currentUser || !validateForm(event)) return;
  const nombre = document.getElementById('new-finca-nombre').value.trim();
  const ubicacion = document.getElementById('new-finca-ubicacion').value.trim();
  const areaTotal = Number(document.getElementById('new-finca-area').value);
  const responsable = document.getElementById('new-finca-resp').value.trim();

  if (nombre && ubicacion && areaTotal) {
    const newFinca = {
      id: 'ter-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
      nombre,
      ubicacion,
      areaTotal,
      responsable,
      cultivosActivos: 1,
      sensoresActivos: 4,
      estado: 'Saludable',
      imagen: '/images/finca_palmas.jpg',
      descripcion: 'Predio registrado en AgroControl.'
    };
    state.fincas.push(newFinca);
    state.selectedFincaId = newFinca.id;
    state.selectedLoteId = state.getLotesForFinca(newFinca.id)[0]?.id || '';
    state.addAuditLog('Fincas', 'Registro', `Finca ${nombre} creada exitosamente.`);
    state.save();
    window.closeModal();
    renderHeader();
    renderCurrentView();
    window.showToast('Registro exitoso: finca creada correctamente.');
  }
};

window.openNewLoteModal = function(fincaId = '') {
  const container = document.getElementById('modal-container');
  if (!container) return;
  const visibleFincas = getVisibleFincas();
  if (!visibleFincas.length) {
    window.showToast('Primero debes registrar una finca para agregar lotes.');
    return;
  }
  const targetFincaId = fincaId || (state.activeFinca?.id || visibleFincas[0].id);
  const targetFinca = visibleFincas.find(f => f.id === targetFincaId) || visibleFincas[0];

  const fincaSelectorHTML = state.selectedFincaId === 'all' && !fincaId && visibleFincas.length > 1
    ? `
      <div>
        <label for="new-lote-terreno" class="block text-xs font-semibold text-slate-700 mb-1">Finca *</label>
        <select id="new-lote-terreno" name="terrenoId" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs">
          ${visibleFincas.map(f => `<option value="${f.id}" ${f.id === targetFinca.id ? 'selected' : ''}>${escapeHtml(f.nombre)}</option>`).join('')}
        </select>
      </div>
    `
    : `
      <input type="hidden" id="new-lote-terreno" name="terrenoId" value="${targetFinca.id}" />
      ${renderFarmNameField('new-lote-finca', targetFinca.nombre)}
    `;

  const bodyHTML = `
    <form novalidate onsubmit="window.saveNewLoteSubmit(event)" class="space-y-4">
      ${fincaSelectorHTML}
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Identificador del Lote *</label>
        <input type="text" id="new-lote-id" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600" placeholder="ej. Lote E - Cafetal Sur" />
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Cultivo Asignado *</label>
          <input type="text" id="new-lote-cultivo" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600" placeholder="ej. Café" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Área (Ha) *</label>
          <input type="number" min="0.1" step="0.1" id="new-lote-area" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600" placeholder="10" />
        </div>
      </div>
      <div class="flex justify-end gap-2 pt-3 border-t border-slate-100">
        <button type="button" onclick="window.closeModal()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">Cancelar</button>
        <button type="submit" class="px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white font-semibold text-xs rounded-xl shadow-xs">Guardar Lote</button>
      </div>
    </form>
  `;

  container.innerHTML = renderModalWrapper('Registrar Nuevo Lote', 'map', bodyHTML);
  if (window.lucide) window.lucide.createIcons();
};

window.saveNewLoteSubmit = function(event) {
  event.preventDefault();
  if (!validateForm(event)) return;
  const form = event.currentTarget;
  const terrenoId = form.elements.terrenoId?.value || state.activeFinca?.id || getVisibleFincas()[0]?.id || '';
  if (!terrenoId) {
    window.showToast('Selecciona una finca válida para registrar el lote.');
    return;
  }
  const identificador = document.getElementById('new-lote-id').value.trim();
  const cultivoNombre = document.getElementById('new-lote-cultivo').value.trim();
  const area = Number(document.getElementById('new-lote-area').value);

  if (identificador && cultivoNombre && area) {
    const newLote = {
      id: 'lot-' + Date.now(),
      terrenoId,
      identificador,
      cultivoNombre,
      area,
      estado: 'Saludable',
      humedadSuelo: 60,
      sensoresCount: 2,
      ultimaActualizacion: 'ahora',
      tipoSuelo: 'Franco',
      color: '#22c55e',
      notas: 'Lote creado recientemente.'
    };
    state.lotes.push(newLote);
    state.selectedLoteId = newLote.id;
    state.addAuditLog('Lotes', 'Registro', `Lote ${identificador} agregado a finca.`);
    state.save();
    window.closeModal();
    renderCurrentView();
    window.showToast('Registro exitoso: lote creado correctamente.');
  }
};

function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

function renderFarmNameField(id, fincaNombre = state.activeFinca?.nombre || 'Según lote seleccionado') {
  return `
    <div>
      <label for="${id}" class="block text-xs font-semibold text-slate-700 mb-1">Nombre de la finca</label>
      <input id="${id}" name="fincaNombre" value="${escapeHtml(fincaNombre)}" readonly aria-readonly="true" class="w-full px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-xs text-slate-600 cursor-not-allowed" />
    </div>
  `;
}

function getFincaNombreForLote(lote) {
  return state.fincas.find(item => item.id === lote?.terrenoId)?.nombre || state.activeFinca?.nombre || '';
}

function getLoteOptions(selectedId = '') {
  return state.getLotesForFinca(state.selectedFincaId).map(lote => {
    const fincaPrefix = state.selectedFincaId === 'all' ? `${getFincaNombreForLote(lote)} · ` : '';
    return `
      <option value="${lote.id}" ${lote.id === selectedId ? 'selected' : ''}>
        ${escapeHtml(fincaPrefix + lote.identificador)} · ${escapeHtml(lote.cultivoNombre)}
      </option>
    `;
  }).join('');
}

function openRegistrationModal(title, icon, formHTML) {
  const container = document.getElementById('modal-container');
  if (!container) return;
  container.innerHTML = renderModalWrapper(title, icon, formHTML);
  if (window.lucide) window.lucide.createIcons();
}

window.openNewCultivoModal = function() {
  const lotes = state.getLotesForFinca(state.selectedFincaId);
  if (!lotes.length) {
    window.showToast('Primero debes registrar una finca y un lote para agregar cultivos.');
    return;
  }
  const today = getTodayDate();
  const bodyHTML = `
    <form novalidate onsubmit="window.saveNewCultivoSubmit(event)" class="space-y-4">
      ${renderFarmNameField('new-cul-finca')}
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label for="new-cul-nombre" class="block text-xs font-semibold text-slate-700 mb-1">Nombre del cultivo *</label>
          <input id="new-cul-nombre" name="nombre" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" placeholder="ej. Café" />
        </div>
        <div>
          <label for="new-cul-variedad" class="block text-xs font-semibold text-slate-700 mb-1">Variedad *</label>
          <input id="new-cul-variedad" name="variedad" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" placeholder="ej. Castillo" />
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label for="new-cul-tipo" class="block text-xs font-semibold text-slate-700 mb-1">Tipo de cultivo *</label>
          <select id="new-cul-tipo" name="tipoCultivo" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs">
            <option value="Hortaliza">Hortaliza</option>
            <option value="Perenne">Perenne</option>
            <option value="Cereal">Cereal</option>
            <option value="Tubérculo">Tubérculo</option>
            <option value="Frutal">Frutal</option>
          </select>
        </div>
        <div>
          <label for="new-cul-lote" class="block text-xs font-semibold text-slate-700 mb-1">Lote asignado *</label>
          <select id="new-cul-lote" name="loteId" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs">
            ${lotes.map(lote => {
              const fincaPrefix = state.selectedFincaId === 'all' ? `${getFincaNombreForLote(lote)} · ` : '';
              return `<option value="${lote.id}">${escapeHtml(fincaPrefix + lote.identificador)}</option>`;
            }).join('')}
          </select>
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label for="new-cul-area" class="block text-xs font-semibold text-slate-700 mb-1">Área sembrada (Ha) *</label>
          <input id="new-cul-area" name="area" type="number" min="0.1" step="0.1" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
        </div>
        <div>
          <label for="new-cul-density" class="block text-xs font-semibold text-slate-700 mb-1">Densidad de plantas</label>
          <input id="new-cul-density" name="densidad" type="number" min="0" step="1" value="0" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label for="new-cul-siembra" class="block text-xs font-semibold text-slate-700 mb-1">Fecha de siembra *</label>
          <input id="new-cul-siembra" name="fechaSiembra" type="date" value="${today}" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
        </div>
        <div>
          <label for="new-cul-cosecha" class="block text-xs font-semibold text-slate-700 mb-1">Cosecha estimada *</label>
          <input id="new-cul-cosecha" name="fechaCosecha" type="date" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
        </div>
      </div>
      <div>
        <label for="new-cul-notas" class="block text-xs font-semibold text-slate-700 mb-1">Observaciones</label>
        <textarea id="new-cul-notas" name="notas" rows="2" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"></textarea>
      </div>
      <div class="flex justify-end gap-2 pt-3 border-t border-slate-100">
        <button type="button" onclick="window.closeModal()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">Cancelar</button>
        <button type="submit" class="px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white font-semibold text-xs rounded-xl">Guardar cultivo</button>
      </div>
    </form>
  `;
  openRegistrationModal('Registrar Cultivo', 'sprout', bodyHTML);
};

window.saveNewCultivoSubmit = function(event) {
  event.preventDefault();
  if (!validateForm(event)) return;
  const form = event.currentTarget;
  const lote = state.getLotesForFinca(state.selectedFincaId).find(item => item.id === form.elements.loteId.value);
  if (!lote) {
    window.showToast('Selecciona un lote válido para el cultivo.');
    return;
  }
  const nombre = form.elements.nombre.value.trim();
  const cultivo = {
    id: 'cul-' + Date.now(),
    terrenoId: lote.terrenoId,
    fincaNombre: getFincaNombreForLote(lote),
    loteId: lote.id,
    loteNombre: lote.identificador,
    nombre,
    tipoCultivo: form.elements.tipoCultivo.value,
    variedad: form.elements.variedad.value.trim(),
    fechaSiembra: form.elements.fechaSiembra.value,
    fechaCosechaEstimada: form.elements.fechaCosecha.value,
    areaSembrada: Number(form.elements.area.value),
    densidadPlantas: Number(form.elements.densidad.value) || 0,
    etapaCrecimiento: 'Desarrollo',
    estado: 'Saludable',
    humedad: lote.humedadSuelo,
    temperatura: '—',
    radiacion: '—',
    ph: 6.0,
    notas: form.elements.notas.value.trim() || 'Cultivo registrado recientemente.'
  };
  state.cultivos.unshift(cultivo);
  lote.cultivoNombre = nombre;
  state.addAuditLog('Cultivos', 'Registro', `Cultivo ${nombre} agregado a ${lote.identificador}.`);
  state.save();
  window.closeModal();
  renderCurrentView();
  window.showToast('Registro exitoso: cultivo creado correctamente.');
};

window.openNewActividadModal = function(cultivoId = '') {
  if (state.currentRole === 'tecnico') return;
  const lotes = state.getLotesForFinca(state.selectedFincaId);
  if (!lotes.length) {
    window.showToast('Primero debes tener una finca con lotes para registrar una actividad.');
    return;
  }
  const cultivo = state.cultivos.find(item => item.id === cultivoId && lotes.some(l => l.id === item.loteId));
  const loteInicial = cultivo?.loteId || (lotes.some(l => l.id === state.selectedLoteId) ? state.selectedLoteId : lotes[0].id);
  const fincaLabel = state.activeFinca?.nombre || 'Según lote seleccionado';
  const bodyHTML = `
    <form novalidate onsubmit="window.saveNewActividadSubmit(event)" class="space-y-4">
      ${renderFarmNameField('new-act-finca', fincaLabel)}
      <div>
        <label for="new-act-tipo" class="block text-xs font-semibold text-slate-700 mb-1">Tipo de actividad *</label>
        <select id="new-act-tipo" name="tipo" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs">
          <option value="Riego">Riego</option>
          <option value="Fertilización">Fertilización</option>
          <option value="Inspección">Inspección</option>
          <option value="Poda">Poda</option>
          <option value="Control fitosanitario">Control fitosanitario</option>
          <option value="Otra labor">Otra labor</option>
        </select>
      </div>
      <div>
        <label for="new-act-lote" class="block text-xs font-semibold text-slate-700 mb-1">Lote *</label>
        <select id="new-act-lote" name="loteId" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs">${getLoteOptions(loteInicial)}</select>
      </div>
      <div>
        <label for="new-act-description" class="block text-xs font-semibold text-slate-700 mb-1">Descripción *</label>
        <textarea id="new-act-description" name="descripcion" required minlength="3" rows="3" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" placeholder="Describe la labor realizada"></textarea>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label for="new-act-date" class="block text-xs font-semibold text-slate-700 mb-1">Fecha *</label>
          <input id="new-act-date" name="fecha" type="date" value="${getTodayDate()}" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
        </div>
        <div>
          <label for="new-act-owner" class="block text-xs font-semibold text-slate-700 mb-1">Responsable *</label>
          <input id="new-act-owner" name="responsable" value="${escapeHtml(state.currentUser?.nombre || '')}" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
        </div>
      </div>
      <div class="flex justify-end gap-2 pt-3 border-t border-slate-100">
        <button type="button" onclick="window.closeModal()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">Cancelar</button>
        <button type="submit" class="px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white font-semibold text-xs rounded-xl">Guardar actividad</button>
      </div>
    </form>
  `;
  openRegistrationModal('Registrar Actividad', 'calendar-check', bodyHTML);
};

window.saveNewActividadSubmit = function(event) {
  event.preventDefault();
  if (state.currentRole === 'tecnico') return;
  if (!validateForm(event)) return;
  const form = event.currentTarget;
  const lote = state.getLotesForFinca(state.selectedFincaId).find(item => item.id === form.elements.loteId.value);
  if (!lote) {
    window.showToast('Selecciona un lote válido para la actividad.');
    return;
  }
  const cultivo = state.cultivos.find(item => item.loteId === lote.id);
  const actividad = {
    id: 'act-' + Date.now(),
    clienteId: state.currentUser?.id || '',
    cultivoId: cultivo?.id || '',
    loteId: lote.id,
    terrenoId: lote.terrenoId,
    fincaNombre: getFincaNombreForLote(lote),
    tipoActividad: form.elements.tipo.value,
    descripcion: form.elements.descripcion.value.trim(),
    fecha: form.elements.fecha.value,
    responsable: form.elements.responsable.value.trim(),
    estado: 'realizada'
  };
  state.actividades.unshift(actividad);
  state.addAuditLog('Actividades', 'Registro', `${actividad.tipoActividad} registrada por ${state.currentUser?.nombre || 'usuario'} en ${lote.identificador}.`);
  state.save();
  window.closeModal();
  renderCurrentView();
  window.showToast('Registro exitoso: actividad guardada correctamente.');
};

window.openNewProduccionModal = function() {
  const lotes = state.getLotesForFinca(state.selectedFincaId);
  if (!lotes.length) {
    window.showToast('Primero debes tener una finca con lotes para registrar una cosecha.');
    return;
  }
  const bodyHTML = `
    <form novalidate onsubmit="window.saveNewProduccionSubmit(event)" class="space-y-4">
      ${renderFarmNameField('new-prod-finca')}
      <div>
        <label for="new-prod-lote" class="block text-xs font-semibold text-slate-700 mb-1">Lote cosechado *</label>
        <select id="new-prod-lote" name="loteId" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs">${getLoteOptions()}</select>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label for="new-prod-quantity" class="block text-xs font-semibold text-slate-700 mb-1">Cantidad (Kg) *</label>
          <input id="new-prod-quantity" name="cantidad" type="number" min="0.1" step="0.1" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
        </div>
        <div>
          <label for="new-prod-date" class="block text-xs font-semibold text-slate-700 mb-1">Fecha de cosecha *</label>
          <input id="new-prod-date" name="fecha" type="date" value="${getTodayDate()}" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
        </div>
      </div>
      <div>
        <label for="new-prod-quality" class="block text-xs font-semibold text-slate-700 mb-1">Calidad *</label>
        <select id="new-prod-quality" name="calidad" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs">
          <option>Alta (Primera / Exportación)</option>
          <option>Media (Segunda / Nacional)</option>
          <option>Estándar / Procesamiento</option>
        </select>
      </div>
      <div>
        <label for="new-prod-destination" class="block text-xs font-semibold text-slate-700 mb-1">Comprador o destino *</label>
        <input id="new-prod-destination" name="destino" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
      </div>
      <div class="flex justify-end gap-2 pt-3 border-t border-slate-100">
        <button type="button" onclick="window.closeModal()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">Cancelar</button>
        <button type="submit" class="px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white font-semibold text-xs rounded-xl">Guardar cosecha</button>
      </div>
    </form>
  `;
  openRegistrationModal('Registrar Cosecha', 'package', bodyHTML);
};

window.saveNewProduccionSubmit = function(event) {
  event.preventDefault();
  if (!validateForm(event)) return;
  const form = event.currentTarget;
  const lote = state.getLotesForFinca(state.selectedFincaId).find(item => item.id === form.elements.loteId.value);
  if (!lote) {
    window.showToast('Selecciona un lote válido para la cosecha.');
    return;
  }
  const cantidad = Number(form.elements.cantidad.value);
  const cultivo = state.cultivos.find(item => item.loteId === lote.id);
  const finca = state.fincas.find(item => item.id === lote.terrenoId);
  state.produccion.unshift({
    id: 'prod-' + Date.now(),
    cultivoId: cultivo?.id || '',
    loteId: lote.identificador,
    terrenoId: lote.terrenoId,
    fincaNombre: finca?.nombre || getFincaNombreForLote(lote),
    cantidad,
    unidadMedida: 'Kg',
    fechaCosecha: form.elements.fecha.value,
    calidad: form.elements.calidad.value,
    compradorDestino: form.elements.destino.value.trim(),
    rendimientoHa: lote.area > 0 ? Number((cantidad / lote.area).toFixed(1)) : 0
  });
  state.addAuditLog('Producción', 'Registro', `Cosecha de ${cantidad} Kg registrada en ${lote.identificador}.`);
  state.save();
  window.closeModal();
  renderCurrentView();
  window.showToast('Registro exitoso: cosecha agregada correctamente.');
};

window.openProgramarRiegoModal = function(loteNombre, fincaId = '') {
  const container = document.getElementById('modal-container');
  if (!container) return;
  const scopedFincaId = fincaId || (state.selectedFincaId === 'all' ? getVisibleFincas()[0]?.id || '' : state.selectedFincaId);
  const fincaNombre = state.fincas.find(f => f.id === scopedFincaId)?.nombre || state.activeFinca?.nombre || '';

  const bodyHTML = `
    <form novalidate onsubmit="window.saveProgramarRiegoSubmit(event, '${escapeHtml(loteNombre)}', '${escapeHtml(scopedFincaId)}')" class="space-y-4">
      ${renderFarmNameField('riego-finca', fincaNombre)}
      <div class="p-3 bg-emerald-50 rounded-xl text-xs text-emerald-800">
        Programando riego de precisión para <strong>${escapeHtml(loteNombre)}</strong> mediante electrobomba automatizada.
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Duración (minutos) *</label>
          <input type="number" min="1" id="riego-minutos" value="45" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Hora Programada *</label>
          <input type="time" id="riego-hora" value="18:00" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white" />
        </div>
      </div>
      <div class="flex justify-end gap-2 pt-3 border-t border-slate-100">
        <button type="button" onclick="window.closeModal()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">Cancelar</button>
        <button type="submit" class="px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white font-semibold text-xs rounded-xl shadow-xs">Iniciar / Programar Riego</button>
      </div>
    </form>
  `;

  container.innerHTML = renderModalWrapper(`Programar Riego en ${escapeHtml(loteNombre)}`, 'droplets', bodyHTML);
  if (window.lucide) window.lucide.createIcons();
};

window.saveProgramarRiegoSubmit = function(event, loteNombre, fincaId = '') {
  event.preventDefault();
  if (!validateForm(event)) return;
  const searchFincaId = fincaId || state.selectedFincaId;
  const lote = state.getLotesForFinca(searchFincaId).find(item => item.identificador === loteNombre)
    || state.lotes.find(item => item.identificador === loteNombre);
  if (!lote) {
    window.showToast('No se encontró el lote para programar el riego.');
    return;
  }
  const minutos = document.getElementById('riego-minutos').value;
  const hora = document.getElementById('riego-hora').value;

  state.actividades.unshift({
    id: 'act-' + Date.now(),
    cultivoId: state.cultivos.find(item => item.loteId === lote.id)?.id || '',
    loteId: loteNombre,
    terrenoId: lote.terrenoId,
    fincaNombre: getFincaNombreForLote(lote),
    tipoActividad: 'Riego Programado',
    descripcion: `Riego por goteo (${minutos} min a las ${hora})`,
    fecha: 'Hoy ' + hora,
    responsable: state.currentUser ? state.currentUser.nombre : 'Operador',
    estado: 'programada'
  });

  state.addAuditLog('Riego', 'Programación', `Riego programado en ${loteNombre} (${minutos} min)`);
  state.save();
  window.closeModal();
  renderCurrentView();
  window.showToast('Riego programado correctamente.');
};

// Update Producción Modal (RF-034 preserved)
window.editProduccionModal = function(prodId) {
  const container = document.getElementById('modal-container');
  if (!container) return;

  const prod = state.produccion.find(p => p.id === prodId);
  if (!prod) return;
  const fincaNombre = prod.fincaNombre ||
    state.fincas.find(item => item.id === prod.terrenoId)?.nombre ||
    state.activeFinca?.nombre ||
    '';

  const bodyHTML = `
    <form novalidate onsubmit="window.updateProduccionSubmit(event, '${prod.id}')" class="space-y-4">
      ${renderFarmNameField('edit-prod-finca', fincaNombre)}
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Cantidad Cosechada (Kg) *</label>
          <input type="number" min="0.5" step="0.5" id="edit-prod-cant" value="${prod.cantidad}" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Calidad *</label>
          <select id="edit-prod-calidad" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white">
            <option value="Alta (Primera / Exportación)" ${prod.calidad.includes('Alta') ? 'selected' : ''}>Alta (Primera / Exportación)</option>
            <option value="Media (Segunda / Nacional)" ${prod.calidad.includes('Media') ? 'selected' : ''}>Media (Segunda / Nacional)</option>
            <option value="Estándar / Procesamiento" ${prod.calidad.includes('Estándar') ? 'selected' : ''}>Estándar / Procesamiento</option>
          </select>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Fecha Cosecha *</label>
          <input type="date" id="edit-prod-fecha" value="${prod.fechaCosecha}" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Comprador Destino *</label>
          <input type="text" id="edit-prod-destino" value="${escapeHtml(prod.compradorDestino)}" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white" />
        </div>
      </div>
      <div class="flex justify-end gap-2 pt-3 border-t border-slate-100">
        <button type="button" onclick="window.closeModal()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">Cancelar</button>
        <button type="submit" class="px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white font-semibold text-xs rounded-xl shadow-xs">Actualizar Producción (RF-034)</button>
      </div>
    </form>
  `;

  container.innerHTML = renderModalWrapper('Actualizar Datos de Producción (RF-034)', 'package', bodyHTML);
  if (window.lucide) window.lucide.createIcons();
};

window.updateProduccionSubmit = function(event, prodId) {
  event.preventDefault();
  if (!validateForm(event)) return;
  const prod = state.produccion.find(p => p.id === prodId);
  if (!prod) return;

  prod.cantidad = Number(document.getElementById('edit-prod-cant').value);
  prod.calidad = document.getElementById('edit-prod-calidad').value;
  prod.fechaCosecha = document.getElementById('edit-prod-fecha').value;
  prod.compradorDestino = document.getElementById('edit-prod-destino').value.trim();

  state.addAuditLog('Producción', 'Actualización', `Cosecha #${prod.id} actualizada: ${prod.cantidad} Kg a ${prod.compradorDestino} (RF-034)`);
  state.save();
  window.closeModal();
  renderCurrentView();
  window.showToast('Producción actualizada correctamente.');
};

// Update Cultivo Modal (RF-019 preserved)
window.editCultivoModal = function(cultivoId) {
  const container = document.getElementById('modal-container');
  if (!container) return;

  const c = state.cultivos.find(item => item.id === cultivoId);
  if (!c) return;
  const fincaNombre = c.fincaNombre ||
    state.fincas.find(item => item.id === c.terrenoId)?.nombre ||
    state.activeFinca?.nombre ||
    '';

  const bodyHTML = `
    <form novalidate onsubmit="window.updateCultivoSubmit(event, '${c.id}')" class="space-y-4">
      ${renderFarmNameField('edit-cul-finca', fincaNombre)}
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Nombre del Cultivo *</label>
        <input type="text" id="edit-cul-nombre" value="${escapeHtml(c.nombre)}" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white" />
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Variedad *</label>
          <input type="text" id="edit-cul-variedad" value="${escapeHtml(c.variedad)}" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Área Sembrada (Ha) *</label>
          <input type="number" min="0.1" step="0.1" id="edit-cul-area" value="${c.areaSembrada}" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white" />
        </div>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Fecha Siembra *</label>
          <input type="date" id="edit-cul-siembra" value="${c.fechaSiembra}" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Cosecha Estimada *</label>
          <input type="date" id="edit-cul-cosecha" value="${c.fechaCosechaEstimada}" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white" />
        </div>
      </div>
      <div class="flex justify-end gap-2 pt-3 border-t border-slate-100">
        <button type="button" onclick="window.closeModal()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">Cancelar</button>
        <button type="submit" class="px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white font-semibold text-xs rounded-xl shadow-xs">Actualizar Cultivo (RF-019)</button>
      </div>
    </form>
  `;

  container.innerHTML = renderModalWrapper('Actualizar Datos de Cultivo (RF-019)', 'sprout', bodyHTML);
  if (window.lucide) window.lucide.createIcons();
};

window.updateCultivoSubmit = function(event, cultivoId) {
  event.preventDefault();
  if (!validateForm(event)) return;
  const c = state.cultivos.find(item => item.id === cultivoId);
  if (!c) return;

  c.nombre = document.getElementById('edit-cul-nombre').value.trim();
  c.variedad = document.getElementById('edit-cul-variedad').value.trim();
  c.areaSembrada = Number(document.getElementById('edit-cul-area').value);
  c.fechaSiembra = document.getElementById('edit-cul-siembra').value;
  c.fechaCosechaEstimada = document.getElementById('edit-cul-cosecha').value;

  state.addAuditLog('Cultivos', 'Actualización', `Cultivo ${c.nombre} actualizado (RF-019).`);
  state.save();
  window.closeModal();
  renderCurrentView();
  window.showToast('Cultivo actualizado correctamente.');
};

window.exportCSVAction = function() {
  const baseProduccion = getVisibleRecords(state.produccion);
  const records = state.tecnicoLoteFilter
    ? baseProduccion.filter(p => doesRecordMatchLote(p, state.tecnicoLoteFilter))
    : baseProduccion;
  if (!records.length) {
    window.showToast('No hay cosechas visibles para exportar.');
    return;
  }
  const csvCell = value => `"${String(value ?? '').replace(/"/g, '""')}"`;
  const rows = [
    ['Fecha', 'Finca', 'Lote', 'Cantidad', 'Unidad', 'Rendimiento (Kg/Ha)', 'Calidad', 'Comprador Destino'],
    ...records.map(p => {
      const fincaNombre = p.fincaNombre || state.fincas.find(f => f.id === getRecordFincaId(p))?.nombre || '';
      return [
        p.fechaCosecha,
        fincaNombre,
        getLotDisplayLabel(p.loteId),
        p.cantidad,
        p.unidadMedida,
        p.rendimientoHa ? p.rendimientoHa.toFixed(1) : '',
        p.calidad,
        p.compradorDestino
      ];
    })
  ];
  const csv = '\uFEFF' + rows.map(row => row.map(csvCell).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.setAttribute('href', url);
  a.setAttribute('download', `Reporte_Produccion_AgroControl_${Date.now()}.csv`);
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => window.URL.revokeObjectURL(url), 1000);
  window.showToast('Reporte CSV exportado correctamente.');
};

window.resolverAlerta = function(alertaId) {
  const alerta = state.alertas.find(a => a.id === alertaId);
  if (!alerta) return;
  state.alertas = state.alertas.filter(a => a.id !== alertaId);
  state.save();
  renderHeader();
  initNavigation();
  renderCurrentView();
  window.showToast('Alerta marcada como atendida.');
};

window.openUserModal = function(userId = '') {
  if (state.currentRole !== 'admin') return;
  const existingUser = userId ? state.users.find(u => u.id === userId && u.rol === 'tecnico') : null;
  if (userId && !existingUser) return;
  const isEditing = Boolean(existingUser);

  const bodyHTML = `
    <form novalidate onsubmit="window.saveUserSubmit(event, '${escapeHtml(userId)}')" class="space-y-4">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label for="user-form-nombre" class="block text-xs font-semibold text-slate-700 mb-1">Nombre completo *</label>
          <input id="user-form-nombre" name="nombre" required value="${escapeHtml(existingUser?.nombre || '')}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" placeholder="ej. Laura Martínez" />
        </div>
        <div>
          <label for="user-form-correo" class="block text-xs font-semibold text-slate-700 mb-1">Correo de Google autorizado *</label>
          <input id="user-form-correo" name="correo" type="email" required value="${escapeHtml(existingUser?.correo || '')}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" placeholder="nombre@gmail.com" />
        </div>
      </div>

      <p class="text-[11px] text-slate-500 bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-2">
        Solo se autorizan cuentas con rol de <strong>Técnico</strong>. El acceso se realizará únicamente con <strong>Continuar con Google</strong> usando este correo.
      </p>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label for="user-form-documento" class="block text-xs font-semibold text-slate-700 mb-1">Documento</label>
          <input id="user-form-documento" name="documento" value="${escapeHtml(existingUser?.documento || '')}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" placeholder="Número de documento" />
        </div>
        <div>
          <label for="user-form-telefono" class="block text-xs font-semibold text-slate-700 mb-1">Teléfono</label>
          <input id="user-form-telefono" name="telefono" value="${escapeHtml(existingUser?.telefono || '')}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" placeholder="ej. 3101234567" />
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label for="user-form-rol" class="block text-xs font-semibold text-slate-700 mb-1">Rol asignado</label>
          <input id="user-form-rol" type="text" value="Técnico" readonly aria-readonly="true" class="w-full px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-xs font-semibold text-indigo-800 cursor-not-allowed" />
          <input type="hidden" name="rol" value="tecnico" />
        </div>
        <div>
          <label for="user-form-estado" class="block text-xs font-semibold text-slate-700 mb-1">Estado *</label>
          <select id="user-form-estado" name="estado" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs">
            <option value="activo" ${existingUser?.estado !== 'inactivo' ? 'selected' : ''}>Activo</option>
            <option value="inactivo" ${existingUser?.estado === 'inactivo' ? 'selected' : ''}>Inactivo</option>
          </select>
        </div>
      </div>

      <div class="flex justify-end gap-2 pt-3 border-t border-slate-100">
        <button type="button" onclick="window.closeModal()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">Cancelar</button>
        <button type="submit" class="px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white font-semibold text-xs rounded-xl">${isEditing ? 'Guardar cambios' : 'Agregar técnico'}</button>
      </div>
    </form>
  `;

  openRegistrationModal(isEditing ? 'Editar Técnico Autorizado' : 'Agregar Técnico (Google)', 'user-plus', bodyHTML);
};

window.saveUserSubmit = function(event, userId = '') {
  event.preventDefault();
  if (state.currentRole !== 'admin') return;
  if (!validateForm(event)) return;

  const form = event.currentTarget;
  const nombre = form.elements.nombre.value.trim();
  const correo = form.elements.correo.value.trim().toLowerCase();
  const documento = form.elements.documento.value.trim();
  const telefono = form.elements.telefono.value.trim();
  const rol = 'tecnico';
  const estado = form.elements.estado.value;

  const showError = msg => {
    let feedback = form.querySelector('[data-form-feedback]');
    if (!feedback) {
      feedback = document.createElement('p');
      feedback.dataset.formFeedback = '';
      feedback.className = 'text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2';
      feedback.setAttribute('role', 'alert');
      form.prepend(feedback);
    }
    feedback.textContent = msg;
  };

  const duplicateEmailUser = state.users.find(u => u.correo && u.correo.toLowerCase() === correo && u.id !== userId);
  if (duplicateEmailUser) {
    showError('Ya existe otro usuario registrado con ese correo electrónico.');
    return;
  }

  if (userId) {
    const target = state.users.find(u => u.id === userId && u.rol === 'tecnico');
    if (!target) return;
    target.nombre = nombre;
    target.correo = correo;
    target.documento = documento;
    target.telefono = telefono;
    target.rol = rol;
    target.estado = estado;
    target.authProvider = 'google-emulator';
    delete target.fincaIds;
    delete target.fincaId;
    state.addAuditLog('Usuarios', 'Actualización', `Técnico autorizado ${nombre} (${correo}) actualizado.`);
    window.showToast('Técnico actualizado correctamente.');
  } else {
    const newUser = {
      id: 'usr-' + Date.now(),
      authProvider: 'google-emulator',
      nombre,
      documento,
      correo,
      telefono,
      rol,
      estado
    };
    state.users.unshift(newUser);
    state.addAuditLog('Usuarios', 'Autorización', `Técnico ${nombre} (${correo}) agregado.`);
    window.showToast('Técnico agregado correctamente.');
  }

  state.save();
  window.closeModal();
  renderHeader();
  initNavigation();
  renderCurrentView();
};

window.toggleUserStatus = function(userId) {
  if (state.currentRole !== 'admin') return;
  const target = state.users.find(u => u.id === userId && u.rol === 'tecnico');
  if (!target) return;
  target.estado = target.estado === 'inactivo' ? 'activo' : 'inactivo';
  state.addAuditLog('Usuarios', 'Estado', `Técnico ${target.nombre} marcado como ${target.estado}.`);
  state.save();
  initNavigation();
  renderCurrentView();
  window.showToast(`Técnico ${target.estado === 'activo' ? 'activado' : 'desactivado'} correctamente.`);
};

window.deleteUser = function(userId) {
  if (state.currentRole !== 'admin') return;
  const target = state.users.find(u => u.id === userId && u.rol === 'tecnico');
  if (!target) return;
  state.users = state.users.filter(u => u.id !== userId);
  state.addAuditLog('Usuarios', 'Eliminación', `Técnico ${target.nombre} eliminado.`);
  state.save();
  initNavigation();
  renderCurrentView();
  window.showToast('Técnico eliminado correctamente.');
};

window.openAdminAccountModal = function(userId = '') {
  if (state.currentRole !== 'superadmin') return;
  const existingAdmin = userId ? state.users.find(u => u.id === userId && u.rol === 'admin') : null;
  if (userId && !existingAdmin) return;
  const isEditing = Boolean(existingAdmin);

  const bodyHTML = `
    <form novalidate onsubmit="window.saveAdminAccountSubmit(event, '${escapeHtml(userId)}')" class="space-y-4">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label for="admin-form-nombre" class="block text-xs font-semibold text-slate-700 mb-1">Nombre completo *</label>
          <input id="admin-form-nombre" name="nombre" required value="${escapeHtml(existingAdmin?.nombre || '')}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" placeholder="ej. Camila Torres" />
        </div>
        <div>
          <label for="admin-form-correo" class="block text-xs font-semibold text-slate-700 mb-1">Correo de Google autorizado *</label>
          <input id="admin-form-correo" name="correo" type="email" required value="${escapeHtml(existingAdmin?.correo || '')}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" placeholder="admin@gmail.com" />
        </div>
      </div>

      <p class="text-[11px] text-slate-500 bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-2">
        Desde la Cuenta Maestra solo se crean cuentas con rol de <strong>Administrador</strong>. El nuevo administrador podrá ingresar con <strong>Continuar con Google</strong> y gestionar fincas y técnicos.
      </p>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label for="admin-form-documento" class="block text-xs font-semibold text-slate-700 mb-1">Documento</label>
          <input id="admin-form-documento" name="documento" value="${escapeHtml(existingAdmin?.documento || '')}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" placeholder="Número de documento" />
        </div>
        <div>
          <label for="admin-form-telefono" class="block text-xs font-semibold text-slate-700 mb-1">Teléfono</label>
          <input id="admin-form-telefono" name="telefono" value="${escapeHtml(existingAdmin?.telefono || '')}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" placeholder="ej. 3201234567" />
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label for="admin-form-rol" class="block text-xs font-semibold text-slate-700 mb-1">Rol asignado</label>
          <input id="admin-form-rol" type="text" value="Administrador" readonly aria-readonly="true" class="w-full px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-xs font-semibold text-emerald-800 cursor-not-allowed" />
          <input type="hidden" name="rol" value="admin" />
        </div>
        <div>
          <label for="admin-form-estado" class="block text-xs font-semibold text-slate-700 mb-1">Estado *</label>
          <select id="admin-form-estado" name="estado" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs">
            <option value="activo" ${existingAdmin?.estado !== 'inactivo' ? 'selected' : ''}>Activo</option>
            <option value="inactivo" ${existingAdmin?.estado === 'inactivo' ? 'selected' : ''}>Inactivo</option>
          </select>
        </div>
      </div>

      <div class="flex justify-end gap-2 pt-3 border-t border-slate-100">
        <button type="button" onclick="window.closeModal()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">Cancelar</button>
        <button type="submit" class="px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white font-semibold text-xs rounded-xl">${isEditing ? 'Guardar cambios' : 'Agregar administrador'}</button>
      </div>
    </form>
  `;

  openRegistrationModal(isEditing ? 'Editar Administrador' : 'Agregar Administrador (Google)', 'shield-check', bodyHTML);
};

window.saveAdminAccountSubmit = function(event, userId = '') {
  event.preventDefault();
  if (state.currentRole !== 'superadmin') return;
  if (!validateForm(event)) return;

  const form = event.currentTarget;
  const nombre = form.elements.nombre.value.trim();
  const correo = form.elements.correo.value.trim().toLowerCase();
  const documento = form.elements.documento.value.trim();
  const telefono = form.elements.telefono.value.trim();
  const rol = 'admin';
  const estado = form.elements.estado.value;

  const showError = msg => {
    let feedback = form.querySelector('[data-form-feedback]');
    if (!feedback) {
      feedback = document.createElement('p');
      feedback.dataset.formFeedback = '';
      feedback.className = 'text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2';
      feedback.setAttribute('role', 'alert');
      form.prepend(feedback);
    }
    feedback.textContent = msg;
  };

  const duplicateEmailUser = state.users.find(u => u.correo && u.correo.toLowerCase() === correo && u.id !== userId);
  if (duplicateEmailUser) {
    showError('Ya existe otro usuario registrado con ese correo electrónico.');
    return;
  }

  if (userId) {
    const target = state.users.find(u => u.id === userId && u.rol === 'admin');
    if (!target) return;
    target.nombre = nombre;
    target.correo = correo;
    target.documento = documento;
    target.telefono = telefono;
    target.rol = rol;
    target.estado = estado;
    target.authProvider = 'google-emulator';
    state.addAuditLog('Administradores', 'Actualización', `Administrador ${nombre} (${correo}) actualizado desde Cuenta Maestra.`);
    window.showToast('Administrador actualizado correctamente.');
  } else {
    const newAdmin = {
      id: 'usr-admin-' + Date.now(),
      authProvider: 'google-emulator',
      nombre,
      documento,
      correo,
      telefono,
      rol,
      estado
    };
    state.users.unshift(newAdmin);
    state.addAuditLog('Administradores', 'Creación', `Administrador ${nombre} (${correo}) creado desde Cuenta Maestra.`);
    window.showToast('Administrador creado correctamente.');
  }

  state.save();
  window.closeModal();
  renderHeader();
  initNavigation();
  renderCurrentView();
};

window.toggleAdminAccountStatus = function(userId) {
  if (state.currentRole !== 'superadmin') return;
  const target = state.users.find(u => u.id === userId && u.rol === 'admin');
  if (!target) return;
  target.estado = target.estado === 'inactivo' ? 'activo' : 'inactivo';
  state.addAuditLog('Administradores', 'Estado', `Administrador ${target.nombre} marcado como ${target.estado}.`);
  state.save();
  initNavigation();
  renderCurrentView();
  window.showToast(`Administrador ${target.estado === 'activo' ? 'activado' : 'desactivado'} correctamente.`);
};

window.deleteAdminAccount = function(userId) {
  if (state.currentRole !== 'superadmin') return;
  const target = state.users.find(u => u.id === userId && u.rol === 'admin');
  if (!target) return;
  state.users = state.users.filter(u => u.id !== userId);
  state.addAuditLog('Administradores', 'Eliminación', `Administrador ${target.nombre} eliminado desde Cuenta Maestra.`);
  state.save();
  initNavigation();
  renderCurrentView();
  window.showToast('Administrador eliminado correctamente.');
};

// ----------------------------------------------------
// SENSOR / DEVICE MODAL & INTERACTIVE PENCIL EDITOR
// ----------------------------------------------------
const sensorPencilState = {
  sensorId: '',
  cultivoId: '',
  tool: 'pencil', // 'pencil' | 'pin'
  pin: null,
  zonaPuntos: [],
  isDrawing: false,
  undoStack: []
};

function getSensorDefaultValueForType(tipo) {
  if (tipo === 'Temperatura Suelo') return '24°C';
  if (tipo === 'pH y Conductividad') return '6.3 pH';
  if (tipo === 'Radiación Solar') return '680 W/m²';
  if (tipo === 'Estación Meteorológica') return '24°C / 62% Hum';
  return '58%';
}

function getNormalizedPointerCoords(svgEl, event) {
  const rect = svgEl.getBoundingClientRect();
  if (!rect.width || !rect.height) return { x: 50, y: 50 };
  const rawX = ((event.clientX - rect.left) / rect.width) * 100;
  const rawY = ((event.clientY - rect.top) / rect.height) * 100;
  return {
    x: Math.round(Math.min(98, Math.max(2, rawX)) * 10) / 10,
    y: Math.round(Math.min(98, Math.max(2, rawY)) * 10) / 10
  };
}

function pushSensorPencilSnapshot() {
  sensorPencilState.undoStack.push({
    pin: sensorPencilState.pin ? { ...sensorPencilState.pin } : null,
    zonaPuntos: sensorPencilState.zonaPuntos.map(pt => ({ ...pt }))
  });
  if (sensorPencilState.undoStack.length > 15) {
    sensorPencilState.undoStack.shift();
  }
}

function computeZoneCentroid(points) {
  if (!points.length) return { x: 50, y: 50 };
  const sum = points.reduce((acc, pt) => ({ x: acc.x + pt.x, y: acc.y + pt.y }), { x: 0, y: 0 });
  return {
    x: Math.round((sum.x / points.length) * 10) / 10,
    y: Math.round((sum.y / points.length) * 10) / 10
  };
}

function updateSensorCanvasSvg() {
  const svg = document.getElementById('sensor-pencil-svg');
  const coordsSummary = document.getElementById('sensor-coords-summary');
  const pencilBtn = document.getElementById('sensor-tool-pencil');
  const pinBtn = document.getElementById('sensor-tool-pin');

  if (pencilBtn && pinBtn) {
    const isPencil = sensorPencilState.tool === 'pencil';
    pencilBtn.className = `px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
      isPencil ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
    }`;
    pinBtn.className = `px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
      !isPencil ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
    }`;
  }

  if (coordsSummary) {
    const pinText = sensorPencilState.pin
      ? `Pin: ${sensorPencilState.pin.x}%, ${sensorPencilState.pin.y}%`
      : 'Pin: sin ubicar';
    const zoneText = sensorPencilState.zonaPuntos.length >= 3
      ? `Zona: ${sensorPencilState.zonaPuntos.length} puntos`
      : 'Zona: arrastra el lápiz para dibujar';
    coordsSummary.textContent = `${pinText} · ${zoneText}`;
  }

  if (!svg) return;

  const otherSensors = state.sensores.filter(s =>
    s.cultivoId === sensorPencilState.cultivoId && s.id !== sensorPencilState.sensorId
  );

  const gridLines = [20, 40, 60, 80].map(pos => `
    <line x1="${pos}" y1="0" x2="${pos}" y2="100" stroke="rgba(255,255,255,0.09)" stroke-width="0.25" />
    <line x1="0" y1="${pos}" x2="100" y2="${pos}" stroke="rgba(255,255,255,0.09)" stroke-width="0.25" />
  `).join('');

  const otherSensorsMarkup = otherSensors.map(s => {
    const pts = Array.isArray(s.zonaPuntos) ? s.zonaPuntos : [];
    const pin = s.ubicacionPin;
    return `
      <g opacity="0.55">
        ${pts.length >= 3 ? `<polygon points="${pts.map(p => `${p.x},${p.y}`).join(' ')}" fill="rgba(148,163,184,0.18)" stroke="#cbd5e1" stroke-width="0.35" stroke-dasharray="1.5,1" />` : ''}
        ${pin ? `<circle cx="${pin.x}" cy="${pin.y}" r="1.4" fill="#e2e8f0" stroke="#0f172a" stroke-width="0.3" />` : ''}
      </g>
    `;
  }).join('');

  const pts = sensorPencilState.zonaPuntos;
  const ptsAttr = pts.map(p => `${p.x},${p.y}`).join(' ');
  const activeZoneMarkup = pts.length >= 3
    ? `<polygon points="${ptsAttr}" fill="rgba(52, 211, 153, 0.28)" stroke="#34d399" stroke-width="0.7" stroke-linejoin="round" />`
    : (pts.length >= 2
      ? `<polyline points="${ptsAttr}" fill="none" stroke="#34d399" stroke-width="0.7" stroke-linecap="round" stroke-linejoin="round" />`
      : '');

  const activePinMarkup = sensorPencilState.pin ? `
    <g>
      <circle cx="${sensorPencilState.pin.x}" cy="${sensorPencilState.pin.y}" r="3.6" fill="rgba(52, 211, 153, 0.26)" stroke="#34d399" stroke-width="0.45" />
      <circle cx="${sensorPencilState.pin.x}" cy="${sensorPencilState.pin.y}" r="1.8" fill="#10b981" stroke="#ffffff" stroke-width="0.5" />
    </g>
  ` : '';

  svg.innerHTML = gridLines + otherSensorsMarkup + activeZoneMarkup + activePinMarkup;
}

window.setSensorPencilTool = function(tool) {
  sensorPencilState.tool = tool === 'pin' ? 'pin' : 'pencil';
  updateSensorCanvasSvg();
};

window.undoSensorPencilAction = function() {
  if (!sensorPencilState.undoStack.length) {
    sensorPencilState.zonaPuntos = [];
    sensorPencilState.pin = null;
  } else {
    const prev = sensorPencilState.undoStack.pop();
    sensorPencilState.pin = prev.pin;
    sensorPencilState.zonaPuntos = prev.zonaPuntos;
  }
  updateSensorCanvasSvg();
};

window.clearSensorPencilCanvas = function() {
  if (sensorPencilState.pin || sensorPencilState.zonaPuntos.length) {
    pushSensorPencilSnapshot();
  }
  sensorPencilState.pin = null;
  sensorPencilState.zonaPuntos = [];
  sensorPencilState.isDrawing = false;
  updateSensorCanvasSvg();
};

window.handleSensorCanvasPointerDown = function(event) {
  event.preventDefault();
  const svg = event.currentTarget;
  const pt = getNormalizedPointerCoords(svg, event);
  pushSensorPencilSnapshot();

  try {
    if (svg.setPointerCapture && event.pointerId !== undefined) {
      svg.setPointerCapture(event.pointerId);
    }
  } catch (e) {
    // Ignore pointer capture errors on synthetic clicks
  }

  if (sensorPencilState.tool === 'pin') {
    sensorPencilState.pin = pt;
    sensorPencilState.isDrawing = false;
    updateSensorCanvasSvg();
    return;
  }

  sensorPencilState.isDrawing = true;
  sensorPencilState.zonaPuntos = [pt];
  updateSensorCanvasSvg();
};

window.handleSensorCanvasPointerMove = function(event) {
  if (!sensorPencilState.isDrawing || sensorPencilState.tool !== 'pencil') return;
  const svg = event.currentTarget;
  const pt = getNormalizedPointerCoords(svg, event);
  const pts = sensorPencilState.zonaPuntos;
  const last = pts[pts.length - 1];
  if (last) {
    const dist = Math.hypot(pt.x - last.x, pt.y - last.y);
    if (dist < 1.8) return;
  }
  pts.push(pt);
  updateSensorCanvasSvg();
};

window.handleSensorCanvasPointerUp = function(event) {
  if (!sensorPencilState.isDrawing) return;
  sensorPencilState.isDrawing = false;
  const svg = event.currentTarget;
  try {
    if (svg && svg.releasePointerCapture && event.pointerId !== undefined) {
      svg.releasePointerCapture(event.pointerId);
    }
  } catch (e) {
    // Ignore release errors
  }

  if (sensorPencilState.zonaPuntos.length >= 3) {
    if (!sensorPencilState.pin) {
      sensorPencilState.pin = computeZoneCentroid(sensorPencilState.zonaPuntos);
    }
  } else if (sensorPencilState.zonaPuntos.length > 0) {
    // Single click while in pencil mode places the device pin cleanly without leaving an incomplete stroke
    sensorPencilState.pin = sensorPencilState.zonaPuntos[0];
    sensorPencilState.zonaPuntos = [];
  }
  updateSensorCanvasSvg();
};

window.handleSensorModalCultivoChange = function(cultivoId) {
  sensorPencilState.cultivoId = cultivoId;
  const cultivo = state.cultivos.find(c => c.id === cultivoId);
  const lote = cultivo ? state.lotes.find(l => l.id === cultivo.loteId) : null;
  const finca = state.fincas.find(f => f.id === (lote?.terrenoId || cultivo?.terrenoId));

  const bgImg = document.getElementById('sensor-pencil-bg');
  const lotRefSvg = document.getElementById('sensor-pencil-lot-ref');
  const loteHint = document.getElementById('sensor-pencil-lote-label');

  if (bgImg) {
    bgImg.src = finca?.imagen || '/images/finca_aerial_map.jpg';
  }
  if (lotRefSvg) {
    lotRefSvg.innerHTML = lote?.polygon
      ? `<polygon points="${escapeHtml(lote.polygon)}" fill="rgba(27, 121, 75, 0.16)" stroke="rgba(167, 243, 208, 0.45)" stroke-width="1.5" stroke-dasharray="5,5" />`
      : '';
  }
  if (loteHint) {
    loteHint.textContent = cultivo
      ? `${cultivo.nombre} · ${lote?.identificador || cultivo.loteNombre}`
      : 'Selecciona un cultivo';
  }
  updateSensorCanvasSvg();
};

window.openSensorModal = function(sensorId = '', presetCultivoId = '') {
  if (state.currentRole !== 'admin' && state.currentRole !== 'tecnico') return;
  const container = document.getElementById('modal-container');
  if (!container) return;

  const existingSensor = sensorId ? state.sensores.find(s => s.id === sensorId) : null;
  if (sensorId && !existingSensor) return;

  const visibleCultivos = getVisibleRecords(state.cultivos);
  const cultivosList = visibleCultivos.length ? visibleCultivos : state.cultivos;
  if (!cultivosList.length) {
    window.showToast('Primero debes registrar un cultivo para asociar y ubicar el dispositivo.');
    return;
  }

  const targetCultivoId = existingSensor?.cultivoId
    || presetCultivoId
    || (state.activeView === 'ficha_cultivo' ? state.selectedCultivoId : '')
    || cultivosList[0].id;
  const activeCultivo = cultivosList.find(c => c.id === targetCultivoId) || cultivosList[0];
  const activeLote = state.lotes.find(l => l.id === activeCultivo.loteId);
  const activeFinca = state.fincas.find(f => f.id === (activeLote?.terrenoId || activeCultivo.terrenoId));

  sensorPencilState.sensorId = existingSensor?.id || '';
  sensorPencilState.cultivoId = activeCultivo.id;
  sensorPencilState.tool = 'pencil';
  sensorPencilState.pin = existingSensor?.ubicacionPin ? { ...existingSensor.ubicacionPin } : null;
  sensorPencilState.zonaPuntos = Array.isArray(existingSensor?.zonaPuntos)
    ? existingSensor.zonaPuntos.map(pt => ({ ...pt }))
    : [];
  sensorPencilState.isDrawing = false;
  sensorPencilState.undoStack = [];

  const isEditing = Boolean(existingSensor);
  const suggestedCode = existingSensor?.codigo || `SEN-${String(state.sensores.length + 101).slice(-3)}`;

  const bodyHTML = `
    <form novalidate onsubmit="window.saveSensorSubmit(event, '${escapeHtml(existingSensor?.id || '')}')" class="space-y-4">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="lg:col-span-5 space-y-3">
          <div>
            <label for="sensor-form-cultivo" class="block text-xs font-semibold text-slate-700 mb-1">Cultivo destino *</label>
            <select id="sensor-form-cultivo" name="cultivoId" required onchange="window.handleSensorModalCultivoChange(this.value)" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs">
              ${cultivosList.map(c => `
                <option value="${c.id}" ${c.id === activeCultivo.id ? 'selected' : ''}>
                  ${escapeHtml(c.nombre)} · ${escapeHtml(c.loteNombre)}
                </option>
              `).join('')}
            </select>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label for="sensor-form-codigo" class="block text-xs font-semibold text-slate-700 mb-1">Código *</label>
              <input id="sensor-form-codigo" name="codigo" required value="${escapeHtml(suggestedCode)}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono" placeholder="SEN-S09" />
            </div>
            <div>
              <label for="sensor-form-estado" class="block text-xs font-semibold text-slate-700 mb-1">Estado *</label>
              <select id="sensor-form-estado" name="estado" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs">
                <option value="Saludable" ${existingSensor?.estado === 'Saludable' ? 'selected' : ''}>Saludable</option>
                <option value="Normal" ${!existingSensor || existingSensor?.estado === 'Normal' ? 'selected' : ''}>Normal</option>
                <option value="Advertencia" ${existingSensor?.estado === 'Advertencia' ? 'selected' : ''}>Advertencia</option>
              </select>
            </div>
          </div>

          <div>
            <label for="sensor-form-tipo" class="block text-xs font-semibold text-slate-700 mb-1">Tipo de dispositivo *</label>
            <select id="sensor-form-tipo" name="tipo" required class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs">
              <option value="Humedad de Suelo" ${existingSensor?.tipo === 'Humedad de Suelo' ? 'selected' : ''}>Humedad de Suelo</option>
              <option value="Temperatura Suelo" ${existingSensor?.tipo === 'Temperatura Suelo' ? 'selected' : ''}>Temperatura Suelo</option>
              <option value="pH y Conductividad" ${existingSensor?.tipo === 'pH y Conductividad' ? 'selected' : ''}>pH y Conductividad</option>
              <option value="Radiación Solar" ${existingSensor?.tipo === 'Radiación Solar' ? 'selected' : ''}>Radiación Solar</option>
              <option value="Estación Meteorológica" ${existingSensor?.tipo === 'Estación Meteorológica' ? 'selected' : ''}>Estación Meteorológica</option>
            </select>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label for="sensor-form-valor" class="block text-xs font-semibold text-slate-700 mb-1">Lectura inicial</label>
              <input id="sensor-form-valor" name="valor" value="${escapeHtml(existingSensor?.valor || '')}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono" placeholder="ej. 58%" />
            </div>
            <div>
              <label for="sensor-form-bateria" class="block text-xs font-semibold text-slate-700 mb-1">Batería (%)</label>
              <input id="sensor-form-bateria" name="bateria" type="number" min="1" max="100" value="${existingSensor?.bateria ?? 100}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono" />
            </div>
          </div>

          <div>
            <label for="sensor-form-nota" class="block text-xs font-semibold text-slate-700 mb-1">Referencia en el cultivo</label>
            <input id="sensor-form-nota" name="notaUbicacion" value="${escapeHtml(existingSensor?.notaUbicacion || '')}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" placeholder="ej. Cabecera norte junto a válvula 2" />
          </div>
        </div>

        <div class="lg:col-span-7 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p class="text-xs font-bold text-slate-800">Señalar ubicación en el cultivo con lápiz</p>
              <p id="sensor-pencil-lote-label" class="text-[11px] text-slate-500">${escapeHtml(activeCultivo.nombre)} · ${escapeHtml(activeLote?.identificador || activeCultivo.loteNombre)}</p>
            </div>
            <div class="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
              <button type="button" id="sensor-tool-pencil" onclick="window.setSensorPencilTool('pencil')" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white text-slate-900 shadow-xs flex items-center gap-1.5 whitespace-nowrap">
                <i data-lucide="pencil" class="w-3.5 h-3.5 text-emerald-700"></i>
                <span>Lápiz (zona)</span>
              </button>
              <button type="button" id="sensor-tool-pin" onclick="window.setSensorPencilTool('pin')" class="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 whitespace-nowrap">
                <i data-lucide="map-pin" class="w-3.5 h-3.5 text-emerald-700"></i>
                <span>Punto exacto</span>
              </button>
            </div>
          </div>

          <div class="relative rounded-2xl overflow-hidden bg-[#0D2E20] border border-[#184832] aspect-[16/10] select-none touch-none">
            <img
              id="sensor-pencil-bg"
              src="${escapeHtml(activeFinca?.imagen || '/images/finca_aerial_map.jpg')}"
              alt="Plano del cultivo para ubicar dispositivo"
              class="w-full h-full object-cover opacity-65 pointer-events-none"
              onerror="this.onerror=null; this.src='/images/finca_aerial_map.jpg';"
            />
            <svg id="sensor-pencil-lot-ref" class="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 800 500" preserveAspectRatio="none">
              ${activeLote?.polygon ? `<polygon points="${escapeHtml(activeLote.polygon)}" fill="rgba(27, 121, 75, 0.16)" stroke="rgba(167, 243, 208, 0.45)" stroke-width="1.5" stroke-dasharray="5,5" />` : ''}
            </svg>
            <svg
              id="sensor-pencil-svg"
              class="absolute inset-0 w-full h-full cursor-crosshair touch-none"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              onpointerdown="window.handleSensorCanvasPointerDown(event)"
              onpointermove="window.handleSensorCanvasPointerMove(event)"
              onpointerup="window.handleSensorCanvasPointerUp(event)"
              onpointercancel="window.handleSensorCanvasPointerUp(event)"
            ></svg>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span id="sensor-coords-summary" class="font-mono tabular-nums text-slate-600">Pin: sin ubicar · Zona: arrastra el lápiz para dibujar</span>
            <div class="flex items-center gap-2">
              <button type="button" onclick="window.undoSensorPencilAction()" class="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg transition-colors whitespace-nowrap">
                Deshacer
              </button>
              <button type="button" onclick="window.clearSensorPencilCanvas()" class="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold rounded-lg transition-colors whitespace-nowrap">
                Limpiar trazo
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="flex justify-end gap-2 pt-3 border-t border-slate-100">
        <button type="button" onclick="window.closeModal()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">Cancelar</button>
        <button type="submit" class="px-4 py-2 bg-[#1B794B] hover:bg-[#166534] text-white font-semibold text-xs rounded-xl">${isEditing ? 'Guardar dispositivo' : 'Registrar dispositivo'}</button>
      </div>
    </form>
  `;

  container.innerHTML = renderModalWrapper(
    isEditing ? 'Editar Ubicación y Dispositivo' : 'Agregar Dispositivo en Cultivo',
    'pencil',
    bodyHTML,
    'max-w-4xl'
  );
  updateSensorCanvasSvg();
  if (window.lucide) window.lucide.createIcons();
};

window.saveSensorSubmit = function(event, sensorId = '') {
  event.preventDefault();
  if (state.currentRole !== 'admin' && state.currentRole !== 'tecnico') return;
  if (!validateForm(event)) return;

  const form = event.currentTarget;
  const cultivoId = form.elements.cultivoId.value;
  const codigo = form.elements.codigo.value.trim().toUpperCase();
  const tipo = form.elements.tipo.value;
  const estado = form.elements.estado.value;
  const valorInput = form.elements.valor.value.trim();
  const bateria = Math.min(100, Math.max(1, Number(form.elements.bateria.value) || 100));
  const notaUbicacion = form.elements.notaUbicacion.value.trim();

  const showError = msg => {
    let feedback = form.querySelector('[data-form-feedback]');
    if (!feedback) {
      feedback = document.createElement('p');
      feedback.dataset.formFeedback = '';
      feedback.className = 'text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2';
      feedback.setAttribute('role', 'alert');
      form.prepend(feedback);
    }
    feedback.textContent = msg;
  };

  const duplicateCode = state.sensores.find(s => s.codigo && s.codigo.toUpperCase() === codigo && s.id !== sensorId);
  if (duplicateCode) {
    showError(`Ya existe un dispositivo registrado con el código ${codigo}.`);
    return;
  }

  if (!sensorPencilState.pin && sensorPencilState.zonaPuntos.length < 3) {
    showError('Usa el lápiz o el marcador de punto exacto sobre el plano para indicar dónde irá el dispositivo en el cultivo.');
    return;
  }

  const cultivo = state.cultivos.find(c => c.id === cultivoId);
  if (!cultivo) {
    showError('Selecciona un cultivo válido.');
    return;
  }
  const lote = state.lotes.find(l => l.id === cultivo.loteId);
  const finalPin = sensorPencilState.pin || computeZoneCentroid(sensorPencilState.zonaPuntos);
  const finalZona = sensorPencilState.zonaPuntos.map(pt => ({ x: pt.x, y: pt.y }));

  if (sensorId) {
    const target = state.sensores.find(s => s.id === sensorId);
    if (!target) return;
    target.codigo = codigo;
    target.tipo = tipo;
    target.estado = estado;
    target.valor = valorInput || target.valor || getSensorDefaultValueForType(tipo);
    target.bateria = bateria;
    target.cultivoId = cultivo.id;
    target.cultivoNombre = cultivo.nombre;
    target.loteId = cultivo.loteId;
    target.lote = lote?.identificador || cultivo.loteNombre;
    target.terrenoId = lote?.terrenoId || cultivo.terrenoId;
    target.ubicacionPin = finalPin;
    target.zonaPuntos = finalZona;
    target.notaUbicacion = notaUbicacion;
    state.addAuditLog('Sensores', 'Actualización', `Dispositivo ${codigo} reubicado en ${cultivo.nombre} (${finalPin.x}%, ${finalPin.y}%).`);
    window.showToast(`Dispositivo ${codigo} actualizado en ${cultivo.nombre}.`);
  } else {
    const newSensor = {
      id: 'sens-' + Date.now(),
      codigo,
      tipo,
      lote: lote?.identificador || cultivo.loteNombre,
      loteId: cultivo.loteId,
      terrenoId: lote?.terrenoId || cultivo.terrenoId,
      cultivoId: cultivo.id,
      cultivoNombre: cultivo.nombre,
      valor: valorInput || getSensorDefaultValueForType(tipo),
      estado,
      bateria,
      senal: 'Fuerte (-64 dBm)',
      ubicacionPin: finalPin,
      zonaPuntos: finalZona,
      notaUbicacion
    };
    state.sensores.unshift(newSensor);
    state.addAuditLog('Sensores', 'Registro', `Dispositivo ${codigo} (${tipo}) ubicado con lápiz en ${cultivo.nombre}.`);
    window.showToast(`Dispositivo ${codigo} agregado a ${cultivo.nombre}.`);
  }

  state.save();
  window.closeModal();
  initNavigation();
  renderCurrentView();
};

window.deleteSensor = function(sensorId) {
  if (state.currentRole !== 'admin' && state.currentRole !== 'tecnico') return;
  const target = state.sensores.find(s => s.id === sensorId);
  if (!target) return;
  state.sensores = state.sensores.filter(s => s.id !== sensorId);
  state.addAuditLog('Sensores', 'Eliminación', `Dispositivo ${target.codigo} retirado de ${target.cultivoNombre || target.lote}.`);
  state.save();
  initNavigation();
  renderCurrentView();
  window.showToast(`Dispositivo ${target.codigo} eliminado.`);
};

// Init Application
document.addEventListener('DOMContentLoaded', () => {
  updateUIState();
});
