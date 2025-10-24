// src/components/document/QuickUpload.jsx
import {
    Badge,
    Box,
    Button,
    FormControl,
    FormLabel,
    HStack,
    Icon,
    IconButton,
    Input,
    Progress,
    Select,
    Text,
    Tooltip,
    useToast,
    VStack
} from '@chakra-ui/react';
import React, { useState } from 'react';
import { FiFile, FiUpload, FiX } from 'react-icons/fi';
import { documentService, reserveService } from '../../services/apiService';

const QuickUpload = ({ onSuccess }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [reserves, setReserves] = useState([]);
  const [selectedReserve, setSelectedReserve] = useState('');
  const [documentName, setDocumentName] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const toast = useToast();

  // Charger les réserves
  React.useEffect(() => {
    const fetchReserves = async () => {
      try {
        const data = await reserveService.getAll();
        setReserves(data);
      } catch (error) {
        console.error('Erreur lors du chargement des réserves:', error);
      }
    };
    fetchReserves();
  }, []);

  // Gérer la sélection de fichier
  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      // Pré-remplir le nom du document
      const fileName = file.name.replace(/\.[^/.]+$/, '');
      setDocumentName(fileName);
      
      toast({
        title: 'Fichier sélectionné',
        description: `${file.name} (${formatFileSize(file.size)})`,
        status: 'success',
        duration: 2000,
        isClosable: true,
      });
    }
  };

  // Uploader le fichier
  const handleUpload = async () => {
    if (!selectedFile) {
      toast({
        title: 'Erreur',
        description: 'Veuillez sélectionner un fichier',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    if (!selectedReserve) {
      toast({
        title: 'Erreur',
        description: 'Veuillez sélectionner une réserve',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    if (!documentName.trim()) {
      toast({
        title: 'Erreur',
        description: 'Veuillez saisir un nom pour le document',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('reserveId', selectedReserve);
      formData.append('nomFichier', documentName.trim());

      // Simuler la progression
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      const result = await documentService.uploadFile(formData);
      
      clearInterval(progressInterval);
      setUploadProgress(100);

      toast({
        title: 'Succès',
        description: 'Document uploadé avec succès',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });

      // Réinitialiser le formulaire
      setSelectedFile(null);
      setSelectedReserve('');
      setDocumentName('');
      setUploadProgress(0);

      if (onSuccess) {
        onSuccess();
      }

    } catch (error) {
      console.error('Erreur lors de l\'upload:', error);
      toast({
        title: 'Erreur',
        description: error.response?.data?.error || 'Une erreur est survenue',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setIsUploading(false);
    }
  };

  // Supprimer le fichier sélectionné
  const removeFile = () => {
    setSelectedFile(null);
    setDocumentName('');
    setUploadProgress(0);
  };

  // Formater la taille du fichier
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Obtenir le type de fichier
  const getFileType = (fileName) => {
    const extension = fileName.split('.').pop().toLowerCase();
    const imageTypes = ['jpg', 'jpeg', 'png', 'gif', 'bmp'];
    const videoTypes = ['mp4', 'avi', 'mov', 'wmv'];
    const audioTypes = ['mp3', 'wav', 'flac'];
    const documentTypes = ['pdf', 'doc', 'docx', 'xls', 'xlsx'];
    
    if (imageTypes.includes(extension)) return { type: 'image', color: 'green' };
    if (videoTypes.includes(extension)) return { type: 'video', color: 'purple' };
    if (audioTypes.includes(extension)) return { type: 'audio', color: 'pink' };
    if (documentTypes.includes(extension)) return { type: 'document', color: 'blue' };
    return { type: 'file', color: 'gray' };
  };

  return (
    <Box p={6} bg="white" borderRadius="lg" border="1px" borderColor="gray.200">
      <VStack spacing={4} align="stretch">
        <HStack justify="space-between" align="center">
          <Text fontSize="lg" fontWeight="semibold" color="gray.700">
            Upload Rapide
          </Text>
          <Badge colorScheme="blue" variant="subtle">
            Mode Simple
          </Badge>
        </HStack>

        {/* Sélection de fichier */}
        <FormControl>
          <FormLabel>Sélectionner un fichier</FormLabel>
          <Input
            type="file"
            onChange={handleFileSelect}
            accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.gif,.mp4,.avi,.mov,.mp3,.wav,.zip,.rar"
            isDisabled={isUploading}
          />
        </FormControl>

        {/* Aperçu du fichier sélectionné */}
        {selectedFile && (
          <Box p={4} bg="blue.50" borderRadius="md" border="1px" borderColor="blue.200">
            <HStack justify="space-between" align="center">
              <HStack spacing={3}>
                <Icon as={FiFile} boxSize={5} color="blue.500" />
                <VStack align="start" spacing={0}>
                  <Text fontWeight="semibold" color="blue.800">
                    {selectedFile.name}
                  </Text>
                  <HStack spacing={2}>
                    <Badge colorScheme={getFileType(selectedFile.name).color} size="sm">
                      {getFileType(selectedFile.name).type.toUpperCase()}
                    </Badge>
                    <Text fontSize="sm" color="blue.600">
                      {formatFileSize(selectedFile.size)}
                    </Text>
                  </HStack>
                </VStack>
              </HStack>
              <Tooltip label="Supprimer le fichier">
                <IconButton
                  icon={<Icon as={FiX} />}
                  size="sm"
                  variant="ghost"
                  colorScheme="red"
                  onClick={removeFile}
                  isDisabled={isUploading}
                />
              </Tooltip>
            </HStack>
          </Box>
        )}

        {/* Configuration */}
        <FormControl isRequired>
          <FormLabel>Réserve</FormLabel>
          <Select
            value={selectedReserve}
            onChange={(e) => setSelectedReserve(e.target.value)}
            placeholder="Sélectionner une réserve"
            isDisabled={isUploading}
          >
            {reserves.map((reserve) => (
              <option key={reserve.id} value={reserve.id}>
                {reserve.nom}
              </option>
            ))}
          </Select>
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Nom du document</FormLabel>
          <Input
            value={documentName}
            onChange={(e) => setDocumentName(e.target.value)}
            placeholder="Nom du document"
            isDisabled={isUploading}
          />
        </FormControl>

        {/* Barre de progression */}
        {isUploading && (
          <Box>
            <HStack justify="space-between" mb={2}>
              <Text fontSize="sm" fontWeight="medium">
                Upload en cours...
              </Text>
              <Text fontSize="sm" color="gray.600">
                {uploadProgress}%
              </Text>
            </HStack>
            <Progress value={uploadProgress} colorScheme="blue" size="sm" />
          </Box>
        )}

        {/* Bouton d'upload */}
        <Button
          colorScheme="blue"
          onClick={handleUpload}
          isLoading={isUploading}
          loadingText="Upload en cours..."
          leftIcon={<Icon as={FiUpload} />}
          isDisabled={!selectedFile || !selectedReserve || !documentName.trim()}
          size="lg"
        >
          Uploader le document
        </Button>

        <Text fontSize="xs" color="gray.500" textAlign="center">
          Types supportés: PDF, DOC, XLS, Images, Vidéos, Audio, Archives
        </Text>
      </VStack>
    </Box>
  );
};

export default QuickUpload;

