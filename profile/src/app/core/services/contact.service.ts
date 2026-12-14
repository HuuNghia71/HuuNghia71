import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { PROFILE_DATA } from '../data/profile.data';

export interface ContactMessagePayload {
  name: string;
  email: string;
  message: string;
  honeypot?: string;
}

export interface FormSubmitResponse {
  success: string | boolean;
  message: string;
}

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  private readonly http = inject(HttpClient);
  private readonly recipientEmail = PROFILE_DATA.personal.email;

  sendMessage(payload: ContactMessagePayload): Observable<FormSubmitResponse> {
    const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(this.recipientEmail)}`;
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Accept: 'application/json',
    });

    return this.http.post<FormSubmitResponse>(
      endpoint,
      {
        name: payload.name,
        email: payload.email,
        message: payload.message,
        _replyto: payload.email,
        _subject: `[Portfolio] Tin nhắn mới từ ${payload.name}`,
        _template: 'table',
        _captcha: 'false',
        _honey: payload.honeypot ?? '',
      },
      { headers }
    );
  }

  buildMailtoUrl(payload: ContactMessagePayload): string {
    const subject = encodeURIComponent(`[Portfolio] Liên hệ từ ${payload.name || 'Khách truy cập'}`);
    const body = encodeURIComponent(
      `Họ tên: ${payload.name}\nEmail: ${payload.email}\n\nLời nhắn:\n${payload.message}`
    );
    return `mailto:${this.recipientEmail}?subject=${subject}&body=${body}`;
  }
}
