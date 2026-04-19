import { Injectable } from '@angular/core';

export interface Post {
  id: number;
  title: string;
  details: string;
  tone: string;
  status: string;
  caption?: string;
  image?: string | null; // ✅ add this
}

@Injectable({
  providedIn: 'root',
})
export class PostService {
  posts: Post[] = [];

  constructor() {
    const saved = localStorage.getItem('posts');
    this.posts = saved ? JSON.parse(saved) : [];
  }

  save() {
    localStorage.setItem('posts', JSON.stringify(this.posts));
  }

  // ✅ UPDATED (now accepts image)
  addPost(
    title: string,
    details: string,
    tone: string,
    image: string | null
  ) {
    const newPost: Post = {
      id: Date.now(),
      title,
      details,
      tone,
      status: 'Submitted',
      caption: '',
      image, // ✅ store image
    };

    this.posts.unshift(newPost);
    this.save();
  }

  updateStatus(id: number) {
    const post = this.posts.find(p => p.id === id);
    if (!post) return;

    const flow = [
      'Submitted',
      'Under Review',
      'Caption Drafted',
      'Sent for Confirmation',
      'Approved',
      'Posted',
    ];

    const index = flow.indexOf(post.status);
    if (index < flow.length - 1) {
      post.status = flow[index + 1];
    }

    this.save();
  }

  generateCaption(post: Post) {
    post.caption = `✨ ${post.title} - ${post.tone} tone caption generated for: ${post.details}`;
    this.save();
  }
}