const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');

// Backgrounds
code = code.replace(/bg-\[#FAF8F5\]/g, 'bg-[#111111]');
code = code.replace(/bg-white([^/a-zA-Z0-9_-]|$)/g, 'bg-white/5$1'); // bg-white -> bg-white/5

// Text colors
code = code.replace(/text-\[#1E1E1E\]/g, 'text-[#FAF8F5]');
code = code.replace(/text-\[#111111\]/g, 'text-[#FAF8F5]');
code = code.replace(/text-gray-700/g, 'text-gray-300');
code = code.replace(/text-gray-600/g, 'text-gray-400');
code = code.replace(/text-gray-500/g, 'text-gray-400');
code = code.replace(/text-gray-800/g, 'text-[#FAF8F5]');
code = code.replace(/text-black/g, 'text-black'); // keep text-black for buttons on gold

// Borders
code = code.replace(/border-\[#111111\]\/5/g, 'border-white/10');
code = code.replace(/border-\[#111111\]\/10/g, 'border-white/10');
code = code.replace(/border-\[#111111\]\/20/g, 'border-white/20');
code = code.replace(/border-white([^/a-zA-Z0-9_-]|$)/g, 'border-white/10$1'); // border-white -> border-white/10

// Shadows
code = code.replace(/shadow-sm/g, 'shadow-black/50');
code = code.replace(/shadow-md/g, 'shadow-black/50');
code = code.replace(/shadow-lg/g, 'shadow-black/50');
code = code.replace(/shadow-xl/g, 'shadow-black/50');

// Custom layout stuff from the prompt:
// <div class="absolute inset-0 opacity-20 pointer-events-none"><div class="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#C62828] rounded-full blur-[120px]"></div><div class="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#D4AF37] rounded-full blur-[100px]"></div></div>

fs.writeFileSync('app/page.tsx', code);
console.log('Colors replaced.');
