# 🔧 Guide d'Intégration - Système d'Upload de Documents

## 📋 Vue d'ensemble

Ce guide explique comment intégrer le nouveau système d'upload de documents dans votre application existante.

## 🚀 Fichiers Créés

### Composants Principaux
- `src/components/document/ImprovedDocumentForm.jsx` - Formulaire amélioré avec upload
- `src/pages/dashboard/documents-with-upload.jsx` - Page complète avec le nouveau système
- `src/components/document/UploadDemo.jsx` - Composant de démonstration

### Documentation
- `GUIDE_UPLOAD_DOCUMENTS.md` - Guide utilisateur complet
- `INTEGRATION_GUIDE.md` - Ce guide d'intégration

## 🔄 Options d'Intégration

### Option 1 : Remplacer Complètement (Recommandé)

Remplacez votre page de documents existante par la nouvelle version :

```jsx
// Dans votre fichier de routes (AppRoutes.jsx)
import DocumentsWithUpload from './pages/dashboard/documents-with-upload';

// Remplacer
// import Documents from './pages/dashboard/documents';

// Par
import DocumentsWithUpload as Documents from './pages/dashboard/documents-with-upload';
```

### Option 2 : Intégration Modulaire

Utilisez seulement le formulaire amélioré dans votre page existante :

```jsx
// Dans votre page de documents existante
import ImprovedDocumentForm from '../../components/document/ImprovedDocumentForm';

// Remplacer votre ancien formulaire par :
<ImprovedDocumentForm
  isOpen={isFormOpen}
  onClose={onFormClose}
  document={selectedDocument}
  onSuccess={fetchDocuments}
/>
```

### Option 3 : Page de Démonstration

Ajoutez une page de démonstration pour tester le système :

```jsx
// Dans AppRoutes.jsx
import UploadDemo from './components/document/UploadDemo';

// Ajouter une route
<Route path="/upload-demo" element={<UploadDemo />} />
```

## 📦 Dépendances Requises

### NPM Packages
```bash
npm install react-dropzone
```

### Imports Chakra UI
Assurez-vous que tous ces composants sont disponibles :
```jsx
import {
  Alert,
  AlertDescription,
  AlertIcon,
  AlertTitle,
  Badge,
  Box,
  Button,
  FormControl,
  FormLabel,
  HStack,
  Icon,
  IconButton,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Progress,
  Select,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  Textarea,
  Tooltip,
  useToast,
  VStack
} from '@chakra-ui/react';
```

### Icônes React Icons
```bash
npm install react-icons
```

```jsx
import {
  FiArchive,
  FiFile,
  FiFileText,
  FiImage,
  FiLink,
  FiMusic,
  FiUpload,
  FiVideo,
  FiX
} from 'react-icons/fi';
```

## 🔧 Configuration du Backend

### Endpoints Requis

