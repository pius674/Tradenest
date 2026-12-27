// Runs after the build. Static hosts only serve files that exist, so a page such as /login or /callback
// (which only exists inside the app) would show "Not Found" or a blank page. This gives each app page its own
// copy of index.html, so the page opens without needing any rewrite rule on the host.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

const output = ['dist', 'build'].find(dir => existsSync(join(dir, 'index.html')));

if (!output) {
    console.log('[spa-pages] No build output found, nothing to do.');
    process.exit(0);
}

const pages = [
    'login',
    'callback',
    'auth/callback',
    'admin-login',
    'admin',
    'free-bots',
    'analysis-tool',
    'signals',
    'copy-trading',
    'endpoint',
    'redirect',
    'signup-redirect',
];

const source = join(output, 'index.html');
let created = 0;

for (const page of pages) {
    try {
        const folder_copy = join(output, page, 'index.html');
        const file_copy = join(output, `${page}.html`);
        mkdirSync(dirname(folder_copy), { recursive: true });
        mkdirSync(dirname(file_copy), { recursive: true });
        copyFileSync(source, folder_copy);
        copyFileSync(source, file_copy);
        created += 1;
    } catch (error) {
        console.log(`[spa-pages] Skipped ${page}: ${error.message}`);
    }
}

console.log(`[spa-pages] Created ${created} page copies in ${output}/`);
