import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./components/header/header";
import { Home } from "./home/home";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Home],
  template: `
    <app-header [title]="title()" />

    <main>
      <app-home></app-home>
    </main>
    

  `,
  styles: [
    `
    main{
      padding:16px;
    }
    `,
  ],
})
export class App {
  protected readonly username = 'shavkat';
  protected readonly user = signal(this.username);
  
  protected readonly title = signal('shavkat');
}
