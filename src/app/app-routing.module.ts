import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddempComponent } from './addemp/addemp.component';
import { ListempComponent } from './listemp/listemp.component';

const routes: Routes = [
  {path: 'addemp', component: AddempComponent},
  {path: 'listemp',component:ListempComponent},
  {path:'**', redirectTo:'listemp', pathMatch:'full'},
  
 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
