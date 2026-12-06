import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {

  btndisable=true;
  inputReadonly=false;
  toggle(){
    this.btndisable = !this.btndisable;
  }
}
