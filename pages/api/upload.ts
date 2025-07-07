// pages/api/upload.ts

import type { NextApiRequest, NextApiResponse } from 'next';
import formidable, { File, Fields, Files, Formidable } from 'formidable';
import fs from 'fs';
import path from 'path';

export const config = {
  api: {
    bodyParser: false,
  },
};

// Promisify formidable parsing
function parseForm(req: NextApiRequest, form: InstanceType<typeof Formidable>) {
  return new Promise<{ fields: Fields; files: Files }>((resolve, reject) => {
    form.parse(req, (err, fields, files) => {
      if (err) reject(err);
      else resolve({ fields, files });
    });
  });
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ message: 'Method not allowed' });
    return;
  }

  const uploadDir = path.join(process.cwd(), '/uploads');
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
  }

  const form = formidable({
    multiples: false,
    uploadDir,
    keepExtensions: true,
  });

  try {
    const { fields, files } = await parseForm(req, form);

    const fileData = files.file;
    const uploadedFile = Array.isArray(fileData) ? fileData[0] : fileData;

    if (!uploadedFile) {
      res.status(400).json({ message: 'No file uploaded' });
      return;
    }

    const savedFilePath = uploadedFile.filepath;
    const savedFileName = uploadedFile.originalFilename;

    res.status(200).json({
      message: 'File uploaded successfully',
      fileName: savedFileName,
      savedPath: savedFilePath,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'File upload failed' });
  }
}
