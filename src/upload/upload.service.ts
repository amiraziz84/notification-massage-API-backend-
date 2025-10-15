import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class UploadService {
  uploadFile(file: Express.Multer.File) {
    if (!file) {
      throw new Error('No file provided');
    }

    // ✅ Folder path define
    const uploadPath = path.join(__dirname, '..', '..', 'uploads');

    // ✅ Agar folder exist nahi karta, to create karo
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
      console.log('📁 Uploads folder created at:', uploadPath);
    }

    // ✅ File save path
    const filePath = path.join(uploadPath, file.originalname);

    // ✅ File write
    fs.writeFileSync(filePath, file.buffer);

    console.log('✅ File saved successfully:', filePath);

    return {
      message: 'File uploaded successfully',
      filename: file.originalname,
      path: filePath,
    };
  }
}
