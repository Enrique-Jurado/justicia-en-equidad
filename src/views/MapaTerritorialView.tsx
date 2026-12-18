import React from 'react';
import { useTheme } from '../context/ThemeContext';
import {
  Map,
  MapPin,
  Maximize2,
  Building2,
  Users,
  Landmark,
  Layers,
  Info,
  ArrowRight,
} from 'lucide-react';

const MAPA_BANNER_IMAGE = 'images/secciones/mapa_territorial_banner.jpeg';

export const MapaTerritorialView: React.FC = () => {
  const { setActiveTab } = useTheme();

  const territorialPresences = [
    {
      label: 'Conciliadores en Equidad',
      icon: Users,
    },
    {
      label: 'Casas de Justicia',
      icon: Landmark,
    },
    {
      label: 'Puntos de Atención (PACE)',
      icon: MapPin,
    },
    {
      label: 'Centros de Convivencia',
      icon: Building2,
    },
    {
      label: 'Sistemas Locales de Justicia',
      icon: Layers,
    },
  ];

  return (
    <div className="w-full max-w-[1680px] mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 space-y-4 sm:space-y-5 font-sans">
      {/* Encabezado Institucional Dividido y Compacto (patrón PaceView) */}
      <section className="bg-gradient-to-r from-blue-900 via-blue-950 to-slate-900 rounded-3xl overflow-hidden text-white shadow-md grid grid-cols-1 lg:grid-cols-12 border border-blue-800">
        <div className="lg:col-span-7 px-5 sm:px-8 py-5 lg:py-6 space-y-2.5 flex flex-col justify-center">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-amber-300 text-[11px] font-semibold w-fit">
            <Map className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Mapa Interactivo de Presencia Territorial</span>
          </div>

          <h2 className="text-xl sm:text-2xl lg:text-[26px] font-black tracking-tight leading-tight">
            Mapa Territorial de Justicia en Equidad
          </h2>

          <p className="text-xs sm:text-sm text-blue-100/90 leading-snug max-w-3xl">
            Explore la cobertura territorial de la Justicia en Equidad en Colombia. Este mapa interactivo integra las{' '}
            <strong className="text-white">5 presencias territoriales</strong> del ecosistema en todo el país.
          </p>

          {/* 5 Presencias Territoriales */}
          <div className="pt-1 flex flex-wrap gap-1.5">
            {territorialPresences.map((item) => {
              const Icon = item.icon;
              return (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 text-[11px] font-semibold text-blue-100"
                >
                  <Icon className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </span>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[150px] sm:min-h-[180px] lg:min-h-0 lg:h-full">
          <img
            src={MAPA_BANNER_IMAGE}
            alt="Red territorial de Justicia en Equidad en Colombia"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-blue-950/80 via-transparent to-transparent pointer-events-none"
            aria-hidden="true"
          />
          <div className="absolute bottom-2.5 right-2.5 bg-black/60 backdrop-blur-xs text-[10px] text-white font-medium px-2.5 py-1 rounded-md border border-white/10">
            Cobertura Nacional en Territorio
          </div>
        </div>
      </section>

      {/* Barra de Acciones y Contenedor del Mapa Territorial */}
      <section className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        {/* Acciones claras arriba del mapa */}
        <div className="px-4 py-3 sm:px-5 sm:py-3.5 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-start sm:items-center gap-2 text-xs text-slate-600">
            <Info className="w-4 h-4 text-[#004899] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <span>
              Use los filtros por departamento o municipio, o toque el botón <strong className="text-slate-900">Cerca de mí</strong> dentro del mapa para ubicar el punto más cercano a su ubicación. Para mejor visualización en celular, use <strong className="text-slate-900">Abrir mapa en pantalla completa</strong>.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="geovisor/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#004899] hover:bg-[#003875] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors"
            >
              <Maximize2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Abrir mapa en pantalla completa</span>
            </a>

            <button
              type="button"
              onClick={() => setActiveTab('pace')}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-blue-50 text-[#004899] border border-blue-200 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Ir al Directorio de PACE</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Iframe del Mapa Territorial Independiente (sin estilos inline, compatible con CSP estricta) */}
        <div className="w-full bg-slate-100">
          <iframe
            src="geovisor/index.html?embebido=1"
            title="Mapa Territorial de Presencia - Justicia en Equidad"
            allow="geolocation"
            allowFullScreen
            loading="lazy"
            className="w-full block border-0 h-[72vh] min-h-[560px] sm:min-h-[620px] lg:h-[780px] xl:h-[820px]"
          />
        </div>

        {/* Nota de apoyo y accesibilidad */}
        <div className="px-4 sm:px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
          <span>
            Para una experiencia ampliada en dispositivos móviles o pantallas pequeñas, abra el mapa en pantalla completa.
          </span>
          <button
            type="button"
            onClick={() => setActiveTab('pace')}
            className="text-[#004899] hover:underline font-bold text-left sm:text-right cursor-pointer shrink-0"
          >
            Consultar vista accesible y fichas detalladas de los 74 PACE →
          </button>
        </div>
      </section>
    </div>
  );
};
