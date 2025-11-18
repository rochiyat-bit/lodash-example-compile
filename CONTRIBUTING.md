# Contributing to Lodash Playground

Terima kasih atas minat Anda untuk berkontribusi! Berikut panduan untuk berkontribusi.

## Cara Berkontribusi

### 1. Fork Repository
```bash
# Fork via GitHub UI, lalu clone
git clone https://github.com/YOUR_USERNAME/lodash-example-compile.git
cd lodash-example-compile
```

### 2. Setup Development Environment
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

### 3. Buat Branch Baru
```bash
git checkout -b feature/nama-fitur
# atau
git checkout -b fix/nama-bug
```

### 4. Lakukan Perubahan

**Struktur Project:**
```
components/          # React components
  ├── CodeEditor.tsx    # Code editor
  ├── OutputPanel.tsx   # Output display
  └── Sidebar.tsx       # Navigation
lib/
  └── lodashExamples.ts # Semua contoh lodash
pages/               # Next.js pages
styles/              # Global styles
```

### 5. Testing

```bash
# Build test
npm run build

# Lint
npm run lint

# Manual testing
npm run dev
```

**Test Checklist:**
- [ ] Aplikasi build tanpa error
- [ ] Semua contoh lodash berfungsi
- [ ] Code editor dapat di-edit
- [ ] Output tampil dengan benar
- [ ] Search berfungsi
- [ ] UI responsive
- [ ] No console errors

### 6. Commit Changes

```bash
git add .
git commit -m "feat: deskripsi fitur baru"
# atau
git commit -m "fix: deskripsi bug yang diperbaiki"
```

**Commit Message Convention:**
- `feat:` - Fitur baru
- `fix:` - Bug fix
- `docs:` - Perubahan dokumentasi
- `style:` - Formatting, missing semicolons, etc
- `refactor:` - Refactoring code
- `test:` - Menambah test
- `chore:` - Updating build tasks, package manager configs, etc

### 7. Push dan Buat Pull Request

```bash
git push origin feature/nama-fitur
```

Kemudian buat Pull Request via GitHub UI.

## Ide Kontribusi

### Menambah Lodash Examples

Edit `lib/lodashExamples.ts`:

```typescript
{
  id: 'namaFunction',
  category: 'Category', // Array, Collection, dll
  name: '_.functionName',
  description: 'Deskripsi singkat',
  code: `const example = _.functionName();
console.log('Output:', example);
return example;`
}
```

### Meningkatkan UI/UX

Areas yang bisa ditingkatkan:
- Responsive design untuk mobile
- Dark/light theme toggle
- Font size adjustment
- Keyboard shortcuts tambahan
- Export code functionality
- Share functionality

### Menambah Fitur

Ide fitur yang bisa ditambahkan:
- [ ] Multiple code tabs
- [ ] Save code to localStorage
- [ ] Share code via URL
- [ ] Code formatting (prettier)
- [ ] TypeScript support in editor
- [ ] Test runner untuk code
- [ ] Performance measurement
- [ ] Code history/undo-redo
- [ ] Favorites/bookmarks
- [ ] Dark/light theme
- [ ] Export results
- [ ] Embed mode

### Meningkatkan Performance

- Code splitting optimization
- Lazy loading components
- Memoization strategy
- Bundle size reduction

### Dokumentasi

- Tutorial videos
- Interactive guide
- API reference
- Best practices
- FAQ

## Code Style

Project menggunakan:
- TypeScript
- ESLint untuk linting
- Prettier untuk formatting (jika di-setup)

**Guidelines:**
- Gunakan TypeScript untuk type safety
- Gunakan functional components dengan hooks
- Ikuti existing code structure
- Tambahkan comments untuk code yang kompleks
- Hindari any type, gunakan proper typing

## Review Process

1. Maintainer akan review PR Anda
2. Mungkin ada request untuk perubahan
3. Setelah approved, PR akan di-merge
4. Kontribusi Anda akan masuk ke aplikasi!

## Pertanyaan?

Jika ada pertanyaan:
- Buka GitHub Issue
- Diskusi di Pull Request
- Email maintainer

## License

Dengan berkontribusi, Anda setuju bahwa kontribusi Anda akan dilisensikan di bawah MIT License.

---

Terima kasih telah berkontribusi! 🎉
