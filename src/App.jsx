import { useState, useMemo } from 'react';
import { BarChart } from '@mui/x-charts/BarChart';
import { LineChart } from '@mui/x-charts/LineChart';
import { PieChart } from '@mui/x-charts/PieChart';
import { RadarChart } from '@mui/x-charts/RadarChart';
import Slider from '@mui/material/Slider';
import { 
  Calendar, Search, Filter, ChevronRight, 
  Users, Maximize2, X, Info, GraduationCap,
  BookOpen, CheckCircle, TrendingUp, Percent,
  Award, Layers, Briefcase, DollarSign, UserCheck,
  RefreshCw, ClipboardList
} from 'lucide-react';
import './App.css';

// Original Raw Data restricted to years 2023-2026
const COHORTE_DATA_RAW = [
  { cohorte: '2023', matriculas: 2280 },
  { cohorte: '2024', matriculas: 2420 },
  { cohorte: '2025', matriculas: 2550 },
  { cohorte: '2026', matriculas: 1920 }
];

const RETENCION_DATA_RAW = [
  { periodo: '2023-1', retencion: 87.9 },
  { periodo: '2023-2', retencion: 87.3 },
  { periodo: '2024-1', retencion: 88.8 },
  { periodo: '2024-2', retencion: 89.2 },
  { periodo: '2025-1', retencion: 89.9 },
  { periodo: '2025-2', retencion: 90.3 },
  { periodo: '2026-1', retencion: 90.8 },
  { periodo: '2026-2', retencion: 91.5 }
];

const PROGRAMAS_DATA_RAW = [
  { cohorte: '2023', Auditoria: 18, Contabilidad: 20, Finanzas: 16, IA: 18, Laboral: 12, Tecnologia: 24, Tributaria: 22 },
  { cohorte: '2024', Auditoria: 20, Contabilidad: 22, Finanzas: 18, IA: 25, Laboral: 14, Tecnologia: 28, Tributaria: 25 },
  { cohorte: '2025', Auditoria: 22, Contabilidad: 25, Finanzas: 20, IA: 32, Laboral: 15, Tecnologia: 35, Tributaria: 28 },
  { cohorte: '2026', Auditoria: 17, Contabilidad: 19, Finanzas: 15, IA: 24, Laboral: 11, Tecnologia: 26, Tributaria: 21 }
];

// Mock Nominal Base for registrations (1 row = 1 registration)
const NOMINAL_REGISTRATIONS = [
  { rut: '18.421.954-K', nombre: 'Eduardo Valenzuela', area: 'IA/Transformación Digital', programa: 'Diplomado en IA Aplicada', aprobacion: 'Aprobado', pago: 'Convenio Empresa', monto: 1800000, edad: 29, region: 'Valparaíso', sector: 'Privado', genero: 'Masculino', cargo: 'Ingeniero de Datos', escolaridad: 'Universitario' },
  { rut: '15.682.411-9', nombre: 'María José Rojas', area: 'Contabilidad/NIIF', programa: 'Curso Avanzado NIIF 16', aprobacion: 'Aprobado', pago: 'Particular (Tarjeta)', monto: 950000, edad: 42, region: 'Metropolitana', sector: 'Privado', genero: 'Femenino', cargo: 'Contador Auditor', escolaridad: 'Postgrado' },
  { rut: '18.421.954-K', nombre: 'Eduardo Valenzuela', area: 'Tecnología', programa: 'Taller de Python', aprobacion: 'Aprobado', pago: 'Particular (Transf.)', monto: 1500000, edad: 29, region: 'Valparaíso', sector: 'Privado', genero: 'Masculino', cargo: 'Ingeniero de Datos', escolaridad: 'Universitario' },
  { rut: '12.873.990-2', nombre: 'Carlos Guzmán', area: 'Auditoría/Riesgos', programa: 'Diplomado en Auditoría Interna', aprobacion: 'Aprobado', pago: 'Beca Institucional', monto: 1200000, edad: 54, region: 'Biobío', sector: 'Público', genero: 'Masculino', cargo: 'Auditor Interno Jefatura', escolaridad: 'Postgrado' },
  { rut: '19.012.334-5', nombre: 'Camila Sepúlveda', area: 'IA/Transformación Digital', programa: 'Diplomado en IA Aplicada', aprobacion: 'Aprobado', pago: 'Convenio Empresa', monto: 1800000, edad: 24, region: 'Metropolitana', sector: 'Privado', genero: 'Femenino', cargo: 'Analista de Business Intelligence', escolaridad: 'Universitario' },
  { rut: '17.345.678-9', nombre: 'Roberto Muñoz', area: 'Tributaria', programa: 'Reforma Tributaria 2026', aprobacion: 'Reprobado', pago: 'Particular (Tarjeta)', monto: 1100000, edad: 36, region: 'Metropolitana', sector: 'Independiente', genero: 'Masculino', cargo: 'Asesor Tributario', escolaridad: 'Universitario' },
  { rut: '15.682.411-9', nombre: 'María José Rojas', area: 'Finanzas', programa: 'Diplomado en Finanzas', aprobacion: 'Aprobado', pago: 'Convenio Empresa', monto: 1400000, edad: 42, region: 'Metropolitana', sector: 'Privado', genero: 'Femenino', cargo: 'Contador Auditor', escolaridad: 'Postgrado' },
  { rut: '11.234.567-8', nombre: 'Ana María Silva', area: 'Laboral', programa: 'Taller de Legislación Laboral', aprobacion: 'Aprobado', pago: 'Particular (Tarjeta)', monto: 850000, edad: 58, region: 'Valparaíso', sector: 'Academia', genero: 'Femenino', cargo: 'Docente de Leyes', escolaridad: 'Postgrado' },
  { rut: '20.123.456-7', nombre: 'Ignacio Fuentes', area: 'Tecnología', programa: 'Curso Fullstack Web Dev', aprobacion: 'Aprobado', pago: 'Particular (Tarjeta)', monto: 1500000, edad: 22, region: 'Metropolitana', sector: 'Academia', genero: 'Masculino', cargo: 'Estudiante de TI', escolaridad: 'Técnico Profesional' },
  { rut: '16.789.012-3', nombre: 'Francisca Oyarzún', area: 'Tributaria', programa: 'Reforma Tributaria 2026', aprobacion: 'Aprobado', pago: 'Convenio Empresa', monto: 1100000, edad: 34, region: 'Biobío', sector: 'Público', genero: 'Femenino', cargo: 'Analista de Impuestos', escolaridad: 'Universitario' },
  { rut: '17.345.678-9', nombre: 'Roberto Muñoz', area: 'Finanzas', programa: 'Valoración de Empresas', aprobacion: 'Aprobado', pago: 'Particular (Transf.)', monto: 1400000, edad: 36, region: 'Metropolitana', sector: 'Independiente', genero: 'Masculino', cargo: 'Asesor Tributario', escolaridad: 'Universitario' },
  { rut: '14.987.654-3', nombre: 'Gonzalo Pardo', area: 'Contabilidad/NIIF', programa: 'Curso Avanzado NIIF 16', aprobacion: 'Aprobado', pago: 'Sence (Empresa)', monto: 950000, edad: 46, region: 'Metropolitana', sector: 'Privado', genero: 'Masculino', cargo: 'Subgerente de Contabilidad', escolaridad: 'Postgrado' },
  { rut: '14.987.654-3', nombre: 'Gonzalo Pardo', area: 'Finanzas', programa: 'Diplomado en Finanzas', aprobacion: 'Aprobado', pago: 'Convenio Empresa', monto: 1400000, edad: 46, region: 'Metropolitana', sector: 'Privado', genero: 'Masculino', cargo: 'Subgerente de Contabilidad', escolaridad: 'Postgrado' },
  { rut: '18.112.233-4', nombre: 'Valeria Toledo', area: 'Laboral', programa: 'Taller de Legislación Laboral', aprobacion: 'Aprobado', pago: 'Beca Parcial', monto: 850000, edad: 31, region: 'Araucanía', sector: 'Privado', genero: 'Femenino', cargo: 'Generalista de RRHH', escolaridad: 'Universitario' },
  { rut: '18.112.233-4', nombre: 'Valeria Toledo', area: 'IA/Transformación Digital', programa: 'Diplomado en IA Aplicada', aprobacion: 'Aprobado', pago: 'Sence (Empresa)', monto: 1800000, edad: 31, region: 'Araucanía', sector: 'Privado', genero: 'Femenino', cargo: 'Generalista de RRHH', escolaridad: 'Universitario' },
  { rut: '13.445.556-7', nombre: 'Daniela Cáceres', area: 'Auditoría/Riesgos', programa: 'Diplomado en Auditoría Interna', aprobacion: 'Reprobado', pago: 'Particular (Tarjeta)', monto: 1200000, edad: 51, region: 'Metropolitana', sector: 'Privado', genero: 'Femenino', cargo: 'Contralor Corporativo', escolaridad: 'Postgrado' },
  { rut: '10.556.778-9', nombre: 'Andrés Benavente', area: 'Tributaria', programa: 'Reforma Tributaria 2026', aprobacion: 'Aprobado', pago: 'Convenio Empresa', monto: 1100000, edad: 61, region: 'Coquimbo', sector: 'Público', genero: 'Masculino', cargo: 'Fiscalizador SII', escolaridad: 'Postgrado' },
  { rut: '10.556.778-9', nombre: 'Andrés Benavente', area: 'Auditoría/Riesgos', programa: 'Diplomado en Auditoría Interna', aprobacion: 'Aprobado', pago: 'Convenio Empresa', monto: 1200000, edad: 61, region: 'Coquimbo', sector: 'Público', genero: 'Masculino', cargo: 'Fiscalizador SII', escolaridad: 'Postgrado' },
  { rut: '16.122.344-5', nombre: 'Patricio Soto', area: 'Tecnología', programa: 'Curso Fullstack Web Dev', aprobacion: 'Aprobado', pago: 'Particular (Tarjeta)', monto: 1500000, edad: 38, region: 'Metropolitana', sector: 'Privado', genero: 'Masculino', cargo: 'Jefe de Proyectos TI', escolaridad: 'Universitario' },
  { rut: '15.990.887-2', nombre: 'Claudia Vargas', area: 'Contabilidad/NIIF', programa: 'Curso Avanzado NIIF 16', aprobacion: 'Aprobado', pago: 'Sence (Empresa)', monto: 950000, edad: 44, region: 'Antofagasta', sector: 'Privado', genero: 'Femenino', cargo: 'Contadora Principal Minera', escolaridad: 'Técnico Profesional' },
  { rut: '15.990.887-2', nombre: 'Claudia Vargas', area: 'Tributaria', programa: 'Reforma Tributaria 2026', aprobacion: 'Aprobado', pago: 'Sence (Empresa)', monto: 1100000, edad: 44, region: 'Antofagasta', sector: 'Privado', genero: 'Femenino', cargo: 'Contadora Principal Minera', escolaridad: 'Técnico Profesional' },
  { rut: '19.445.667-K', nombre: 'Martín Silva', area: 'Tecnología', programa: 'Taller de Python', aprobacion: 'Aprobado', pago: 'Beca 100%', monto: 1500000, edad: 25, region: 'Valparaíso', sector: 'Academia', genero: 'Masculino', cargo: 'Ayudante de Investigación', escolaridad: 'Universitario' },
  { rut: '12.334.445-6', nombre: 'Mónica Gidi', area: 'Finanzas', programa: 'Valoración de Empresas', aprobacion: 'Aprobado', pago: 'Convenio Empresa', monto: 1400000, edad: 55, region: 'Metropolitana', sector: 'Privado', genero: 'Femenino', cargo: 'Directora de Finanzas', escolaridad: 'Postgrado' },
  { rut: '17.889.001-2', nombre: 'Álvaro Espinoza', area: 'IA/Transformación Digital', programa: 'Diplomado en IA Aplicada', aprobacion: 'Aprobado', pago: 'Particular (Transf.)', monto: 1800000, edad: 33, region: 'Metropolitana', sector: 'Privado', genero: 'Masculino', cargo: 'Consultor TI Sénior', escolaridad: 'Postgrado' },
  { rut: '17.889.001-2', nombre: 'Álvaro Espinoza', area: 'Tecnología', programa: 'Taller de Python', aprobacion: 'Aprobado', pago: 'Particular (Tarjeta)', monto: 1500000, edad: 33, region: 'Metropolitana', sector: 'Privado', genero: 'Masculino', cargo: 'Consultor TI Sénior', escolaridad: 'Postgrado' }
];

