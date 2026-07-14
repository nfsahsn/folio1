const fs = require('fs');
const path = require('path');

const MIN_RESUME_SIZE = 10 * 1024; // 10KB minimum
const resumePath = path.join(__dirname, '..', 'public', 'resume.pdf');

if (!fs.existsSync(resumePath)) {
  console.error('ERROR: public/resume.pdf not found. Please add a valid resume PDF.');
  process.exit(1);
}

const stats = fs.statSync(resumePath);
const size = stats.size;

if (size < MIN_RESUME_SIZE) {
  console.error(`ERROR: public/resume.pdf is ${size} bytes. Minimum required size is ${MIN_RESUME_SIZE} bytes (10KB).`);
  process.exit(1);
}

console.log(`OK: public/resume.pdf exists (${size} bytes)`);