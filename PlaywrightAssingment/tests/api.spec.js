import { test, expect, request } from '@playwright/test';
import fs from 'fs';

const API_BASE = 'https://www.convertapi.com/doc/upload'; // Replace with your actual API base
const DOWNLOAD_URL = `${API_BASE}/download`;
const UPLOAD_URL = `${API_BASE}/upload`;
const AUTH_URL = `${API_BASE}/auth`;
const FILE_PATH = 'downloaded.txt';

// 1. File download, read content, and write to file
test('Download file and save content', async () => {
  const apiContext = await request.newContext();
  const response = await apiContext.get(DOWNLOAD_URL);
  expect(response.ok()).toBeTruthy();
  const content = await response.text();
  fs.writeFileSync(FILE_PATH, content);
  expect(fs.existsSync(FILE_PATH)).toBe(true);
});

// 2. File upload using the above created file
test('Upload previously downloaded file', async () => {
  const apiContext = await request.newContext();
  const fileContent = fs.readFileSync(FILE_PATH);
  const response = await apiContext.post(UPLOAD_URL, {
    multipart: {
      file: {
        name: 'downloaded.txt',
        mimeType: 'text/plain',
        buffer: fileContent
      }
    }
  });
  expect(response.ok()).toBeTruthy();
});

// 3. Use auth token to connect endpoint
test('Authenticated API request', async () => {
  const apiContext = await request.newContext();
  // Get auth token (replace with your actual auth logic)
  const authResponse = await apiContext.post(AUTH_URL, {
    data: { username: 'user', password: 'pass' }
  });
  expect(authResponse.ok()).toBeTruthy();
  const { token } = await authResponse.json();

  // Use token for authenticated request
  const secureResponse = await apiContext.get(`${API_BASE}/secure-data`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  expect(secureResponse.ok()).toBeTruthy();
});