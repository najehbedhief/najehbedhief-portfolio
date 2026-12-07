
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const inputDir = "src/assets/projects";

const files = fs.readdirSync(inputDir);

for (const file of files) {
  if (!/\.(png|jpe?g)$/i.test(file)) continue;

  const inputPath = path.join(inputDir, file);
  const outputPath = path.join(
    inputDir,
    `${path.parse(file).name}.webp`
  );

  await sharp(inputPath)
    .rotate()
    .resize({
      width: 1200,
      withoutEnlargement: true,
    })
    .webp({
      quality: 78,
      effort: 5,
    })
    .toFile(outputPath);

  console.log(`Optimized: ${file} → ${path.basename(outputPath)}`);
}