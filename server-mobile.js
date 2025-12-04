const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const path = require("path");
const os = require('os');

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("."));

// Configuração para rede local
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'fitgym'
});

// Resto do código igual ao server.js...

// Função para mostrar IPs disponíveis
function showNetworkInfo() {
    const interfaces = os.networkInterfaces();
    console.log('\n🌐 ENDEREÇOS DE REDE DISPONÍVEIS:');
    console.log('=================================');
    
    Object.keys(interfaces).forEach(interfaceName => {
        interfaces[interfaceName].forEach(interface => {
            if (interface.family === 'IPv4' && !interface.internal) {
                console.log(`📱 ${interfaceName}: http://${interface.address}:3000`);
            }
        });
    });
}

const PORT = 3000;
const HOST = '0.0.0.0';

app.listen(PORT, HOST, () => {
    console.log('\n🎉 SERVIDOR FITGYM PRONTO PARA USO MOBILE!');
    console.log('===========================================');
    showNetworkInfo();
    console.log('\n📲 PARA ACESSAR NO CELULAR:');
    console.log('   1. Conecte o celular na MESMA rede Wi-Fi');
    console.log('   2. Abra o navegador e digite um dos endereços acima');
    console.log('   3. Login: admin@fitgym.com / 123456');
});