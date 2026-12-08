import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.30.0:0',
  releaseNotes: {
    en_US:
      'Updates Samourai Dojo to 1.30.0. The Maintenance Tool is rebuilt with a new look; its screens work as before. Wallet scans now look up to 1,000 unused addresses ahead instead of 100, and transaction fee rates are reported to one decimal place. Dojo now runs on Node.js 26, and the Tor that serves Soroban is updated to 0.4.9.17. The first start after updating adds two database indexes, which can take a while on a large database. Upstream’s Bitcoin Core and Mempool changes do not apply: this package uses your own Bitcoin node and ships no Mempool.',
    es_ES:
      'Actualiza Samourai Dojo a 1.30.0. La herramienta de mantenimiento se ha rediseñado con un nuevo aspecto; sus pantallas funcionan como antes. Los escaneos de monedero ahora buscan hasta 1000 direcciones sin usar por delante en lugar de 100, y las tasas de comisión de las transacciones se muestran con un decimal. Dojo ahora funciona con Node.js 26, y el Tor que sirve a Soroban se actualiza a 0.4.9.17. El primer inicio tras la actualización añade dos índices a la base de datos, lo que puede tardar un rato en una base de datos grande. Los cambios de upstream en Bitcoin Core y Mempool no se aplican: este paquete usa tu propio nodo Bitcoin y no incluye Mempool.',
    de_DE:
      'Aktualisiert Samourai Dojo auf 1.30.0. Das Wartungstool wurde mit neuem Aussehen neu gebaut; seine Ansichten funktionieren wie bisher. Wallet-Scans suchen jetzt bis zu 1.000 unbenutzte Adressen voraus statt 100, und Transaktionsgebührensätze werden mit einer Nachkommastelle angegeben. Dojo läuft jetzt auf Node.js 26, und das Tor, das Soroban bedient, wurde auf 0.4.9.17 aktualisiert. Der erste Start nach dem Update legt zwei Datenbankindizes an, was bei einer großen Datenbank eine Weile dauern kann. Die Upstream-Änderungen an Bitcoin Core und Mempool gelten hier nicht: Dieses Paket nutzt deinen eigenen Bitcoin-Knoten und enthält kein Mempool.',
    pl_PL:
      'Aktualizuje Samourai Dojo do wersji 1.30.0. Narzędzie konserwacyjne zostało przebudowane i ma nowy wygląd; jego ekrany działają jak dotąd. Skanowanie portfela sprawdza teraz do 1000 nieużywanych adresów naprzód zamiast 100, a stawki opłat transakcyjnych są podawane z dokładnością do jednego miejsca po przecinku. Dojo działa teraz na Node.js 26, a Tor obsługujący Soroban został zaktualizowany do 0.4.9.17. Pierwsze uruchomienie po aktualizacji dodaje dwa indeksy bazy danych, co przy dużej bazie może chwilę potrwać. Zmiany upstream w Bitcoin Core i Mempool nie mają tu zastosowania: ten pakiet korzysta z Twojego własnego węzła Bitcoin i nie zawiera Mempool.',
    fr_FR:
      'Met à jour Samourai Dojo vers 1.30.0. L’outil de maintenance a été reconstruit avec une nouvelle apparence ; ses écrans fonctionnent comme avant. Les analyses de portefeuille examinent désormais jusqu’à 1 000 adresses inutilisées à l’avance au lieu de 100, et les taux de frais des transactions sont indiqués avec une décimale. Dojo fonctionne désormais sous Node.js 26, et le Tor qui sert Soroban passe en 0.4.9.17. Le premier démarrage après la mise à jour ajoute deux index à la base de données, ce qui peut prendre un moment sur une base volumineuse. Les changements amont concernant Bitcoin Core et Mempool ne s’appliquent pas : ce paquet utilise votre propre nœud Bitcoin et n’inclut pas Mempool.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
