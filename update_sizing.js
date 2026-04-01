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

    // Reduce sizing for purely desktop Figma matching
    content = content.replace(/padding:\s*'24px'/g, "padding: '20px'");
    content = content.replace(/gap:\s*'24px'/g, "gap: '20px'");
    content = content.replace(/marginBottom:\s*'24px'/g, "marginBottom: '20px'");
    content = content.replace(/padding:\s*'0 32px 32px'/g, "padding: '0 24px 24px'");

    fs.writeFileSync(filePath, content, 'utf8');
});
console.log("Done shrinking sizes in JS files!");
