// src/components/document/ImprovedDocumentForm.jsx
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
import { useCallback, useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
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

import { documentService, reserveService } from '../../services/apiService';

const ImprovedDocumentForm = ({ isOpen, onClose, document = null, onSuccess }) => {
  const [formData, setFormData] = useState({
    nomFichier: '',
    typeFichier: '',
    reserveId: '',
    url: '',
    description: ''
  });
  
  const [reserves, setReserves] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedFile, setSelectedFile] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const toast = useToast();

  // Charger les réserves
  useEffect(() => {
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

  // Initialiser le formulaire si on édite un document
  useEffect(() => {
    if (document) {
      setFormData({
        nomFichier: document.nomFichier || '',
        typeFichier: document.typeFichier || '',
        reserveId: document.reserve?.id || '',
        url: document.url || '',
        description: document.description || ''
      });
    } else {
      setFormData({
        nomFichier: '',
        typeFichier: '',
        reserveId: '',
        url: '',
        description: ''
      });
    }
  }, [document, isOpen]);

  // Configuration du dropzone pour l'upload de fichiers
  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    if (rejectedFiles.length > 0) {
      const error = rejectedFiles[0].errors[0];
      toast({
        title: 'Fichier rejeté',
        description: error.message,
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
      return;
    }

    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      setSelectedFile(file);
      
      // Pré-remplir le nom du fichier et le type
      const fileName = file.name.replace(/\.[^/.]+$/, '');
      const fileType = getFileTypeFromMime(file.type);
      
      setFormData(prev => ({
        ...prev,
        nomFichier: fileName,
        typeFichier: fileType
      }));

      toast({
        title: 'Fichier sélectionné',
        description: `${file.name} (${formatFileSize(file.size)})`,
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    }
  }, [toast]);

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
    maxSize: 104857600, // 100MB
    multiple: false
  });

  // Déterminer le type de fichier à partir du MIME type
  const getFileTypeFromMime = (mimeType) => {
    if (mimeType.includes('pdf')) return 'PDF';
    if (mimeType.includes('word')) return 'DOC';
    if (mimeType.includes('excel') || mimeType.includes('spreadsheet')) return 'XLS';
    if (mimeType.includes('powerpoint') || mimeType.includes('presentation')) return 'PPT';
    if (mimeType.startsWith('image/')) return 'IMG';
    if (mimeType.startsWith('video/')) return 'VIDEO';
    if (mimeType.startsWith('audio/')) return 'AUDIO';
    if (mimeType.includes('zip') || mimeType.includes('rar') || mimeType.includes('7z')) return 'ZIP';
    if (mimeType.includes('text')) return 'TXT';
    return 'AUTRE';
  };

  // Obtenir l'icône du fichier
  const getFileIcon = (type) => {
    switch (type) {
      case 'PDF': return FiFileText;
      case 'DOC': return FiFileText;
      case 'XLS': return FiFileText;
      case 'PPT': return FiFileText;
      case 'IMG': return FiImage;
      case 'VIDEO': return FiVideo;
      case 'AUDIO': return FiMusic;
      case 'ZIP': return FiArchive;
      case 'TXT': return FiFileText;
      default: return FiFile;
    }
  };

  // Obtenir la couleur du badge
  const getFileTypeColor = (type) => {
    switch (type) {
      case 'PDF': return 'red';
      case 'DOC': return 'blue';
      case 'XLS': return 'green';
      case 'PPT': return 'orange';
      case 'IMG': return 'purple';
      case 'VIDEO': return 'pink';
      case 'AUDIO': return 'teal';
      case 'ZIP': return 'gray';
      case 'TXT': return 'cyan';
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

  // Supprimer le fichier sélectionné
  const removeFile = () => {
    setSelectedFile(null);
    setFormData(prev => ({
      ...prev,
      nomFichier: '',
      typeFichier: ''
    }));
  };

  // Gérer les changements dans le formulaire
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  // Soumettre le formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (activeTab === 0 && selectedFile) {
        // Upload de fichier local
        const formDataToSend = new FormData();
        formDataToSend.append('file', selectedFile);
        formDataToSend.append('reserveId', formData.reserveId);
        formDataToSend.append('nomFichier', formData.nomFichier);
        if (formData.description) {
          formDataToSend.append('description', formData.description);
        }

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

        await documentService.uploadFile(formDataToSend);
        
        clearInterval(progressInterval);
        setUploadProgress(100);

        toast({
          title: 'Succès',
          description: 'Document uploadé avec succès',
          status: 'success',
          duration: 3000,
          isClosable: true,
        });

      } else if (activeTab === 1) {
        // Document externe (URL)
        if (!formData.url) {
          toast({
            title: 'Erreur',
            description: 'Veuillez saisir une URL',
            status: 'error',
            duration: 3000,
            isClosable: true,
          });
          return;
        }

        await documentService.createExternalDocument({
          nomFichier: formData.nomFichier,
          typeFichier: formData.typeFichier,
          url: formData.url,
          reserveId: formData.reserveId,
          description: formData.description
        });

        toast({
          title: 'Succès',
          description: 'Document externe créé avec succès',
          status: 'success',
          duration: 3000,
          isClosable: true,
        });
      }

      onSuccess();
      onClose();
      resetForm();

    } catch (error) {
      console.error('Erreur lors de la soumission:', error);
      toast({
        title: 'Erreur',
        description: error.response?.data?.error || 'Une erreur est survenue',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setIsLoading(false);
      setUploadProgress(0);
    }
  };

  // Réinitialiser le formulaire
  const resetForm = () => {
    setFormData({
      nomFichier: '',
      typeFichier: '',
      reserveId: '',
      url: '',
      description: ''
    });
    setSelectedFile(null);
    setUploadProgress(0);
    setActiveTab(0);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="2xl" isCentered>
      <ModalOverlay bg="blackAlpha.300" backdropFilter="blur(10px)" />
      <ModalContent>
        <ModalHeader>
          <HStack spacing={3}>
            <Icon as={FiFile} color="blue.500" />
            <VStack align="start" spacing={0}>
              <Text fontSize="lg" fontWeight="bold">
                {document ? 'Modifier le document' : 'Ajouter un nouveau document'}
              </Text>
              <Text fontSize="sm" color="gray.600">
                Upload de fichier ou lien externe
              </Text>
            </VStack>
          </HStack>
        </ModalHeader>
        <ModalCloseButton />
        
        <form onSubmit={handleSubmit}>
          <ModalBody>
            <Tabs index={activeTab} onChange={setActiveTab}>
              <TabList>
                <Tab>
                  <Icon as={FiUpload} mr={2} />
                  Upload de Fichier
                </Tab>
                <Tab>
                  <Icon as={FiLink} mr={2} />
                  Lien Externe
                </Tab>
              </TabList>

              <TabPanels>
                {/* Onglet Upload de Fichier */}
                <TabPanel>
                  <VStack spacing={6}>
                    {/* Sélection de fichier */}
                    <FormControl isRequired>
                      <FormLabel>Fichier à uploader</FormLabel>
                      <Box
                        {...getRootProps()}
                        border="2px dashed"
                        borderColor={isDragActive ? "blue.400" : "gray.300"}
                        borderRadius="lg"
                        p={6}
                        textAlign="center"
                        cursor="pointer"
                        _hover={{ borderColor: "blue.400", bg: "blue.50" }}
                        transition="all 0.2s"
                      >
                        <input {...getInputProps()} />
                        {selectedFile ? (
                          <VStack spacing={3}>
                            <Icon 
                              as={getFileIcon(formData.typeFichier)} 
                              boxSize={8} 
                              color={`${getFileTypeColor(formData.typeFichier)}.500`}
                            />
                            <Text fontWeight="bold">{selectedFile.name}</Text>
                            <HStack spacing={2}>
                              <Badge colorScheme={getFileTypeColor(formData.typeFichier)} variant="subtle">
                                {formData.typeFichier}
                              </Badge>
                              <Text fontSize="sm" color="gray.600">
                                {formatFileSize(selectedFile.size)}
                              </Text>
                            </HStack>
                            <Tooltip label="Supprimer le fichier">
                              <IconButton
                                icon={<Icon as={FiX} />}
                                size="sm"
                                colorScheme="red"
                                variant="ghost"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  removeFile();
                                }}
                              />
                            </Tooltip>
                          </VStack>
                        ) : (
                          <VStack spacing={3}>
                            <Icon as={FiUpload} boxSize={8} color="gray.400" />
                            <Text fontWeight="semibold" color="gray.700">
                              {isDragActive ? 'Déposez le fichier ici' : 'Glissez-déposez un fichier ici'}
                            </Text>
                            <Text fontSize="sm" color="gray.500">
                              ou cliquez pour sélectionner un fichier
                            </Text>
                            <Text fontSize="xs" color="gray.400">
                              Types autorisés: PDF, DOC, XLS, Images, Vidéos, Audio, Archives
                            </Text>
                            <Text fontSize="xs" color="gray.400">
                              Taille max: 100MB
                            </Text>
                          </VStack>
                        )}
                      </Box>
                    </FormControl>

                    {/* Barre de progression */}
                    {uploadProgress > 0 && (
                      <Box w="full">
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

                    {/* Configuration du document */}
                    <VStack spacing={4} w="full">
                      <FormControl isRequired>
                        <FormLabel>Nom du fichier</FormLabel>
                        <Input
                          name="nomFichier"
                          value={formData.nomFichier}
                          onChange={handleChange}
                          placeholder="Nom du document"
                          isDisabled={!!selectedFile}
                        />
                      </FormControl>

                      <HStack spacing={4} w="full">
                        <FormControl isRequired>
                          <FormLabel>Type de fichier</FormLabel>
                          <Select
                            name="typeFichier"
                            value={formData.typeFichier}
                            onChange={handleChange}
                            placeholder="Sélectionner un type"
                            isDisabled={!!selectedFile}
                          >
                            <option value="PDF">PDF</option>
                            <option value="DOC">Document Word</option>
                            <option value="XLS">Feuille de calcul</option>
                            <option value="PPT">Présentation</option>
                            <option value="IMG">Image</option>
                            <option value="VIDEO">Vidéo</option>
                            <option value="AUDIO">Audio</option>
                            <option value="ZIP">Archive</option>
                            <option value="TXT">Texte</option>
                            <option value="AUTRE">Autre</option>
                          </Select>
                        </FormControl>

                        <FormControl isRequired>
                          <FormLabel>Réserve concernée</FormLabel>
                          <Select
                            name="reserveId"
                            value={formData.reserveId}
                            onChange={handleChange}
                            placeholder="Sélectionner une réserve"
                          >
                            {reserves.map((reserve) => (
                              <option key={reserve.id} value={reserve.id}>
                                {reserve.nom} - {reserve.localisation}
                              </option>
                            ))}
                          </Select>
                        </FormControl>
                      </HStack>

                      <FormControl>
                        <FormLabel>Description (optionnelle)</FormLabel>
                        <Textarea
                          name="description"
                          value={formData.description}
                          onChange={handleChange}
                          placeholder="Description du document..."
                          rows={3}
                        />
                      </FormControl>
                    </VStack>

                    {/* Information */}
                    <Alert status="info" borderRadius="md">
                      <AlertIcon />
                      <Box>
                        <AlertTitle>Upload de fichier</AlertTitle>
                        <AlertDescription>
                          Le fichier sera stocké localement sur le serveur et sera accessible via l'interface.
                        </AlertDescription>
                      </Box>
                    </Alert>
                  </VStack>
                </TabPanel>

                {/* Onglet Lien Externe */}
                <TabPanel>
                  <VStack spacing={6}>
                    <FormControl isRequired>
                      <FormLabel>Nom du fichier</FormLabel>
                      <Input
                        name="nomFichier"
                        value={formData.nomFichier}
                        onChange={handleChange}
                        placeholder="Nom du document"
                      />
                    </FormControl>

                    <HStack spacing={4} w="full">
                      <FormControl isRequired>
                        <FormLabel>Type de fichier</FormLabel>
                        <Select
                          name="typeFichier"
                          value={formData.typeFichier}
                          onChange={handleChange}
                          placeholder="Sélectionner un type"
                        >
                          <option value="PDF">PDF</option>
                          <option value="DOC">Document Word</option>
                          <option value="XLS">Feuille de calcul</option>
                          <option value="PPT">Présentation</option>
                          <option value="IMG">Image</option>
                          <option value="VIDEO">Vidéo</option>
                          <option value="AUDIO">Audio</option>
                          <option value="ZIP">Archive</option>
                          <option value="TXT">Texte</option>
                          <option value="AUTRE">Autre</option>
                        </Select>
                      </FormControl>

                      <FormControl isRequired>
                        <FormLabel>Réserve concernée</FormLabel>
                        <Select
                          name="reserveId"
                          value={formData.reserveId}
                          onChange={handleChange}
                          placeholder="Sélectionner une réserve"
                        >
                          {reserves.map((reserve) => (
                            <option key={reserve.id} value={reserve.id}>
                              {reserve.nom} - {reserve.localisation}
                            </option>
                          ))}
                        </Select>
                      </FormControl>
                    </HStack>

                    <FormControl isRequired>
                      <FormLabel>URL du fichier</FormLabel>
                      <Input
                        name="url"
                        value={formData.url}
                        onChange={handleChange}
                        placeholder="https://example.com/document.pdf"
                        type="url"
                      />
                    </FormControl>

                    <FormControl>
                      <FormLabel>Description (optionnelle)</FormLabel>
                      <Textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Description du document..."
                        rows={3}
                      />
                    </FormControl>

                    {/* Information */}
                    <Alert status="warning" borderRadius="md">
                      <AlertIcon />
                      <Box>
                        <AlertTitle>Lien externe</AlertTitle>
                        <AlertDescription>
                          Le document sera référencé via une URL externe. Assurez-vous que le lien est accessible et stable.
                        </AlertDescription>
                      </Box>
                    </Alert>
                  </VStack>
                </TabPanel>
              </TabPanels>
            </Tabs>
          </ModalBody>

          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onClose}>
              Annuler
            </Button>
            <Button
              colorScheme="blue"
              type="submit"
              isLoading={isLoading}
              loadingText="Enregistrement..."
              isDisabled={
                !formData.nomFichier || 
                !formData.typeFichier || 
                !formData.reserveId ||
                (activeTab === 0 && !selectedFile) ||
                (activeTab === 1 && !formData.url)
              }
            >
              {document ? 'Mettre à jour' : 'Ajouter'}
            </Button>
          </ModalFooter>
        </form>
      </ModalContent>
    </Modal>
  );
};

export default ImprovedDocumentForm;
