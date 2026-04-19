import { Component } from '@angular/core';
import { PostService } from '../../services/post';

@Component({
  selector: 'app-status',
  templateUrl: './status.page.html',
  styleUrls: ['./status.page.scss'], // ✅ IMPORTANT (loads your design)
  standalone: false,
})
export class StatusPage {

  constructor(public postService: PostService) {}

  next(post: any) {
    this.postService.updateStatus(post.id);
  }

  generate(post: any) {
    this.postService.generateCaption(post);
  }

  // ✅ ADD THIS (for status colors)
  getStatusClass(status: string) {
    switch (status) {
      case 'Submitted': return 'submitted';
      case 'Under Review': return 'review';
      case 'Caption Drafted': return 'draft';
      case 'Sent for Confirmation': return 'confirm';
      case 'Approved': return 'approved';
      case 'Posted': return 'posted';
      default: return 'submitted';
    }
  }

  delete(post: any) {
    const idx = this.postService.posts.findIndex((p: any) => p.id === post.id);
    if (idx > -1) {
      this.postService.posts.splice(idx, 1);
      this.postService.save();
    }
  }
}