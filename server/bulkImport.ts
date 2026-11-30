import ExcelJS from 'exceljs';
import crypto from 'node:crypto';
import { extractText } from 'unpdf';

export interface ParsedRosterEntry {
  fullName: string;
  grade: number;
}

const ARABIC_TO_LATIN: Record<string, string> = {
  ا: 'a', أ: 'a', إ: 'i', آ: 'a', ى: 'a', ة: 'a',
  ب: 'b', ت: 't', ث: 'th', ج: 'j', ح: 'h', خ: 'kh',
  د: 'd', ذ: 'dh', ر: 'r', ز: 'z', س: 's', ش: 'sh',
  ص: 's', ض: 'd', ط: 't', ظ: 'z', ع: 'a', غ: 'gh',
  ف: 'f', ق: 'q', ك: 'k', ل: 'l', م: 'm', ن: 'n',
  ه: 'h', و: 'w', ي: 'y', ئ: 'y', ؤ: 'w', ء: '',
};

function stripArabicDiacritics(text: string): string {
  return text.replace(/[\u064B-\u065F\u0670\u0640]/g, '');
}

function normalizeArabicDigits(text: string): string {
  return text.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

function fixArabicPdfArtifacts(text: string, hasLigatureSwap: boolean): string {
  let out = text
    .replace(/\u0627\u0623\u0644/g, '\u0627\u0644\u0623')
    .replace(/\u0627\u0625\u0644/g, '\u0627\u0644\u0625')
    .replace(/\u0627\u0622\u0644/g, '\u0627\u0644\u0622')
    .replace(/\u0627\u0627\u0644/g, '\u0627\u0644\u0627');

  if (hasLigatureSwap) {
    out = out
      .replace(/هللا/g, 'الله')
      .replace(/جالل/g, 'جلال')
      .replace(/بالل/g, 'بلال')
      .replace(/عالمة/g, 'علامة')
      .replace(/تاال/g, 'تالا')
      .replace(/(^|\s)الناحسن(?=\s|$)/g, '$1لانا حسن')
      .replace(/(^|\s)النا(?=\s|$)/g, '$1لانا')
      .replace(/(^|\s)الرا(?=\s|$)/g, '$1لارا');
  }

  return out;
}

export function transliterateToUsernameBase(fullName: string, grade: number): string {
  const cleanedArabic = stripArabicDiacritics(fullName).trim().toLowerCase();
  const normalized = cleanedArabic
    .split('')
    .map((ch) => (ARABIC_TO_LATIN[ch] !== undefined ? ARABIC_TO_LATIN[ch] : ch))
    .join('')
    .replace(/[^a-z0-9\s._-]/g, ' ')
    .trim()
    .replace(/\s+/g, '.')
    .replace(/\.{2,}/g, '.')
    .replace(/^[._-]+|[._-]+$/g, '');

  const base = normalized.length >= 2 ? normalized.slice(0, 22) : `student.g${grade}`;
  return `${base}.g${grade}`.slice(0, 28);
}

const PASSWORD_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';

export function generateStudentPassword(length = 8): string {
  let out = '';
  for (let i = 0; i < length; i++) {
    out += PASSWORD_ALPHABET[crypto.randomInt(0, PASSWORD_ALPHABET.length)];
  }
  return out;
}

function sanitizeSpreadsheetCell(value: string): string {
  if (/^[=+\-@\t\r]/.test(value)) {
    return `'${value}`;
  }
  return value;
}

const ARABIC_GRADE_WORDS: Array<[RegExp, number]> = [
  [/الأول|الاول|أول|اول/, 1],
  [/الثاني|ثاني/, 2],
  [/الثالث|ثالث/, 3],
  [/الرابع|رابع/, 4],
  [/الخامس|خامس/, 5],
  [/السادس|سادس/, 6],
  [/السابع|سابع/, 7],
  [/الثامن|ثامن/, 8],
  [/التاسع|تاسع/, 9],
];

function parseGradeToken(raw: unknown, fallbackGrade: number): number {
  if (typeof raw === 'number' && Number.isInteger(raw) && raw >= 1 && raw <= 9) {
    return raw;
  }
  if (typeof raw === 'string') {
    const normalized = normalizeArabicDigits(stripArabicDiacritics(raw));
    for (const [pattern, gradeNum] of ARABIC_GRADE_WORDS) {
      if (pattern.test(normalized)) {
        return gradeNum;
      }
    }
    const match = normalized.match(/\b([1-9])\b/);
    if (match) {
      return Number(match[1]);
    }
    const attached = normalized.match(/(?:grade|gr|g|class|الصف|صف)\s*[:.-]?\s*([1-9])/i);
    if (attached) {
      return Number(attached[1]);
    }
  }
  return fallbackGrade;
}

function detectGradeHeader(line: string): number | null {
  const normalized = normalizeArabicDigits(stripArabicDiacritics(line)).trim();
  const hasGradeKeyword = /(?:الصف|صف|grade|class|section|الشعبة)/i.test(normalized);
  if (!hasGradeKeyword) {
    return null;
  }

  const parsed = parseGradeToken(normalized, -1);
  if (parsed < 1 || parsed > 9) {
    return null;
  }

  const remainder = normalized
    .replace(/(?:الصف|صف|grade|gr|class|section|الشعبة)\s*[:.-]*/gi, '')
    .replace(/الأول|الاول|أول|اول|الثاني|ثاني|الثالث|ثالث|الرابع|رابع|الخامس|خامس|السادس|سادس|السابع|سابع|الثامن|ثامن|التاسع|تاسع/g, '')
    .replace(/\b[1-9]\b/g, '')
    .replace(/[()[\]{}:.\-–—/\s]+/g, '')
    .replace(/^[أبجدهـa-z]$/gi, '')
    .trim();

  return remainder.length <= 2 ? parsed : null;
}

function looksLikeHeaderRow(cellText: string): boolean {
  const normalized = stripArabicDiacritics(cellText).trim().toLowerCase();
  if (
    [
      'name',
      'full name',
      'student',
      'student name',
      'students',
      'child',
      'child name',
      'first name',
      'الاسم',
      'الاسم الثلاثي',
      'اسم الطالب',
      'الطالب',
      'العدد',
      'الرقم',
    ].includes(normalized)
  ) {
    return true;
  }

  return (
    /(?:مؤسسات|التربوية|آدم أكاديمي|لوائح|الاسم الثلاثي|العدد|l\.i\.c)/i.test(normalized) ||
    /^(?:page\s+\d+|lic\s+adam|student\s+roster|student\s+list)/i.test(normalized)
  );
}

function parseInlineGradeFromText(raw: string, fallbackGrade: number): number {
  const normalized = normalizeArabicDigits(stripArabicDiacritics(raw));
  const attached = normalized.match(/(?:grade|gr|g|class|الصف|صف)\s*[:.-]?\s*([1-9])\b/i);
  if (attached) {
    return Number(attached[1]);
  }
  return fallbackGrade;
}

function cleanPersonName(raw: string): string {
  const normalized = normalizeArabicDigits(raw)
    .replace(/^[\d\s).:\-–—]+/, '')
    .replace(/[\d\s).:\-–—]+$/, '')
    .replace(/\b(?:grade|gr|g|class|صف|الصف)\s*[:.-]?\s*[1-9]\b/gi, '')
    .replace(/[|,\t]+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
  return normalized;
}

