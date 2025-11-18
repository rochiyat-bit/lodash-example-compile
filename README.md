# Lodash Playground

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=flat-square&logo=typescript)
![Lodash](https://img.shields.io/badge/Lodash-4.17.21-3492ff?style=flat-square&logo=lodash)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

Interactive web application untuk belajar dan eksplorasi semua fungsi Lodash dengan live code execution.

[Live Demo](#) | [Documentation](./DEPLOYMENT.md) | [Contributing](./CONTRIBUTING.md)

## Fitur

- **100+ Contoh Lodash Functions** - Semua kategori lengkap (Array, Collection, Date, Function, Lang, Math, Number, Object, String, Util, Seq)
- **Live Code Editor** - Edit dan jalankan code secara real-time
- **Split View Interface** - Code editor di kiri, output preview di kanan
- **Syntax Highlighting** - Code highlighting dengan Prism.js
- **Categorized Examples** - Organized berdasarkan kategori untuk navigasi mudah
- **Search Function** - Cari fungsi lodash dengan cepat
- **Production Ready** - Dibangun dengan Next.js dan TypeScript

## Screenshot

```
┌─────────────┬──────────────────┬──────────────────┐
│             │                  │                  │
│   Sidebar   │   Code Editor    │  Output Preview  │
│             │                  │                  │
│  - Array    │  const arr = ... │  Console:        │
│  - Collection│  _.chunk(...)   │  > [...]         │
│  - String   │                  │  Return: [...]   │
│  - ...      │                  │                  │
│             │                  │                  │
└─────────────┴──────────────────┴──────────────────┘
```

## Teknologi

- **Next.js 14** - React framework dengan page router
- **TypeScript** - Type safety
- **Lodash 4.17.21** - Utility library
- **react-simple-code-editor** - Code editor component
- **Prism.js** - Syntax highlighting
- **No Database** - Pure client-side application

## Instalasi

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open browser
# http://localhost:3000
```

## Build untuk Production

```bash
# Build aplikasi
npm run build

# Start production server
npm start
```

## Deploy

Aplikasi ini dapat di-deploy ke berbagai platform:

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify
```bash
# Build command
npm run build

# Publish directory
.next
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Struktur Folder

```
lodash-playground/
├── components/           # React components
│   ├── CodeEditor.tsx   # Code editor dengan syntax highlighting
│   ├── OutputPanel.tsx  # Console output display
│   └── Sidebar.tsx      # Navigation sidebar
├── lib/
│   └── lodashExamples.ts # Semua contoh lodash functions
├── pages/
│   ├── _app.tsx         # Next.js app wrapper
│   ├── _document.tsx    # HTML document
│   └── index.tsx        # Main page
├── public/              # Static assets
├── styles/
│   └── globals.css      # Global styles
└── package.json
```

## Cara Menggunakan

1. **Pilih Function** - Klik fungsi lodash di sidebar kiri
2. **Edit Code** - Modifikasi code di editor sesuai kebutuhan
3. **Run Code** - Klik tombol "Run Code" atau tekan Ctrl/Cmd + Enter
4. **Lihat Output** - Hasil eksekusi muncul di panel kanan

## Kategori Lodash Functions

- **Array** (19 functions) - chunk, compact, concat, difference, drop, fill, dll
- **Collection** (17 functions) - filter, map, reduce, groupBy, sortBy, dll
- **Date** (1 function) - now
- **Function** (5 functions) - debounce, throttle, memoize, once, delay
- **Lang** (11 functions) - cloneDeep, isEqual, isEmpty, isArray, dll
- **Math** (11 functions) - add, sum, mean, min, max, round, dll
- **Number** (3 functions) - clamp, inRange, random
- **Object** (13 functions) - assign, get, keys, values, pick, omit, dll
- **String** (13 functions) - camelCase, capitalize, trim, split, dll
- **Util** (5 functions) - times, uniqueId, range, template
- **Seq** (1 function) - chain

## Kontribusi

Silakan buat pull request untuk menambahkan:
- Contoh lodash functions baru
- Perbaikan bug
- Peningkatan UI/UX
- Dokumentasi tambahan

## License

MIT License - Lihat file LICENSE untuk detail.

## Credits

- [Lodash](https://lodash.com/) - Utility library
- [Next.js](https://nextjs.org/) - React framework
- [Prism.js](https://prismjs.com/) - Syntax highlighting
