const fs = require('fs');
try {
    const text = fs.readFileSync('c:/Users/neelg/OneDrive/Desktop/Current Projects/Traffic Project/Traffic - Major Updates/Mumbai Traffic.html', 'utf-8');
    const match = text.match(/const\s+LVS\s*=\s*(\[[\s\S]*?\]);\s*const/);
    if (match) {
        let arrStr = match[1];
        // Clean up any trailing commas or syntax that strict JSON might hate if we try to parse it.
        // Actually, we can just evaluate it since it's JS.
        const LVS = eval(arrStr);
        console.log(JSON.stringify(LVS, null, 2));
    } else {
        console.log("Could not find LVS array.");
    }
} catch (e) {
    console.error(e);
}
