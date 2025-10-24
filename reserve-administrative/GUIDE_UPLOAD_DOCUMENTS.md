# 📁 Guide d'Utilisation - Upload de Documents

## 🎯 Vue d'ensemble

Le système de gestion des documents a été amélioré pour permettre l'upload de fichiers directement depuis l'explorateur de fichiers, tout en conservant la possibilité d'ajouter des liens externes.

## 🚀 Nouvelles Fonctionnalités

### ✅ Upload de Fichiers
- **Drag & Drop** : Glissez-déposez vos fichiers directement dans la zone d'upload
- **Sélection de Fichiers** : Cliquez pour ouvrir l'explorateur de fichiers
- **Validation Automatique** : Vérification des types et tailles de fichiers
- **Pré-remplissage** : Le nom et le type sont automatiquement détectés

### ✅ Interface à Onglets
- **Onglet "Upload de Fichier"** : Pour uploader des fichiers depuis votre ordinateur
- **Onglet "Lien Externe"** : Pour référencer des documents externes via URL

## 📋 Comment Utiliser

### 1. Ajouter un Nouveau Document

1. **Cliquez sur "Ajouter un document"** dans la page des documents
2. **Choisissez votre méthode** :
   - **Upload de Fichier** : Pour uploader depuis votre ordinateur
   - **Lien Externe** : Pour référencer une URL

### 2. Upload de Fichier (Onglet 1)

#### Méthode 1 : Drag & Drop
1. Ouvrez l'explorateur de fichiers
2. Sélectionnez le fichier à uploader
3. Glissez-le dans la zone "Glissez-déposez un fichier ici"
4. Le fichier est automatiquement détecté et configuré

#### Méthode 2 : Sélection par Clic
1. Cliquez sur la zone d'upload
2. Sélectionnez votre fichier dans l'explorateur
3. Le fichier est automatiquement configuré

#### Configuration Automatique
- ✅ **Nom du fichier** : Automatiquement rempli (sans extension)
- ✅ **Type de fichier** : Détecté automatiquement selon le type MIME
- ✅ **Icône** : Affichée selon le type de fichier
- ✅ **Taille** : Affichée en format lisible

#### Configuration Manuelle
1. **Réserve concernée** : Sélectionnez la réserve associée
2. **Description** : Ajoutez une description optionnelle
3. **Cliquez sur "Ajouter"** pour uploader

### 3. Lien Externe (Onglet 2)

1. **Nom du fichier** : Saisissez le nom du document
2. **Type de fichier** : Sélectionnez le type approprié
3. **Réserve concernée** : Choisissez la réserve
4. **URL du fichier** : Saisissez l'URL complète (https://...)
5. **Description** : Ajoutez une description optionnelle
6. **Cliquez sur "Ajouter"** pour créer la référence

## 📁 Types de Fichiers Supportés

| Type | Extensions | Description |
|------|------------|-------------|
| **PDF** | `.pdf` | Documents PDF |
| **Documents Word** | `.doc`, `.docx` | Documents Microsoft Word |
| **Feuilles de calcul** | `.xls`, `.xlsx` | Documents Microsoft Excel |
| **Présentations** | `.ppt`, `.pptx` | Documents Microsoft PowerPoint |
| **Images** | `.jpg`, `.jpeg`, `.png`, `.gif`, `.bmp`, `.tiff`, `.svg` | Fichiers image |
| **Vidéos** | `.mp4`, `.avi`, `.mov`, `.wmv`, `.flv`, `.webm` | Fichiers vidéo |
| **Audio** | `.mp3`, `.wav`, `.flac`, `.aac`, `.ogg` | Fichiers audio |
| **Archives** | `.zip`, `.rar`, `.7z` | Fichiers compressés |
| **Texte** | `.txt`, `.csv` | Fichiers texte |
| **Autre** | Autres extensions | Types non spécifiés |

## 🔧 Limites et Contraintes

### Taille des Fichiers
- **Taille maximale** : 100 MB par fichier
- **Recommandation** : Utilisez des fichiers de moins de 50 MB pour un upload plus rapide

### Types de Fichiers
- Seuls les types listés ci-dessus sont acceptés
- Les fichiers exécutables (.exe, .bat, etc.) sont interdits pour des raisons de sécurité

### Noms de Fichiers
- **Caractères autorisés** : Lettres, chiffres, points, tirets, espaces
- **Caractères interdits** : Symboles spéciaux, caractères accentués
- **Longueur maximale** : 255 caractères

## 🎨 Interface Utilisateur

### Couleurs et Badges
- **PDF** : Badge rouge
- **Word** : Badge bleu
- **Excel** : Badge vert
- **PowerPoint** : Badge orange
- **Images** : Badge violet
- **Vidéos** : Badge rose
- **Audio** : Badge turquoise
- **Archives** : Badge gris
- **Texte** : Badge cyan

### États des Uploads
- **Prêt** : Fichier sélectionné et prêt à uploader
- **En cours** : Barre de progression affichée
- **Terminé** : Message de succès
- **Erreur** : Message d'erreur avec détails

## 🛡️ Sécurité

### Validations Automatiques
- ✅ Vérification du type MIME
- ✅ Validation de l'extension
- ✅ Contrôle de la taille
- ✅ Nettoyage du nom de fichier
- ✅ Protection contre les caractères malveillants

### Recommandations
- Vérifiez toujours le contenu de vos fichiers avant l'upload
- Utilisez des noms de fichiers descriptifs
- Sauvegardez vos fichiers importants
- Vérifiez que vos liens externes sont accessibles

## 🚨 Messages d'Erreur Courants

### "Fichier trop volumineux"
- **Solution** : Réduisez la taille du fichier ou compressez-le

### "Type de fichier non autorisé"
- **Solution** : Vérifiez que le type de fichier est supporté

### "Nom de fichier invalide"
- **Solution** : Renommez le fichier en évitant les caractères spéciaux

### "Erreur d'upload"
- **Solution** : Vérifiez votre connexion internet et réessayez

## 💡 Conseils d'Utilisation

### Pour un Upload Optimal
1. **Nommage** : Utilisez des noms clairs et descriptifs
2. **Taille** : Compressez les gros fichiers si possible
3. **Types** : Privilégiez les formats standards (PDF, DOC, XLS)
4. **Organisation** : Utilisez les descriptions pour organiser vos documents

### Pour les Liens Externes
1. **Stabilité** : Assurez-vous que l'URL est stable et accessible
2. **Sécurité** : Vérifiez que le lien pointe vers un site de confiance
3. **Format** : Indiquez le bon type de fichier même pour les liens

## 🔄 Mise à Jour du Système

Pour utiliser le nouveau système dans votre application :

1. **Remplacez l'ancienne page** :
   ```jsx
   // Ancien import
   import Documents from './pages/dashboard/documents';
   
   // Nouveau import
   import DocumentsWithUpload from './pages/dashboard/documents-with-upload';
   ```

2. **Ou utilisez le formulaire amélioré** :
   ```jsx
   import ImprovedDocumentForm from './components/document/ImprovedDocumentForm';
   ```

## 📞 Support

Si vous rencontrez des problèmes :

1. **Vérifiez la console** du navigateur pour les erreurs
2. **Testez avec un autre fichier** pour isoler le problème
3. **Vérifiez votre connexion** internet
4. **Contactez l'administrateur** si le problème persiste

---

**Version** : 1.0.0  
**Dernière mise à jour** : Décembre 2024  
**Compatible avec** : Tous les navigateurs modernes

