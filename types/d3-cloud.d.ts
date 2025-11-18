declare module 'd3-cloud' {
  export interface CloudWord {
    text: string;
    value: number;
    size?: number;
    x?: number;
    y?: number;
    rotate?: number;
  }

  export interface CloudLayout<T extends CloudWord = CloudWord> {
    size(size: [number, number]): CloudLayout<T>;
    words(words: T[]): CloudLayout<T>;
    padding(p: number): CloudLayout<T>;
    rotate(fn: () => number): CloudLayout<T>;
    font(f: string): CloudLayout<T>;
    fontSize(fn: (d: T) => number): CloudLayout<T>;
    on(event: 'end', handler: (words: (T & Required<Pick<CloudWord,'size'|'x'|'y'|'rotate'>>)[]) => void): CloudLayout<T>;
    start(): CloudLayout<T>;
    stop(): CloudLayout<T>;
  }

  export default function cloud<T extends CloudWord = CloudWord>(): CloudLayout<T>;
}
