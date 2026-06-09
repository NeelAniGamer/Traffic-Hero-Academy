const fs = require('fs');
try {
    const text = fs.readFileSync('c:/Users/neelg/OneDrive/Desktop/Current Projects/Traffic Project/Traffic - Major Updates/Mumbai Traffic.html', 'utf-8');
    const match = text.match(/const\s+LVS\s*=\s*(\[[\s\S]*?\]);\s*const/);
    if (match) {
        let arrStr = match[1];
        const LVS = eval(arrStr);
        fs.writeFileSync('levels_output_utf8.json', JSON.stringify(LVS, null, 2), 'utf8');
        console.log("JSON written successfully.");
    }
} catch (e) {
    console.error(e);
}
