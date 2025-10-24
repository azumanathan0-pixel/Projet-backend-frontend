// src/components/document/EnhancedDocumentManager.jsx
import {
    Badge,
    Box,
    Button,
    Card,
    CardBody,
    CardHeader,
    Flex,
    Grid,
    Heading,
    HStack,
    Icon,
    IconButton,
    Input,
    InputGroup,
    InputLeftElement,
    Modal,
    ModalBody,
    ModalCloseButton,
    ModalContent,
    ModalHeader,
    ModalOverlay,
    Select,
    Spinner,
    Stat,
    StatLabel,
    StatNumber,
    Table,
    Tbody,
    Td,
    Text,
    Th,
    Thead,
    Tooltip,
    Tr,
    useDisclosure,
    useToast,
    VStack,
    Wrap,
    WrapItem
} from '@chakra-ui/react';
import React, { useEffect, useState } from 'react';
import {
    FiDownload,
    FiEdit,
    FiEye,
    FiFile,
    FiPlus,
    FiRefreshCw,
    FiSearch,
    FiTrash2,
    FiUpload
} from 'react-icons/fi';
import { documentService } from '../../services/apiService';
import AdvancedUploadModal from './AdvancedUploadModal';
import QuickUpload from './QuickUpload';

const EnhancedDocumentManager = () => {
  const [documents, setDocuments] = useState([]);
  const [filteredDocuments, setFilteredDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterReserve, setFilterReserve] = useState('');
  const [reserves, setReserves] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  
  const { isOpen: isAdvancedUploadOpen, onOpen: onAdvancedUploadOpen, onClose: onAdvancedUploadClose } = useDisclosure();
  const { isOpen: isQuickUploadOpen, onOpen: onQuickUploadOpen, onClose: onQuickUploadClose } = useDisclosure();
  const { isOpen: isViewOpen, onOpen: onViewOpen, onClose: onViewClose } = useDisclosure();
  
  const toast = useToast();

  // Charger les documents et réserves
  useEffect(() => {
    fetchDocuments();
    fetchReserves();
  }, []);

  // Filtrer les documents
  useEffect(() => {
    let filtered = documents;

    if (searchTerm) {
      filtered = filtered.filter(doc =>
        doc.nomFichier?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.typeFichier?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.reserve?.nom?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterType) {
      filtered = filtered.filter(doc => doc.typeFichier === filterType);
    }

    if (filterReserve) {
      filtered = filtered.filter(doc => doc.reserve?.id === filterReserve);
    }

    setFilteredDocuments(filtered);
  }, [documents, searchTerm, filterType, filterReserve]);

  const fetchDocuments = async () => {
    try {
      setIsLoading(true);
      const data = await documentService.getAll();
      setDocuments(data);
    } catch (error) {
      console.error('Erreur lors du chargement des documents:', error);
      toast({
        title: 'Erreur',
        description: 'Impossible de charger les documents',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fetchReserves = async () => {
    try {
      const data = await documentService.getAll(); // Remplacer par reserveService si disponible
      // setReserves(data);
    } catch (error) {
      console.error('Erreur lors du chargement des réserves:', error);
    }
  };

  const handleSuccess = () => {
    fetchDocuments();
    onAdvancedUploadClose();
    onQuickUploadClose();
  };

  const handleViewDocument = (document) => {
    setSelectedDocument(document);
    onViewOpen();
  };

  const handleDownload = (document) => {
    if (document.cheminFichier) {
      window.open(`http://localhost:9190/api/documents/${document.id}/download`, '_blank');
    } else if (document.url) {
      window.open(document.url, '_blank');
    } else {
      toast({
        title: 'Erreur',
        description: 'Aucun fichier associé à ce document',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const handleDeleteDocument = async (document) => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer le document "${document.nomFichier}" ?`)) {
      try {
        await documentService.delete(document.id);
        toast({
          title: 'Document supprimé',
          description: 'Le document a été supprimé avec succès',
          status: 'success',
          duration: 3000,
          isClosable: true,
        });
        fetchDocuments();
      } catch (error) {
        console.error('Erreur lors de la suppression:', error);
        toast({
          title: 'Erreur',
          description: 'Impossible de supprimer le document',
          status: 'error',
          duration: 3000,
          isClosable: true,
        });
      }
    }
  };

  const getFileTypeColor = (type) => {
    switch (type?.toLowerCase()) {
      case 'pdf': return 'red';
      case 'doc':
      case 'docx': return 'blue';
      case 'xls':
      case 'xlsx': return 'green';
      case 'jpg':
      case 'jpeg':
      case 'png':
      case 'gif': return 'purple';
      case 'mp4':
      case 'avi':
      case 'mov': return 'orange';
      case 'mp3':
      case 'wav': return 'pink';
      case 'zip':
      case 'rar': return 'teal';
      default: return 'gray';
    }
  };

  const getStorageTypeBadge = (document) => {
    if (document.cheminFichier) {
      return <Badge colorScheme="blue" size="sm">Local</Badge>;
    } else if (document.url) {
      return <Badge colorScheme="green" size="sm">Externe</Badge>;
    } else {
      return <Badge colorScheme="gray" size="sm">Inconnu</Badge>;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return 'N/A';
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Statistiques
  const stats = {
    total: documents.length,
    local: documents.filter(d => d.cheminFichier).length,
    external: documents.filter(d => d.url).length,
    totalSize: documents.reduce((sum, d) => sum + (d.tailleFichier || 0), 0)
  };

  if (isLoading) {
    return (
      <VStack spacing={4} py={10}>
        <Spinner size="xl" color="blue.500" />
        <Text color="gray.600">Chargement des documents...</Text>
      </VStack>
    );
  }

  return (
    <VStack spacing={6} align="stretch">
      {/* Header avec statistiques */}
      <Card>
        <CardHeader bg="blue.50" borderBottom="1px" borderColor="blue.200">
          <Flex justify="space-between" align="center" mb={4}>
            <VStack align="start" spacing={1}>
              <Heading size="lg" color="blue.800">
                📁 Gestion Avancée des Documents
              </Heading>
              <Text color="blue.600" fontSize="sm">
                Système professionnel de gestion de fichiers avec upload multiple
              </Text>
            </VStack>
            <HStack spacing={3}>
              <Button
                leftIcon={<Icon as={FiPlus} />}
                colorScheme="blue"
                variant="outline"
                onClick={onQuickUploadOpen}
              >
                Upload Rapide
              </Button>
              <Button
                leftIcon={<Icon as={FiUpload} />}
                colorScheme="blue"
                onClick={onAdvancedUploadOpen}
              >
                Upload Avancé
              </Button>
            </HStack>
          </Flex>

          {/* Statistiques */}
          <Grid templateColumns={{ base: "1fr", md: "repeat(4, 1fr)" }} gap={4}>
            <Stat textAlign="center" p={3} bg="white" borderRadius="md">
              <StatNumber color="blue.600">{stats.total}</StatNumber>
              <StatLabel>Total Documents</StatLabel>
            </Stat>
            <Stat textAlign="center" p={3} bg="white" borderRadius="md">
              <StatNumber color="green.600">{stats.local}</StatNumber>
              <StatLabel>Stockage Local</StatLabel>
            </Stat>
            <Stat textAlign="center" p={3} bg="white" borderRadius="md">
              <StatNumber color="purple.600">{stats.external}</StatNumber>
              <StatLabel>Liens Externes</StatLabel>
            </Stat>
            <Stat textAlign="center" p={3} bg="white" borderRadius="md">
              <StatNumber color="orange.600">{formatFileSize(stats.totalSize)}</StatNumber>
              <StatLabel>Taille Totale</StatLabel>
            </Stat>
          </Grid>
        </CardHeader>
      </Card>

      {/* Filtres et recherche */}
      <Card>
        <CardBody>
          <VStack spacing={4}>
            <HStack spacing={4} w="full">
              <InputGroup flex={2}>
                <InputLeftElement>
                  <Icon as={FiSearch} color="gray.400" />
                </InputLeftElement>
                <Input
                  placeholder="Rechercher par nom, type ou réserve..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </InputGroup>
              <Select
                flex={1}
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                placeholder="Filtrer par type"
              >
                <option value="PDF">PDF</option>
                <option value="DOC">Document Word</option>
                <option value="XLS">Document Excel</option>
                <option value="IMG">Image</option>
                <option value="VIDEO">Vidéo</option>
                <option value="AUDIO">Audio</option>
                <option value="ZIP">Archive</option>
              </Select>
              <Select
                flex={1}
                value={filterReserve}
                onChange={(e) => setFilterReserve(e.target.value)}
                placeholder="Filtrer par réserve"
              >
                {reserves.map((reserve) => (
                  <option key={reserve.id} value={reserve.id}>
                    {reserve.nom}
                  </option>
                ))}
              </Select>
              <Button
                leftIcon={<Icon as={FiRefreshCw} />}
                variant="outline"
                onClick={fetchDocuments}
              >
                Actualiser
              </Button>
            </HStack>
          </VStack>
        </CardBody>
      </Card>

      {/* Tableau des documents */}
      <Card>
        <CardHeader bg="gray.50" borderBottom="1px" borderColor="gray.200">
          <HStack justify="space-between">
            <HStack>
              <Icon as={FiFile} color="gray.500" />
              <Text fontWeight="semibold" color="gray.700">
                Documents ({filteredDocuments.length})
              </Text>
            </HStack>
            <Wrap spacing={2}>
              <WrapItem>
                <Badge colorScheme="blue" variant="subtle">
                  {filteredDocuments.filter(d => d.cheminFichier).length} Local
                </Badge>
              </WrapItem>
              <WrapItem>
                <Badge colorScheme="green" variant="subtle">
                  {filteredDocuments.filter(d => d.url).length} Externe
                </Badge>
              </WrapItem>
            </Wrap>
          </HStack>
        </CardHeader>
        <CardBody p={0}>
          <Box overflowX="auto">
            <Table variant="simple" size="md">
              <Thead bg="gray.50">
                <Tr>
                  <Th>Nom</Th>
                  <Th>Type</Th>
                  <Th>Stockage</Th>
                  <Th>Taille</Th>
                  <Th>Réserve</Th>
                  <Th>Date</Th>
                  <Th>Actions</Th>
                </Tr>
              </Thead>
              <Tbody>
                {filteredDocuments.map((document) => (
                  <Tr key={document.id} _hover={{ bg: 'gray.50' }}>
                    <Td>
                      <VStack align="start" spacing={1}>
                        <Text fontWeight="semibold" color="gray.800">
                          {document.nomFichier}
                        </Text>
                        {document.description && (
                          <Text fontSize="xs" color="gray.500" noOfLines={1}>
                            {document.description}
                          </Text>
                        )}
                      </VStack>
                    </Td>
                    <Td>
                      <Badge colorScheme={getFileTypeColor(document.typeFichier)} variant="subtle">
                        {document.typeFichier}
                      </Badge>
                    </Td>
                    <Td>
                      {getStorageTypeBadge(document)}
                    </Td>
                    <Td>
                      <Text fontSize="sm" color="gray.600">
                        {formatFileSize(document.tailleFichier)}
                      </Text>
                    </Td>
                    <Td>
                      <Text fontSize="sm" color="gray.600">
                        {document.reserve?.nom || 'N/A'}
                      </Text>
                    </Td>
                    <Td>
                      <Text fontSize="sm" color="gray.600">
                        {formatDate(document.dateCreation)}
                      </Text>
                    </Td>
                    <Td>
                      <HStack spacing={2}>
                        <Tooltip label="Voir les détails">
                          <IconButton
                            icon={<Icon as={FiEye} />}
                            size="sm"
                            variant="ghost"
                            colorScheme="blue"
                            onClick={() => handleViewDocument(document)}
                          />
                        </Tooltip>
                        <Tooltip label="Télécharger">
                          <IconButton
                            icon={<Icon as={FiDownload} />}
                            size="sm"
                            variant="ghost"
                            colorScheme="green"
                            onClick={() => handleDownload(document)}
                          />
                        </Tooltip>
                        <Tooltip label="Modifier">
                          <IconButton
                            icon={<Icon as={FiEdit} />}
                            size="sm"
                            variant="ghost"
                            colorScheme="orange"
                          />
                        </Tooltip>
                        <Tooltip label="Supprimer">
                          <IconButton
                            icon={<Icon as={FiTrash2} />}
                            size="sm"
                            variant="ghost"
                            colorScheme="red"
                            onClick={() => handleDeleteDocument(document)}
                          />
                        </Tooltip>
                      </HStack>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </Box>
        </CardBody>
      </Card>

      {/* Modal d'upload avancé */}
      <AdvancedUploadModal
        isOpen={isAdvancedUploadOpen}
        onClose={onAdvancedUploadClose}
        onSuccess={handleSuccess}
      />

      {/* Modal d'upload rapide */}
      <Modal isOpen={isQuickUploadOpen} onClose={onQuickUploadClose} size="lg">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            <HStack>
              <Icon as={FiUpload} color="blue.500" />
              <Text>Upload Rapide</Text>
            </HStack>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody p={0}>
            <QuickUpload onSuccess={handleSuccess} />
          </ModalBody>
        </ModalContent>
      </Modal>

      {/* Modal de visualisation */}
      <Modal isOpen={isViewOpen} onClose={onViewClose} size="lg">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Détails du document</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            {selectedDocument && (
              <VStack spacing={4} align="stretch">
                <Box>
                  <Text fontWeight="bold" color="gray.700">Nom:</Text>
                  <Text>{selectedDocument.nomFichier}</Text>
                </Box>
                <Box>
                  <Text fontWeight="bold" color="gray.700">Type:</Text>
                  <Badge colorScheme={getFileTypeColor(selectedDocument.typeFichier)}>
                    {selectedDocument.typeFichier}
                  </Badge>
                </Box>
                <Box>
                  <Text fontWeight="bold" color="gray.700">Stockage:</Text>
                  {getStorageTypeBadge(selectedDocument)}
                </Box>
                <Box>
                  <Text fontWeight="bold" color="gray.700">Taille:</Text>
                  <Text>{formatFileSize(selectedDocument.tailleFichier)}</Text>
                </Box>
                <Box>
                  <Text fontWeight="bold" color="gray.700">Réserve:</Text>
                  <Text>{selectedDocument.reserve?.nom || 'N/A'}</Text>
                </Box>
                <Box>
                  <Text fontWeight="bold" color="gray.700">Date de création:</Text>
                  <Text>{formatDate(selectedDocument.dateCreation)}</Text>
                </Box>
                {selectedDocument.description && (
                  <Box>
                    <Text fontWeight="bold" color="gray.700">Description:</Text>
                    <Text>{selectedDocument.description}</Text>
                  </Box>
                )}
              </VStack>
            )}
          </ModalBody>
        </ModalContent>
      </Modal>
    </VStack>
  );
};

export default EnhancedDocumentManager;

