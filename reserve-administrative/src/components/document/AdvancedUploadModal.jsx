// src/components/document/AdvancedUploadModal.jsx
import {
    Button,
    HStack,
    Icon,
    Modal,
    ModalBody,
    ModalCloseButton,
    ModalContent,
    ModalFooter,
    ModalHeader,
    ModalOverlay,
    Text,
    VStack
} from '@chakra-ui/react';
import React from 'react';
import { FiUpload } from 'react-icons/fi';
import AdvancedFileUpload from './AdvancedFileUpload';

const AdvancedUploadModal = ({ isOpen, onClose, onSuccess }) => {
  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      size="6xl" 
      scrollBehavior="inside"
      closeOnOverlayClick={false}
    >
      <ModalOverlay />
      <ModalContent maxH="90vh">
        <ModalHeader bg="blue.50" borderBottom="1px" borderColor="blue.200">
          <HStack spacing={3}>
            <Icon as={FiUpload} color="blue.500" boxSize={6} />
            <VStack align="start" spacing={0}>
              <Text fontSize="xl" fontWeight="bold" color="blue.800">
                Upload Avancé de Documents
              </Text>
              <Text fontSize="sm" color="blue.600">
                Système professionnel de gestion de fichiers avec drag & drop
              </Text>
            </VStack>
          </HStack>
        </ModalHeader>
        <ModalCloseButton />
        
        <ModalBody p={0}>
          <AdvancedFileUpload 
            isOpen={isOpen}
            onClose={onClose}
            onSuccess={onSuccess}
          />
        </ModalBody>

        <ModalFooter bg="gray.50" borderTop="1px" borderColor="gray.200">
          <HStack spacing={3}>
            <Button variant="ghost" onClick={onClose}>
              Fermer
            </Button>
            <Text fontSize="sm" color="gray.500">
              💡 Utilisez les contrôles ci-dessus pour gérer vos fichiers
            </Text>
          </HStack>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default AdvancedUploadModal;
