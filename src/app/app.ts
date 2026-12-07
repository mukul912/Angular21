import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Profile } from './profile/profile';
import { Login } from './login/login';
import { Counter } from './counter/counter';

@Component({
  imports: [RouterOutlet,Profile ,Login,Counter],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  //template: '<h1>inline template {{getName()}}</h1>',
})
export class App {
  protected readonly title = signal('angular-21-tut');
  name = "Mukul jain";
  age = 20;

  updateName(){
    //this.name=20 -- it will give eror in ts cz earlier it was defined as string
    this.name= "Manoj jain"; // this is correct
  }

  getName(){
    return this.name;
  }
}
