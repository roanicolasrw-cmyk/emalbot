import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import {
  FileSpreadsheet,
  FolderOpen,
  Search,
  Play,
  ArrowRight,
  Database,
  Cpu,
  MessageSquare,
  CheckCircle2,
  Send,
  Volume2,
  VolumeX,
  RefreshCw,
  BookOpen,
  Building2
} from 'lucide-react';
import { DriveStatus, RagTraceInfo } from '../types';
import { generateLocalRagResponse } from '../utils/localRag';

interface StandDemoSectionProps {
  driveStatus: DriveStatus;
  onAddCustomDoc: (
    name: string,
    category: string,
    content: string,
    authorName?: string,
    moduleLevel?: string,
    sourceType?: 'google_form' | 'drive_upload'
  ) => Promise<void>;
  onRefreshDrive: () => Promise<void>;
}

interface LiveDemoResponse {
  text: string;
  sources: string[];
  ragTrace?: RagTraceInfo;
}

export const StandDemoSection: React.FC<StandDemoSectionProps> = ({
  driveStatus,
  onAddCustomDoc
}) => {
  // Google Form Simulator State (Paso 1) - Real teacher default (Prof. Roa Nicolás)
  const [formAuthor, setFormAuthor] = useState('Prof. Roa Nicolás');
  const [formCategory, setFormCategory] = useState('Nuevas Tecnologías');
  const [formModule, setFormModule] = useState('Módulo 1 y 2');
  const [formTitle, setFormTitle] = useState('Docente_Nuevas_Tecnologias_Roa_Nicolas.gdoc');
  const [formContent, setFormContent] = useState(
    'El profesor de Nuevas Tecnologías (Módulos 1 y 2) es el Prof. Roa Nicolás. Contenidos: Hardware y Software, Google Drive institucional, seguridad digital (Phishing), Inteligencia Artificial (desarrollada con participación activa de los estudiantes en proyectos como EMALBOT), Ciudades Inteligentes (Smart Cities) y Big Data.'
  );
  const [isSubmittingForm, setIsSubmittingForm] = useState(false);
  const [formSavedNotice, setFormSavedNotice] = useState<string | null>(null);

  // Live RAG Query Tester State (Paso 2 & 3)
  const [demoQuery, setDemoQuery] = useState('¿Quién es el profesor de Nuevas Tecnologías?');
  const [isQuerying, setIsQuerying] = useState(false);
  const [demoResponse, setDemoResponse] = useState<LiveDemoResponse | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>('');

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const loadVoices = () => {
        const voices = window.speechSynthesis.getVoices();
        const spanishVoices = voices.filter(v => v.lang.toLowerCase().startsWith('es'));
        const listToUse = spanishVoices.length > 0 ? spanishVoices : voices;
        setAvailableVoices(listToUse);

        if (listToUse.length > 0 && !selectedVoiceURI) {
          const defaultVoice = listToUse.find(v => v.lang.toLowerCase().includes('ar')) ||
                               listToUse.find(v => /google|natural|online|sabina|dalia|jorge|monica/i.test(v.name)) ||
                               listToUse[0];
          if (defaultVoice) setSelectedVoiceURI(defaultVoice.voiceURI);
        }
      };

      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  const applyPreset = async (
    preset: 'roa' | 'zaneta' | 'evans' | 'mundaca' | 'secretaria'
  ) => {
    setFormSavedNotice(null);
    let author = 'Prof. Roa Nicolás';
    let category = 'Nuevas Tecnologías';
    let moduleLvl = 'Módulo 1 y 2';
    let title = 'Docente_Nuevas_Tecnologias_Roa_Nicolas.gdoc';
    let content = 'El profesor de Nuevas Tecnologías (Módulos 1 y 2) es el Prof. Roa Nicolás. Contenidos: Hardware y Software, Google Drive institucional, seguridad digital (Phishing), Inteligencia Artificial (desarrollada con participación activa de los estudiantes en proyectos como EMALBOT), Ciudades Inteligentes (Smart Cities) y Big Data.';
    let query = '¿Quién es el profesor de Nuevas Tecnologías?';

    if (preset === 'zaneta') {
      author = 'Prof. Zaneta Sebastián';
      category = 'Matemáticas';
      moduleLvl = 'Módulo 1 y 2';
      title = 'Matematicas_1y2_Zaneta_Sebastian.gdoc';
      content = 'El profesor de Matemáticas es el Prof. Zaneta Sebastián. Contenidos de 1° y 2° año de secundaria: números enteros y regla de signos, fracciones y porcentajes de descuento, regla de tres simple, ecuaciones de primer grado (2x + 10 = 50) y cálculo de perímetro y área.';
      query = '¿Quién es el profesor de Matemáticas y qué temas se ven en 1° y 2° año?';
    } else if (preset === 'evans') {
      author = 'Prof. Evans Erika';
      category = 'Lengua';
      moduleLvl = 'Módulo 1 y 2';
      title = 'Lengua_1y2_Evans_Erika.gdoc';
      content = 'La profesora de Lengua es la Prof. Evans Erika. Contenidos de 1° y 2° año de secundaria: comprensión lectora (ideas principales y resumen), tipos de texto (expositivo, argumentativo y nota formal), conectores de cohesión y reglas de acentuación (agudas, graves y esdrújulas).';
      query = '¿Quién es la profesora de Lengua y qué temas incluye el programa?';
    } else if (preset === 'mundaca') {
      author = 'Prof. Mundaca Yamila';
      category = 'Cs. Naturales';
      moduleLvl = 'Módulo 1 y 2';
      title = 'CsNaturales_1y2_Mundaca_Yamila.gdoc';
      content = 'La profesora de Cs. Naturales es la Prof. Mundaca Yamila. Contenidos de 1° y 2° año de secundaria: la célula (procariota, eucariota animal y vegetal), niveles de organización biológica, ecosistemas (factores bióticos y abióticos), estados de la materia y prevención de la salud.';
      query = '¿Quién es la profesora de Cs. Naturales y qué temas vemos?';
    } else if (preset === 'secretaria') {
      author = 'Secretaría EMAL';
      category = 'Área Institucional';
      moduleLvl = 'General';
      title = 'Matricula_2027_Inscripciones_Secretaria.gdoc';
      content = 'MATRÍCULA 2027 - INSCRIPCIONES ABIERTAS: 1) Completar preinscripción online en https://docs.google.com/forms/d/e/1FAIpQLScIxCNeBE2veAN4dWndcrJONM8sUaOh7UMfgRuNc7j6NOUsgw/viewform?usp=sf_link. 2) Luego llevar la documentación de manera presencial (fotocopia de DNI, certificado de estudios primarios o pase, partida de nacimiento y 2 fotos 4x4) en Güemes 710, de 19:15 a 22:00 hs.';
      query = '¿Dónde entrego la documentación para Matrícula 2027 y cuál es el enlace de preinscripción?';
    }

    setFormAuthor(author);
    setFormCategory(category);
    setFormModule(moduleLvl);
    setFormTitle(title);
    setFormContent(content);
    setDemoQuery(query);

    // Auto-save doc and run live RAG query for instant interactive demonstration
    setIsSubmittingForm(true);
    await onAddCustomDoc(title, category, content, author, moduleLvl, 'google_form');
    setIsSubmittingForm(false);
    setFormSavedNotice(`Guardado en Google Drive (${category}) e indexado en el motor RAG.`);

    handleRunLiveRag(undefined, query, category);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formContent.trim()) return;
    setIsSubmittingForm(true);
    setFormSavedNotice(null);
    await onAddCustomDoc(
      formTitle.trim(),
      formCategory,
      formContent.trim(),
      formAuthor.trim(),
      formModule,
      'google_form'
    );
    setIsSubmittingForm(false);
    setFormSavedNotice(
      `Guardado en Google Drive (Carpeta REG - Escuela N° 2702 EMAL - ${formCategory}) e indexado en el motor RAG.`
    );
  };

  const handleRunLiveRag = async (e?: React.FormEvent, customQ?: string, customCat?: string) => {
    if (e) e.preventDefault();
    const q = (customQ ?? demoQuery).trim();
    if (!q || isQuerying) return;

    const targetCat = customCat || formCategory;
    let catSubject: any = 'nuevas_tecnologias';
    if (targetCat === 'Área Institucional') catSubject = 'inscripciones';
    else if (targetCat === 'Matemáticas') catSubject = 'matematicas';
    else if (targetCat === 'Lengua') catSubject = 'lengua';
    else if (targetCat === 'Cs. Naturales') catSubject = 'ciencias_naturales';
    else if (targetCat === 'Nuevas Tecnologías') catSubject = 'nuevas_tecnologias';

    setIsQuerying(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: q,
          area: targetCat === 'Área Institucional' ? 'institucional' : 'educativa',
          subject: catSubject,
          chatHistory: []
        })
      });
      if (res.ok) {
        const data = await res.json();
        setDemoResponse({
          text: data.text,
          sources: data.sources || [],
          ragTrace: data.ragTrace
        });
        setIsQuerying(false);
        return;
      }
    } catch (err) {
      console.warn('Fallback a RAG Local en StandDemoSection:', err);
    }

    const localResult = generateLocalRagResponse(
      q,
      formCategory === 'Área Institucional' ? 'institucional' : 'educativa',
      catSubject,
      driveStatus.files
    );
    setDemoResponse({
      text: localResult.text,
      sources: localResult.sources,
      ragTrace: localResult.ragTrace
    });
    setIsQuerying(false);
  };

  const handleSpeakResponse = () => {
    if (!demoResponse || !('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const clean = demoResponse.text.replace(new RegExp('[*#_\\\\-`]', 'g'), '');
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = 'es-AR';
    u.rate = 0.95;

    if (selectedVoiceURI && availableVoices.length > 0) {
      const voiceObj = availableVoices.find(v => v.voiceURI === selectedVoiceURI);
      if (voiceObj) {
        u.voice = voiceObj;
        u.lang = voiceObj.lang;
      }
    }

    u.onend = () => setIsSpeaking(false);
    u.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(u);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-white p-1.5 flex items-center justify-center border border-slate-200 shrink-0">
            <img
              src="/assets/aistudio/Logo_educativo_azul_EMALBOT_b5d3d995.png"
              alt="Logo oficial de EMALBOT"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">
              Muestra y Stand en Vivo: EMALBOT
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Carga real vía Formulario Google hacia Drive con los docentes de EMAL y búsqueda RAG en vivo.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800 self-start lg:self-auto">
          <button
            type="button"
            onClick={() => applyPreset('roa')}
            className="px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 bg-sky-600 hover:bg-sky-500 text-white whitespace-nowrap transition-colors"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Ejecutar Demostración en Vivo</span>
          </button>
        </div>
      </div>

      {/* REAL LIVE STAND DEMONSTRATION */}
      <div className="space-y-6">
          {/* Real Teacher Presets Bar */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-col gap-3">
            <div className="text-xs text-slate-300">
              <strong className="text-white block">Ejemplos reales de carga docente y Secretaría para demostrar en el stand:</strong>
              <span>Elegí un profesor o Secretaría para rellenar el formulario con datos reales de la escuela y probar el motor RAG.</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => applyPreset('roa')}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-sky-300 whitespace-nowrap"
              >
                Nuevas Tecnologías · Prof. Roa Nicolás
              </button>
              <button
                type="button"
                onClick={() => applyPreset('zaneta')}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-amber-300 whitespace-nowrap"
              >
                Matemáticas · Prof. Zaneta Sebastián
              </button>
              <button
                type="button"
                onClick={() => applyPreset('evans')}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-emerald-300 whitespace-nowrap"
              >
                Lengua · Prof. Evans Erika
              </button>
              <button
                type="button"
                onClick={() => applyPreset('mundaca')}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-lime-300 whitespace-nowrap"
              >
                Cs. Naturales · Prof. Mundaca Yamila
              </button>
              <button
                type="button"
                onClick={() => applyPreset('secretaria')}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-violet-300 whitespace-nowrap"
              >
                Secretaría · Matrícula 2027 (19:15 a 22:15)
              </button>
            </div>
          </div>

          {/* 2-Column Live Pipeline: Step 1 (Google Form -> Drive) | Step 2 (RAG Query -> Answer) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* LEFT COLUMN: PASO 1 - GOOGLE FORM TO GOOGLE DRIVE */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-300">
                      <FileSpreadsheet className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-violet-300 block">
                        Paso 1 · Carga de Datos
                      </span>
                      <h3 className="text-base font-bold text-white">
                        Formulario Google Escolar → Google Drive
                      </h3>
                    </div>
                  </div>
                  <span className="text-xs font-mono tabular-nums text-emerald-300">
                    {driveStatus.files.length} archivos en Drive
                  </span>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-3.5">
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300">
                    <strong className="text-white block mb-0.5">
                      Formulario de Carga Docente y Secretaría (@escuela2702emal.edu.ar)
                    </strong>
                    <span>
                      Lo que enviás acá se guarda en la carpeta <code className="text-sky-300">REG - Escuela N° 2702 EMAL</code> del Drive y queda disponible para EMALBOT.
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Materia o Área (Carpeta Drive)
                      </label>
                      <select
                        value={formCategory}
                        onChange={(e) => setFormCategory(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-violet-500"
                      >
                        <option value="Área Institucional">Secretaría (Matrícula 2027)</option>
                        <option value="Nuevas Tecnologías">Nuevas Tecnologías (Mód. 1 y 2)</option>
                        <option value="Matemáticas">Matemáticas (Mód. 1 a 4)</option>
                        <option value="Lengua">Lengua (Mód. 1 a 4)</option>
                        <option value="Inglés">Inglés (Mód. 1 a 4)</option>
                        <option value="Cs. Sociales">Cs. Sociales (Mód. 1 a 4)</option>
                        <option value="Cs. Naturales">Cs. Naturales (Mód. 1 a 4)</option>
                        <option value="Ed. Física y Salud">Ed. Física y Salud (Mód. 1 a 4)</option>
                        <option value="EDI">EDI (Mód. 1 y 2)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Módulo / Ciclo
                      </label>
                      <select
                        value={formModule}
                        onChange={(e) => setFormModule(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-violet-500"
                      >
                        <option value="General">General / Secretaría</option>
                        <option value="Módulo 1">Módulo 1</option>
                        <option value="Módulo 2">Módulo 2</option>
                        <option value="Módulo 1 y 2">Módulo 1 y 2</option>
                        <option value="Módulo 3">Módulo 3</option>
                        <option value="Módulo 4">Módulo 4</option>
                        <option value="Módulos 1 a 4">Módulos 1 a 4</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Docente o Responsable
                      </label>
                      <input
                        type="text"
                        required
                        value={formAuthor}
                        onChange={(e) => setFormAuthor(e.target.value)}
                        placeholder="Ej: Prof. Roa Nicolás"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-violet-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Nombre del Archivo en Drive
                      </label>
                      <input
                        type="text"
                        required
                        value={formTitle}
                        onChange={(e) => setFormTitle(e.target.value)}
                        placeholder="Ej: Apunte_NTICx_Roa.gdoc"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-violet-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Contenido / Dato Oficial a Guardar en Drive
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formContent}
                      onChange={(e) => setFormContent(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-violet-500 resize-none leading-relaxed"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmittingForm}
                    className="w-full py-2.5 px-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>
                      {isSubmittingForm
                        ? 'Guardando en Google Drive...'
                        : 'Enviar Formulario y Guardar en Google Drive'}
                    </span>
                  </button>
                </form>

                {formSavedNotice && (
                  <div className="mt-3 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block">¡Paso 1 completado en vivo!</strong>
                      <span>{formSavedNotice} Ahora ejecutá el Paso 2 a la derecha para comprobar cómo lo encuentra EMALBOT.</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Mini Drive Feed showing real stored files */}
              <div className="mt-5 pt-4 border-t border-slate-800">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                    <FolderOpen className="w-3.5 h-3.5 text-amber-400" />
                    Últimos documentos en Drive (REG):
                  </span>
                </div>
                <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                  {driveStatus.files.slice(0, 5).map((f) => (
                    <div
                      key={f.id}
                      className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-[11px] flex items-center justify-between gap-2"
                    >
                      <span className="text-slate-200 font-medium truncate">{f.name}</span>
                      <span className="text-slate-400 whitespace-nowrap shrink-0">
                        {f.folderCategory}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: PASO 2 & 3 - REAL RAG QUERY & TRACE */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-600/20 border border-sky-500/30 flex items-center justify-center text-sky-300">
                    <Search className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300 block">
                      Paso 2 y 3 · Consulta + Motor RAG
                    </span>
                    <h3 className="text-base font-bold text-white">
                      Prueba Real de Recuperación y Respuesta
                    </h3>
                  </div>
                </div>
              </div>

              <form onSubmit={(e) => handleRunLiveRag(e)} className="space-y-3 mb-4">
                <label className="block text-xs font-semibold text-slate-300">
                  Pregunta del estudiante al stand:
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={demoQuery}
                    onChange={(e) => setDemoQuery(e.target.value)}
                    placeholder="Escribí una consulta sobre lo cargado en el Paso 1..."
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-sky-500"
                  />
                  <button
                    type="submit"
                    disabled={isQuerying || !demoQuery.trim()}
                    className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 disabled:opacity-50"
                  >
                    {isQuerying ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Play className="w-3.5 h-3.5" />
                    )}
                    <span>Consultar RAG</span>
                  </button>
                </div>
              </form>

              {!demoResponse && !isQuerying && (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-6 rounded-xl bg-slate-950/60 border border-slate-800 text-slate-400">
                  <Database className="w-8 h-8 text-sky-400 mb-2" />
                  <p className="text-xs font-semibold text-slate-200 mb-1">
                    Listo para ejecutar una consulta real
                  </p>
                  <p className="text-xs max-w-sm">
                    Elegí uno de los ejemplos de docentes o Secretaría arriba, enviá el formulario y presioná <strong>Consultar RAG</strong> para ver la búsqueda en vivo.
                  </p>
                </div>
              )}

              {isQuerying && (
                <div className="flex-1 flex flex-col items-center justify-center p-6 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-sky-300">
                  <RefreshCw className="w-6 h-6 animate-spin mb-2" />
                  <span>Escaneando carpetas de Google Drive y calculando relevancia RAG...</span>
                </div>
              )}

              {demoResponse && !isQuerying && (
                <div className="flex-1 space-y-4 overflow-y-auto">
                  {demoResponse.ragTrace && (
                    <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-indigo-300">
                          Proceso Interno del Motor RAG
                        </span>
                        <span className="font-mono tabular-nums text-[11px] text-slate-400">
                          {demoResponse.ragTrace.processingMs} ms · {demoResponse.ragTrace.totalDocsScanned} docs analizados
                        </span>
                      </div>

                      <div className="text-[11px] text-slate-300">
                        <span className="text-slate-400 font-semibold">Palabras clave detectadas: </span>
                        <span className="font-mono text-sky-300">
                          {demoResponse.ragTrace.keywords.join(', ') || 'consulta general'}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <span className="text-[11px] text-slate-400 font-semibold block">
                          Documentos recuperados desde Drive / Base Escolar:
                        </span>
                        {demoResponse.ragTrace.matchedDocuments.slice(0, 3).map((m, idx) => (
                          <div
                            key={m.id}
                            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-[11px]"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-semibold text-white truncate">
                                #{idx + 1} · {m.title}
                              </span>
                              <span className="font-mono tabular-nums text-emerald-400 font-semibold shrink-0">
                                Score {m.score}
                              </span>
                            </div>
                            <div className="text-[10px] text-slate-400 mt-0.5">
                              {m.sourceType === 'google_form_drive'
                                ? 'Formulario Google a Drive'
                                : m.sourceType === 'drive'
                                ? 'Google Drive REG'
                                : 'Base Institucional'}{' '}
                              · {m.category}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="p-4 rounded-xl bg-slate-950 border border-sky-500/30">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 gap-2 flex-wrap">
                      <span className="text-xs font-bold text-sky-300">
                        Respuesta Generada por EMALBOT
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={handleSpeakResponse}
                          className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] text-slate-200 flex items-center gap-1"
                        >
                          {isSpeaking ? (
                            <>
                              <VolumeX className="w-3.5 h-3.5 text-sky-400" />
                              <span>Detener voz</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5 text-sky-400" />
                              <span>Escuchar</span>
                            </>
                          )}
                        </button>

                        {availableVoices.length > 1 && (
                          <select
                            value={selectedVoiceURI}
                            onChange={(e) => setSelectedVoiceURI(e.target.value)}
                            className="px-2 py-1 rounded-lg bg-slate-900 border border-slate-700 text-[11px] text-sky-300 focus:outline-none focus:border-sky-500 max-w-[160px] truncate"
                            title="Seleccionar voz"
                          >
                            {availableVoices.map((v) => (
                              <option key={v.voiceURI} value={v.voiceURI}>
                                🗣️ {v.name.replace(/Microsoft|Google|Apple|Desktop|Online \(Natural\)/gi, '').trim() || v.name} ({v.lang})
                              </option>
                            ))}
                          </select>
                        )}
                      </div>
                    </div>
                    <div className="prose prose-invert prose-xs max-w-none text-xs leading-relaxed">
                      <ReactMarkdown>{demoResponse.text}</ReactMarkdown>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
  );
};
