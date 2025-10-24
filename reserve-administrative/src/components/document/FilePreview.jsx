// src/components/document/FilePreview.jsx
import {
    Box,
    Button,
    HStack,
    Icon,
    Image,
    Modal,
    ModalBody,
    ModalCloseButton,
    ModalContent,
    ModalFooter,
    ModalHeader,
    ModalOverlay,
    Text,
    VStack,
    useDisclosure
} from '@chakra-ui/react';
import React, { useState } from 'react';
import { FiDownload, FiEye } from 'react-icons/fi';

const FilePreview = ({ file, isOpen, onClose }) => {
  const [previewUrl, setPreviewUrl] = useState(null);

  // Créer l'URL de prévisualisation
  React.useEffect(() => {
    if (file && isOpen) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      
      return () => {
        URL.revokeObjectURL(url);
        setPreviewUrl(null);
      };
    }
  }, [file, isOpen]);

  // Déterminer le type de contenu
  const getContentType = (file) => {
    if (!file) return 'unknown';
    
    const type = file.type.toLowerCase();
    if (type.startsWith('image/')) return 'image';
    if (type.startsWith('video/')) return 'video';
    if (type.startsWith('audio/')) return 'audio';
    if (type.includes('pdf')) return 'pdf';
    if (type.includes('text')) return 'text';
    return 'file';
  };

  // Rendu selon le type de contenu
  const renderPreview = () => {
    const contentType = getContentType(file);
    
    switch (contentType) {
      case 'image':
        return (
          <Box textAlign="center">
            <Image
              src={previewUrl}
              alt={file.name}
              maxH="70vh"
              maxW="100%"
              objectFit="contain"
              borderRadius="md"
            />
          </Box>
        );
      
      case 'video':
        return (
          <Box textAlign="center">
            <video
              src={previewUrl}
              controls
              style={{
                maxHeight: '70vh',
                maxWidth: '100%',
                borderRadius: '8px'
              }}
            >
              Votre navigateur ne supporte pas la lecture de vidéos.
            </video>
          </Box>
        );
      
      case 'audio':
        return (
          <Box textAlign="center" p={8}>
            <VStack spacing={4}>
              <Icon as={FiDownload} boxSize={16} color="blue.500" />
              <Text fontSize="lg" fontWeight="semibold">
                Fichier Audio
              </Text>
              <Text fontSize="sm" color="gray.600">
                Prévisualisation non disponible pour les fichiers audio
              </Text>
              <audio
                src={previewUrl}
                controls
                style={{ width: '100%', maxWidth: '400px' }}
              >
                Votre navigateur ne supporte pas la lecture audio.
              </audio>
            </VStack>
          </Box>
        );
      
      case 'pdf':
        return (
          <Box textAlign="center" p={8}>
            <VStack spacing={4}>
              <Icon as={FiDownload} boxSize={16} color="red.500" />
              <Text fontSize="lg" fontWeight="semibold">
                Document PDF
              </Text>
              <Text fontSize="sm" color="gray.600">
                Prévisualisation PDF non disponible. Téléchargez le fichier pour l'ouvrir.
              </Text>
            </VStack>
          </Box>
        );
      
      case 'text':
        return (
          <Box p={4} bg="gray.50" borderRadius="md" maxH="60vh" overflowY="auto">
            <Text fontSize="sm" fontFamily="mono" whiteSpace="pre-wrap">
              {previewUrl ? 'Chargement du contenu...' : 'Contenu non disponible'}
            </Text>
          </Box>
        );
      
      default:
        return (
          <Box textAlign="center" p={8}>
            <VStack spacing={4}>
              <Icon as={FiDownload} boxSize={16} color="gray.500" />
              <Text fontSize="lg" fontWeight="semibold">
                Fichier
              </Text>
              <Text fontSize="sm" color="gray.600">
                Prévisualisation non disponible pour ce type de fichier
              </Text>
            </VStack>
          </Box>
        );
    }
  };

  // Formater la taille du fichier
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="6xl">
      <ModalOverlay />
      <ModalContent maxH="90vh">
        <ModalHeader>
          <HStack spacing={3}>
            <Icon as={FiEye} color="blue.500" />
            <VStack align="start" spacing={0}>
              <Text fontSize="lg" fontWeight="bold">
                Prévisualisation
              </Text>
              <Text fontSize="sm" color="gray.600">
                {file?.name}
              </Text>
            </VStack>
          </HStack>
        </ModalHeader>
        <ModalCloseButton />
        
        <ModalBody>
          {file && (
            <VStack spacing={4} align="stretch">
              {/* Informations du fichier */}
              <Box p={3} bg="blue.50" borderRadius="md" border="1px" borderColor="blue.200">
                <HStack justify="space-between">
                  <VStack align="start" spacing={1}>
                    <Text fontWeight="semibold" color="blue.800">
                      {file.name}
                    </Text>
                    <Text fontSize="sm" color="blue.600">
                      {formatFileSize(file.size)} • {file.type}
                    </Text>
                  </VStack>
                </HStack>
              </Box>

              {/* Contenu de prévisualisation */}
              {renderPreview()}
            </VStack>
          )}
        </ModalBody>

        <ModalFooter>
          <HStack spacing={3}>
            <Button variant="ghost" onClick={onClose}>
              Fermer
            </Button>
            <Text fontSize="sm" color="gray.500">
              💡 Utilisez les contrôles ci-dessus pour interagir avec le fichier
            </Text>
          </HStack>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

// Composant bouton de prévisualisation
export const PreviewButton = ({ file }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <>
      <Button
        leftIcon={<Icon as={FiEye} />}
        size="sm"
        variant="ghost"
        colorScheme="blue"
        onClick={onOpen}
      >
        Prévisualiser
      </Button>
      <FilePreview file={file} isOpen={isOpen} onClose={onClose} />
    </>
  );
};

export default FilePreview;