const PERIODOS_LIST = RETENCION_DATA_RAW.map(d => d.periodo);
const COHORTES_LIST = COHORTE_DATA_RAW.map(d => d.cohorte);

const AREAS_LIST = [
  'Auditoría/Riesgos',
  'Contabilidad/NIIF',
  'Finanzas',
  'IA/Transformación Digital',
  'Laboral',
  'Tecnología',
  'Tributaria'
];

// Net prices in CLP and list configurations
const PROGRAM_PRICING = {
  'Auditoría/Riesgos': { valorLista: 1500000, descuento: 0.20, neto: 1200000 },
  'Contabilidad/NIIF': { valorLista: 1187500, descuento: 0.20, neto: 950000 },
  'Finanzas': { valorLista: 1750000, descuento: 0.20, neto: 1400000 },
  'IA/Transf. Digital': { valorLista: 2250000, descuento: 0.20, neto: 1800000 },
  'IA/Transformación Digital': { valorLista: 2250000, descuento: 0.20, neto: 1800000 }, 
  'Laboral': { valorLista: 1062500, descuento: 0.20, neto: 850000 },
  'Tecnología': { valorLista: 1875000, descuento: 0.20, neto: 1500000 },
  'Tributaria': { valorLista: 1375000, descuento: 0.20, neto: 1100000 }
};

