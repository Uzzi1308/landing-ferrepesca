import sharp from 'sharp';
import fs from 'fs/promises';
import path from 'path';

//todo Carpeta donde están las imágenes originales.
const imagesDir = './public/images/brands';

//* Formatos que serán convertidos.
const supportedFormats = ['.jpg', '.jpeg', '.png'];

const files = await fs.readdir(imagesDir);

for (const file of files) {
  const extension = path.extname(file).toLowerCase();

  //? Ignoramos archivos que no sean JPG, JPEG o PNG.
  if (!supportedFormats.includes(extension)) {
    continue;
  }

  const name = path.basename(file, extension);

  const inputPath = path.join(imagesDir, file);
  const outputPath = path.join(imagesDir, `${name}.webp`);

  try {
    //todo Convertir la imagen y guardarla en la misma carpeta.
    await sharp(inputPath)
      .webp({
        quality: 80
      })
      .toFile(outputPath);

    //? Solo eliminamos el original después de comprobar que WebP fue creado.
    await fs.unlink(inputPath);

    console.log(`✓ ${file} → ${name}.webp`);
  } catch (error) {
    //! Si ocurre un error, NO eliminamos el archivo original.
    console.error(`✗ Error procesando ${file}:`, error.message);
  }
}

console.log('\nConversión terminada.');