export async function extractStudentsFromUpload(
  buffer: Buffer,
  fileName: string,
  defaultGrade: number
): Promise<ParsedRosterEntry[]> {
  const ext = fileName.toLowerCase().split('.').pop() || '';
  const entries: ParsedRosterEntry[] = [];

  if (ext === 'xlsx' || ext === 'xls') {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.load(buffer as unknown as ArrayBuffer);
    const worksheet = workbook.worksheets[0];
    if (!worksheet) {
      throw new Error('The uploaded Excel file does not contain any worksheet.');
    }

    let nameCol = 1;
    let gradeCol: number | null = null;
    let startRow = 1;

    let matchedNameCol = false;
    const scanLimit = Math.min(5, worksheet.rowCount);
    for (let r = 1; r <= scanLimit; r++) {
      const candidateRow = worksheet.getRow(r);
      let rowHasHeader = false;
      candidateRow.eachCell((cell, colNumber) => {
        const val = stripArabicDiacritics(String(cell.value ?? '')).trim().toLowerCase();
        if (
          !matchedNameCol &&
          !val.includes('username') &&
          (val.includes('full name') ||
            val.includes('student') ||
            val.includes('child') ||
            val === 'name' ||
            val.includes('الاسم'))
        ) {
          nameCol = colNumber;
          matchedNameCol = true;
          rowHasHeader = true;
        } else if (
          gradeCol === null &&
          (val.includes('grade') || val.includes('class') || val.includes('صف'))
        ) {
          gradeCol = colNumber;
          rowHasHeader = true;
        }
      });
      if (rowHasHeader) {
        startRow = r + 1;
        break;
      }
    }

    for (let r = startRow; r <= worksheet.rowCount; r++) {
      const row = worksheet.getRow(r);
      const rawNameCell = row.getCell(nameCol).text?.trim() || String(row.getCell(nameCol).value ?? '').trim();
      if (!rawNameCell || looksLikeHeaderRow(rawNameCell)) continue;

      const cleaned = cleanPersonName(rawNameCell);
      if (cleaned.length < 2 || /^\d+$/.test(cleaned)) continue;

      const rawGradeVal = gradeCol ? row.getCell(gradeCol).value : rawNameCell;
      const grade = gradeCol
        ? parseGradeToken(
            typeof rawGradeVal === 'object' && rawGradeVal !== null && 'text' in rawGradeVal
              ? String((rawGradeVal as { text?: string }).text ?? '')
              : rawGradeVal,
            defaultGrade
          )
        : parseInlineGradeFromText(rawNameCell, defaultGrade);

      entries.push({ fullName: cleaned.slice(0, 80), grade });
    }
  } else if (ext === 'csv') {
    const text = buffer.toString('utf8');
    const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      const cols = lines[i].split(',').map((c) => c.replace(/^"|"$/g, '').trim());
      const candidate = cols[0] || '';
      if (!candidate || looksLikeHeaderRow(candidate)) continue;
      const cleaned = cleanPersonName(candidate);
      if (cleaned.length < 2 || /^\d+$/.test(cleaned)) continue;
      const grade = cols[1]
        ? parseGradeToken(cols[1], defaultGrade)
        : parseInlineGradeFromText(candidate, defaultGrade);
      entries.push({ fullName: cleaned.slice(0, 80), grade });
    }
  } else if (ext === 'pdf') {
    const result = await extractText(new Uint8Array(buffer), { mergePages: false });
    const pages = Array.isArray(result.text) ? result.text : [String(result.text || '')];
    const joinedSample = pages.join('\n');
    const hasLigatureSwap = /االسم|الثالثي|األسعد/.test(joinedSample);

    let currentGrade = defaultGrade;

    for (const pageText of pages) {
      const fixedPage = fixArabicPdfArtifacts(pageText, hasLigatureSwap);
      const lines = fixedPage
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);

      for (const line of lines) {
        const headerGrade = detectGradeHeader(line);
        if (headerGrade !== null) {
          currentGrade = headerGrade;
          continue;
        }
        if (looksLikeHeaderRow(line)) {
          continue;
        }

        const lineGrade = parseInlineGradeFromText(line, currentGrade);
        const cleaned = cleanPersonName(line);
        if (cleaned.length < 2 || /^\d+$/.test(cleaned)) continue;
        if (!/[a-zA-Z\u0600-\u06FF]/.test(cleaned)) continue;

        entries.push({ fullName: cleaned.slice(0, 80), grade: lineGrade });
      }
    }
  } else {
    throw new Error('Unsupported file format. Please upload an Excel (.xlsx), CSV (.csv), or PDF (.pdf) file.');
  }

  return entries;
}

export interface CredentialRow {
  fullName: string;
  grade: number;
  username: string;
  password: string;
}

export async function buildCredentialsExcelBase64(rows: CredentialRow[]): Promise<string> {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'LIC Adam Academy';
  workbook.created = new Date();

  const sheet = workbook.addWorksheet('Student Credentials');
  sheet.columns = [
    { header: 'Full Name', key: 'fullName', width: 28 },
    { header: 'Grade', key: 'grade', width: 12 },
    { header: 'Username', key: 'username', width: 26 },
    { header: 'Password', key: 'password', width: 18 },
  ];

  const headerRow = sheet.getRow(1);
  headerRow.font = { bold: true, color: { argb: 'FFFFFFFF' } };
  headerRow.fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FF8B1E24' },
  };

  for (const row of rows) {
    sheet.addRow({
      fullName: sanitizeSpreadsheetCell(row.fullName),
      grade: `Grade ${row.grade}`,
      username: sanitizeSpreadsheetCell(row.username),
      password: sanitizeSpreadsheetCell(row.password),
    });
  }

  const arrayBuffer = await workbook.xlsx.writeBuffer();
  return Buffer.from(arrayBuffer).toString('base64');
}
