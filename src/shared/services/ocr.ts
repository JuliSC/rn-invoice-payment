import {
  Block,
  recognizeText,
} from '@infinitered/react-native-mlkit-text-recognition';
import { OcrBlock } from '../types/ocr';

function mapBlocks(blocks: Block[]): OcrBlock[] {
  return blocks.map((block) => ({
    text: block.text,
    rect: {
      left: block.frame.left,
      top: block.frame.top,
      right: block.frame.right,
      bottom: block.frame.bottom,
    },
    lines: block.lines.map((line) => ({
      text: line.text,
      rect: {
        left: line.frame.left,
        top: line.frame.top,
        right: line.frame.right,
        bottom: line.frame.bottom,
      },
    })),
  }));
}

export async function recognizeOcr(uri: string): Promise<OcrBlock[]> {
  const textObj = await recognizeText(uri);

  return mapBlocks(textObj.blocks);
}
