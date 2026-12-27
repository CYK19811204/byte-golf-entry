import fs from 'node:fs';
const [name] = fs.readdirSync('/input');
const text = fs.readFileSync('/input/' + name, 'utf8');
const answer = text.replace(/[^\n]+/g, line => [...line].reverse().join(''));
fs.writeFileSync('/output/' + name.replace('in', 'out'), answer.replace(/[^\n]$/, '$&\n'));
