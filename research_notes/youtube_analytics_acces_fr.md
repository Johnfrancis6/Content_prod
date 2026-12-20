# Donner à l'agent l'accès à YouTube Analytics — instructions pour Franco

*20/12/2026. Ce qui est **lu** vient des pages développeurs Google (developers.google.com/youtube/analytics et /reporting, lues le 20/12, sans date de mise à jour affichée). Le circuit complet n'est **pas encore testé** : je le teste dès que les 3 valeurs sont en place.*

## Pourquoi ça vaut le coup
La clé YouTube que tu as donnée ne lit que les données **publiques** (vues, titres, miniatures). Les chiffres de **ta** chaîne demandent ton autorisation (OAuth), parce que seul le propriétaire de la chaîne peut l'accorder. Par rapport à ton relevé manuel (`docs/v3/audience_template_fr.md`), l'API apporte :
- la **courbe de rétention complète** de chaque vidéo (`audienceWatchRatio`), seconde par seconde, et sa comparaison aux vidéos de même durée (`relativeRetentionPerformance`). On voit exactement où les gens partent ;
- les **impressions et le taux de clics des miniatures** (`video_thumbnail_impressions`, `video_thumbnail_impressions_ctr`), via l'API Reporting (un rapport quotidien) ;
- les **sources de trafic** détaillées ;
- et surtout un **relevé automatique** chaque dimanche, sans que tu remplisses rien.

## Étapes (≈ 20 min, une seule fois)
1. Va sur **console.cloud.google.com** et choisis le **même projet** que ta clé YouTube (menu en haut à gauche).
2. Menu **API et services › Bibliothèque** : active **YouTube Analytics API** puis **YouTube Reporting API**.
3. Menu **API et services › Écran de consentement OAuth** :
   - type **Externe** ;
   - nom de l'application « Whose Dime stats », ton adresse comme contact ;
   - ajoute le champ d'accès (scope) `.../auth/yt-analytics.readonly` ;
   - dans **Utilisateurs test**, ajoute le compte Google propriétaire de la chaîne ;
   - puis clique sur **Publier l'application** (passer en « Production »). En mode test, l'autorisation expire au bout de 7 jours. Google affichera « application non validée » : c'est normal pour un usage personnel.
4. Menu **Identifiants › Créer des identifiants › ID client OAuth**, type **Application Web**. Dans « URI de redirection autorisés », ajoute `https://developers.google.com/oauthplayground`. Note l'**ID client** et le **code secret**.
5. Ouvre **developers.google.com/oauthplayground** :
   - roue dentée en haut à droite › coche **Use your own OAuth credentials** › colle l'ID client et le code secret ;
   - à gauche, tape `https://www.googleapis.com/auth/yt-analytics.readonly` › **Authorize APIs** ;
   - connecte-toi avec le **compte de la chaîne** (Paramètres avancés › continuer, si Google prévient) ;
   - clique sur **Exchange authorization code for tokens** et note le **Refresh token**.
6. Mets les 3 valeurs dans l'environnement des sessions cloud (barre de titre de la session › environnement › **Modifier** › variables d'environnement), sous ces noms :
   - `YT_OAUTH_CLIENT_ID`
   - `YT_OAUTH_CLIENT_SECRET`
   - `YT_OAUTH_REFRESH_TOKEN`
   **Ne les colle jamais dans le chat ni dans un fichier.** Les nouvelles sessions les verront ; l'agent ne les affiche jamais.
7. Dis-moi « c'est fait ». Je teste, puis j'ajoute à `wd-yt` une commande `stats` qui remplit `evals.json` chaque dimanche.

## Pour retirer l'accès
Compte Google › Sécurité › Applications tierces › « Whose Dime stats » › Supprimer l'accès.
