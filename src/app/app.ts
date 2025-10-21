import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./components/header/header";
import { Home } from "./home/home";

@Component({
  selector: 'app-root',
  imports: [Header, Home],
  template: `
    <app-header [title]="this.title()" />

    <main>
      <app-home [user]="this.user()"></app-home>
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
  username = 'Shavkat';
  user = signal(this.username);
  title = signal('Shavkat App');
}
