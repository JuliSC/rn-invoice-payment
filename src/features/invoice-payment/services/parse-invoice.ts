import { recognizeOcr } from '@/shared/services/ocr';
import { OcrBlock } from '@/shared/types/ocr';

export type ParsedInvoice = {
  receiverName?: string;
  amount?: number;
  dueDate?: string;
};

const RECEIVER_LABELS = [
  'account name',
  'beneficiary',
  'payee',
  'recipient',
] as const;

const TOTAL_LABELS = ['grand total', 'total', 'amount due'] as const;

const DUE_DATE_LABELS = ['due date', 'payment due', 'due'] as const;

function parseReceiverName(blocks: OcrBlock[]): string | undefined {
  for (const block of blocks) {
    for (const line of block.lines) {
      const text = line.text;

      const label = RECEIVER_LABELS.find((label) =>
        text.toLowerCase().startsWith(label),
      );

      if (!label) {
        continue;
      }

      return text.slice(label.length + 1).trim();
    }
  }
}

function findNearestValueOnSameRow(blocks: OcrBlock[], label: OcrBlock) {
  return blocks
    .filter((block) => {
      const sameRow = Math.abs(block.rect.top - label.rect.top) < 50;

      const rightSide = block.rect.left > label.rect.right;

      return sameRow && rightSide;
    })
    .sort((a, b) => a.rect.left - b.rect.left)[0];
}

function parseCurrency(text: string): number | undefined {
  const normalized = text
    .replace(/O/g, '0')
    .replace(/I/g, '1')
    .replace(/l/g, '1')
    .replace(/,/g, '');

  const match = normalized.match(/(\d+(?:\.\d{1,2})?)/);

  if (!match) {
    return;
  }

  return Math.round(Number(match[1]) * 100);
}

function parseAmount(blocks: OcrBlock[]) {
  const totalLabel = blocks.find((block) =>
    TOTAL_LABELS.some((label) => block.text.toLowerCase().includes(label)),
  );

  if (!totalLabel) {
    return;
  }

  const amountBlock = findNearestValueOnSameRow(blocks, totalLabel);

  if (!amountBlock) {
    return;
  }

  return parseCurrency(amountBlock.text);
}

function parseDate(text: string): Date | undefined {
  const normalized = text.replace(/O/g, '0');

  const match = normalized.match(/(\d{1,2})[/-](\d{1,2})[/-](\d{4})/);

  if (!match) {
    return;
  }

  const [, day, month, year] = match;

  return new Date(Number(year), Number(month) - 1, Number(day));
}

function parseDueDate(blocks: OcrBlock[]): string | undefined {
  for (const block of blocks) {
    for (const line of block.lines) {
      const text = line.text;

      for (const label of DUE_DATE_LABELS) {
        const regex = new RegExp(`^${label}\\s*:\\s*(.+)$`, 'i');
        const match = text.match(regex);

        if (!match) {
          continue;
        }

        const date = parseDate(match[1]);

        if (date) {
          return date.toISOString();
        }
      }
    }
  }
}

export async function parseInvoice(uri: string): Promise<ParsedInvoice> {
  const blocks = await recognizeOcr(uri);

  return {
    receiverName: parseReceiverName(blocks),
    amount: parseAmount(blocks),
    dueDate: parseDueDate(blocks),
  };
}
