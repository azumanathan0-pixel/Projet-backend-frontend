// src/components/document/FileValidation.jsx
import {
    Alert,
    AlertIcon,
    Badge,
    Box,
    HStack,
    Icon,
    Text,
    VStack
} from '@chakra-ui/react';
import React from 'react';
import { FiAlertTriangle, FiX } from 'react-icons/fi';

const FileValidation = ({ file, maxSize = 104857600, allowedTypes = [] }) => {
  // Types de fichiers autorisés par défaut
  const defaultAllowedTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/bmp',
    'image/tiff',
    'image/svg+xml',
    'video/mp4',
    'video/avi',
    'video/mov',
    'video/wmv',
    'video/flv',
    'video/webm',
    'audio/mp3',
    'audio/wav',
    'audio/flac',
    'audio/aac',
    'audio/ogg',
    'application/zip',
    'application/x-rar-compressed',
    'application/x-7z-compressed',
    'text/plain',
    'text/csv'
  ];

  const allowedTypesList = allowedTypes.length > 0 ? allowedTypes : defaultAllowedTypes;

  // Fonction de validation
  const validateFile = (file) => {
    const errors = [];
    const warnings = [];

    // Vérifier la taille
    if (file.size > maxSize) {
      errors.push(`Fichier trop volumineux. Taille max: ${formatFileSize(maxSize)}`);
    } else if (file.size > maxSize * 0.8) {
      warnings.push(`Fichier volumineux (${formatFileSize(file.size)}). Upload plus lent possible.`);
    }

    // Vérifier le type
    if (!allowedTypesList.includes(file.type)) {
      errors.push(`Type de fichier non autorisé: ${file.type}`);
    }

    // Vérifier l'extension
    const extension = file.name.split('.').pop().toLowerCase();
    const allowedExtensions = [
      'pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx',
      'jpg', 'jpeg', 'png', 'gif', 'bmp', 'tiff', 'svg',
      'mp4', 'avi', 'mov', 'wmv', 'flv', 'webm',
      'mp3', 'wav', 'flac', 'aac', 'ogg',
      'zip', 'rar', '7z',
      'txt', 'csv'
    ];

    if (!allowedExtensions.includes(extension)) {
      errors.push(`Extension non autorisée: .${extension}`);
    }

    // Vérifier le nom du fichier
    if (file.name.length > 255) {
      errors.push('Nom de fichier trop long (max 255 caractères)');
    }

    if (!/^[a-zA-Z0-9._\-\s]+$/.test(file.name)) {
      warnings.push('Nom de fichier contient des caractères spéciaux. Recommandé: lettres, chiffres, points, tirets, espaces uniquement.');
    }

    // Vérifier les caractères spéciaux dans le nom
    if (file.name.includes('..') || file.name.includes('//')) {
      errors.push('Nom de fichier contient des caractères non sécurisés');
    }

    return { errors, warnings, isValid: errors.length === 0 };
  };

  // Formater la taille du fichier
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Obtenir le type de fichier pour l'affichage
  const getFileTypeDisplay = (file) => {
    const type = file.type.toLowerCase();
    if (type.startsWith('image/')) return { type: 'Image', color: 'green' };
    if (type.startsWith('video/')) return { type: 'Vidéo', color: 'purple' };
    if (type.startsWith('audio/')) return { type: 'Audio', color: 'pink' };
    if (type.includes('pdf')) return { type: 'PDF', color: 'red' };
    if (type.includes('word')) return { type: 'Document', color: 'blue' };
    if (type.includes('excel') || type.includes('spreadsheet')) return { type: 'Tableur', color: 'green' };
    if (type.includes('powerpoint') || type.includes('presentation')) return { type: 'Présentation', color: 'orange' };
    if (type.includes('zip') || type.includes('rar') || type.includes('7z')) return { type: 'Archive', color: 'gray' };
    if (type.includes('text')) return { type: 'Texte', color: 'teal' };
    return { type: 'Fichier', color: 'gray' };
  };

  if (!file) return null;

  const validation = validateFile(file);
  const fileTypeDisplay = getFileTypeDisplay(file);

  return (
    <Box>
      {/* Informations du fichier */}
      <VStack spacing={3} align="stretch">
        <HStack justify="space-between" align="center">
          <Text fontWeight="semibold" color="gray.700">
            {file.name}
          </Text>
          <Badge colorScheme={fileTypeDisplay.color} variant="subtle">
            {fileTypeDisplay.type}
          </Badge>
        </HStack>

        <HStack spacing={4} fontSize="sm" color="gray.600">
          <Text>{formatFileSize(file.size)}</Text>
          <Text>•</Text>
          <Text>{file.type}</Text>
        </HStack>

        {/* Résultats de validation */}
        {validation.isValid ? (
          <Alert status="success" borderRadius="md">
            <AlertIcon />
            <VStack align="start" spacing={1}>
              <Text fontWeight="semibold">Fichier valide</Text>
              <Text fontSize="sm">Prêt pour l'upload</Text>
            </VStack>
          </Alert>
        ) : (
          <Alert status="error" borderRadius="md">
            <AlertIcon />
            <VStack align="start" spacing={1}>
              <Text fontWeight="semibold">Fichier invalide</Text>
              <VStack align="start" spacing={0} fontSize="sm">
                {validation.errors.map((error, index) => (
                  <HStack key={index} spacing={2}>
                    <Icon as={FiX} color="red.500" boxSize={3} />
                    <Text>{error}</Text>
                  </HStack>
                ))}
              </VStack>
            </VStack>
          </Alert>
        )}

        {/* Avertissements */}
        {validation.warnings.length > 0 && (
          <Alert status="warning" borderRadius="md">
            <AlertIcon />
            <VStack align="start" spacing={1}>
              <Text fontWeight="semibold">Avertissements</Text>
              <VStack align="start" spacing={0} fontSize="sm">
                {validation.warnings.map((warning, index) => (
                  <HStack key={index} spacing={2}>
                    <Icon as={FiAlertTriangle} color="orange.500" boxSize={3} />
                    <Text>{warning}</Text>
                  </HStack>
                ))}
              </VStack>
            </VStack>
          </Alert>
        )}

        {/* Recommandations */}
        <Box p={3} bg="blue.50" borderRadius="md" border="1px" borderColor="blue.200">
          <Text fontSize="sm" fontWeight="semibold" color="blue.800" mb={2}>
            💡 Recommandations
          </Text>
          <VStack align="start" spacing={1} fontSize="xs" color="blue.700">
            <Text>• Utilisez des noms de fichiers descriptifs</Text>
            <Text>• Évitez les caractères spéciaux dans les noms</Text>
            <Text>• Vérifiez la taille avant l'upload</Text>
            <Text>• Sauvegardez vos fichiers importants</Text>
          </VStack>
        </Box>
      </VStack>
    </Box>
  );
};

export default FileValidation;

