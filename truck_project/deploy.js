const ftp = require('basic-ftp');
const fs = require('fs');
const path = require('path');
const readline = require('readline');

// Load environment variables from .env file
require('dotenv').config();

// FTP Configuration - Update these with your Crazy Domains details
const FTP_CONFIG = {
  host: process.env.FTP_HOST || 'ftp.yourdomain.com',
  user: process.env.FTP_USER || 'your-ftp-username',
  password: process.env.FTP_PASSWORD || 'your-ftp-password',
  port: parseInt(process.env.FTP_PORT || '21'),
  secure: false, // Set to true if using FTPS
};

const REMOTE_PATH = process.env.FTP_REMOTE_PATH || '/public_html';
const BUILD_DIR = './build';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function deploy() {
  const client = new ftp.Client();
  client.ftp.verbose = true;
  
  // Increase timeout to 30 minutes for large uploads
  client.ftp.timeout = 1800000; // 30 minutes in milliseconds

  try {
    console.log('\n🚀 Starting deployment...\n');

    // Check if build directory exists
    if (!fs.existsSync(BUILD_DIR)) {
      console.error('❌ Build directory not found! Run "npm run build" first.');
      process.exit(1);
    }

    console.log('📦 Build directory found.');
    console.log(`🔗 Connecting to ${FTP_CONFIG.host}...`);

    // Connect to FTP server with increased timeout
    await client.access({
      ...FTP_CONFIG,
      timeout: 1800000 // 30 minutes
    });
    console.log('✅ Connected successfully!\n');

    // Change to remote directory
    await client.ensureDir(REMOTE_PATH);
    console.log(`📂 Changed to remote directory: ${REMOTE_PATH}\n`);

    // Upload build directory (only changed files)
    console.log('📤 Uploading files (this will only upload new/changed files)...\n');
    await client.uploadFromDir(BUILD_DIR);

    console.log('\n✅ Deployment completed successfully!');
    console.log('🌐 Your site should now be live.\n');

  } catch (err) {
    console.error('\n❌ Deployment failed:', err.message);
    console.error('\nPlease check your FTP credentials and try again.\n');
    process.exit(1);
  } finally {
    client.close();
    rl.close();
  }
}

async function setupConfig() {
  console.log('\n🔧 FTP Configuration Setup\n');
  console.log('You can either:');
  console.log('1. Create a .env file with your FTP credentials (recommended)');
  console.log('2. Edit the FTP_CONFIG in deploy.js directly\n');

  const choice = await question('Do you want to create a .env file now? (y/n): ');

  if (choice.toLowerCase() === 'y') {
    const host = await question('FTP Host (e.g., ftp.yourdomain.com): ');
    const user = await question('FTP Username: ');
    const password = await question('FTP Password: ');
    const port = await question('FTP Port (default: 21): ') || '21';
    const remotePath = await question('Remote Path (default: /public_html): ') || '/public_html';

    const envContent = `# FTP Configuration for Deployment
FTP_HOST=${host}
FTP_USER=${user}
FTP_PASSWORD=${password}
FTP_PORT=${port}
FTP_REMOTE_PATH=${remotePath}
`;

    fs.writeFileSync('.env', envContent);
    console.log('\n✅ .env file created successfully!');
    console.log('⚠️  Make sure .env is in your .gitignore file!\n');
  }

  rl.close();
}

// Check if running setup or deploy
const args = process.argv.slice(2);
if (args.includes('--setup')) {
  setupConfig();
} else {
  deploy();
}
