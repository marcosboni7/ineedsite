import { NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';

// Configuração estrita das chaves do seu arquivo .env
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'Nenhum ficheiro foi detetado.' }, { status: 400 });
    }

    // Conversão do ficheiro nativo em buffer para envio via stream
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadResponse = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        { folder: 'mentores_hubsit' },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      ).end(buffer);
    }) as any;

    // Retorna unicamente a URL segura gerada pelo Cloudinary
    return NextResponse.json({ url: uploadResponse.secure_url }, { status: 200 });
  } catch (error: any) {
    console.error('ERRO_API_UPLOAD:', error);
    return NextResponse.json({ error: 'Erro interno ao processar upload na cloud.' }, { status: 500 });
  }
}