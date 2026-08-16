export const SOCIALS = [
  { label: 'Instagram', url: '#' }, { label: 'YouTube', url: '#' },
  { label: 'TikTok', url: '#' }, { label: 'Kick', url: '#' }, { label: 'Facebook', url: '#' }
];
export const SERVICES = [
  ['01','Eventos','Cobertura audiovisual para eventos y experiencias.'],
  ['02','Bodas','Videos de boda con una mirada natural y cinematográfica.'],
  ['03','Contenido comercial','Producción audiovisual para empresas y marcas.'],
  ['04','Música y artistas','Videoclips, sesiones y cobertura de conciertos.'],
  ['05','Contenido para redes','Videos verticales para Instagram, TikTok y otras plataformas.'],
  ['06','Producción para creadores','Producción audiovisual para streamers y creadores.'],
  ['07','Resúmenes de eventos','Recapitulaciones audiovisuales de eventos y experiencias.']
];
export const PROJECTS = [
  { type:'EVENTO', title:'[NOMBRE DEL PROYECTO]', meta:'[CLIENTE] · [AÑO]', pos:'center 38%' },
  { type:'COMERCIAL', title:'[NOMBRE DEL PROYECTO]', meta:'[CLIENTE] · [AÑO]', pos:'75% center' },
  { type:'CREADOR', title:'[NOMBRE DEL PROYECTO]', meta:'[CLIENTE] · [AÑO]', pos:'25% center' }
];
export const STATS = [
  ['Instagram','XXK','Seguidores'],['Kick','XXK','Seguidores'],['YouTube','XXK','Suscriptores'],['TikTok','XXK','Seguidores']
];
export const whatsapp = (kind='producción audiovisual') => `https://wa.me/593000000000?text=${encodeURIComponent(`Hola Pablo 👋 Vi tu página y me interesa conversar contigo sobre ${kind}.`)}`;
