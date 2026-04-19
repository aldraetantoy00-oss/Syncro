import { Component } from '@angular/core';
import { PostService } from '../../services/post';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.page.html',
  styleUrls: ['./notifications.page.scss'],
  standalone: false,
})
export class NotificationsPage {

  constructor(public postService: PostService) {}

  // 🎨 COLOR BASED ON STATUS
  getColor(status: string) {
    switch (status) {
      case 'Submitted': return 'primary';       // blue
      case 'Under Review': return 'tertiary';   // light blue
      case 'Approved': return 'success';        // green
      case 'Posted': return 'medium';           // gray
      case 'Needs Revision': return 'warning';  // orange
      default: return 'danger';
    }
  }

  // 🔔 ICON BASED ON STATUS
  getIcon(status: string) {
    switch (status) {
      case 'Submitted': return 'time-outline';
      case 'Under Review': return 'eye-outline';
      case 'Approved': return 'checkmark-circle';
      case 'Posted': return 'cloud-upload-outline';
      case 'Needs Revision': return 'alert-circle';
      default: return 'notifications-outline';
    }
  }
}