// src/components/document/UploadDemo.jsx
import {
    Box,
    Button,
    Card,
    CardBody,
    CardHeader,
    Heading,
    HStack,
    Icon,
    Text,
    VStack
} from '@chakra-ui/react';
import React, { useState } from 'react';
import { FiFile, FiLink, FiUpload } from 'react-icons/fi';

import ImprovedDocumentForm from './ImprovedDocumentForm';

const UploadDemo = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <Box>
      <VStack spacing={6} align="stretch">
        {/* En-tête */}
        <Card>
          <CardHeader bg="blue.50" borderBottom="1px" borderColor="blue.200">
            <VStack align="start" spacing={2}>
              <Heading size="lg" color="blue.800">
                📁 Démonstration - Upload de Documents
              </Heading>
              <Text color="blue.600" fontSize="sm">
                Testez le nouveau système d'upload avec drag & drop
              </Text>
            </VStack>
          </CardHeader>
        </Card>

        {/* Fonctionnalités */}
        <Card>
          <CardHeader>
            <Heading size="md" color="gray.700">
              🚀 Nouvelles Fonctionnalités
            </Heading>
          </CardHeader>
          <CardBody>
            <VStack spacing={4} align="stretch">
              <HStack spacing={4} align="start">
                <Icon as={FiUpload} color="green.500" boxSize={6} mt={1} />
                <VStack align="start" spacing={1}>
                  <Text fontWeight="semibold" color="gray.800">
                    Upload de Fichiers
                  </Text>
                  <Text fontSize="sm" color="gray.600">
                    Glissez-déposez vos fichiers ou cliquez pour sélectionner. 
                    Validation automatique des types et tailles.
                  </Text>
                </VStack>
              </HStack>

              <HStack spacing={4} align="start">
                <Icon as={FiFile} color="blue.500" boxSize={6} mt={1} />
                <VStack align="start" spacing={1}>
                  <Text fontWeight="semibold" color="gray.800">
                    Pré-remplissage Intelligent
                  </Text>
                  <Text fontSize="sm" color="gray.600">
                    Le nom et le type de fichier sont automatiquement détectés 
                    et pré-remplis dans le formulaire.
                  </Text>
                </VStack>
              </HStack>

              <HStack spacing={4} align="start">
                <Icon as={FiLink} color="orange.500" boxSize={6} mt={1} />
                <VStack align="start" spacing={1}>
                  <Text fontWeight="semibold" color="gray.800">
                    Liens Externes
                  </Text>
                  <Text fontSize="sm" color="gray.600">
                    Conservez la possibilité de référencer des documents 
                    externes via des URLs.
                  </Text>
                </VStack>
              </HStack>
            </VStack>
          </CardBody>
        </Card>

        {/* Types supportés */}
        <Card>
          <CardHeader>
            <Heading size="md" color="gray.700">
              📋 Types de Fichiers Supportés
            </Heading>
          </CardHeader>
          <CardBody>
            <VStack spacing={3} align="stretch">
              <HStack wrap="wrap" spacing={2}>
                {['PDF', 'Word', 'Excel', 'PowerPoint', 'Images', 'Vidéos', 'Audio', 'Archives', 'Texte'].map((type) => (
                  <Box
                    key={type}
                    bg="blue.100"
                    color="blue.800"
                    px={3}
                    py={1}
                    borderRadius="md"
                    fontSize="sm"
                    fontWeight="medium"
                  >
                    {type}
                  </Box>
                ))}
              </HStack>
              <Text fontSize="sm" color="gray.600">
                Taille maximale : 100 MB par fichier
              </Text>
            </VStack>
          </CardBody>
        </Card>

        {/* Bouton de test */}
        <Card>
          <CardBody textAlign="center" py={8}>
            <VStack spacing={4}>
              <Text fontSize="lg" color="gray.700">
                Testez le nouveau système d'upload
              </Text>
              <Button
                leftIcon={<Icon as={FiUpload} />}
                colorScheme="blue"
                size="lg"
                onClick={() => setIsFormOpen(true)}
              >
                Ouvrir le Formulaire d'Upload
              </Button>
              <Text fontSize="sm" color="gray.500">
                Cliquez pour ouvrir le formulaire avec drag & drop
              </Text>
            </VStack>
          </CardBody>
        </Card>
      </VStack>

      {/* Modal de formulaire */}
      <ImprovedDocumentForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSuccess={() => {
          setIsFormOpen(false);
          // Optionnel: afficher un message de succès
        }}
      />
    </Box>
  );
};

export default UploadDemo;

