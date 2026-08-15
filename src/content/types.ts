export type ContentMeta = {
  title: string;
  subtitle: string;
  date: string;
  historicalNote: string;
};

export type ContentSection = {
  id: string;
  heading: string;
  bodyHtml: string;
};

export type HeadlineStat = {
  label: string;
  value: string;
  note?: string;
};
