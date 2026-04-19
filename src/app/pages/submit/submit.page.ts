import { Component } from '@angular/core';
import { PostService } from '../../services/post';

@Component({
  selector: 'app-submit',
  templateUrl: './submit.page.html',
  standalone: false,
  styleUrls: ['./submit.page.scss'],
})
export class SubmitPage {
  title = '';
  details = '';
  tone = 'Formal';

  imagePreview: string | null = null; // ✅ add this

  constructor(private postService: PostService) {}

  // 📷 handle image upload
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      this.imagePreview = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  submit() {
    // ✅ include image
    this.postService.addPost(
      this.title,
      this.details,
      this.tone,
      this.imagePreview
    );

    // reset
    this.title = '';
    this.details = '';
    this.imagePreview = null;

    alert('Post Submitted!');
  }
}