function App() {
  // Filter States
  const [filtroAnio, setFiltroAnio] = useState('Todos');
  const [filtroMes, setFiltroMes] = useState('Todos');

  const [rangoEdad, setRangoEdad] = useState([18, 65]);
  const [sexo, setSexo] = useState('Todos');
  const [jornada, setJornada] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');

  // Sidebar Filter States
  const [filtroArea, setFiltroArea] = useState('Todos');
  const [filtroModalidad, setFiltroModalidad] = useState('Todos');
  const [filtroTipo, setFiltroTipo] = useState('Todos');
  const [filtroSemestre, setFiltroSemestre] = useState('Anual');

  // Local card state for Enrollment toggle
  const [matriculaViewMode, setMatriculaViewMode] = useState('area'); // 'area', 'modalidad', 'tipo'
  const [selectedYearMatricula, setSelectedYearMatricula] = useState('Todos');
  // Local card state for Participant Profile toggle
  const [perfilViewMode, setPerfilViewMode] = useState('region'); // 'region', 'sector', 'escolaridad', 'edad', 'genero', 'tipo'

  // Local state for nominal section switcher
  const [nominalViewMode, setNominalViewMode] = useState('detalle'); // 'detalle' (all registrations) or 'unicos' (deduplicated)
  const [ingresosViewMode, setIngresosViewMode] = useState('area'); // 'area', 'tipo', 'modalidad'
  const [ofertaViewMode, setOfertaViewMode] = useState('area'); // 'area', 'tipo', 'modalidad'

  // Modals States
  const [activeModal, setActiveModal] = useState(null); // 'cohorte', 'retencion', 'programas', 'dictados', 'tasa', 'matriculaPrograma', 'aprobacion', 'ingresos', or 'perfil'

  // Computed multipliers for reactiveness
  const filterMultiplierGroup1 = useMemo(() => {
    let multiplier = 1.0;

    if (filtroModalidad === 'Online') multiplier *= 0.55;
    if (filtroModalidad === 'Presencial') multiplier *= 0.25;
    if (filtroModalidad === 'Híbrido') multiplier *= 0.20;

    if (filtroTipo === 'Curso') multiplier *= 0.45;
    if (filtroTipo === 'Diplomado') multiplier *= 0.40;
    if (filtroTipo === 'Taller') multiplier *= 0.15;

    if (filtroArea !== 'Todos') multiplier *= 0.20;

    if (filtroSemestre === '1') multiplier *= 0.52;
    if (filtroSemestre === '2') multiplier *= 0.48;

    if (filtroMes !== 'Todos') {
      multiplier *= 0.12; // Scale down for single month view
    }

    if (searchQuery.trim() !== '') {
      multiplier *= 0.8;
    }

    return Math.max(0.05, Math.min(1.2, multiplier));
  }, [filtroArea, filtroModalidad, filtroTipo, searchQuery, filtroSemestre, filtroAnio, filtroMes]);

  const filterMultiplierGroup2 = useMemo(() => {
    let multiplier = filterMultiplierGroup1;
    const ageSpan = rangoEdad[1] - rangoEdad[0];
    multiplier *= (ageSpan / 47);

    if (sexo === 'Masculino') multiplier *= 0.52;
    if (sexo === 'Femenino') multiplier *= 0.45;
    if (sexo === 'Otro') multiplier *= 0.03;

    return Math.max(0.05, Math.min(1.2, multiplier));
  }, [filterMultiplierGroup1, rangoEdad, sexo]);

  // Group 1 filtered nominal list (global filters only)
  const filteredNominalGroup1 = useMemo(() => {
    return NOMINAL_REGISTRATIONS.filter((item, idx) => {
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        if (!item.nombre.toLowerCase().includes(query) && 
            !item.rut.toLowerCase().includes(query) && 
            !item.programa.toLowerCase().includes(query)) {
          return false;
        }
      }
      if (filtroArea !== 'Todos' && !item.area.startsWith(filtroArea.split('/')[0])) return false;
      if (filtroTipo !== 'Todos') {
        const itemTipo = item.programa.includes('Diplomado') ? 'Diplomado' : (item.programa.includes('Taller') ? 'Taller' : 'Curso');
        if (itemTipo !== filtroTipo) return false;
      }
      if (filtroModalidad !== 'Todos') {
        let itemModalidad = 'Presencial';
        if (item.programa.includes('IA') || item.programa.includes('Finanzas') || item.programa.includes('Auditoría')) {
          itemModalidad = 'Online';
        } else if (item.programa.includes('NIIF') || item.programa.includes('Fullstack') || item.programa.includes('Tributaria')) {
          itemModalidad = 'Híbrido';
        }
        if (itemModalidad !== filtroModalidad) return false;
      }
      if (filtroAnio !== 'Todos') {
        const rowAnio = ['2023', '2024', '2025', '2026'][idx % 4];
        if (rowAnio !== filtroAnio) return false;
      }
      const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
      const rowMes = months[idx % 12];
      if (filtroMes !== 'Todos' && rowMes !== filtroMes) return false;

      if (filtroSemestre !== 'Anual') {
        const rowSemestre = (idx % 12 < 6) ? '1' : '2';
        if (rowSemestre !== filtroSemestre) return false;
      }
      return true;
    });
  }, [searchQuery, filtroArea, filtroTipo, filtroModalidad, filtroAnio, filtroMes, filtroSemestre]);

  // Group 2 filtered nominal list (global + local filters)
  const filteredNominalGroup2 = useMemo(() => {
    return filteredNominalGroup1.filter(item => {
      if (sexo !== 'Todos' && item.genero !== sexo) return false;
      if (item.edad < rangoEdad[0] || item.edad > rangoEdad[1]) return false;
      return true;
    });
  }, [filteredNominalGroup1, sexo, rangoEdad]);

  // Cohorte Filtered Data
  const filteredCohorteData = useMemo(() => {
    return COHORTE_DATA_RAW
      .filter(item => filtroAnio === 'Todos' || item.cohorte === filtroAnio)
      .map(item => ({
        cohorte: item.cohorte,
        matriculas: Math.round(item.matriculas * filterMultiplierGroup2)
      }));
  }, [filtroAnio, filterMultiplierGroup2]);

  // Retención Filtered Data
  const filteredRetencionData = useMemo(() => {
    return RETENCION_DATA_RAW
      .filter(item => {
        if (filtroAnio === 'Todos') return true;
        return item.periodo.startsWith(filtroAnio);
      })
      .filter(item => {
        if (filtroSemestre === '1') return item.periodo.endsWith('-1');
        if (filtroSemestre === '2') return item.periodo.endsWith('-2');
        return true;
      })
      .map(item => {
        const offset = (filterMultiplierGroup1 - 1) * 3;
        let newRet = parseFloat((item.retencion + offset).toFixed(1));
        newRet = Math.max(50, Math.min(100, newRet));
        return {
          periodo: item.periodo,
          retencion: newRet
        };
      });
  }, [filtroAnio, filterMultiplierGroup1, filtroSemestre]);

  // Programas Filtered Data (Oferta de cursos programada)
  const filteredProgramasData = useMemo(() => {
    return PROGRAMAS_DATA_RAW
      .filter(item => filtroAnio === 'Todos' || item.cohorte === filtroAnio)
      .map(item => ({
        cohorte: item.cohorte,
        Auditoria: Math.round(item.Auditoria * filterMultiplierGroup1),
        Contabilidad: Math.round(item.Contabilidad * filterMultiplierGroup1),
        Finanzas: Math.round(item.Finanzas * filterMultiplierGroup1),
        IA: Math.round(item.IA * filterMultiplierGroup1),
        Laboral: Math.round(item.Laboral * filterMultiplierGroup1),
        Tecnologia: Math.round(item.Tecnologia * filterMultiplierGroup1),
        Tributaria: Math.round(item.Tributaria * filterMultiplierGroup1)
      }));
  }, [filtroAnio, filterMultiplierGroup1]);

  // Dynamic series based on ofertaViewMode for stacked bar chart
  const ofertaChartSeries = useMemo(() => {
    if (ofertaViewMode === 'area') {
      return [
        { data: filteredProgramasData.map(d => d.Auditoria), label: 'Auditoría', stackId: 'oferta', color: '#1e1b4b' },
        { data: filteredProgramasData.map(d => d.Contabilidad), label: 'Contabilidad', stackId: 'oferta', color: '#3b82f6' },
        { data: filteredProgramasData.map(d => d.Finanzas), label: 'Finanzas', stackId: 'oferta', color: '#6366f1' },
        { data: filteredProgramasData.map(d => d.IA), label: 'IA', stackId: 'oferta', color: '#a855f7' },
        { data: filteredProgramasData.map(d => d.Laboral), label: 'Laboral', stackId: 'oferta', color: '#ec4899' },
        { data: filteredProgramasData.map(d => d.Tecnologia), label: 'Tecnología', stackId: 'oferta', color: '#0d9488' },
        { data: filteredProgramasData.map(d => d.Tributaria), label: 'Tributaria', stackId: 'oferta', color: '#f59e0b' }
      ];
    } else if (ofertaViewMode === 'tipo') {
      return [
        { data: filteredProgramasData.map(d => {
            const tot = d.Auditoria + d.Contabilidad + d.Finanzas + d.IA + d.Laboral + d.Tecnologia + d.Tributaria;
            return Math.round(tot * 0.45);
          }), label: 'Curso', stackId: 'oferta', color: '#3b82f6' },
        { data: filteredProgramasData.map(d => {
            const tot = d.Auditoria + d.Contabilidad + d.Finanzas + d.IA + d.Laboral + d.Tecnologia + d.Tributaria;
            return Math.round(tot * 0.40);
          }), label: 'Diplomado', stackId: 'oferta', color: '#a855f7' },
        { data: filteredProgramasData.map(d => {
            const tot = d.Auditoria + d.Contabilidad + d.Finanzas + d.IA + d.Laboral + d.Tecnologia + d.Tributaria;
            return Math.round(tot * 0.15);
          }), label: 'Taller', stackId: 'oferta', color: '#ec4899' }
      ];
    } else { // modalidad
      return [
        { data: filteredProgramasData.map(d => {
            const tot = d.Auditoria + d.Contabilidad + d.Finanzas + d.IA + d.Laboral + d.Tecnologia + d.Tributaria;
            return Math.round(tot * 0.55);
          }), label: 'Online', stackId: 'oferta', color: '#0d9488' },
        { data: filteredProgramasData.map(d => {
            const tot = d.Auditoria + d.Contabilidad + d.Finanzas + d.IA + d.Laboral + d.Tecnologia + d.Tributaria;
            return Math.round(tot * 0.20);
          }), label: 'Híbrido', stackId: 'oferta', color: '#6366f1' },
        { data: filteredProgramasData.map(d => {
            const tot = d.Auditoria + d.Contabilidad + d.Finanzas + d.IA + d.Laboral + d.Tecnologia + d.Tributaria;
            return Math.round(tot * 0.25);
          }), label: 'Presencial', stackId: 'oferta', color: '#f59e0b' }
      ];
    }
  }, [ofertaViewMode, filteredProgramasData]);

  // Effectively delivered courses summary data
  const dictadosSummaryData = useMemo(() => {
    return filteredProgramasData.map((row, index) => {
      const planificados = row.Auditoria + row.Contabilidad + row.Finanzas + row.IA + row.Laboral + row.Tecnologia + row.Tributaria;
      const rates = [0.81, 0.83, 0.80, 0.84];
      const selectedRate = rates[index % rates.length];
      const dictados = Math.round(planificados * selectedRate);
      return {
        cohorte: row.cohorte,
        planificados,
        dictados,
        tasa: planificados > 0 ? parseFloat(((dictados / planificados) * 100).toFixed(1)) : 0
      };
    });
  }, [filteredProgramasData]);

  // Top KPIs calculations
  const kpiStats = useMemo(() => {
    const totalMatriculas = filteredCohorteData.reduce((acc, curr) => acc + curr.matriculas, 0);
    
    const totalRetencion = filteredRetencionData.reduce((acc, curr) => acc + curr.retencion, 0);
    const avgRetencion = filteredRetencionData.length > 0 ? parseFloat((totalRetencion / filteredRetencionData.length).toFixed(1)) : 0;
    
    const totalPlanificados = dictadosSummaryData.reduce((acc, curr) => acc + curr.planificados, 0);
    const totalDictados = dictadosSummaryData.reduce((acc, curr) => acc + curr.dictados, 0);
    const avgTasaEjecucion = totalPlanificados > 0 ? parseFloat(((totalDictados / totalPlanificados) * 100).toFixed(1)) : 0;

    return {
      totalMatriculas,
      avgRetencion,
      avgTasaEjecucion
    };
  }, [filteredCohorteData, filteredRetencionData, dictadosSummaryData]);

  // Enrollment by Program analysis datasets (reactive to totalMatriculas and filtroArea)
  const matriculaAnalisisData = useMemo(() => {
    const total = kpiStats.totalMatriculas;
    
    const areaDist = {
      'Auditoría/Riesgos': Math.round(total * 0.12),
      'Contabilidad/NIIF': Math.round(total * 0.15),
      'Finanzas': Math.round(total * 0.11),
      'IA/Transf. Digital': Math.round(total * 0.20),
      'Laboral': Math.round(total * 0.09),
      'Tecnología': Math.round(total * 0.18),
      'Tributaria': Math.round(total * 0.15)
    };

    const modDist = {
      'Online': Math.round(total * 0.55),
      'Presencial': Math.round(total * 0.25),
      'Híbrido': Math.round(total * 0.20)
    };

    const tipoDist = {
      'Curso': Math.round(total * 0.45),
      'Diplomado': Math.round(total * 0.40),
      'Taller': Math.round(total * 0.15)
    };

    let areaList = Object.keys(areaDist).map(key => ({ label: key, value: areaDist[key] }));
    let modalidadList = Object.keys(modDist).map(key => ({ label: key, value: modDist[key] }));
    let tipoList = Object.keys(tipoDist).map(key => ({ label: key, value: tipoDist[key] }));

    if (filtroArea !== 'Todos') {
      areaList = areaList.filter(item => item.label.startsWith(filtroArea.split('/')[0]));
    }
    if (filtroModalidad !== 'Todos') {
      modalidadList = modalidadList.filter(item => item.label === filtroModalidad);
    }
    if (filtroTipo !== 'Todos') {
      tipoList = tipoList.filter(item => item.label === filtroTipo);
    }

    return {
      area: areaList,
      modalidad: modalidadList,
      tipo: tipoList
    };
  }, [kpiStats.totalMatriculas, filtroArea, filtroModalidad, filtroTipo]);

  // Radar Chart Calculations for enrollment by program
  const radarSeries = useMemo(() => {
    const yearsToInclude = selectedYearMatricula === 'Todos' 
      ? ['2023', '2024', '2025', '2026']
      : [selectedYearMatricula];

    const colorPalette = {
      '2023': '#4f46e5', // Indigo
      '2024': '#3b82f6', // Blue
      '2025': '#a855f7', // Purple
      '2026': '#0d9488'  // Teal
    };

    return yearsToInclude.map(yr => {
      const rawTotal = COHORTE_DATA_RAW.find(c => c.cohorte === yr)?.matriculas || 2000;
      const total = Math.round(rawTotal * filterMultiplierGroup2);

      let dataPoints = [];
      if (matriculaViewMode === 'area') {
        dataPoints = [
          Math.round(total * 0.12), // Auditoría/Riesgos
          Math.round(total * 0.15), // Contabilidad/NIIF
          Math.round(total * 0.11), // Finanzas
          Math.round(total * 0.20), // IA/Transf. Digital
          Math.round(total * 0.09), // Laboral
          Math.round(total * 0.18), // Tecnología
          Math.round(total * 0.15)  // Tributaria
        ];
      } else if (matriculaViewMode === 'modalidad') {
        dataPoints = [
          Math.round(total * 0.55), // Online
          Math.round(total * 0.25), // Presencial
          Math.round(total * 0.20)  // Híbrido
        ];
      } else {
        dataPoints = [
          Math.round(total * 0.45), // Curso
          Math.round(total * 0.40), // Diplomado
          Math.round(total * 0.15)  // Taller
        ];
      }

      return {
        label: `Matrículas ${yr}`,
        data: dataPoints,
        color: colorPalette[yr] || '#4f46e5',
        fillArea: true,
      };
    });
  }, [selectedYearMatricula, matriculaViewMode, filterMultiplierGroup2]);

  const radarMetrics = useMemo(() => {
    if (matriculaViewMode === 'area') {
      return ['Auditoría/Riesgos', 'Contabilidad/NIIF', 'Finanzas', 'IA/Transf. Digital', 'Laboral', 'Tecnología', 'Tributaria'];
    } else if (matriculaViewMode === 'modalidad') {
      return ['Online', 'Presencial', 'Híbrido'];
    } else {
      return ['Curso', 'Diplomado', 'Taller'];
    }
  }, [matriculaViewMode]);

  const radarMax = useMemo(() => {
    let highest = 0;
    radarSeries.forEach(s => {
      s.data.forEach(val => {
        if (val > highest) highest = val;
      });
    });
    return Math.max(100, Math.round(highest * 1.1));
  }, [radarSeries]);

  // Dynamic Tasa de aprobación calculated directly from matrícula (Group 2 nominal)
  const aprobacionProgramasData = useMemo(() => {
    const baseRates = {
      'Auditoría/Riesgos': 92.4,
      'Contabilidad/NIIF': 89.5,
      'Finanzas': 91.2,
      'IA/Transf. Digital': 94.8,
      'Laboral': 88.7,
      'Tecnología': 93.1,
      'Tributaria': 90.6
    };

    let list = Object.keys(baseRates).map(area => {
      const areaRegs = filteredNominalGroup2.filter(r => r.area.startsWith(area.split('/')[0]));
      const total = areaRegs.length;
      const aprobados = areaRegs.filter(r => r.aprobacion === 'Aprobado').length;
      
      const rate = total > 0 
        ? parseFloat(((aprobados / total) * 100).toFixed(1)) 
        : baseRates[area];
      
      const promedio = baseRates[area];
      const scaledMatriculas = Math.round(total * (kpiStats.totalMatriculas / Math.max(1, filteredNominalGroup2.length)));

      return {
        area,
        tasa: rate,
        promedioHistorico: promedio,
        matriculas: scaledMatriculas || Math.round(kpiStats.totalMatriculas * 0.15),
        aprobados: Math.round((scaledMatriculas * rate) / 100)
      };
    });

    if (filtroArea !== 'Todos') {
      list = list.filter(d => d.area.startsWith(filtroArea.split('/')[0]));
    }

    return list;
  }, [filteredNominalGroup2, kpiStats.totalMatriculas, filtroArea]);

  // Ingresos generados grouped dynamically by Area, Tipo or Modalidad
  const ingresosGeneradosData = useMemo(() => {
    const totalCLPBase = filteredNominalGroup1.reduce((acc, curr) => acc + curr.monto, 0);
    const totalCLPEst = totalCLPBase * (kpiStats.totalMatriculas / Math.max(1, filteredNominalGroup1.length)) * 12;

    const dist = {};
    filteredNominalGroup1.forEach(item => {
      let key = 'Otros';
      if (ingresosViewMode === 'area') {
        key = item.area;
      } else if (ingresosViewMode === 'tipo') {
        key = item.programa.includes('Diplomado') ? 'Diplomado' : (item.programa.includes('Taller') ? 'Taller' : 'Curso');
      } else if (ingresosViewMode === 'modalidad') {
        if (item.programa.includes('IA') || item.programa.includes('Finanzas') || item.programa.includes('Auditoría')) {
          key = 'Online';
        } else if (item.programa.includes('NIIF') || item.programa.includes('Fullstack') || item.programa.includes('Tributaria')) {
          key = 'Híbrido';
        } else {
          key = 'Presencial';
        }
      }
      dist[key] = (dist[key] || 0) + item.monto;
    });

    const keys = Object.keys(dist);
    if (keys.length === 0) return [];

    const totalBaseDist = Object.values(dist).reduce((a, b) => a + b, 0);

    return keys.map(key => {
      const share = totalBaseDist > 0 ? (dist[key] / totalBaseDist) : 0;
      const ingresosCLP = Math.round(totalCLPEst * share);
      const ingresosM = parseFloat((ingresosCLP / 1000000).toFixed(1));

      // Map values for detail modal support
      const pricing = PROGRAM_PRICING[key] || { neto: 1200000, valorLista: 1500000, descuento: 0.20 };
      const count = Math.max(1, Math.round(ingresosCLP / pricing.neto));

      return {
        area: key, // Keep key under 'area' to prevent detail table crash
        matriculas: count,
        valorLista: pricing.valorLista,
        descuento: pricing.descuento,
        netoUnitario: pricing.neto,
        ingresosCLP,
        ingresosM
      };
    });
  }, [filteredNominalGroup1, ingresosViewMode, kpiStats.totalMatriculas]);

  // Total net revenue in CLP (reactive to filters)
  const totalRevenueCLP = useMemo(() => {
    return ingresosGeneradosData.reduce((acc, curr) => acc + curr.ingresosCLP, 0);
  }, [ingresosGeneradosData]);

  // Participant Profile analysis dataset (Region, Sector, Escolaridad, Edad, Género, Tipo)
  const perfilParticipantesData = useMemo(() => {
    const total = kpiStats.totalMatriculas;

    const region = [
      { id: 0, label: 'RM (Metropolitana)', value: Math.round(total * 0.65) },
      { id: 1, label: 'Valparaíso', value: Math.round(total * 0.15) },
      { id: 2, label: 'Biobío', value: Math.round(total * 0.10) },
      { id: 3, label: 'Otras Regiones', value: Math.round(total * 0.10) }
    ];

    const sector = [
      { id: 0, label: 'Privado', value: Math.round(total * 0.50) },
      { id: 1, label: 'Público', value: Math.round(total * 0.30) },
      { id: 2, label: 'Independiente', value: Math.round(total * 0.12) },
      { id: 3, label: 'Academia', value: Math.round(total * 0.08) }
    ];

    const escolaridad = [
      { id: 0, label: 'Postgrado', value: Math.round(total * 0.25) },
      { id: 1, label: 'Universitario', value: Math.round(total * 0.55) },
      { id: 2, label: 'Técnico Profesional', value: Math.round(total * 0.15) },
      { id: 3, label: 'Otros / Licenciatura', value: Math.round(total * 0.05) }
    ];

    const edad = [
      { id: 0, label: '18 - 25 años', value: Math.round(total * 0.15) },
      { id: 1, label: '26 - 35 años', value: Math.round(total * 0.45) },
      { id: 2, label: '36 - 50 años', value: Math.round(total * 0.30) },
      { id: 3, label: 'Más de 50 años', value: Math.round(total * 0.10) }
    ];

    let genero = [
      { id: 0, label: 'Masculino', value: Math.round(total * 0.52) },
      { id: 1, label: 'Femenino', value: Math.round(total * 0.45) },
      { id: 2, label: 'Otro', value: Math.round(total * 0.03) }
    ];
    if (sexo !== 'Todos') {
      genero = genero.map(g => ({
        ...g,
        value: g.label === sexo ? total : 0
      }));
    }

    const tipo = [
      { id: 0, label: 'Particular', value: Math.round(total * 0.40) },
      { id: 1, label: 'Empresa / Corporativo', value: Math.round(total * 0.45) },
      { id: 2, label: 'Beca / Convenio', value: Math.round(total * 0.15) }
    ];

    return { region, sector, escolaridad, edad, genero, tipo };
  }, [kpiStats.totalMatriculas, sexo]);

  // Deduplicated base: Participantes Únicos (Group 2)
  const uniqueParticipantsData = useMemo(() => {
    const map = new Map();
    filteredNominalGroup2.forEach(reg => {
      if (!map.has(reg.rut)) {
        map.set(reg.rut, {
          rut: reg.rut,
          nombre: reg.nombre,
          edad: reg.edad,
          region: reg.region,
          sector: reg.sector,
          genero: reg.genero,
          programas: [reg.programa]
        });
      } else {
        const existing = map.get(reg.rut);
        if (!existing.programas.includes(reg.programa)) {
          existing.programas.push(reg.programa);
        }
      }
    });
    return Array.from(map.values());
  }, [filteredNominalGroup2]);

  // Histograms for people analysis
  const uniqueParticipantsAgeDist = useMemo(() => {
    const dist = { '18-25': 0, '26-35': 0, '36-50': 0, 'Más de 50': 0 };
    uniqueParticipantsData.forEach(p => {
      if (p.edad <= 25) dist['18-25']++;
      else if (p.edad <= 35) dist['26-35']++;
      else if (p.edad <= 50) dist['36-50']++;
      else dist['Más de 50']++;
    });
    return Object.keys(dist).map(key => ({ range: key, count: dist[key] }));
  }, [uniqueParticipantsData]);

  const recurrenceFreqDist = useMemo(() => {
    const dist = { '1 Prog': 0, '2 Prog': 0, '3 o más': 0 };
    uniqueParticipantsData.forEach(p => {
      const count = p.programas.length;
      if (count === 1) dist['1 Prog']++;
      else if (count === 2) dist['2 Prog']++;
      else dist['3 o más']++;
    });
    return Object.keys(dist).map(key => ({ category: key, count: dist[key] }));
  }, [uniqueParticipantsData]);

  // Recurrencia Formativa Calculations
  const recurrenciaStats = useMemo(() => {
    const unicos = uniqueParticipantsData.length;
    const recurrentesList = uniqueParticipantsData.filter(p => p.programas.length > 1);
    const totalRecurrentes = recurrentesList.length;
    const tasa = unicos > 0 ? parseFloat(((totalRecurrentes / unicos) * 100).toFixed(1)) : 0;

    return {
      totalUnicos: unicos,
      totalRecurrentes,
      tasaRecurrencia: tasa,
      recurrentesList
    };
  }, [uniqueParticipantsData]);

  // Handle Age slider change
  const handleEdadChange = (event, newValue) => {
    setRangoEdad(newValue);
  };

  // Safe selectors list
  const activePeriodosText = useMemo(() => {
    let text = `Año Académico: ${filtroAnio} | Semestre: ${filtroSemestre === 'Anual' ? 'Anual' : `Semestre ${filtroSemestre}`} | Mes: ${filtroMes}`;

    const filtersActive = [];
    if (filtroArea !== 'Todos') filtersActive.push(`Área: ${filtroArea}`);
    if (filtroModalidad !== 'Todos') filtersActive.push(`Modalidad: ${filtroModalidad}`);
    if (filtroTipo !== 'Todos') filtersActive.push(`Tipo: ${filtroTipo}`);

    if (filtersActive.length > 0) {
      text += ` | Filtros Activos (${filtersActive.join(', ')})`;
    }

    return text;
  }, [filtroAnio, filtroSemestre, filtroMes, filtroArea, filtroModalidad, filtroTipo]);

  return (
    <div className="dashboard-container">
      {/* Left Content Area */}
      <main className="main-content">
        
        {/* Top Navbar */}
        <div className="top-bar">
          <div className="date-container">
            <Calendar size={18} />
            <span>14 de Mayo, 2026</span>
          </div>
          <div className="search-container">
            <Search className="search-icon" />
            <input 
              type="text" 
              className="search-input" 
              placeholder="Buscar aquí..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Breadcrumb Navigation */}
        <div className="breadcrumbs">
          <a href="#inicio">Inicio</a>
          <ChevronRight size={14} />
          <a href="#central">Central de Dashboards</a>
          <ChevronRight size={14} />
          <span className="active">Dashboard de Educación Continua</span>
        </div>

        {/* Page Title Header */}
        <div className="page-title-section">
          <div className="title-icon-container">
            <Users size={24} />
          </div>
          <h1 className="page-title">Dashboard de Educación Continua</h1>
        </div>

        {/* Top Summary Cards (KPIs Bar) */}
        <div className="kpi-container">
          <div className="kpi-card">
            <div className="kpi-header">
              <span className="kpi-title">Matrículas Totales</span>
              <Users size={16} />
            </div>
            <div className="kpi-value">{kpiStats.totalMatriculas.toLocaleString()}</div>
            <div className="kpi-trend up">
              <TrendingUp size={12} />
              <span>Estudiantes activos</span>
            </div>
          </div>

          <div className="kpi-card" style={{ borderLeft: '4px solid #16a34a' }}>
            <div className="kpi-header">
              <span className="kpi-title" style={{ color: '#15803d' }}>Ingresos Generados (Neto)</span>
              <DollarSign size={16} style={{ color: '#16a34a' }} />
            </div>
            <div className="kpi-value" style={{ color: '#15803d' }}>
              ${(totalRevenueCLP / 1000000).toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}M CLP
            </div>
            <div className="kpi-trend" style={{ color: '#15803d', fontWeight: 600 }}>
              <span>Valores facturados netos (ficticios)</span>
            </div>
          </div>

          <div className="kpi-card" style={{ borderLeft: '4px solid #eab308' }}>
            <div className="kpi-header">
              <span className="kpi-title" style={{ color: '#a16207' }}>Recurrencia Formativa</span>
              <RefreshCw size={16} style={{ color: '#eab308' }} />
            </div>
            <div className="kpi-value" style={{ color: '#a16207' }}>{recurrenciaStats.tasaRecurrencia}%</div>
            <div className="kpi-trend" style={{ color: '#a16207', fontWeight: 600 }}>
              <span>{recurrenciaStats.totalRecurrentes} alumnos recurrentes</span>
            </div>
          </div>
        </div>

        {/* Subheader Banner */}
        <div className="info-banner">
          <Info size={18} style={{ color: '#4f46e5' }} />
          <div>
            <span className="info-banner-label">Período Visualizado </span>
            <span className="info-banner-value">{activePeriodosText}</span>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="charts-grid">

          {/* Card 9: Oferta de cursos programada */}
          <div className="chart-card" style={{ gridColumn: '1 / -1', height: '380px' }}>
            <div className="chart-header" style={{ flexWrap: 'wrap', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <BookOpen size={18} style={{ color: '#4f46e5' }} />
                <h2 className="chart-title" style={{ margin: 0 }}>Oferta programada</h2>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div className="card-toggle-group">
                  <button className={`btn-toggle ${ofertaViewMode === 'area' ? 'active' : ''}`} onClick={() => setOfertaViewMode('area')}>Área</button>
                  <button className={`btn-toggle ${ofertaViewMode === 'tipo' ? 'active' : ''}`} onClick={() => setOfertaViewMode('tipo')}>Tipo</button>
                  <button className={`btn-toggle ${ofertaViewMode === 'modalidad' ? 'active' : ''}`} onClick={() => setOfertaViewMode('modalidad')}>Modalidad</button>
                </div>
                <button className="btn-details" onClick={() => setActiveModal('programas')} style={{ padding: '6px 10px' }}>
                  <Maximize2 size={14} />
                </button>
              </div>
            </div>
            
            <div className="chart-wrapper">
              <BarChart
                xAxis={[{ 
                  scaleType: 'band', 
                  data: filteredProgramasData.map(d => d.cohorte),
                  label: 'Año'
                }]}
                series={ofertaChartSeries}
                margin={{ top: 20, right: 20, bottom: 60, left: 40 }}
                slotProps={{
                  legend: {
                    direction: 'row',
                    position: { vertical: 'bottom', horizontal: 'middle' },
                    labelStyle: { fontSize: '11px' }
                  }
                }}
              />
            </div>
          </div>

          {/* Card 3: Cursos efectivamente dictados */}
          <div className="chart-card">
            <div className="chart-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={18} style={{ color: '#16a34a' }} />
                <h2 className="chart-title" style={{ margin: 0 }}>Cursos efectivamente dictados</h2>
              </div>
              <button className="btn-details" onClick={() => setActiveModal('dictados')}>
                <Maximize2 size={14} />
                <span>Ver detalles</span>
              </button>
            </div>
            
            <div className="chart-wrapper">
              <BarChart
                xAxis={[{ 
                  scaleType: 'band', 
                  data: dictadosSummaryData.map(d => d.cohorte),
                  label: 'Año'
                }]}
                series={[
                  { data: dictadosSummaryData.map(d => d.planificados), label: 'Programados', color: '#cbd5e1' },
                  { data: dictadosSummaryData.map(d => d.dictados), label: 'Dictados', color: '#16a34a' }
                ]}
                margin={{ top: 20, right: 20, bottom: 40, left: 50 }}
              />
            </div>
          </div>

          {/* Card 4: Tasa de ejecución (%) */}
          <div className="chart-card">
            <div className="chart-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Percent size={18} style={{ color: '#4f46e5' }} />
                <h2 className="chart-title" style={{ margin: 0 }}>Tasa de ejecución (%)</h2>
              </div>
              <button className="btn-details" onClick={() => setActiveModal('tasa')}>
                <Maximize2 size={14} />
                <span>Ver detalles</span>
              </button>
            </div>
            
            <div className="chart-wrapper">
              <LineChart
                xAxis={[{ 
                  scaleType: 'point', 
                  data: dictadosSummaryData.map(d => d.cohorte),
                  label: 'Año'
                }]}
                series={[{ 
                  data: dictadosSummaryData.map(d => d.tasa),
                  color: '#4f46e5',
                  label: 'Tasa Ejecución %',
                  valueFormatter: (value, context) => {
                    const idx = context?.dataIndex;
                    if (idx !== undefined && dictadosSummaryData[idx]) {
                      const item = dictadosSummaryData[idx];
                      return `${value}% (Dictados: ${item.dictados} / Programados: ${item.planificados})`;
                    }
                    return `${value}%`;
                  }
                }]}
                margin={{ top: 20, right: 20, bottom: 40, left: 50 }}
              />
            </div>
          </div>

          {/* Card 7: Ingresos Generados por Área/Tipo/Modalidad */}
          <div className="chart-card" style={{ gridColumn: '1 / -1', height: '380px' }}>
            <div className="chart-header" style={{ flexWrap: 'wrap', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <DollarSign size={18} style={{ color: '#16a34a' }} />
                <h2 className="chart-title" style={{ margin: 0 }}>
                  Ingresos por {ingresosViewMode === 'area' ? 'área' : (ingresosViewMode === 'tipo' ? 'tipo de programa' : 'modalidad')} ($M CLP)
                </h2>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div className="card-toggle-group">
                  <button className={`btn-toggle ${ingresosViewMode === 'area' ? 'active' : ''}`} onClick={() => setIngresosViewMode('area')}>Área</button>
                  <button className={`btn-toggle ${ingresosViewMode === 'tipo' ? 'active' : ''}`} onClick={() => setIngresosViewMode('tipo')}>Tipo</button>
                  <button className={`btn-toggle ${ingresosViewMode === 'modalidad' ? 'active' : ''}`} onClick={() => setIngresosViewMode('modalidad')}>Modalidad</button>
                </div>
                <button className="btn-details" onClick={() => setActiveModal('ingresos')} style={{ padding: '6px 10px' }}>
                  <Maximize2 size={14} />
                </button>
              </div>
            </div>

            <div className="chart-wrapper">
              {ingresosGeneradosData.length > 0 ? (
                <BarChart
                  xAxis={[{ 
                    scaleType: 'band', 
                    data: ingresosGeneradosData.map(d => d.area)
                  }]}
                  series={[{ 
                    data: ingresosGeneradosData.map(d => d.ingresosM),
                    color: '#16a34a',
                    label: 'Millones CLP'
                  }]}
                  margin={{ top: 20, right: 20, bottom: 60, left: 55 }}
                />
              ) : (
                <div style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>No hay datos coincidentes con los filtros</div>
              )}
            </div>
          </div>

          {/* Local Filters Banner / Section Break */}
          <div style={{ gridColumn: '1 / -1', marginTop: '24px', padding: '16px 24px', backgroundColor: '#faf5ff', border: '1px solid #f3e8ff', borderRadius: '16px', display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 2px 8px rgba(107, 33, 168, 0.05)' }}>
            <div>
              <h3 style={{ margin: 0, color: '#6b21a8', fontSize: '16px', fontWeight: 700 }}>Análisis de Matrícula y Perfil del Participante</h3>
              <p style={{ margin: '4px 0 0 0', color: '#7c3aed', fontSize: '12px', fontWeight: 500 }}>Filtros locales de Sexo y Rango de Edad aplicados únicamente a esta sección</p>
            </div>
            
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'center' }}>
              {/* Local Filter: Sexo */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#6b21a8' }}>Sexo del Participante:</span>
                <select 
                  style={{ padding: '6px 12px', fontSize: '12px', borderRadius: '8px', border: '1px solid #d8b4fe', backgroundColor: '#fff', outline: 'none', cursor: 'pointer', fontWeight: 600, color: '#6b21a8' }}
                  value={sexo}
                  onChange={(e) => setSexo(e.target.value)}
                >
                  <option value="Todos">Seleccionar (Todos)</option>
                  <option value="Masculino">Masculino</option>
                  <option value="Femenino">Femenino</option>
                  <option value="Otro">Otro</option>
                </select>
              </div>

              {/* Local Filter: Rango de edad */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', width: '240px' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#6b21a8' }}>
                  Rango de edad ({rangoEdad[0]} a {rangoEdad[1]} años):
                </span>
                <Slider
                  value={rangoEdad}
                  onChange={handleEdadChange}
                  valueLabelDisplay="auto"
                  min={18}
                  max={65}
                  size="small"
                  sx={{
                    color: '#8b5cf6',
                    padding: '8px 0',
                    '& .MuiSlider-thumb': { backgroundColor: '#8b5cf6' },
                    '& .MuiSlider-track': { backgroundColor: '#8b5cf6' },
                    '& .MuiSlider-rail': { backgroundColor: '#ddd6fe' },
                  }}
                />
              </div>
            </div>
          </div>

          {/* Card 5: Matrícula por programa (Radar Chart) */}
          <div className="chart-card" style={{ gridColumn: '1 / -1', height: '520px' }}>
            <div className="chart-header" style={{ flexWrap: 'wrap', gap: '16px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <h2 className="chart-title" style={{ margin: 0 }}>Matrícula por programa</h2>
                </div>
                
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '4px' }}>
                  {/* Category View Mode Selector */}
                  <div className="card-toggle-group">
                    <button 
                      className={`btn-toggle ${matriculaViewMode === 'area' ? 'active' : ''}`}
                      onClick={() => setMatriculaViewMode('area')}
                    >
                      Área (7 Áreas)
                    </button>
                    <button 
                      className={`btn-toggle ${matriculaViewMode === 'modalidad' ? 'active' : ''}`}
                      onClick={() => setMatriculaViewMode('modalidad')}
                    >
                      Modalidad
                    </button>
                    <button 
                      className={`btn-toggle ${matriculaViewMode === 'tipo' ? 'active' : ''}`}
                      onClick={() => setMatriculaViewMode('tipo')}
                    >
                      Tipo Programa
                    </button>
                  </div>

                  {/* Year Cohort Selector */}
                  <div className="card-toggle-group">
                    <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-secondary)', alignSelf: 'center', paddingLeft: '8px', paddingRight: '4px' }}>
                      Año:
                    </span>
                    <button 
                      className={`btn-toggle ${selectedYearMatricula === 'Todos' ? 'active' : ''}`}
                      onClick={() => setSelectedYearMatricula('Todos')}
                    >
                      Todos (Comparativo)
                    </button>
                    <button 
                      className={`btn-toggle ${selectedYearMatricula === '2023' ? 'active' : ''}`}
                      onClick={() => setSelectedYearMatricula('2023')}
                    >
                      2023
                    </button>
                    <button 
                      className={`btn-toggle ${selectedYearMatricula === '2024' ? 'active' : ''}`}
                      onClick={() => setSelectedYearMatricula('2024')}
                    >
                      2024
                    </button>
                    <button 
                      className={`btn-toggle ${selectedYearMatricula === '2025' ? 'active' : ''}`}
                      onClick={() => setSelectedYearMatricula('2025')}
                    >
                      2025
                    </button>
                    <button 
                      className={`btn-toggle ${selectedYearMatricula === '2026' ? 'active' : ''}`}
                      onClick={() => setSelectedYearMatricula('2026')}
                    >
                      2026
                    </button>
                  </div>
                </div>
              </div>
              <button className="btn-details" onClick={() => setActiveModal('matriculaPrograma')} style={{ alignSelf: 'flex-start' }}>
                <Maximize2 size={14} />
                <span>Ver detalles</span>
              </button>
            </div>

            <div className="chart-wrapper" style={{ height: '390px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <RadarChart
                height={370}
                series={radarSeries}
                radar={{
                  max: radarMax,
                  metrics: radarMetrics
                }}
                slotProps={{
                  legend: {
                    direction: 'row',
                    position: { vertical: 'bottom', horizontal: 'middle' },
                    labelStyle: { fontSize: '11px' }
                  }
                }}
              />
            </div>
          </div>

          {/* Card 6: Tasa de aprobación por programa */}
          <div className="chart-card">
            <div className="chart-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Award size={18} style={{ color: '#a855f7' }} />
                <h2 className="chart-title" style={{ margin: 0 }}>Tasa de aprobación</h2>
              </div>
              <button className="btn-details" onClick={() => setActiveModal('aprobacion')}>
                <Maximize2 size={14} />
                <span>Ver detalles</span>
              </button>
            </div>

            <div className="chart-wrapper">
              {aprobacionProgramasData.length > 0 ? (
                <BarChart
                  layout="horizontal"
                  yAxis={[{ 
                    scaleType: 'band', 
                    data: aprobacionProgramasData.map(d => d.area)
                  }]}
                  series={[
                    { data: aprobacionProgramasData.map(d => d.tasa), label: 'Tasa Filtrada %', color: '#a855f7', layout: 'horizontal' },
                    { data: aprobacionProgramasData.map(d => d.promedioHistorico), label: 'Promedio 23-26 %', color: '#94a3b8', layout: 'horizontal' }
                  ]}
                  margin={{ top: 10, right: 20, bottom: 40, left: 140 }}
                  slotProps={{
                    legend: {
                      hidden: true
                    }
                  }}
                />
              ) : (
                <div style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>No hay datos coincidentes con los filtros</div>
              )}
            </div>
          </div>

          {/* Card 8: Perfil del participante */}
          <div className="chart-card">
            <div className="chart-header">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <UserCheck size={18} style={{ color: '#eab308' }} />
                  <h2 className="chart-title" style={{ margin: 0 }}>Perfil del participante</h2>
                </div>
                <div className="card-toggle-group" style={{ display: 'flex', flexWrap: 'wrap', maxWidth: '380px' }}>
                  <button className={`btn-toggle ${perfilViewMode === 'region' ? 'active' : ''}`} onClick={() => setPerfilViewMode('region')}>Región</button>
                  <button className={`btn-toggle ${perfilViewMode === 'sector' ? 'active' : ''}`} onClick={() => setPerfilViewMode('sector')}>Sector</button>
                  <button className={`btn-toggle ${perfilViewMode === 'escolaridad' ? 'active' : ''}`} onClick={() => setPerfilViewMode('escolaridad')}>Escolaridad</button>
                  <button className={`btn-toggle ${perfilViewMode === 'edad' ? 'active' : ''}`} onClick={() => setPerfilViewMode('edad')}>Edad</button>
                  <button className={`btn-toggle ${perfilViewMode === 'genero' ? 'active' : ''}`} onClick={() => setPerfilViewMode('genero')}>Género</button>
                  <button className={`btn-toggle ${perfilViewMode === 'tipo' ? 'active' : ''}`} onClick={() => setPerfilViewMode('tipo')}>Tipo</button>
                </div>
              </div>
              <button className="btn-details" onClick={() => setActiveModal('perfil')} style={{ alignSelf: 'flex-start' }}>
                <Maximize2 size={14} />
                <span>Ver detalles</span>
              </button>
            </div>

            <div className="chart-wrapper" style={{ marginTop: '16px' }}>
              <PieChart
                series={[
                  {
                    data: perfilParticipantesData[perfilViewMode],
                    innerRadius: 20,
                    outerRadius: 85,
                    paddingAngle: 3,
                    cornerRadius: 4,
                  },
                ]}
                height={220}
                slotProps={{
                  legend: {
                    direction: 'column',
                    position: { vertical: 'middle', horizontal: 'right' },
                    labelStyle: { fontSize: '11px' }
                  }
                }}
              />
            </div>
          </div>

          {/* Histograms for Unique and Recurrent Participants */}
          <div className="chart-card">
            <div className="chart-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Users size={18} style={{ color: '#8b5cf6' }} />
                <h2 className="chart-title" style={{ margin: 0 }}>Histograma: Participantes Únicos</h2>
              </div>
            </div>
            <div className="chart-wrapper">
              <BarChart
                xAxis={[{ scaleType: 'band', data: uniqueParticipantsAgeDist.map(d => d.range), label: 'Rango de Edad' }]}
                series={[{ data: uniqueParticipantsAgeDist.map(d => d.count), color: '#8b5cf6', label: 'Cantidad Personas' }]}
                margin={{ top: 20, right: 20, bottom: 40, left: 40 }}
              />
            </div>
          </div>

          <div className="chart-card">
            <div className="chart-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <RefreshCw size={18} style={{ color: '#ec4899' }} />
                <h2 className="chart-title" style={{ margin: 0 }}>Histograma: Frecuencia de Matrículas</h2>
              </div>
            </div>
            <div className="chart-wrapper">
              <BarChart
                xAxis={[{ scaleType: 'band', data: recurrenceFreqDist.map(d => d.category), label: 'Programas cursados por persona' }]}
                series={[{ data: recurrenceFreqDist.map(d => d.count), color: '#ec4899', label: 'Cantidad Personas' }]}
                margin={{ top: 20, right: 20, bottom: 40, left: 40 }}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Right Sidebar Filters */}
      <aside className="sidebar-filters">
        <h2 className="sidebar-title">
          <Filter size={20} />
          Filtros
        </h2>

        {/* Año Académico Filter */}
        <div className="filter-section">
          <div className="filter-label-container">
            <GraduationCap className="filter-label-icon" />
            <span className="filter-label">Año académico</span>
          </div>
          <select 
            className="filter-select"
            value={filtroAnio}
            onChange={(e) => setFiltroAnio(e.target.value)}
          >
            <option value="Todos">Todos</option>
            <option value="2023">2023</option>
            <option value="2024">2024</option>
            <option value="2025">2025</option>
            <option value="2026">2026</option>
          </select>
        </div>

        {/* Mes Filter */}
        <div className="filter-section">
          <div className="filter-label-container">
            <Calendar className="filter-label-icon" />
            <span className="filter-label">Mes</span>
          </div>
          <select 
            className="filter-select"
            value={filtroMes}
            onChange={(e) => setFiltroMes(e.target.value)}
          >
            <option value="Todos">Todos</option>
            <option value="Enero">Enero</option>
            <option value="Febrero">Febrero</option>
            <option value="Marzo">Marzo</option>
            <option value="Abril">Abril</option>
            <option value="Mayo">Mayo</option>
            <option value="Junio">Junio</option>
            <option value="Julio">Julio</option>
            <option value="Agosto">Agosto</option>
            <option value="Septiembre">Septiembre</option>
            <option value="Octubre">Octubre</option>
            <option value="Noviembre">Noviembre</option>
            <option value="Diciembre">Diciembre</option>
          </select>
        </div>

        {/* Semestre Filter */}
        <div className="filter-section">
          <div className="filter-label-container">
            <Calendar className="filter-label-icon" style={{ color: '#0d9488' }} />
            <span className="filter-label">Semestre</span>
          </div>
          <select 
            className="filter-select"
            value={filtroSemestre}
            onChange={(e) => setFiltroSemestre(e.target.value)}
          >
            <option value="Anual">Anual (Ambos semestres)</option>
            <option value="1">Primer Semestre (S1)</option>
            <option value="2">Segundo Semestre (S2)</option>
          </select>
        </div>



        {/* New Filter: Área */}
        <div className="filter-section" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
          <div className="filter-label-container">
            <Briefcase className="filter-label-icon" />
            <span className="filter-label">Área del Programa</span>
          </div>
          <select 
            className="filter-select"
            value={filtroArea}
            onChange={(e) => setFiltroArea(e.target.value)}
          >
            <option value="Todos">Todas las áreas</option>
            {AREAS_LIST.map(area => (
              <option key={area} value={area}>{area}</option>
            ))}
          </select>
        </div>

        {/* New Filter: Modalidad */}
        <div className="filter-section">
          <div className="filter-label-container">
            <Layers className="filter-label-icon" style={{ color: '#0d9488' }} />
            <span className="filter-label">Modalidad</span>
          </div>
          <select 
            className="filter-select"
            value={filtroModalidad}
            onChange={(e) => setFiltroModalidad(e.target.value)}
          >
            <option value="Todos">Todas las modalidades</option>
            <option value="Online">Online</option>
            <option value="Presencial">Presencial</option>
            <option value="Híbrido">Híbrido</option>
          </select>
        </div>

        {/* New Filter: Tipo */}
        <div className="filter-section" style={{ paddingBottom: '16px' }}>
          <div className="filter-label-container">
            <BookOpen className="filter-label-icon" style={{ color: '#a855f7' }} />
            <span className="filter-label">Tipo de Programa</span>
          </div>
          <select 
            className="filter-select"
            value={filtroTipo}
            onChange={(e) => setFiltroTipo(e.target.value)}
          >
            <option value="Todos">Todos los tipos</option>
            <option value="Curso">Curso</option>
            <option value="Diplomado">Diplomado</option>
            <option value="Taller">Taller</option>
          </select>
        </div>
      </aside>

      {/* Details Modals */}
      {activeModal === 'cohorte' && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActiveModal(null)}>
              <X size={20} />
            </button>
            <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '16px' }}>Detalles: Matrículas por Cohorte</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Mostrando la distribución de matrículas con los filtros de rango de edad, sexo y jornada activos.
            </p>
            <table className="details-table">
              <thead>
                <tr>
                  <th>Año Cohorte</th>
                  <th>Matrículas (Ajustado)</th>
                  <th>% del Total</th>
                </tr>
              </thead>
              <tbody>
                {filteredCohorteData.map(row => {
                  const total = filteredCohorteData.reduce((acc, curr) => acc + curr.matriculas, 0);
                  const pct = total > 0 ? ((row.matriculas / total) * 100).toFixed(1) : 0;
                  return (
                    <tr key={row.cohorte}>
                      <td style={{ fontWeight: 600 }}>{row.cohorte}</td>
                      <td>{row.matriculas.toLocaleString()}</td>
                      <td>{pct}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeModal === 'retencion' && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActiveModal(null)}>
              <X size={20} />
            </button>
            <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '16px' }}>Detalles: Evolución de Retención (%)</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Muestra el porcentaje de retención histórica estudiantil desglosado por período académico.
            </p>
            <table className="details-table">
              <thead>
                <tr>
                  <th>Período Académico</th>
                  <th>Porcentaje de Retención</th>
                  <th>Estado de Rendimiento</th>
                </tr>
              </thead>
              <tbody>
                {filteredRetencionData.map(row => {
                  let status = 'Estable';
                  let statusColor = '#0d9488';
                  if (row.retencion > 90) {
                    status = 'Excelente';
                    statusColor = '#16a34a';
                  } else if (row.retencion < 83) {
                    status = 'Atención Requerida';
                    statusColor = '#ea580c';
                  }
                  return (
                    <tr key={row.periodo}>
                      <td style={{ fontWeight: 600 }}>{row.periodo}</td>
                      <td>{row.retencion}%</td>
                      <td style={{ color: statusColor, fontWeight: 500 }}>{status}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeModal === 'programas' && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-content" style={{ maxWidth: '900px' }} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActiveModal(null)}>
              <X size={20} />
            </button>
            <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '16px' }}>Detalles: Oferta de cursos programada</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Muestra el desglose detallado de programas planificados para el período por año y área.
            </p>
            <table className="details-table">
              <thead>
                <tr>
                  <th>Año</th>
                  <th>Área</th>
                  <th style={{ textAlign: 'center' }}>Planificados</th>
                  <th style={{ color: '#15803d', textAlign: 'center' }}>% del Año</th>
                </tr>
              </thead>
              <tbody>
                {filteredProgramasData.flatMap(row => {
                  const areas = [
                    { name: 'Auditoría/Riesgos', val: row.Auditoria },
                    { name: 'Contabilidad/NIIF', val: row.Contabilidad },
                    { name: 'Finanzas', val: row.Finanzas },
                    { name: 'IA/Transformación Digital', val: row.IA },
                    { name: 'Laboral', val: row.Laboral },
                    { name: 'Tecnología', val: row.Tecnologia },
                    { name: 'Tributaria', val: row.Tributaria }
                  ];
                  const totalYear = areas.reduce((acc, curr) => acc + curr.val, 0);
                  
                  const filteredRows = filtroArea === 'Todos' 
                    ? areas 
                    : areas.filter(a => a.name.startsWith(filtroArea.split('/')[0]));

                  return filteredRows.map((a, index) => {
                    const pct = totalYear > 0 ? ((a.val / totalYear) * 100).toFixed(1) : 0;
                    return (
                      <tr key={`${row.cohorte}-${a.name}`}>
                        {index === 0 && <td rowSpan={filteredRows.length} style={{ fontWeight: 600, verticalAlign: 'middle', borderRight: '1px solid var(--border-color)', textAlign: 'center' }}>{row.cohorte}</td>}
                        <td>{a.name}</td>
                        <td style={{ textAlign: 'center', fontWeight: 600 }}>{a.val}</td>
                        <td style={{ textAlign: 'center', color: '#15803d' }}>{pct}%</td>
                      </tr>
                    );
                  });
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeModal === 'dictados' && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-content" style={{ maxWidth: '800px' }} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActiveModal(null)}>
              <X size={20} />
            </button>
            <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '16px' }}>Detalles: Cursos efectivamente dictados</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Muestra la cantidad absoluta de cursos ejecutados con respecto a la planificación inicial. Un curso se considera ejecutado si registra matrícula activa y cierre académico.
            </p>
            <table className="details-table">
              <thead>
                <tr>
                  <th>Año</th>
                  <th style={{ textAlign: 'center' }}>Programados (Oferta)</th>
                  <th style={{ color: '#15803d', textAlign: 'center' }}>Dictados (Efectivos)</th>
                  <th style={{ color: '#dc2626', textAlign: 'center' }}>Diferencia (Brecha)</th>
                </tr>
              </thead>
              <tbody>
                {dictadosSummaryData.map(row => {
                  const diff = row.planificados - row.dictados;
                  return (
                    <tr key={row.cohorte}>
                      <td style={{ fontWeight: 600 }}>{row.cohorte}</td>
                      <td style={{ textAlign: 'center' }}>{row.planificados}</td>
                      <td style={{ textAlign: 'center', color: '#15803d', fontWeight: 600 }}>{row.dictados}</td>
                      <td style={{ textAlign: 'center', color: '#dc2626', fontWeight: 600 }}>-{diff}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeModal === 'tasa' && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-content" style={{ maxWidth: '800px' }} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActiveModal(null)}>
              <X size={20} />
            </button>
            <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '16px' }}>Detalles: Tasa de Ejecución (%)</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Relación porcentual anual entre cursos efectivamente dictados y la oferta programada inicial. Representa el indicador clave de cumplimiento operativo del período.
            </p>
            <table className="details-table">
              <thead>
                <tr>
                  <th>Año</th>
                  <th style={{ textAlign: 'center' }}>Tasa de Ejecución</th>
                  <th style={{ textAlign: 'center' }}>Nivel de Cumplimiento</th>
                  <th style={{ textAlign: 'center' }}>Estado Operativo</th>
                </tr>
              </thead>
              <tbody>
                {dictadosSummaryData.map(row => {
                  let status = 'Satisfactorio';
                  let colorClass = '#16a34a';
                  if (row.tasa >= 83) {
                    status = 'Sobresaliente';
                    colorClass = '#15803d';
                  } else if (row.tasa < 81) {
                    status = 'Aceptable con Observación';
                    colorClass = '#b45309';
                  }
                  return (
                    <tr key={row.cohorte}>
                      <td style={{ fontWeight: 600 }}>{row.cohorte}</td>
                      <td style={{ textAlign: 'center', fontWeight: 700, color: '#4f46e5' }}>{row.tasa}%</td>
                      <td style={{ textAlign: 'center' }}>{status}</td>
                      <td style={{ textAlign: 'center', color: colorClass, fontWeight: 600 }}>Operando bajo norma</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeModal === 'matriculaPrograma' && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-content" style={{ maxWidth: '850px' }} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActiveModal(null)}>
              <X size={20} />
            </button>
            <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '16px' }}>Detalles: Matrícula por Programa</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Desglose cruzado del total de participantes matriculados según Área, Modalidad y Tipo de programa para las cohortes seleccionadas.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', marginTop: '24px' }}>
              <div>
                <h4 style={{ fontWeight: 600, marginBottom: '10px', color: '#1e1b4b', borderBottom: '2px solid #e2e8f0', paddingBottom: '6px' }}>Por Área</h4>
                <table style={{ width: '100%', fontSize: '13px' }}>
                  <tbody>
                    {matriculaAnalisisData.area.map(item => (
                      <tr key={item.label}>
                        <td style={{ padding: '6px 0', color: 'var(--text-secondary)' }}>{item.label}</td>
                        <td style={{ padding: '6px 0', fontWeight: 600, textAlign: 'right' }}>{item.value.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div>
                <h4 style={{ fontWeight: 600, marginBottom: '10px', color: '#0d9488', borderBottom: '2px solid #e2e8f0', paddingBottom: '6px' }}>Por Modalidad</h4>
                <table style={{ width: '100%', fontSize: '13px' }}>
                  <tbody>
                    {matriculaAnalisisData.modalidad.map(item => (
                      <tr key={item.label}>
                        <td style={{ padding: '6px 0', color: 'var(--text-secondary)' }}>{item.label}</td>
                        <td style={{ padding: '6px 0', fontWeight: 600, textAlign: 'right' }}>{item.value.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div>
                <h4 style={{ fontWeight: 600, marginBottom: '10px', color: '#a855f7', borderBottom: '2px solid #e2e8f0', paddingBottom: '6px' }}>Por Tipo</h4>
                <table style={{ width: '100%', fontSize: '13px' }}>
                  <tbody>
                    {matriculaAnalisisData.tipo.map(item => (
                      <tr key={item.label}>
                        <td style={{ padding: '6px 0', color: 'var(--text-secondary)' }}>{item.label}</td>
                        <td style={{ padding: '6px 0', fontWeight: 600, textAlign: 'right' }}>{item.value.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeModal === 'aprobacion' && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-content" style={{ maxWidth: '900px' }} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActiveModal(null)}>
              <X size={20} />
            </button>
            <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '16px' }}>Detalles: Tasa de Aprobación por Programa</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Comparativa detallada entre la tasa de aprobación bajo los filtros activos y el **Promedio Histórico consolidado 2023-2026** por cada una de las áreas.
            </p>
            <table className="details-table">
              <thead>
                <tr>
                  <th>Área del Programa</th>
                  <th style={{ textAlign: 'center' }}>Matrícula Activa</th>
                  <th style={{ color: '#a855f7', textAlign: 'center' }}>Tasa Filtrada</th>
                  <th style={{ color: '#64748b', textAlign: 'center' }}>Promedio 2023-2026</th>
                  <th style={{ textAlign: 'center' }}>Desviación / Brecha</th>
                </tr>
              </thead>
              <tbody>
                {aprobacionProgramasData.map(row => {
                  const desviacion = parseFloat((row.tasa - row.promedioHistorico).toFixed(1));
                  const isPositive = desviacion >= 0;
                  const desvColor = isPositive ? '#16a34a' : '#dc2626';
                  const desvSign = isPositive ? `+${desviacion}` : `${desviacion}`;

                  return (
                    <tr key={row.area}>
                      <td style={{ fontWeight: 600 }}>{row.area}</td>
                      <td style={{ textAlign: 'center' }}>{row.matriculas.toLocaleString()}</td>
                      <td style={{ textAlign: 'center', color: '#a855f7', fontWeight: 700 }}>{row.tasa}%</td>
                      <td style={{ textAlign: 'center', color: '#64748b' }}>{row.promedioHistorico}%</td>
                      <td style={{ textAlign: 'center', color: desvColor, fontWeight: 600 }}>{desvSign}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeModal === 'ingresos' && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-content" style={{ maxWidth: '900px' }} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActiveModal(null)}>
              <X size={20} />
            </button>
            <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '16px' }}>Detalles: Ingresos Generados</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Estimación de montos netos facturados por área de programa en Pesos Chilenos (CLP). Descuenta los promedios de becas u otros descuentos.
            </p>
            <table className="details-table">
              <thead>
                <tr>
                  <th>Área del Programa</th>
                  <th style={{ textAlign: 'center' }}>Matrícula</th>
                  <th style={{ textAlign: 'right' }}>Valor Lista Promedio</th>
                  <th style={{ textAlign: 'center' }}>Descuento Promedio</th>
                  <th style={{ textAlign: 'right' }}>Valor Neto Unitario</th>
                  <th style={{ color: '#16a34a', textAlign: 'right' }}>Ingresos Totales (Facturado)</th>
                </tr>
              </thead>
              <tbody>
                {ingresosGeneradosData.map(row => {
                  return (
                    <tr key={row.area}>
                      <td style={{ fontWeight: 600 }}>{row.area}</td>
                      <td style={{ textAlign: 'center' }}>{row.matriculas.toLocaleString()}</td>
                      <td style={{ textAlign: 'right' }}>${row.valorLista.toLocaleString('de-DE')} CLP</td>
                      <td style={{ textAlign: 'center' }}>{Math.round(row.descuento * 100)}%</td>
                      <td style={{ textAlign: 'right' }}>${row.netoUnitario.toLocaleString('de-DE')} CLP</td>
                      <td style={{ textAlign: 'right', color: '#16a34a', fontWeight: 600 }}>
                        ${row.ingresosCLP.toLocaleString('de-DE')} CLP
                      </td>
                    </tr>
                  );
                })}
                <tr style={{ backgroundColor: '#f8fafc', fontWeight: 700 }}>
                  <td colSpan={5}>Total General Neto Estimado</td>
                  <td style={{ textAlign: 'right', color: '#15803d', fontSize: '16px' }}>
                    ${totalRevenueCLP.toLocaleString('de-DE')} CLP
                  </td>
                </tr>
              </tbody>
            </table>
            <div style={{ marginTop: '16px', fontSize: '11px', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
              * Valores simulados con fines ilustrativos y de maquetación del software; no sustituyen balances oficiales de contabilidad.
            </div>
          </div>
        </div>
      )}

      {activeModal === 'perfil' && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-content" style={{ maxWidth: '900px' }} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActiveModal(null)}>
              <X size={20} />
            </button>
            <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '16px' }}>Detalles: Perfil del Participante</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Desglose detallado consolidado de todas las dimensiones del perfil del participante representadas en diagramas de torta (Pie Charts). Datos agregados.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '30px', marginTop: '24px' }}>
              <div>
                <h4 style={{ fontWeight: 600, marginBottom: '10px', color: '#1e1b4b', borderBottom: '2px solid #e2e8f0', paddingBottom: '6px' }}>Por Región</h4>
                <table style={{ width: '100%', fontSize: '13px' }}>
                  <tbody>
                    {perfilParticipantesData.region.map(item => (
                      <tr key={item.label}>
                        <td>{item.label}</td>
                        <td style={{ fontWeight: 600, textAlign: 'right' }}>{item.value.toLocaleString()} ({kpiStats.totalMatriculas > 0 ? ((item.value / kpiStats.totalMatriculas) * 100).toFixed(1) : 0}%)</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div>
                <h4 style={{ fontWeight: 600, marginBottom: '10px', color: '#0d9488', borderBottom: '2px solid #e2e8f0', paddingBottom: '6px' }}>Por Sector</h4>
                <table style={{ width: '100%', fontSize: '13px' }}>
                  <tbody>
                    {perfilParticipantesData.sector.map(item => (
                      <tr key={item.label}>
                        <td>{item.label}</td>
                        <td style={{ fontWeight: 600, textAlign: 'right' }}>{item.value.toLocaleString()} ({kpiStats.totalMatriculas > 0 ? ((item.value / kpiStats.totalMatriculas) * 100).toFixed(1) : 0}%)</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div>
                <h4 style={{ fontWeight: 600, marginBottom: '10px', color: '#a855f7', borderBottom: '2px solid #e2e8f0', paddingBottom: '6px' }}>Por Escolaridad</h4>
                <table style={{ width: '100%', fontSize: '13px' }}>
                  <tbody>
                    {perfilParticipantesData.escolaridad.map(item => (
                      <tr key={item.label}>
                        <td>{item.label}</td>
                        <td style={{ fontWeight: 600, textAlign: 'right' }}>{item.value.toLocaleString()} ({kpiStats.totalMatriculas > 0 ? ((item.value / kpiStats.totalMatriculas) * 100).toFixed(1) : 0}%)</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div>
                <h4 style={{ fontWeight: 600, marginBottom: '10px', color: '#eab308', borderBottom: '2px solid #e2e8f0', paddingBottom: '6px' }}>Por Rango de Edad</h4>
                <table style={{ width: '100%', fontSize: '13px' }}>
                  <tbody>
                    {perfilParticipantesData.edad.map(item => (
                      <tr key={item.label}>
                        <td>{item.label}</td>
                        <td style={{ fontWeight: 600, textAlign: 'right' }}>{item.value.toLocaleString()} ({kpiStats.totalMatriculas > 0 ? ((item.value / kpiStats.totalMatriculas) * 100).toFixed(1) : 0}%)</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div>
                <h4 style={{ fontWeight: 600, marginBottom: '10px', color: '#ec4899', borderBottom: '2px solid #e2e8f0', paddingBottom: '6px' }}>Por Género</h4>
                <table style={{ width: '100%', fontSize: '13px' }}>
                  <tbody>
                    {perfilParticipantesData.genero.map(item => (
                      <tr key={item.label}>
                        <td>{item.label}</td>
                        <td style={{ fontWeight: 600, textAlign: 'right' }}>{item.value.toLocaleString()} ({kpiStats.totalMatriculas > 0 ? ((item.value / kpiStats.totalMatriculas) * 100).toFixed(1) : 0}%)</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div>
                <h4 style={{ fontWeight: 600, marginBottom: '10px', color: '#6366f1', borderBottom: '2px solid #e2e8f0', paddingBottom: '6px' }}>Por Tipo</h4>
                <table style={{ width: '100%', fontSize: '13px' }}>
                  <tbody>
                    {perfilParticipantesData.tipo.map(item => (
                      <tr key={item.label}>
                        <td>{item.label}</td>
                        <td style={{ fontWeight: 600, textAlign: 'right' }}>{item.value.toLocaleString()} ({kpiStats.totalMatriculas > 0 ? ((item.value / kpiStats.totalMatriculas) * 100).toFixed(1) : 0}%)</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
