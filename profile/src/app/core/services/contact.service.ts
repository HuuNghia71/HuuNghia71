import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, timeout } from 'rxjs';
import { PROFILE_DATA } from '../data/profile.data';

export interface ContactMessagePayload {
  name: string;
  email: string;
  message: string;
  honeypot?: string;
}

export interface ContactSendResponse {
  success: string | boolean;
  message: string;
}

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = 'c74d0ac4-88b0-45a3-ab2a-746d5da07a4c';
const REQUEST_TIMEOUT_MS = 15000;

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  private readonly http = inject(HttpClient);
  private readonly recipientEmail = PROFILE_DATA.personal.email;

  sendMessage(payload: ContactMessagePayload): Observable<ContactSendResponse> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Accept: 'application/json',
    });

    return this.http
      .post<ContactSendResponse>(
        WEB3FORMS_ENDPOINT,
        {
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `[Portfolio] Tin nhắn mới từ ${payload.name}`,
          from_name: 'HuuNghia Portfolio',
          name: payload.name,
          email: payload.email,
          replyto: payload.email,
          message: payload.message,
          botcheck: Boolean(payload.honeypot?.trim()),
        },
        { headers }
      )
      .pipe(timeout(REQUEST_TIMEOUT_MS));
  }

  buildMailtoUrl(payload: ContactMessagePayload): string {
    const subject = encodeURIComponent(`[Portfolio] Liên hệ từ ${payload.name || 'Khách truy cập'}`);
    const body = encodeURIComponent(
      `Họ tên: ${payload.name}\nEmail: ${payload.email}\n\nLời nhắn:\n${payload.message}`
    );
    return `mailto:${this.recipientEmail}?subject=${subject}&body=${body}`;
  }
}
