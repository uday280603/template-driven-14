import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-td-form',
  templateUrl: './td-form.component.html',
  styleUrls: ['./td-form.component.scss']
})
export class TdFormComponent implements OnInit {

  @ViewChild('financeForm')financeForm!: NgForm;

  constructor(private _snackbar : SnackbarService) { }

  ngOnInit(): void {
  }

  onFinanceLoneForm(){
    if(this.financeForm.invalid){
      this.financeForm.form.markAllAsTouched()
      return
    }
    else{
      this._snackbar.openSnackbar(`APPLIED FOR LOAN SUCCESSFULLY...!!!`);
      this.financeForm.reset()

    }

  }

}
