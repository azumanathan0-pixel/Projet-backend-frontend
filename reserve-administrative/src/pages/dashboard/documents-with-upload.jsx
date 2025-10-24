// src/pages/dashboard/documents-with-upload.jsx
import {
    Alert,
    AlertIcon,
    Badge,
    Box,
    Button,
    Card,
    CardBody,
    CardHeader,
    Flex,
    Heading,
    HStack,
    IconButton,
    Input,
    InputGroup,
    InputLeftElement,
    Modal,
    ModalBody,
    ModalCloseButton,
    ModalContent,
    ModalFooter,
    ModalHeader,
    ModalOverlay,
    Select,
    Spinner,
    Table,
    Tbody,
    Td,
    Text,
    Th,
    Thead,
    Tr,
    useDisclosure,
    useToast,
    VStack
} from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import {
    FiDownload,
    FiEdit,
    FiPlus,
    FiSearch,
    FiTrash2
} from 'react-icons/fi';

import ImprovedDocumentForm from '../../components/document/ImprovedDocumentForm';
import { useAuth } from '../../context/AuthContext';
import { documentService } from '../../services/apiService';

const DocumentsWithUpload = () => {
  const [documents, setDocuments] = useState([]);
  const [filteredDocuments, setFilteredDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterReserve, setFilterReserve] = useState('');
  const [selectedDocument, setSelectedDocument] = useState(null);

  const { isOpen: isFormOpen, onOpen: onFormOpen, onClose: onFormClose } = useDisclosure();
  const { isOpen: isDeleteOpen, onOpen: onDeleteOpen, onClose: onDeleteClose } = useDisclosure();
  const { isAdmin } = useAuth();
  const toast = useToast();

  const fetchDocuments = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await documentService.getAll();
      setDocuments(data);
      setFilteredDocuments(data);
    } catch (err) {
      console.error('Erreur lors du chargement des documents:', err);
      setError('Erreur lors du chargement des documents');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  useEffect(() => {
    const filtered = documents.filter(document =>
      document.nomFichier?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      document.typeFichier?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      document.reserve?.nom?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (filterType) {
      const typeFiltered = filtered.filter(doc => doc.typeFichier === filterType);
      setFilteredDocuments(typeFiltered);
    } else {
      setFilteredDocuments(filtered);
    }

    if (filterReserve) {
      const reserveFiltered = filtered.filter(doc => doc.reserve?.id === filterReserve);
      setFilteredDocuments(reserveFiltered);
    } else {
      setFilteredDocuments(filtered);
    }
  }, [searchTerm, filterType, filterReserve, documents]);

  const handleEdit = (document) => {
    setSelectedDocument(document);
    onFormOpen();
  };

  const handleDelete = async () => {
    if (!selectedDocument) return;

    try {
      await documentService.delete(selectedDocument.id);
      toast({
        title: 'Document supprimé',
        description: 'Le document a été supprimé avec succès',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      fetchDocuments();
      onDeleteClose();
    } catch (error) {
      toast({
        title: 'Erreur',
        description: 'Erreur lors de la suppression',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    }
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

  const getTypeBadge = (typeFichier) => {
    const typeConfig = {
      PDF: { color: 'red', text: 'PDF' },
      DOC: { color: 'blue', text: 'Word' },
      XLS: { color: 'green', text: 'Excel' },
      PPT: { color: 'orange', text: 'PowerPoint' },
      IMG: { color: 'purple', text: 'Image' },
      VIDEO: { color: 'pink', text: 'Vidéo' },
      AUDIO: { color: 'teal', text: 'Audio' },
      ZIP: { color: 'gray', text: 'Archive' },
      TXT: { color: 'cyan', text: 'Texte' },
      AUTRE: { color: 'gray', text: 'Autre' },
    };
    const config = typeConfig[typeFichier] || { color: 'gray', text: typeFichier };
    return <Badge colorScheme={config.color}>{config.text}</Badge>;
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

  if (isLoading) {
    return (
      <VStack spacing={4} py={10}>
        <Spinner size="xl" color="blue.500" />
        <Text color="gray.600">Chargement des documents...</Text>
      </VStack>
    );
  }

  if (error) {
    return (
      <Alert status="error">
        <AlertIcon />
        {error}
      </Alert>
    );
  }

  return (
    <Box>
      <VStack spacing={6} align="stretch">
        {/* En-tête */}
        <Card>
          <CardHeader bg="blue.50" borderBottom="1px" borderColor="blue.200">
            <Flex justify="space-between" align="center">
              <VStack align="start" spacing={1}>
                <Heading size="lg" color="blue.800">
                  📁 Gestion des Documents
                </Heading>
                <Text color="blue.600" fontSize="sm">
                  Upload de fichiers et gestion des documents avec drag & drop
                </Text>
              </VStack>
              <HStack spacing={3}>
                <Button
                  leftIcon={<IconButton as={FiPlus} />}
                  colorScheme="blue"
                  onClick={() => {
                    setSelectedDocument(null);
                    onFormOpen();
                  }}
                >
                  Ajouter un document
                </Button>
              </HStack>
            </Flex>
          </CardHeader>
        </Card>

        {/* Filtres */}
        <Card>
          <CardBody>
            <HStack spacing={4}>
              <InputGroup flex={2}>
                <InputLeftElement>
                  <IconButton as={FiSearch} color="gray.400" />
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
                <option value="DOC">Word</option>
                <option value="XLS">Excel</option>
                <option value="PPT">PowerPoint</option>
                <option value="IMG">Image</option>
                <option value="VIDEO">Vidéo</option>
                <option value="AUDIO">Audio</option>
                <option value="ZIP">Archive</option>
                <option value="TXT">Texte</option>
                <option value="AUTRE">Autre</option>
              </Select>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm('');
                  setFilterType('');
                  setFilterReserve('');
                }}
              >
                Effacer
              </Button>
            </HStack>
          </CardBody>
        </Card>

        {/* Tableau des documents */}
        <Card>
          <CardHeader>
            <Text fontWeight="semibold">
              Documents ({filteredDocuments.length})
            </Text>
          </CardHeader>
          <CardBody p={0}>
            <Box overflowX="auto">
              <Table variant="simple" size="md">
                <Thead bg="gray.50">
                  <Tr>
                    <Th>Nom du fichier</Th>
                    <Th>Type</Th>
                    <Th>Stockage</Th>
                    <Th>Réserve</Th>
                    <Th>Date de création</Th>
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
                        {getTypeBadge(document.typeFichier)}
                      </Td>
                      <Td>
                        {getStorageTypeBadge(document)}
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
                          <IconButton
                            icon={<IconButton as={FiDownload} />}
                            size="sm"
                            variant="ghost"
                            colorScheme="green"
                            aria-label="Télécharger"
                            onClick={() => handleDownload(document)}
                          />
                          <IconButton
                            icon={<IconButton as={FiEdit} />}
                            size="sm"
                            variant="ghost"
                            colorScheme="blue"
                            aria-label="Modifier"
                            onClick={() => handleEdit(document)}
                          />
                          <IconButton
                            icon={<IconButton as={FiTrash2} />}
                            size="sm"
                            variant="ghost"
                            colorScheme="red"
                            aria-label="Supprimer"
                            onClick={() => {
                              setSelectedDocument(document);
                              onDeleteOpen();
                            }}
                          />
                        </HStack>
                      </Td>
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            </Box>
          </CardBody>
        </Card>

        {/* Message si aucun document */}
        {filteredDocuments.length === 0 && (
          <Card>
            <CardBody textAlign="center" py={10}>
              <Text color="gray.500" fontSize="lg">
                {documents.length === 0 
                  ? 'Aucun document trouvé. Cliquez sur "Ajouter un document" pour commencer.'
                  : 'Aucun document ne correspond à vos critères de recherche.'
                }
              </Text>
            </CardBody>
          </Card>
        )}
      </VStack>

      {/* Modal de formulaire amélioré */}
      <ImprovedDocumentForm
        isOpen={isFormOpen}
        onClose={onFormClose}
        document={selectedDocument}
        onSuccess={fetchDocuments}
      />

      {/* Modal de confirmation de suppression */}
      <Modal isOpen={isDeleteOpen} onClose={onDeleteClose} isCentered>
        <ModalOverlay bg="blackAlpha.300" backdropFilter="blur(10px)" />
        <ModalContent>
          <ModalHeader>Confirmer la suppression</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Text>
              Êtes-vous sûr de vouloir supprimer le document "{selectedDocument?.nomFichier}" ?
              Cette action est irréversible.
            </Text>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onDeleteClose}>
              Annuler
            </Button>
            <Button colorScheme="red" onClick={handleDelete}>
              Supprimer
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default DocumentsWithUpload;

