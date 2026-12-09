import type { Metadata } from 'next';
import NewYearsEve from '../new-years-eve';

export const metadata: Metadata = {
  title: 'Réveillon 2026 | Chez Lulu Avignon',
  description: 'Réveillon du 31 décembre chez Lulu à Avignon. Menu entrée, plat, dessert à 65 €, deux services à 18h30 et 21h30. Réservations : 06 63 23 64 86.',
  alternates: { canonical: '/reveillon' },
};

export default function ReveillonPage() {
  return <main className="reveillonPage"><NewYearsEve locale="fr" /></main>;
}
