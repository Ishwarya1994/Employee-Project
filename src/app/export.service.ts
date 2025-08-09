import { saveAs } from 'file-saver';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ExportService {


  constructor() { }
  // Export to Excel
  exportToExcel(data: any[], fileName: string): void {
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(data);
    const workbook: XLSX.WorkBook = { Sheets: { 'data': worksheet }, SheetNames: ['data'] };
    const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    this.saveAsFile(excelBuffer, fileName, '.xlsx',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  }


  // Export to CSV
  exportToCSV(data: any[], fileName: string): void {
    const replacer = (key: any, value: any) => value === null ? '' : value;
    const header = Object.keys(data[0]);
    let csv = data.map(row =>
      header.map(fieldName =>
        JSON.stringify(row[fieldName], replacer)).join(',')
    );
    csv.unshift(header.join(','));
    const csvArray = csv.join('\r\n');
    this.saveAsFile(csvArray, fileName, '.csv', 'text/csv');
  }


  // Export to PDF
  exportToPDF(data: any[], fileName: string, columns: any[]): void {
    const doc = new jsPDF();
    const tableData = data.map(item => columns.map(col => item[col]));
   
    autoTable(doc,{
      head: [columns],
      body: tableData,
      startY: 20,
    });


    doc.setFontSize(12);
   
    doc.save(`${fileName}.pdf`);
  }


  private saveAsFile(buffer: any, fileName: string, extension: string, fileType: string): void {
    const data: Blob = new Blob([buffer], { type: fileType });
    saveAs(data, `${fileName}_${new Date().getTime()}${extension}`);
  }
}


