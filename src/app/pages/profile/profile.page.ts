import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: false,
})
export class ProfilePage {
  user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: '',
  };
}
