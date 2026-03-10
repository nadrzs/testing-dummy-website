import * as XLSX from 'xlsx';

/**
 * Generic interface for login data. Other tests can define their own data shapes.
 */
export interface LoginData {
  username: string;
  password: string;
}

/**
 * Read an Excel sheet and map it to a typed array.
 *
 * @template T - the shape of the rows in the sheet
 * @param filePath - relative or absolute path to the workbook
 * @param sheetName - name of the sheet to read
 * @returns array of rows typed as T
 */
export function readExcel<T>(filePath: string, sheetName: string): T[] {
  const workbook = XLSX.readFile(filePath);
  const sheet = workbook.Sheets[sheetName];

  const data = XLSX.utils.sheet_to_json<T>(sheet);

  return data;
}