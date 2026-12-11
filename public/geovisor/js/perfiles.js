'use strict';

/**
 * Definición de tipos de presencia territorial autorizados y perfiles
 * para la versión independiente "Presencia Territorial — Justicia en Equidad".
 */
(function initGeovisorConfig(global) {
  const PRESENCE_TYPES = [
    {
      key: 'CE',
      shortId: 'CE',
      label: 'Conciliadores en equidad',
      plural: 'Municipios con conciliadores',
      kpiLabel: 'Conciliadores en equidad',
      color: '#1bb334',
      isMunicipioMetric: true
    },
    {
      key: 'CASA DE JUSTICIA',
      shortId: 'CJ',
      label: 'Casa de Justicia',
      plural: 'Casas de Justicia',
      kpiLabel: 'Casas de Justicia',
      color: '#15558a',
      isMunicipioMetric: false
    },
    {
      key: 'PACE',
      shortId: 'PACE',
      label: 'PACE',
      plural: 'PACE',
      kpiLabel: 'PACE',
      color: '#f28c28',
      isMunicipioMetric: false
    },
    {
      key: 'CENTRO DE CONVIVENCIA',
      shortId: 'CC',
      label: 'Centro de Convivencia',
      plural: 'Centros de Convivencia',
      kpiLabel: 'Centros de Convivencia',
      color: '#854D0E',
      isMunicipioMetric: false
    },
    {
      key: 'SISTEMA LOCAL DE JUSTICIA - SLJ',
      shortId: 'SLJ',
      label: 'Sistema Local de Justicia',
      plural: 'Sistemas Locales de Justicia',
      kpiLabel: 'Sistemas Locales de Justicia',
      color: '#A21CAF',
      isMunicipioMetric: false
    }
  ];

  const ALL_TYPE_KEYS = PRESENCE_TYPES.map((t) => t.key);
  const AUTHORIZED_SEDE_SET = new Set(
    PRESENCE_TYPES.filter((t) => !t.isMunicipioMetric).map((t) => t.key)
  );
  const TYPE_MAP = new Map(PRESENCE_TYPES.map((t) => [t.key, t]));

  function normalizeToken(value) {
    return String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toUpperCase()
      .replace(/[^A-Z0-9]+/g, ' ')
      .trim();
  }

  // Mapa tolerante para resolver ?tipos=... con o sin tildes y alias comunes
  const TYPE_LOOKUP = new Map();
  PRESENCE_TYPES.forEach((t) => {
    TYPE_LOOKUP.set(normalizeToken(t.key), t.key);
    TYPE_LOOKUP.set(normalizeToken(t.shortId), t.key);
    TYPE_LOOKUP.set(normalizeToken(t.label), t.key);
    TYPE_LOOKUP.set(normalizeToken(t.plural), t.key);
  });
  TYPE_LOOKUP.set('EQUIDAD', 'CE');
  TYPE_LOOKUP.set('CONCILIADORES', 'CE');
  TYPE_LOOKUP.set('CASAS DE JUSTICIA', 'CASA DE JUSTICIA');
  TYPE_LOOKUP.set('CENTROS DE CONVIVENCIA', 'CENTRO DE CONVIVENCIA');

  const PERFILES = {
    completo: {
      slug: 'completo',
      subtitulo: 'Geovisor institucional',
      titulo: 'Presencia Territorial — Justicia en Equidad',
      tipos: [...ALL_TYPE_KEYS]
    },
    equidad: {
      slug: 'equidad',
      subtitulo: 'Geovisor institucional · Conciliación en Equidad',
      titulo: 'Presencia Territorial — Conciliadores en Equidad',
      tipos: ['CE']
    },
    casas: {
      slug: 'casas',
      subtitulo: 'Geovisor institucional · Casas de Justicia y Convivencia',
      titulo: 'Casas de Justicia, Centros de Convivencia y PACE',
      tipos: ['CASA DE JUSTICIA', 'CENTRO DE CONVIVENCIA', 'PACE']
    },
    slj: {
      slug: 'slj',
      subtitulo: 'Geovisor institucional · Justicia Local',
      titulo: 'Sistemas Locales de Justicia (SLJ)',
      tipos: ['SISTEMA LOCAL DE JUSTICIA - SLJ']
    }
  };

  function resolveAppConfig(search) {
    const params = new URLSearchParams(search || '');
    const rawPerfil = (params.get('perfil') || 'completo').trim().toLowerCase();
    const hasValidPerfil = Object.prototype.hasOwnProperty.call(PERFILES, rawPerfil);
    const perfil = hasValidPerfil ? PERFILES[rawPerfil] : PERFILES.completo;

    let allowedKeys = [...perfil.tipos];
    const rawTipos = (params.get('tipos') || '').trim();
    let customTipos = false;

    if (rawTipos) {
      const parsed = rawTipos
        .split(',')
        .map((part) => TYPE_LOOKUP.get(normalizeToken(part)))
        .filter(Boolean);
      const unique = [...new Set(parsed)];
      if (unique.length > 0) {
        allowedKeys = unique;
        customTipos = true;
      }
    }

    // Preservar el orden canónico definido en PRESENCE_TYPES
    const allowedSet = new Set(allowedKeys);
    const allowedTypes = PRESENCE_TYPES.filter((t) => allowedSet.has(t.key));
    const allowedSedeTypes = allowedTypes.filter((t) => !t.isMunicipioMetric);
    const allowCE = allowedSet.has('CE');

    const titulo = customTipos
      ? `Presencia Territorial — ${allowedTypes.map((t) => t.plural).join(', ')}`
      : perfil.titulo;

    const embebidoParam = (params.get('embebido') || '').trim().toLowerCase();
    const embedParam = (params.get('embed') || '').trim().toLowerCase();
    const isEmbed =
      embebidoParam === '1' ||
      embebidoParam === 'true' ||
      embedParam === '1' ||
      embedParam === 'true';

    const rawDivipola = (params.get('divipola') || '').trim();
    const initialDivipola = /^\d{1,5}$/.test(rawDivipola)
      ? rawDivipola.padStart(5, '0')
      : '';

    const rawSede = (params.get('sede') || '').trim();
    const initialSede = /^[A-Za-z0-9_-]{1,64}$/.test(rawSede) ? rawSede : '';
    const sanitizedTipos = customTipos
      ? allowedTypes.map((t) => t.shortId).join(',')
      : '';

    return {
      perfilSlug: perfil.slug,
      rawPerfil: hasValidPerfil && params.has('perfil') ? rawPerfil : '',
      rawTipos: sanitizedTipos,
      customTipos,
      subtitulo: perfil.subtitulo,
      titulo,
      isEmbed,
      initialDivipola,
      initialSede,
      allowedTypes,
      allowedSedeTypes,
      allowedSet,
      allowCE
    };
  }

  global.GEOVISOR_CONFIG = {
    PRESENCE_TYPES,
    AUTHORIZED_SEDE_SET,
    TYPE_MAP,
    PERFILES,
    resolveAppConfig
  };
})(window);
