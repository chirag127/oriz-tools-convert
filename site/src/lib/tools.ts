/** Registry of every convert tool. Pages, sidebar, hub and related links read from here. */

export const BASE = '/tools/convert/';

export type ToolId = 'data' | 'units' | 'number-base' | 'time-zone' | 'spreadsheet' | 'markdown-html';

export interface Step {
  title: string;
  text: string;
}
export interface Faq {
  question: string;
  answer: string;
}
export interface ToolMeta {
  id: ToolId;
  name: string;
  tagline: string;
  title: string;
  description: string;
  steps: Step[];
  faqs: Faq[];
  related: ToolId[];
}

export const TOOLS: ToolMeta[] = [
  {
    id: 'data',
    name: 'CSV, JSON, YAML and XML converter',
    tagline: 'Convert structured data between CSV, JSON, YAML and XML in any direction.',
    title: 'CSV, JSON, YAML and XML converter - free, in your browser | Oriz',
    description:
      'Convert between CSV, JSON, YAML and XML online. Paste text or drop a file. Runs in your browser, nothing is uploaded.',
    steps: [
      { title: 'Choose formats', text: 'Pick the source format and the target format. Use Swap to reverse them.' },
      { title: 'Add your data', text: 'Paste text into the source box or drop a file on it.' },
      { title: 'Convert and save', text: 'Press Convert, then copy the result or download it as a file.' },
    ],
    faqs: [
      {
        question: 'Is my data uploaded?',
        answer: 'No. The conversion runs in your browser. Your data never leaves your device.',
      },
      {
        question: 'Why does CSV need an array?',
        answer: 'CSV is a table. A JSON array of objects maps to rows. A single object becomes one row.',
      },
      {
        question: 'How are XML attributes handled?',
        answer: 'Attributes are kept with an "@_" prefix on the key, so they survive a round trip.',
      },
      {
        question: 'Is there a size limit?',
        answer: 'There is no fixed limit. Very large files depend on your device memory.',
      },
    ],
    related: ['spreadsheet', 'markdown-html', 'number-base'],
  },
  {
    id: 'units',
    name: 'Unit converter',
    tagline: 'Length, mass, area, volume, speed, time, temperature, data, pressure and energy.',
    title: 'Unit converter - length, mass, area, volume, temperature | Oriz',
    description:
      'Free unit converter for length, mass, area, volume, speed, time, temperature, data, pressure and energy. Includes bigha, tola, acre and quintal.',
    steps: [
      {
        title: 'Pick a category',
        text: 'Choose length, mass, area, volume, speed, time, temperature, data, pressure or energy.',
      },
      { title: 'Enter a value', text: 'Type a number and choose the From and To units.' },
      {
        title: 'Read the result',
        text: 'See the answer and the value in every other unit of that category. Click a tile to copy it.',
      },
    ],
    faqs: [
      { question: 'Does it include Indian units?', answer: 'Yes. Bigha, cent, tola and quintal are included.' },
      {
        question: 'How is temperature converted?',
        answer: 'Temperature uses offsets, not just a factor, so Celsius, Fahrenheit and Kelvin are exact.',
      },
      {
        question: 'KB or KiB?',
        answer: 'KB, MB and GB use 1000. KiB, MiB and GiB use 1024. Both are listed so you can choose.',
      },
      { question: 'Does it work offline?', answer: 'Yes. All math runs in your browser after the page loads.' },
    ],
    related: ['number-base', 'time-zone', 'data'],
  },
  {
    id: 'number-base',
    name: 'Number base converter',
    tagline: 'Convert between binary, octal, decimal, hex and base 36.',
    title: 'Number base converter - binary, octal, decimal, hex | Oriz',
    description:
      'Convert numbers between binary, octal, decimal, hexadecimal and base 36. Handles very large numbers. Runs in your browser.',
    steps: [
      { title: 'Type a number', text: 'Enter a number. Prefixes such as 0x, 0b and 0o are accepted.' },
      { title: 'Choose the input base', text: 'Pick binary, octal, decimal, hex or base 36.' },
      { title: 'Copy a result', text: 'See binary, octal, decimal, hex and base 36 at once. Click a tile to copy it.' },
    ],
    faqs: [
      {
        question: 'How large can the number be?',
        answer: 'Very large. The tool uses BigInt, so there is no 53-bit limit.',
      },
      {
        question: 'Are negative numbers supported?',
        answer: "Yes. Put a minus sign in front. Two's complement is not applied.",
      },
      { question: 'Are fractions supported?', answer: 'No. Only whole numbers are converted.' },
    ],
    related: ['units', 'data', 'time-zone'],
  },
  {
    id: 'time-zone',
    name: 'Time zone converter',
    tagline: 'Convert a date and time from one time zone to others, with daylight saving handled.',
    title: 'Time zone converter - world time and daylight saving | Oriz',
    description:
      'Convert a date and time between time zones. Handles daylight saving time. Uses your browser time zone data, nothing is uploaded.',
    steps: [
      { title: 'Set the source', text: 'Choose a date, a time and the source time zone.' },
      { title: 'Pick target zones', text: 'Choose a target zone, and add more zones if you need them.' },
      { title: 'Read the times', text: 'See the converted time, the day, and the UTC offset for each zone.' },
    ],
    faqs: [
      {
        question: 'Where does the zone data come from?',
        answer: 'From your browser (the IANA time zone database through Intl). No network call is made.',
      },
      {
        question: 'What about daylight saving?',
        answer:
          'It is applied for the date you choose. A time that does not exist on a spring-forward day moves forward by the gap.',
      },
      { question: 'Can I use my current time?', answer: 'Yes. Press "Now" to fill in the current date and time.' },
    ],
    related: ['units', 'number-base', 'data'],
  },
  {
    id: 'spreadsheet',
    name: 'Excel and CSV viewer',
    tagline: 'Open an XLSX or CSV file, view it as a table, and export it as CSV or JSON.',
    title: 'Excel and CSV viewer - open XLSX and CSV online | Oriz',
    description:
      'View Excel (XLSX) and CSV files in your browser as a table. Switch sheets, then export as CSV or JSON. Files are not uploaded.',
    steps: [
      { title: 'Open a file', text: 'Choose or drop an XLSX or CSV file.' },
      { title: 'Browse the table', text: 'Switch between sheets. The first 500 rows are shown.' },
      { title: 'Export', text: 'Download the sheet as CSV or JSON, or copy it.' },
    ],
    faqs: [
      { question: 'Is the file uploaded?', answer: 'No. The file is read in your browser and stays on your device.' },
      { question: 'Does it support the old XLS format?', answer: 'No. Save the file as XLSX or CSV first.' },
      {
        question: 'Why only 500 rows?',
        answer: 'The preview is limited to keep the page fast. Exports contain every row.',
      },
    ],
    related: ['data', 'markdown-html', 'units'],
  },
  {
    id: 'markdown-html',
    name: 'Markdown and HTML converter',
    tagline: 'Convert Markdown to HTML or HTML to Markdown, with a safe live preview.',
    title: 'Markdown to HTML and HTML to Markdown converter | Oriz',
    description:
      'Convert Markdown to HTML or HTML to Markdown online. Live preview in a sandbox. Runs in your browser, nothing is uploaded.',
    steps: [
      { title: 'Choose a direction', text: 'Pick Markdown to HTML or HTML to Markdown.' },
      { title: 'Add your text', text: 'Paste text into the source box.' },
      { title: 'Copy the result', text: 'See the converted text and a preview. Copy it or download it.' },
    ],
    faqs: [
      {
        question: 'Is the preview safe?',
        answer: 'The preview runs in a sandboxed frame with scripts off, so pasted HTML cannot run code.',
      },
      { question: 'Which Markdown flavor?', answer: 'GitHub Flavored Markdown, including tables and task lists.' },
      {
        question: 'Is the output sanitized?',
        answer: 'The HTML text is not sanitized. Sanitize it before you put it on a live website.',
      },
    ],
    related: ['data', 'spreadsheet', 'units'],
  },
];

export function getTool(id: ToolId): ToolMeta {
  const t = TOOLS.find(x => x.id === id);
  if (!t) throw new Error(`unknown tool ${id}`);
  return t;
}

export function toolHref(id: ToolId): string {
  return `${BASE}${id}/`;
}
