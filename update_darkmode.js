const fs = require('fs');

function walkDir(dir, callback) {
    fs.readdirSync(dir).forEach(f => {
        let dirPath = require('path').join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        isDirectory ? walkDir(dirPath, callback) : callback(require('path').join(dir, f));
    });
}

walkDir('c:/Users/hp/Downloads/Intricare_Asse/testapp/src/components', function(filePath) {
    if(!filePath.endsWith('.js')) return;
    let content = fs.readFileSync(filePath, 'utf8');
    
    content = content.replace(/backgroundColor:\s*'white'/g, "backgroundColor: 'var(--bg-white)'");
    content = content.replace(/backgroundColor:\s*"white"/g, "backgroundColor: 'var(--bg-white)'");
    content = content.replace(/backgroundColor:\s*'#fff'/g, "backgroundColor: 'var(--bg-white)'");
    content = content.replace(/backgroundColor:\s*'#ffffff'/g, "backgroundColor: 'var(--bg-white)'");
    
    content = content.replace(/backgroundColor:\s*'#f8fafc'/g, "backgroundColor: 'var(--bg-f8fafc)'");
    content = content.replace(/backgroundColor:\s*'#f0f4ff'/g, "backgroundColor: 'var(--bg-f0f4ff)'");
    content = content.replace(/backgroundColor:\s*'#e2e8f0'/g, "backgroundColor: 'var(--bg-e2e8f0)'");
    content = content.replace(/backgroundColor:\s*'#edf2f7'/g, "backgroundColor: 'var(--bg-edf2f7)'");
    content = content.replace(/backgroundColor:\s*'#ebf4ff'/g, "backgroundColor: 'var(--bg-ebf4ff)'");

    // Replace some borders too
    content = content.replace(/border:\s*'[^']*#e2e8f0'/g, "border: '1px solid var(--border-color)'");

    fs.writeFileSync(filePath, content, 'utf8');
});
console.log("Done updating JS files for dark mode!");
