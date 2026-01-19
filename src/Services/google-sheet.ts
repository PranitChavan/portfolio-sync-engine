import { JWT } from 'google-auth-library';
import { GoogleSpreadsheet } from 'google-spreadsheet';

export async function readSheet(serviceAccountAuth: JWT) {
  const doc = new GoogleSpreadsheet('1MqZt7ft6ukvhY3euDX6LDWdioGfGtLfqyeoFg-5RqgY', serviceAccountAuth);
  await doc.loadInfo();
  console.log(doc.title);
}
