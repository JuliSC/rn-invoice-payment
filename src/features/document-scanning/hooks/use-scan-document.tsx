import { useCallback } from 'react';
import DocumentScanner from 'react-native-document-scanner-plugin';

interface Options {
  onDocumentScanned: (uri: string) => void;
}

export const useDocumentScanner = ({ onDocumentScanned }: Options) => {
  const openScanner = useCallback(async () => {
    try {
      const { scannedImages } = await DocumentScanner.scanDocument({
        maxNumDocuments: 1,
      });

      if (!scannedImages) return;

      if (scannedImages.length > 0) {
        onDocumentScanned(scannedImages[0]);
      }
    } catch (err) {
      console.log(err);
    }
  }, [onDocumentScanned]);

  return {
    openScanner,
  };
};
