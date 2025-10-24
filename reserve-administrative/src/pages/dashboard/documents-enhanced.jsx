// src/pages/dashboard/documents-enhanced.jsx
import {
    Badge,
    Box,
    Button,
    Card,
    CardBody,
    CardHeader,
    Flex,
    HStack,
    Icon,
    Tab,
    TabList,
    TabPanel,
    TabPanels,
    Tabs,
    Text,
    useDisclosure,
    VStack
} from '@chakra-ui/react';
import React, { useState } from 'react';
import { FiFile, FiRefreshCw, FiSettings, FiUpload } from 'react-icons/fi';
import DocumentForm from '../../components/document/DocumentForm';
import DocumentList from '../../components/document/DocumentList';
import EnhancedDocumentManager from '../../components/document/EnhancedDocumentManager';
import { useAuth } from '../../context/AuthContext';

const DocumentsEnhanced = () => {
  const [activeTab, setActiveTab] = useState(0);
  const { isAdmin } = useAuth();
  const { isOpen: isFormOpen, onOpen: onFormOpen, onClose: onFormClose } = useDisclosure();

  const handleSuccess = () => {
    // Rafraîchir les données si nécessaire
    window.location.reload();
  };

  return (
    <Box p={6}>
      <VStack spacing={6} align="stretch">
        {/* Header */}
        <Card>
          <CardHeader bg="gradient-to-r" bgGradient="linear(to-r, blue.500, teal.500)" color="white">
            <Flex justify="space-between" align="center">
              <VStack align="start" spacing={1}>
                <Text fontSize="2xl" fontWeight="bold">
                  📁 Gestion des Documents
                </Text>
                <Text fontSize="sm" opacity={0.9}>
                  Système avancé de gestion de fichiers avec upload multiple et drag & drop
                </Text>
              </VStack>
              <HStack spacing={3}>
                <Badge colorScheme="whiteAlpha" variant="subtle" px={3} py={1}>
                  Version Professionnelle
                </Badge>
                <Button
                  leftIcon={<Icon as={FiRefreshCw} />}
                  variant="outline"
                  colorScheme="whiteAlpha"
                  onClick={() => window.location.reload()}
                >
                  Actualiser
                </Button>
              </HStack>
            </Flex>
          </CardHeader>
        </Card>

        {/* Navigation par onglets */}
        <Card>
          <CardBody p={0}>
            <Tabs index={activeTab} onChange={setActiveTab} variant="enclosed" colorScheme="blue">
              <TabList bg="gray.50" borderBottom="1px" borderColor="gray.200">
                <Tab>
                  <HStack spacing={2}>
                    <Icon as={FiFile} />
                    <Text>Vue Classique</Text>
                  </HStack>
                </Tab>
                <Tab>
                  <HStack spacing={2}>
                    <Icon as={FiUpload} />
                    <Text>Upload Avancé</Text>
                    <Badge colorScheme="green" variant="subtle" size="sm">
                      Nouveau
                    </Badge>
                  </HStack>
                </Tab>
                {isAdmin && (
                  <Tab>
                    <HStack spacing={2}>
                      <Icon as={FiSettings} />
                      <Text>Administration</Text>
                    </HStack>
                  </Tab>
                )}
              </TabList>

              <TabPanels>
                {/* Onglet Vue Classique */}
                <TabPanel p={0}>
                  <DocumentList />
                </TabPanel>

                {/* Onglet Upload Avancé */}
                <TabPanel p={0}>
                  <EnhancedDocumentManager />
                </TabPanel>

                {/* Onglet Administration */}
                {isAdmin && (
                  <TabPanel>
                    <VStack spacing={6} align="stretch">
                      <Card>
                        <CardHeader>
                          <Text fontSize="lg" fontWeight="semibold">
                            Administration des Documents
                          </Text>
                        </CardHeader>
                        <CardBody>
                          <VStack spacing={4}>
                            <Button
                              leftIcon={<Icon as={FiFile} />}
                              colorScheme="blue"
                              onClick={onFormOpen}
                              size="lg"
                            >
                              Créer un Document
                            </Button>
                            <Text fontSize="sm" color="gray.600" textAlign="center">
                              Fonctionnalités d'administration pour les utilisateurs privilégiés
                            </Text>
                          </VStack>
                        </CardBody>
                      </Card>
                    </VStack>
                  </TabPanel>
                )}
              </TabPanels>
            </Tabs>
          </CardBody>
        </Card>
      </VStack>

      {/* Modal de création de document */}
      <DocumentForm
        isOpen={isFormOpen}
        onClose={onFormClose}
        onSuccess={handleSuccess}
      />
    </Box>
  );
};

export default DocumentsEnhanced;

