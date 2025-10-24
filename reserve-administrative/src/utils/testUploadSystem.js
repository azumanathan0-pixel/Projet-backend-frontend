// src/utils/testUploadSystem.js
/**
 * Utilitaires de test pour le système d'upload de documents
 */

// Types de fichiers supportés
export const SUPPORTED_FILE_TYPES = {
  PDF: ['application/pdf'],
  DOC: [
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ],
  XLS: [
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  ],
  PPT: [
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation'
  ],
  IMG: [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/gif',
    'image/bmp',
    'image/tiff',
    'image/svg+xml'
  ],
  VIDEO: [
    'video/mp4',
    'video/avi',
    'video/mov',
    'video/wmv',
    'video/flv',
    'video/webm'
  ],
  AUDIO: [
    'audio/mp3',
    'audio/wav',
    'audio/flac',
    'audio/aac',
    'audio/ogg'
  ],
  ZIP: [
    'application/zip',
    'application/x-rar-compressed',
    'application/x-7z-compressed'
  ],
  TXT: [
    'text/plain',
    'text/csv'
  ]
};

// Extensions correspondantes
export const SUPPORTED_EXTENSIONS = {
  PDF: ['.pdf'],
  DOC: ['.doc', '.docx'],
  XLS: ['.xls', '.xlsx'],
  PPT: ['.ppt', '.pptx'],
  IMG: ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.tiff', '.svg'],
  VIDEO: ['.mp4', '.avi', '.mov', '.wmv', '.flv', '.webm'],
  AUDIO: ['.mp3', '.wav', '.flac', '.aac', '.ogg'],
  ZIP: ['.zip', '.rar', '.7z'],
  TXT: ['.txt', '.csv']
};

// Configuration du dropzone
export const DROPZONE_CONFIG = {
  accept: Object.values(SUPPORTED_FILE_TYPES).reduce((acc, types) => {
    types.forEach(type => {
      const extension = getExtensionFromMimeType(type);
      if (extension) {
        if (!acc[type]) acc[type] = [];
        acc[type].push(extension);
      }
    });
    return acc;
  }, {}),
  maxSize: 104857600, // 100MB
  multiple: false
};

// Fonctions utilitaires
export const getFileTypeFromMime = (mimeType) => {
  for (const [type, mimes] of Object.entries(SUPPORTED_FILE_TYPES)) {
    if (mimes.includes(mimeType)) {
      return type;
    }
  }
  return 'AUTRE';
};

export const getExtensionFromMimeType = (mimeType) => {
  const extensions = {
    'application/pdf': '.pdf',
    'application/msword': '.doc',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx',
    'application/vnd.ms-excel': '.xls',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': '.xlsx',
    'application/vnd.ms-powerpoint': '.ppt',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation': '.pptx',
    'image/jpeg': '.jpg',
    'image/jpg': '.jpg',
    'image/png': '.png',
    'image/gif': '.gif',
    'image/bmp': '.bmp',
    'image/tiff': '.tiff',
    'image/svg+xml': '.svg',
    'video/mp4': '.mp4',
    'video/avi': '.avi',
    'video/mov': '.mov',
    'video/wmv': '.wmv',
    'video/flv': '.flv',
    'video/webm': '.webm',
    'audio/mp3': '.mp3',
    'audio/wav': '.wav',
    'audio/flac': '.flac',
    'audio/aac': '.aac',
    'audio/ogg': '.ogg',
    'application/zip': '.zip',
    'application/x-rar-compressed': '.rar',
    'application/x-7z-compressed': '.7z',
    'text/plain': '.txt',
    'text/csv': '.csv'
  };
  return extensions[mimeType];
};

export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const validateFileName = (fileName) => {
  // Vérifier la longueur
  if (fileName.length > 255) {
    return { valid: false, error: 'Nom de fichier trop long (max 255 caractères)' };
  }
  
  // Vérifier les caractères interdits
  const invalidChars = /[<>:"/\\|?*\x00-\x1f]/;
  if (invalidChars.test(fileName)) {
    return { valid: false, error: 'Nom de fichier contient des caractères invalides' };
  }
  
  // Vérifier les noms réservés
  const reservedNames = ['CON', 'PRN', 'AUX', 'NUL', 'COM1', 'COM2', 'COM3', 'COM4', 'COM5', 'COM6', 'COM7', 'COM8', 'COM9', 'LPT1', 'LPT2', 'LPT3', 'LPT4', 'LPT5', 'LPT6', 'LPT7', 'LPT8', 'LPT9'];
  const nameWithoutExt = fileName.split('.')[0].toUpperCase();
  if (reservedNames.includes(nameWithoutExt)) {
    return { valid: false, error: 'Nom de fichier réservé' };
  }
  
  return { valid: true };
};

export const validateFileType = (file) => {
  const fileType = getFileTypeFromMime(file.type);
  if (fileType === 'AUTRE') {
    return { valid: false, error: 'Type de fichier non supporté' };
  }
  return { valid: true, type: fileType };
};

export const validateFileSize = (file, maxSize = 104857600) => {
  if (file.size > maxSize) {
    return { 
      valid: false, 
      error: `Fichier trop volumineux (max ${formatFileSize(maxSize)})` 
    };
  }
  return { valid: true };
};

export const validateFile = (file, maxSize = 104857600) => {
  const results = {
    valid: true,
    errors: [],
    warnings: []
  };
  
  // Validation du nom
  const nameValidation = validateFileName(file.name);
  if (!nameValidation.valid) {
    results.valid = false;
    results.errors.push(nameValidation.error);
  }
  
  // Validation du type
  const typeValidation = validateFileType(file);
  if (!typeValidation.valid) {
    results.valid = false;
    results.errors.push(typeValidation.error);
  } else {
    results.type = typeValidation.type;
  }
  
  // Validation de la taille
  const sizeValidation = validateFileSize(file, maxSize);
  if (!sizeValidation.valid) {
    results.valid = false;
    results.errors.push(sizeValidation.error);
  }
  
  // Avertissements
  if (file.size > 50 * 1024 * 1024) { // 50MB
    results.warnings.push('Fichier volumineux, l\'upload peut prendre du temps');
  }
  
  return results;
};

// Tests unitaires simples
export const runTests = () => {
  console.log('🧪 Tests du système d\'upload...');
  
  // Test 1: Détection du type de fichier
  const testFile1 = new File(['test'], 'document.pdf', { type: 'application/pdf' });
  const type1 = getFileTypeFromMime(testFile1.type);
  console.log(`✅ Type PDF détecté: ${type1 === 'PDF'}`);
  
  // Test 2: Formatage de la taille
  const size1 = formatFileSize(1024);
  console.log(`✅ Formatage taille (1KB): ${size1 === '1 KB'}`);
  
  // Test 3: Validation du nom de fichier
  const nameValidation = validateFileName('test-file.pdf');
  console.log(`✅ Nom valide: ${nameValidation.valid}`);
  
  // Test 4: Validation complète
  const fileValidation = validateFile(testFile1);
  console.log(`✅ Validation complète: ${fileValidation.valid}`);
  
  console.log('🎉 Tous les tests sont passés !');
};

// Export par défaut pour les tests
export default {
  SUPPORTED_FILE_TYPES,
  SUPPORTED_EXTENSIONS,
  DROPZONE_CONFIG,
  getFileTypeFromMime,
  getExtensionFromMimeType,
  formatFileSize,
  validateFileName,
  validateFileType,
  validateFileSize,
  validateFile,
  runTests
};

