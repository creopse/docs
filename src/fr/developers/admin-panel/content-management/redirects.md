---
layout: doc
---

# Redirections

Quand l'adresse d'une page change, les liens qui y menaient, ailleurs sur le web et dans les moteurs de recherche, ne mènent plus à rien. Une redirection les envoie vers la nouvelle adresse. Cet écran liste aussi les adresses que les visiteurs demandent en vain.

![Redirections](/images/screenshots/fr/light/redirects.png#light-only)
![Redirections](/images/screenshots/fr/dark/redirects.png#dark-only)

## Ajouter une redirection

| Champ | Rôle |
| --- | --- |
| **Ancienne adresse** | Une adresse du site, comme `/ancienne-page`. Une adresse complète peut être collée : seul son chemin est gardé. Les majuscules et le `/` final ne comptent pas. |
| **Nouvelle adresse** | Une page du site (`/nouvelle-page`), ou une adresse complète (`https://...`) sur un autre site. |
| **Type** | **Définitive (301)** demande aux moteurs de recherche de remplacer l'ancienne adresse. **Temporaire (302)** la conserve. |

**Une page qui existe passe toujours en premier.** Une redirection n'agit que si l'ancienne adresse ne mène à rien. Si une page revient à cette adresse, la liste indique que la redirection est sans effet.

### Déplacer toute une rubrique

`/*` à la fin de l'ancienne adresse représente tout ce qui suit :

| Ancienne adresse | Nouvelle adresse | Résultat |
| --- | --- | --- |
| `/blog/*` | `/actualites/*` | `/blog/mon-article` mène à `/actualites/mon-article` |
| `/blog/*` | `/actualites` | `/blog/mon-article` mène à `/actualites` |

La redirection la plus précise l'emporte : celle de `/blog/mon-article` passe avant celle de `/blog/*`. `/blog` a besoin de sa propre redirection.

### Paramètres

Les paramètres du visiteur, comme `?utm_source=...`, le suivent vers la nouvelle adresse. Une ancienne adresse peut contenir les siens, pour un site dont les pages tenaient toutes dans un fichier : `/page.php?id=3`.

## Pages introuvables

![Pages introuvables](/images/screenshots/fr/light/missing-pages.png#light-only)
![Pages introuvables](/images/screenshots/fr/dark/missing-pages.png#dark-only)

Cet onglet liste les adresses qui ne mènent à rien, les plus demandées d'abord, avec la dernière page qui y a conduit. Pour chacune :

- **Rediriger** ouvre le formulaire avec l'adresse déjà remplie.
- **Ignorer** la met de côté, quand elle ne mérite pas de redirection.

Ce que les robots essaient au hasard (`/wp-login.php`, `/.env`...) est écarté, et les paramètres des adresses ne sont pas gardés. Une adresse que personne n'a demandée depuis 90 jours est oubliée.

::: tip Pour les développeurs
Le nettoyage des 90 jours a besoin du [planificateur](../../deployment/production) du serveur. Les deux listes demandent la permission `manage-content`.
:::
