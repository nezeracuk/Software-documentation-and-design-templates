import * as fs from 'fs';
import * as path from 'path';

const GENRES = [
  'Fiction',
  'Science Fiction',
  'Fantasy',
  'Mystery',
  'Romance',
  'Thriller',
  'Horror',
  'Biography',
  'History',
  'Science',
];

const FIRST_NAMES = [
  'James', 'Mary', 'Robert', 'Patricia', 'John', 'Jennifer',
  'Michael', 'Linda', 'David', 'Elizabeth', 'William', 'Barbara',
  'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah',
  'Charles', 'Karen', 'Daniel', 'Lisa', 'Matthew', 'Nancy',
  'Anthony', 'Betty', 'Mark', 'Margaret', 'Steven', 'Sandra',
];

const LAST_NAMES = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia',
  'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez',
  'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor',
  'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson',
  'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson',
];

const TITLE_ADJECTIVES = [
  'Lost', 'Dark', 'Last', 'Silent', 'Hidden', 'Broken', 'Eternal',
  'Forgotten', 'Crimson', 'Golden', 'Hollow', 'Distant', 'Shattered',
  'Frozen', 'Ancient', 'Burning', 'Phantom', 'Sacred', 'Cursed', 'Endless',
];

const TITLE_NOUNS = [
  'Shadow', 'Kingdom', 'Mirror', 'Secret', 'Storm', 'Dream', 'Legacy',
  'Empire', 'Flame', 'River', 'Crown', 'Tower', 'Garden', 'Bridge',
  'Mountain', 'Ocean', 'Forest', 'Throne', 'Gate', 'Sword',
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateIsbn(index: number): string {
  const base = (9780000000000 + index).toString();
  return base.slice(0, 13);
}

function generateRow(index: number): string {
  const title = `The ${pick(TITLE_ADJECTIVES)} ${pick(TITLE_NOUNS)}`;
  const isbn = generateIsbn(index);
  const price = (5 + Math.random() * 45).toFixed(2);
  const genre = pick(GENRES);
  const year = 1950 + Math.floor(Math.random() * 76);
  const firstName = pick(FIRST_NAMES);
  const lastName = pick(LAST_NAMES);

  return `${title},${isbn},${price},${genre},${year},${firstName},${lastName}`;
}

function main(): void {
  const rowCount = parseInt(process.argv[2] || '1000', 10);
  const outputPath = path.resolve(
    process.argv[3] || path.join(__dirname, '..', 'data', 'books.csv'),
  );

  const dir = path.dirname(outputPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const header =
    'title,isbn,price,genre,published_year,author_first_name,author_last_name';
  const lines = [header];

  for (let i = 1; i <= rowCount; i++) {
    lines.push(generateRow(i));
  }

  fs.writeFileSync(outputPath, lines.join('\n'), 'utf-8');
  console.log(`Generated ${rowCount} rows -> ${outputPath}`);
}

main();