Le système utilise ces endpoints (assurez-vous qu'ils existent) :

```javascript
// Upload de fichier
POST /api/documents/upload
Content-Type: multipart/form-data
Body: {
  file: File,
  reserveId: number,
  nomFichier: string,
  description?: string
}

// Document externe
POST /api/documents/external
Content-Type: application/json
Body: {
  nomFichier: string,
  typeFichier: string,
  url: string,
  reserveId: number,
  description?: string
}

// Liste des documents
GET /api/documents

// Suppression
DELETE /api/documents/{id}
```

### Service API

Assurez-vous que votre `documentService` a ces méthodes :

```javascript
// Dans apiService.js
export const documentService = {
  // Upload de fichier
  uploadFile: async (formData) => {
    const response = await fetch('/api/documents/upload', {
      method: 'POST',
      body: formData,
    });
    return response.json();
  },

  // Document externe
  createExternalDocument: async (data) => {
    const response = await fetch('/api/documents/external', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // Autres méthodes existantes...
  getAll: async () => { /* ... */ },
  create: async (data) => { /* ... */ },
  update: async (id, data) => { /* ... */ },
  delete: async (id) => { /* ... */ },
};
```

## 🎨 Personnalisation

### Couleurs et Thème

Vous pouvez personnaliser les couleurs dans le composant :

```jsx
// Dans ImprovedDocumentForm.jsx
const getFileTypeColor = (type) => {
  switch (type) {
    case 'PDF': return 'red';      // Rouge pour PDF
    case 'DOC': return 'blue';     // Bleu pour Word
    case 'XLS': return 'green';    // Vert pour Excel
    // ... personnalisez selon vos préférences
  }
};
```

### Types de Fichiers

Modifiez les types supportés dans la configuration du dropzone :

```jsx
// Dans ImprovedDocumentForm.jsx
const { getRootProps, getInputProps, isDragActive } = useDropzone({
  accept: {
    'application/pdf': ['.pdf'],
    'application/msword': ['.doc'],
    // Ajoutez ou modifiez les types selon vos besoins
    'text/plain': ['.txt'],
    'application/json': ['.json'], // Nouveau type
  },
  maxSize: 104857600, // 100MB - modifiez selon vos besoins
});
```

### Messages et Textes

Personnalisez les messages dans le composant :

```jsx
// Messages d'erreur
toast({
  title: 'Erreur personnalisée',
  description: 'Votre message personnalisé',
  status: 'error',
});

// Textes de l'interface
<Text>Votre texte personnalisé</Text>
```

## 🧪 Tests

### Test de l'Upload

1. Ouvrez la page des documents
2. Cliquez sur "Ajouter un document"
3. Testez le drag & drop avec différents types de fichiers
4. Vérifiez la validation automatique
5. Testez l'upload et la création

### Test des Liens Externes

1. Ouvrez le formulaire
2. Allez sur l'onglet "Lien Externe"
3. Testez avec différentes URLs
4. Vérifiez la validation des URLs

### Test de la Validation

1. Testez avec des fichiers trop volumineux
2. Testez avec des types non autorisés
3. Testez avec des noms de fichiers invalides
4. Vérifiez les messages d'erreur

## 🐛 Dépannage

### Erreurs Courantes

#### "Module not found: react-dropzone"
```bash
npm install react-dropzone
```

#### "Tabs is not defined"
Vérifiez que `Tabs` est importé depuis `@chakra-ui/react` :
```jsx
import { Tabs, TabList, TabPanels, Tab, TabPanel } from '@chakra-ui/react';
```

#### "useDropzone is not a function"
Vérifiez l'import de react-dropzone :
```jsx
import { useDropzone } from 'react-dropzone';
```

#### Erreurs de CORS
Configurez votre backend pour accepter les requêtes multipart/form-data :
```javascript
// Dans votre backend
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

### Logs de Débogage

Ajoutez des logs pour déboguer :

```jsx
// Dans ImprovedDocumentForm.jsx
const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
  console.log('Fichiers acceptés:', acceptedFiles);
  console.log('Fichiers rejetés:', rejectedFiles);
  // ... reste du code
}, [toast]);
```

## 📈 Performance

### Optimisations

1. **Lazy Loading** : Chargez le composant seulement quand nécessaire
```jsx
const ImprovedDocumentForm = React.lazy(() => import('./ImprovedDocumentForm'));
```

2. **Memoization** : Utilisez React.memo pour les composants lourds
```jsx
export default React.memo(ImprovedDocumentForm);
```

3. **Debouncing** : Pour les recherches et validations
```jsx
const debouncedSearch = useDebounce(searchTerm, 300);
```

## 🔒 Sécurité

### Validations Frontend

Le système inclut déjà :
- ✅ Validation des types MIME
- ✅ Validation des extensions
- ✅ Contrôle de la taille
- ✅ Nettoyage des noms de fichiers

### Validations Backend (Recommandé)

Ajoutez ces validations côté serveur :
```java
// Validation de la taille
@Max(value = 104857600, message = "Fichier trop volumineux")

// Validation du type
@Pattern(regexp = ".*\\.(pdf|doc|docx|xls|xlsx)$", message = "Type non autorisé")

// Validation du nom
@Size(max = 255, message = "Nom trop long")
@Pattern(regexp = "^[a-zA-Z0-9._-]+$", message = "Caractères invalides")
```

## 📞 Support

Si vous rencontrez des problèmes :

1. **Vérifiez la console** du navigateur
2. **Vérifiez les logs** du serveur
3. **Testez avec des fichiers simples** d'abord
4. **Vérifiez la configuration** du backend
5. **Contactez l'équipe de développement**

---

**Version** : 1.0.0  
**Dernière mise à jour** : Décembre 2024  
**Compatibilité** : React 16.8+, Chakra UI 2.0+

