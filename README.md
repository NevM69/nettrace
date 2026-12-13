# NetTrace Forensic

PWA de cartographie réseau : analyse de chemin, DNS-over-HTTPS, BGP/ASN, sauts rDNS et vecteurs d'origine.

**Application en ligne :** https://nevm69.github.io/nettrace/

Ouvre le lien dans n'importe quel navigateur, puis « Installer l'application » (Chrome/Edge) ou « Partager → Sur l'écran d'accueil » (Safari iOS) pour l'installer comme une appli.

## Lancer en local

```bash
./start-pwa.sh   # http://localhost:8080
```

## Onglets « État des réseaux FAI » et « Antennes & Centraux »

- **7. État des réseaux FAI** : pour Swisscom, Sunrise, Salt, Init7, Quickline, Orange, SFR, Bouygues Telecom, Free et Free Mobile, l'app affiche les pannes mesurées sur 7 jours par [IODA](https://ioda.inetintel.cc.gatech.edu/) et la visibilité BGP mesurée par [RIPEstat](https://stat.ripe.net/). Votre propre FAI est détecté automatiquement.
- **8. Antennes & Centraux** : carte des antennes et répéteurs mobiles (registres officiels OFCOM pour la Suisse, ANFR pour la France), des centraux / NRA, armoires de rue et points de mutualisation fibre (OpenStreetMap) et des datacenters (PeeringDB).

Limites : données publiques, donc non exhaustives. Les opérateurs ne publient ni leurs incidents par API ni l'emplacement de leurs équipements internes ; les centraux et armoires dépendent des contributeurs OpenStreetMap.
