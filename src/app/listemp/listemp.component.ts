import { Component, OnInit, ViewChild } from '@angular/core';
import { Employee } from '../employee';
import { EmpserviceService } from '../empservice.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { ExportService } from '../export.service';
import { faFileCsv, faFileExcel, faFilePdf } from '@fortawesome/free-solid-svg-icons';



@Component({
  selector: 'app-listemp',
  standalone: false,
  templateUrl: './listemp.component.html',
  styleUrl: './listemp.component.css'
  
})
export class ListempComponent implements OnInit {
employees:Employee[] = [];
dataSource!: MatTableDataSource<any>;
@ViewChild('MatPaginator') paginator!: MatPaginator;
@ViewChild('MatSort') sort!: MatSort;
fileExcelIcon= faFileExcel;
filePdfIcon=faFilePdf;
fileCSVIcon=faFileCsv;
  // displayedColumns: string[] = ['id', 'name', 'role', 'action'];
  // displayedColumns: string[] = ['id', 'name', 'role'];

displayedColumns: string[] = ['id', 'name', 'role'];
emptyData=new MatTableDataSource([{empty:"row"}]);
constructor(private empService: EmpserviceService,private exportService:ExportService) { }
   ngOnInit(): void {
      this.empService.getEmployees().subscribe((data: Employee[]) => {
        this.employees = data;
        // console.log(this.employees);
        // displayedColumns:[] = ['id', 'name', 'role'];
       this.dataSource = new MatTableDataSource(this.employees);
        console.log(this.dataSource);
        this.dataSource.paginator = this.paginator;
   });
   }
   ngAfterViewInit() {
    this.dataSource.paginator = this.paginator; 
    this.dataSource.sort = this.sort;
  
   }
   exportExcel() {
    this.exportService.exportToExcel(this.dataSource.filteredData, 'users');
  }


  exportCSV() {
    this.exportService.exportToCSV(this.dataSource.filteredData, 'users');
  }
  exportPDF() {
    this.exportService.exportToPDF(
      this.dataSource.filteredData,
      'users',
      this.displayedColumns
    );
  }

  
}
