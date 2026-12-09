import type { Locale } from './i18n';
import { phone, phoneHref } from './site';

const copy = {
 fr: {
  overline:'31 DÉCEMBRE 2026 · CHEZ LULU',
  event:'Le réveillon chez Lulu.',
  introduction:'Une dernière soirée ensemble, autour d’une belle table. Et toujours sans cérémonie.',
  menu:'LE MENU DU 31 DÉCEMBRE',welcome:'Pour commencer',starter:'Entrée',main:'Plat',dessert:'Dessert',
  dish0:'Coupe de crémant de bienvenue · Amuse-bouche maison',
  dish1:'Foie gras de canard, chutney de figues, brioche toastée',
  dish2:'Poularde aux morilles, purée maison, carottes glacées',
  dish3:'Crème brûlée aux marrons et tuiles croustillantes',
  priceDetail:'par personne · hors boissons',seatings:'Deux services',seatingTimes:'18h30 et 21h30',limited:'Places limitées',
  reserve:'Réserver par téléphone',availability:'Sur réservation',
  ribbon:'Réveillon du 31 décembre · Menu à 65 € · Places limitées', discover:'Découvrir le menu',
 },
 en: {
  overline:'31 DECEMBER 2026 · CHEZ LULU',
  event:'New Year’s Eve at Lulu.',
  introduction:'One last evening together, without the fuss.',
  menu:'NEW YEAR’S EVE MENU',welcome:'To begin',starter:'Starter',main:'Main course',dessert:'Dessert',
  dish0:'Welcome glass of Crémant · House-made amuse-bouche',
  dish1:'Duck foie gras, fig chutney, toasted brioche',
  dish2:'Poularde with morels, homemade mashed potatoes and glazed carrots',
  dish3:'Chestnut crème brûlée with crisp tuiles',
  priceDetail:'per person · drinks not included',seatings:'Two seatings',seatingTimes:'6:30 pm and 9:30 pm',limited:'Limited availability',
  reserve:'Book by phone',availability:'Reservations required',
  ribbon:'New Year’s Eve · €65 menu · Limited availability',discover:'See the menu',
 },
 es: {
  overline:'31 DE DICIEMBRE DE 2026 · CHEZ LULU',
  event:'Nochevieja en Chez Lulu.',
  introduction:'Una última velada juntos, sin ceremonias.',
  menu:'MENÚ DE NOCHEVIEJA',welcome:'Para comenzar',starter:'Entrante',main:'Plato principal',dessert:'Postre',
  dish0:'Copa de crémant de bienvenida · Aperitivo de la casa',
  dish1:'Foie gras de pato, chutney de higos, brioche tostado',
  dish2:'Pularda con colmenillas, puré casero y zanahorias glaseadas',
  dish3:'Crème brûlée de castañas y tejas crujientes',
  priceDetail:'por persona · bebidas no incluidas',seatings:'Dos turnos',seatingTimes:'18:30 y 21:30',limited:'Plazas limitadas',
  reserve:'Reservar por teléfono',availability:'Con reserva',
  ribbon:'Nochevieja · Menú de 65 € · Plazas limitadas',discover:'Ver el menú',
 },
 it: {
  overline:'31 DICEMBRE 2026 · CHEZ LULU',
  event:'Capodanno da Lulu.',
  introduction:'Un’ultima serata insieme, senza cerimonie.',
  menu:'MENÙ DI CAPODANNO',welcome:'Per iniziare',starter:'Antipasto',main:'Piatto principale',dessert:'Dolce',
  dish0:'Calice di crémant di benvenuto · Amuse-bouche della casa',
  dish1:'Foie gras d’anatra, chutney di fichi e brioche tostata',
  dish2:'Poularde con spugnole, purè fatto in casa e carote glassate',
  dish3:'Crème brûlée alle castagne e cialde croccanti',
  priceDetail:'a persona · bevande escluse',seatings:'Due turni',seatingTimes:'18:30 e 21:30',limited:'Posti limitati',
  reserve:'Prenota per telefono',availability:'Su prenotazione',
  ribbon:'Capodanno · Menù a 65 € · Posti limitati',discover:'Scopri il menù',
 }
} as const;

export default function NewYearsEve({locale = 'fr'}:{locale?: Locale}){
 const t=copy[locale];
 return <>
  <aside className="newYearRibbon" aria-label={t.ribbon}>
   <span>{t.ribbon}</span>
   <a href="#reveillon">{t.discover}<span aria-hidden="true"> ↗</span></a>
  </aside>
  <section className="newYearSection" id="reveillon" aria-labelledby="new-year-title">
    <div className="newYearIntro">
      <span className="eyebrow">{t.overline}</span>
      <h2 id="new-year-title">{t.event}</h2>
      <p>{t.introduction}</p>
      <div className="newYearDetails">
        <span>{t.seatings} · <strong>{t.seatingTimes}</strong></span>
        <span>{t.limited}</span>
      </div>
      <a className="newYearReserve" href={phoneHref}>{t.reserve} <span aria-hidden="true">↗</span></a>
      <span className="newYearPhone">{phone} · {t.availability}</span>
    </div>
    <div className="newYearMenu">
      <span className="newYearMenuLabel">{t.menu}</span>
      <div className="newYearCourse"><span>{t.welcome}</span><p>{t.dish0}</p></div>
      <div className="newYearCourse"><span>{t.starter}</span><p>{t.dish1}</p></div>
      <div className="newYearCourse"><span>{t.main}</span><p>{t.dish2}</p></div>
      <div className="newYearCourse"><span>{t.dessert}</span><p>{t.dish3}</p></div>
      <div className="newYearPrice"><strong>65 €</strong><span>{t.priceDetail}</span></div>
    </div>
  </section>
 </>;
}
