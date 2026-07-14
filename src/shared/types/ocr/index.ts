export type OcrRect = {
  left: number;
  top: number;
  right: number;
  bottom: number;
};

export type OcrLine = {
  text: string;
  rect: OcrRect;
};

export type OcrBlock = {
  text: string;
  rect: OcrRect;
  lines: OcrLine[];
};
