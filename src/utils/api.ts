import { PageContent } from '@types/index';

const { fifiBuilder } = window;

export const api = {
  async getPageContent(postId: number): Promise<PageContent> {
    const response = await fetch(`${fifiBuilder.apiUrl}/pages/${postId}/content`, {
      headers: {
        'X-WP-Nonce': fifiBuilder.nonce
      }
    });

    if (!response.ok) {
      throw new Error('Failed to fetch page content');
    }

    const data = await response.json();
    return data.content;
  },

  async savePageContent(postId: number, content: PageContent): Promise<void> {
    const response = await fetch(`${fifiBuilder.apiUrl}/pages/${postId}/content`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-WP-Nonce': fifiBuilder.nonce
      },
      body: JSON.stringify({ content })
    });

    if (!response.ok) {
      throw new Error('Failed to save page content');
    }
  },

  async getTemplates() {
    const response = await fetch(`${fifiBuilder.apiUrl}/templates`, {
      headers: {
        'X-WP-Nonce': fifiBuilder.nonce
      }
    });

    if (!response.ok) {
      throw new Error('Failed to fetch templates');
    }

    return response.json();
  }
};
