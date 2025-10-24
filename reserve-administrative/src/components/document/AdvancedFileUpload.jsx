// src/components/document/AdvancedFileUpload.jsx
import {
    Alert,
    AlertIcon,
    Badge,
    Box,
    Button,
    Card,
    CardBody,
    CardHeader,
    Divider,
    Flex,
    FormControl,
    FormLabel,
    HStack,
    Icon,
    IconButton,
    Input,
    Progress,
    Select,
    Stat,
    StatLabel,
    StatNumber,
    Text,
    Textarea,
    Tooltip,
    useToast,
    VStack,
    Wrap,
    WrapItem
} from '@chakra-ui/react';
import React, { useCallback, useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import {
    FiArchive,
    FiCheck,
    FiFile,
    FiFileText,
    FiImage,
    FiMusic,
    FiUpload,
    FiVideo,
    FiX
} from 'react-icons/fi';
import { documentService, reserveService } from '../../services/apiService';

const AdvancedFileUpload = ({ isOpen, onClose, onSuccess }) => {
  const [files, setFiles] = useState([]);
  const [reserves, setReserves] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const [uploadInfo, setUploadInfo] = useState(null);
  const [selectedReserve, setSelectedReserve] = useState('');
  const [documentDescription, setDocumentDescription] = useState('');
  const toast = useToast();

  // Charger les réserves et les infos d'upload
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [reservesData, uploadInfoData] = await Promise.all([
          reserveService.getAll(),
          documentService.getUploadInfo()
        ]);
        setReserves(reservesData);
        setUploadInfo(uploadInfoData);
      } catch (error) {
        console.error('Erreur lors du chargement des données:', error);
      }
    };
    fetchData();
  }, []);

  // Configuration du dropzone
  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    // Gérer les fichiers rejetés
    if (rejectedFiles.length > 0) {
      rejectedFiles.forEach(({ file, errors }) => {
        errors.forEach(error => {
          toast({
            title: 'Fichier rejeté',
            description: `${file.name}: ${error.message}`,
            status: 'error',
            duration: 5000,
            isClosable: true,
          });
        });
      });
    }

    // Ajouter les fichiers acceptés
    if (acceptedFiles.length > 0) {
      const newFiles = acceptedFiles.map(file => ({
        file,
        id: Math.random().toString(36).substr(2, 9),
        name: file.name.replace(/\.[^/.]+$/, ''), // Nom sans extension
        type: getFileType(file.type),
        size: file.size,
        status: 'ready', // ready, uploading, completed, error
        progress: 0,
        error: null,
        reserveId: selectedReserve,
        description: documentDescription
      }));

      setFiles(prev => [...prev, ...newFiles]);
      
      toast({
        title: 'Fichiers ajoutés',
        description: `${acceptedFiles.length} fichier(s) ajouté(s) avec succès`,
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    }
  }, [selectedReserve, documentDescription, toast]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-powerpoint': ['.ppt'],
      'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
      'image/*': ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.tiff', '.svg'],
      'video/*': ['.mp4', '.avi', '.mov', '.wmv', '.flv', '.webm'],
      'audio/*': ['.mp3', '.wav', '.flac', '.aac', '.ogg'],
      'application/zip': ['.zip'],
      'application/x-rar-compressed': ['.rar'],
      'application/x-7z-compressed': ['.7z'],
      'text/plain': ['.txt'],
      'text/csv': ['.csv']
    },
    maxSize: uploadInfo?.maxFileSize || 104857600, // 100MB par défaut
    multiple: true
  });

  // Déterminer le type de fichier
  const getFileType = (mimeType) => {
    if (mimeType.startsWith('image/')) return 'image';
    if (mimeType.startsWith('video/')) return 'video';
    if (mimeType.startsWith('audio/')) return 'audio';
    if (mimeType.includes('pdf')) return 'pdf';
    if (mimeType.includes('word')) return 'document';
    if (mimeType.includes('excel') || mimeType.includes('spreadsheet')) return 'spreadsheet';
    if (mimeType.includes('powerpoint') || mimeType.includes('presentation')) return 'presentation';
    if (mimeType.includes('zip') || mimeType.includes('rar') || mimeType.includes('7z')) return 'archive';
    if (mimeType.includes('text')) return 'text';
    return 'file';
  };

  // Obtenir l'icône du fichier
  const getFileIcon = (fileType) => {
    switch (fileType) {
      case 'image': return FiImage;
      case 'video': return FiVideo;
      case 'audio': return FiMusic;
      case 'pdf': return FiFileText;
      case 'document': return FiFileText;
      case 'spreadsheet': return FiFileText;
      case 'presentation': return FiFileText;
      case 'archive': return FiArchive;
      case 'text': return FiFileText;
      default: return FiFile;
    }
  };

  // Obtenir la couleur du badge
  const getFileTypeColor = (fileType) => {
    switch (fileType) {
      case 'image': return 'green';
      case 'video': return 'purple';
      case 'audio': return 'pink';
      case 'pdf': return 'red';
      case 'document': return 'blue';
      case 'spreadsheet': return 'green';
      case 'presentation': return 'orange';
      case 'archive': return 'gray';
      case 'text': return 'teal';
      default: return 'gray';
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

  // Supprimer un fichier
  const removeFile = (fileId) => {
    setFiles(prev => prev.filter(f => f.id !== fileId));
  };

  // Mettre à jour les informations d'un fichier
  const updateFileInfo = (fileId, updates) => {
    setFiles(prev => prev.map(f => 
      f.id === fileId ? { ...f, ...updates } : f
    ));
  };

  // Uploader tous les fichiers
  const uploadAllFiles = async () => {
    if (files.length === 0) {
      toast({
        title: 'Aucun fichier',
        description: 'Veuillez ajouter des fichiers à uploader',
        status: 'warning',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    if (!selectedReserve) {
      toast({
        title: 'Réserve manquante',
        description: 'Veuillez sélectionner une réserve',
        status: 'warning',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setIsUploading(true);
    const uploadPromises = files.map(file => uploadSingleFile(file));
    
    try {
      await Promise.all(uploadPromises);
      
      toast({
        title: 'Upload terminé',
        description: 'Tous les fichiers ont été uploadés avec succès',
        status: 'success',
        duration: 5000,
        isClosable: true,
      });

      onSuccess();
      handleClose();
    } catch (error) {
      console.error('Erreur lors de l\'upload:', error);
    } finally {
      setIsUploading(false);
    }
  };

  // Uploader un fichier individuel
  const uploadSingleFile = async (fileData) => {
    updateFileInfo(fileData.id, { status: 'uploading', progress: 0 });

    try {
      const formData = new FormData();
      formData.append('file', fileData.file);
      formData.append('reserveId', fileData.reserveId || selectedReserve);
      formData.append('nomFichier', fileData.name);
      if (fileData.description) {
        formData.append('description', fileData.description);
      }

      // Simuler la progression
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => ({
          ...prev,
          [fileData.id]: Math.min((prev[fileData.id] || 0) + 10, 90)
        }));
      }, 200);

      const result = await documentService.uploadFile(formData);
      
      clearInterval(progressInterval);
      updateFileInfo(fileData.id, { 
        status: 'completed', 
        progress: 100,
        result 
      });

    } catch (error) {
      console.error(`Erreur upload fichier ${fileData.name}:`, error);
      updateFileInfo(fileData.id, { 
        status: 'error', 
        error: error.response?.data?.error || 'Erreur d\'upload'
      });
      throw error;
    }
  };

  // Réinitialiser le formulaire
  const handleClose = () => {
    setFiles([]);
    setSelectedReserve('');
    setDocumentDescription('');
    setUploadProgress({});
    onClose();
  };

  // Statistiques des fichiers
  const fileStats = {
    total: files.length,
    ready: files.filter(f => f.status === 'ready').length,
    uploading: files.filter(f => f.status === 'uploading').length,
    completed: files.filter(f => f.status === 'completed').length,
    error: files.filter(f => f.status === 'error').length,
    totalSize: files.reduce((sum, f) => sum + f.size, 0)
  };

  return (
    <Box>
      <VStack spacing={6} align="stretch">
        {/* Header avec statistiques */}
        <Card>
          <CardHeader bg="blue.50" borderBottom="1px" borderColor="blue.200">
            <Flex justify="space-between" align="center">
              <VStack align="start" spacing={1}>
                <Text fontSize="xl" fontWeight="bold" color="blue.800">
                  📁 Upload de Documents
                </Text>
                <Text fontSize="sm" color="blue.600">
                  Glissez-déposez vos fichiers ou cliquez pour sélectionner
                </Text>
              </VStack>
              <HStack spacing={4}>
                <Stat textAlign="center">
                  <StatNumber color="blue.600">{fileStats.total}</StatNumber>
                  <StatLabel fontSize="xs">Fichiers</StatLabel>
                </Stat>
                <Stat textAlign="center">
                  <StatNumber color="green.600">{fileStats.completed}</StatNumber>
                  <StatLabel fontSize="xs">Terminés</StatLabel>
                </Stat>
                <Stat textAlign="center">
                  <StatNumber color="orange.600">{formatFileSize(fileStats.totalSize)}</StatNumber>
                  <StatLabel fontSize="xs">Taille totale</StatLabel>
                </Stat>
              </HStack>
            </Flex>
          </CardHeader>
        </Card>

        {/* Zone de drop */}
        <Card>
          <CardBody>
            <Box
              {...getRootProps()}
              border="2px dashed"
              borderColor={isDragActive ? "blue.400" : "gray.300"}
              borderRadius="lg"
              p={8}
              textAlign="center"
              cursor="pointer"
              _hover={{ borderColor: "blue.400", bg: "blue.50" }}
              transition="all 0.2s"
            >
              <input {...getInputProps()} />
              <VStack spacing={4}>
                <Icon as={FiUpload} boxSize={12} color={isDragActive ? "blue.500" : "gray.400"} />
                <VStack spacing={2}>
                  <Text fontSize="lg" fontWeight="semibold" color="gray.700">
                    {isDragActive ? 'Déposez les fichiers ici' : 'Glissez-déposez vos fichiers ici'}
                  </Text>
                  <Text fontSize="sm" color="gray.500">
                    ou cliquez pour sélectionner des fichiers
                  </Text>
                </VStack>
                <Wrap spacing={2} justify="center">
                  {['PDF', 'DOC', 'XLS', 'Images', 'Vidéos', 'Audio', 'Archives'].map(type => (
                    <WrapItem key={type}>
                      <Badge colorScheme="blue" variant="subtle" px={2} py={1}>
                        {type}
                      </Badge>
                    </WrapItem>
                  ))}
                </Wrap>
                {uploadInfo && (
                  <Text fontSize="xs" color="gray.400">
                    Taille max: {uploadInfo.maxFileSizeFormatted || '100MB'} • Types autorisés: PDF, DOC, XLS, Images, etc.
                  </Text>
                )}
              </VStack>
            </Box>
          </CardBody>
        </Card>

        {/* Configuration globale */}
        {files.length > 0 && (
          <Card>
            <CardHeader bg="gray.50">
              <Text fontWeight="semibold" color="gray.700">
                Configuration Globale
              </Text>
            </CardHeader>
            <CardBody>
              <VStack spacing={4}>
                <FormControl isRequired>
                  <FormLabel>Réserve</FormLabel>
                  <Select
                    value={selectedReserve}
                    onChange={(e) => {
                      setSelectedReserve(e.target.value);
                      // Mettre à jour tous les fichiers avec cette réserve
                      setFiles(prev => prev.map(f => ({ ...f, reserveId: e.target.value })));
                    }}
                    placeholder="Sélectionner une réserve"
                  >
                    {reserves.map((reserve) => (
                      <option key={reserve.id} value={reserve.id}>
                        {reserve.nom}
                      </option>
                    ))}
                  </Select>
                </FormControl>

                <FormControl>
                  <FormLabel>Description globale (optionnelle)</FormLabel>
                  <Textarea
                    value={documentDescription}
                    onChange={(e) => {
                      setDocumentDescription(e.target.value);
                      // Mettre à jour tous les fichiers avec cette description
                      setFiles(prev => prev.map(f => ({ ...f, description: e.target.value })));
                    }}
                    placeholder="Description commune pour tous les fichiers..."
                    rows={3}
                  />
                </FormControl>
              </VStack>
            </CardBody>
          </Card>
        )}

        {/* Liste des fichiers */}
        {files.length > 0 && (
          <Card>
            <CardHeader bg="gray.50">
              <Flex justify="space-between" align="center">
                <Text fontWeight="semibold" color="gray.700">
                  Fichiers à Uploader ({files.length})
                </Text>
                <HStack spacing={2}>
                  <Badge colorScheme="blue" variant="subtle">
                    {fileStats.ready} Prêts
                  </Badge>
                  <Badge colorScheme="orange" variant="subtle">
                    {fileStats.uploading} En cours
                  </Badge>
                  <Badge colorScheme="green" variant="subtle">
                    {fileStats.completed} Terminés
                  </Badge>
                  <Badge colorScheme="red" variant="subtle">
                    {fileStats.error} Erreurs
                  </Badge>
                </HStack>
              </Flex>
            </CardHeader>
            <CardBody p={0}>
              <VStack spacing={0} align="stretch">
                {files.map((fileData, index) => (
                  <Box key={fileData.id}>
                    <Flex p={4} align="center" _hover={{ bg: "gray.50" }}>
                      <Icon 
                        as={getFileIcon(fileData.type)} 
                        boxSize={8} 
                        color={`${getFileTypeColor(fileData.type)}.500`}
                        mr={4}
                      />
                      
                      <Box flex={1}>
                        <Flex align="center" mb={1}>
                          <Input
                            value={fileData.name}
                            onChange={(e) => updateFileInfo(fileData.id, { name: e.target.value })}
                            size="sm"
                            fontWeight="semibold"
                            mr={2}
                            isDisabled={fileData.status === 'uploading' || fileData.status === 'completed'}
                          />
                          <Badge colorScheme={getFileTypeColor(fileData.type)} size="sm">
                            {fileData.type.toUpperCase()}
                          </Badge>
                        </Flex>
                        
                        <HStack spacing={4} fontSize="xs" color="gray.500">
                          <Text>{formatFileSize(fileData.size)}</Text>
                          {fileData.status === 'ready' && <Badge colorScheme="blue" size="sm">Prêt</Badge>}
                          {fileData.status === 'uploading' && <Badge colorScheme="orange" size="sm">Upload...</Badge>}
                          {fileData.status === 'completed' && <Badge colorScheme="green" size="sm">Terminé</Badge>}
                          {fileData.status === 'error' && <Badge colorScheme="red" size="sm">Erreur</Badge>}
                        </HStack>

                        {/* Barre de progression */}
                        {fileData.status === 'uploading' && (
                          <Progress 
                            value={uploadProgress[fileData.id] || 0} 
                            colorScheme="blue" 
                            size="sm" 
                            mt={2}
                          />
                        )}

                        {/* Message d'erreur */}
                        {fileData.status === 'error' && (
                          <Text fontSize="xs" color="red.500" mt={1}>
                            {fileData.error}
                          </Text>
                        )}

                        {/* Message de succès */}
                        {fileData.status === 'completed' && (
                          <HStack spacing={2} mt={1}>
                            <Icon as={FiCheck} color="green.500" boxSize={3} />
                            <Text fontSize="xs" color="green.600">
                              Upload terminé avec succès
                            </Text>
                          </HStack>
                        )}
                      </Box>

                      <HStack spacing={2}>
                        {fileData.status === 'ready' && (
                          <Tooltip label="Supprimer le fichier">
                            <IconButton
                              icon={<Icon as={FiX} />}
                              size="sm"
                              variant="ghost"
                              colorScheme="red"
                              onClick={() => removeFile(fileData.id)}
                            />
                          </Tooltip>
                        )}
                      </HStack>
                    </Flex>
                    {index < files.length - 1 && <Divider />}
                  </Box>
                ))}
              </VStack>
            </CardBody>
          </Card>
        )}

        {/* Informations et aide */}
        <Alert status="info" borderRadius="md">
          <AlertIcon />
          <Box>
            <Text fontWeight="semibold" mb={1}>
              💡 Conseils d'utilisation
            </Text>
            <VStack align="start" spacing={1} fontSize="sm">
              <Text>• Sélectionnez d'abord une réserve pour tous les fichiers</Text>
              <Text>• Vous pouvez modifier le nom de chaque fichier avant l'upload</Text>
              <Text>• Les fichiers sont uploadés un par un avec indicateur de progression</Text>
              <Text>• Types supportés: PDF, DOC, XLS, Images, Vidéos, Audio, Archives</Text>
            </VStack>
          </Box>
        </Alert>

        {/* Actions */}
        <HStack spacing={4} justify="flex-end">
          <Button variant="ghost" onClick={handleClose}>
            Annuler
          </Button>
          <Button
            colorScheme="blue"
            onClick={uploadAllFiles}
            isLoading={isUploading}
            loadingText="Upload en cours..."
            isDisabled={files.length === 0 || !selectedReserve || fileStats.uploading > 0}
            leftIcon={<Icon as={FiUpload} />}
          >
            Uploader {files.length > 0 ? `(${fileStats.ready} fichiers)` : ''}
          </Button>
        </HStack>
      </VStack>
    </Box>
  );
};

export default AdvancedFileUpload;

