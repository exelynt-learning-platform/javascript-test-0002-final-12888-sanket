function printPattern() {
    for (let i = 5; i >= 1; i--) {
        let line = '';
        
        for (let s = 0; s < 5 - i; s++) {
            line += ' ';
        }

        for (let j = 1; j <= i; j++) {
            line += j + ' ';
        }
        for (let j = i - 1; j >= 1; j--) {
            line += j + ' ';
        }
        
        console.log(line.trim());
    }
}

printPattern();
