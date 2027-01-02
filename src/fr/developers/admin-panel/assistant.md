---
layout: doc
---

# Assistant IA

L'assistant propose des textes dans l'administration avec l'IA de votre choix : Claude (Anthropic) ou GPT (OpenAI). Il est désactivé tant que vous ne lui donnez pas de clé, et rien de ce qu'il écrit n'est enregistré avant d'avoir été relu.

![Assistant IA](/images/screenshots/fr/light/assistant.png#light-only)
![Assistant IA](/images/screenshots/fr/dark/assistant.png#dark-only)

## Ce qu'il fait

| Où | Quoi |
| --- | --- |
| Médiathèque | Le [texte alternatif](./media-management) d'une image, ou de toutes celles qui n'en ont pas |
| Page, **Moteurs de recherche** | Le [titre et la description](./content-management/pages) de la page |
| Champs de texte et éditeur | Corriger, reformuler, raccourcir, simplifier ou changer le ton |
| Nouvel article | Un brouillon à partir d'un sujet et de notes |
| Champs multilingues | La traduction, à la place de Google ou de DeepL |

Le [guide utilisateur](../../users/sections/assistant) explique chaque usage.

## L'activer

1. Créez une clé sur [platform.claude.com](https://platform.claude.com) ou [platform.openai.com](https://platform.openai.com). L'API se paie à l'usage : un abonnement ChatGPT ne suffit pas. Une clé OpenAI restreinte doit pouvoir lire les modèles et créer des réponses.
2. Dans **Paramètres › Assistant IA**, choisissez le fournisseur, collez la clé et choisissez le modèle.
3. Fixez la dépense maximale par mois, puis enregistrez. La clé est d'abord essayée, ce qui ne coûte rien.

Le serveur doit pouvoir joindre `api.anthropic.com` ou `api.openai.com`.

## Modèles et prix

| Modèle | Envoyé | Écrit |
| --- | --- | --- |
| Claude Opus 5.6 (par défaut) | 4 $ | 20 $ |
| Claude Sonnet 5.6 | 2 $ | 10 $ |
| Claude Haiku 5.5 | 0,10 $ | 0,50 $ |
| GPT-6.2 Sol | 2 $ | 10 $ |
| GPT-6.3 Astra | 8 $ | 40 $ |
| GPT-6 Luna | 0,10 $ | 0,50 $ |

Prix des fournisseurs pour un million de tokens, en janvier 2027. L'administration compte avec ces prix : c'est la facture du fournisseur qui fait foi.

## Limiter la dépense

La limite est de 10 $ par mois au départ, et de 1 000 $ au plus. Une fois atteinte, l'assistant s'arrête jusqu'au premier jour du mois suivant. La demande qui l'atteint se termine quand même : le mois peut donc la dépasser légèrement.

Cette limite est celle du site. Fixez-en aussi une dans le compte du fournisseur, surtout si la clé sert ailleurs.

Avant un lot d'images, l'administration affiche une estimation de son prix et ce qu'il reste pour le mois. Elle traite 60 images par minute au plus.

## Permissions

| Permission | Donne |
| --- | --- |
| `manage-app-settings` | La clé, le modèle et la limite |
| `use-assistant` | Les propositions, payées par le site |

`use-assistant` est donnée aux super administrateurs et aux administrateurs. Elle s'ajoute à la permission de ce que le texte concerne : `upload-media` pour une image, `manage-content` pour une page, `create-article` pour un brouillon.

Une traduction faite par l'assistant ne demande pas `use-assistant` : ceux qui peuvent traduire dans l'administration utilisent le service choisi dans les paramètres.

## Ce qui est envoyé

Seulement ce dont la demande a besoin : une copie réduite de l'image, les textes de la page, le texte à retravailler ou à traduire, ou le sujet et les notes d'un article. Les messages des formulaires et les comptes ne sont jamais envoyés.

OpenAI garde les demandes jusqu'à 30 jours, et Anthropic aussi avec Claude Opus 5.6.

Le site garde la date, le compte, le modèle et le coût de chaque demande, pas les textes.

## La clé

Elle est chiffrée dans la base de données avec l'`APP_KEY` du site, n'est plus jamais affichée, et ne figure pas dans les paramètres exportés. Sur un site restauré avec une autre `APP_KEY`, saisissez-la de nouveau.

## Quand il ne répond pas

| Message | Que faire |
| --- | --- |
| Le fournisseur refuse la clé | Créez une autre clé, et collez-la dans les paramètres |
| La clé ne donne pas accès à ce modèle | Choisissez un autre modèle, ou ouvrez-le dans le compte du fournisseur |
| Plus de crédit | Ajoutez du crédit dans le compte du fournisseur |
| La dépense maximale du mois est atteinte | Augmentez la limite, ou attendez le mois suivant |
| L'assistant ne peut pas lire cette image | C'est un SVG, ou elle est trop grande : écrivez le texte vous-même |
| Le serveur n'a pas pu joindre le fournisseur | Vérifiez que le serveur peut appeler l'adresse ci-dessus |

Une réponse inutilisable est notée dans le journal de Laravel.
