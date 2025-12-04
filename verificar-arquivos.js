const fs = require('fs');
const path = require('path');

console.log('🔍 Verificando estrutura de arquivos...');
console.log('📁 Diretório atual:', __dirname);

const files = fs.readdirSync(__dirname);
console.log('\n📋 Arquivos encontrados:');
files.forEach(file => {
    const stats = fs.statSync(path.join(__dirname, file));
    console.log(`   ${file} - ${stats.isDirectory() ? 'Pasta' : 'Arquivo'} - ${stats.size} bytes`);
});

console.log('\n🔎 Procurando por index.html...');
const indexPath = path.join(__dirname, 'index.html');
if (fs.existsSync(indexPath)) {
    console.log('✅ index.html encontrado!');
    console.log('📍 Local:', indexPath);
} else {
    console.log('❌ index.html NÃO encontrado!');
    console.log('💡 Crie o arquivo index.html nesta pasta.');
}