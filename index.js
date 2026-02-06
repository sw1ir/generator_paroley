let password_otobragenie = document.getElementById('password')
let username = document.getElementById("username");
let otchet = document.getElementById("otchet");
let alpabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let spec_Alpabet = "!%&#$+*'()"
let passwords = []
loginUser=""
let passwordChart = null;

let statisticsContainer = document.getElementById("statisticsContainer");
let totalPasswordsElement = document.getElementById("totalPasswords");
let totalCharsElement = document.getElementById("totalChars");
let uniqueCharsElement = document.getElementById("uniqueChars");
let typeDistributionElement = document.getElementById("typeDistribution");
let topSymbolsElement = document.getElementById("topSymbols");

let randomm = function getRandomIndex(alphabet) {
   let max = alphabet.length;
   const randomBuffer = new Uint32Array(1)
   window.crypto.getRandomValues(randomBuffer)
   let index = randomBuffer[0] % max
   return alphabet[index];
}

function analyzeStatistics() {
    if (passwords.length === 0) return null;
    
    let allChars = passwords.join('');
    let totalChars = allChars.length;
    
    let charCounts = {};
    for (let char of allChars) {
        charCounts[char] = (charCounts[char] || 0) + 1;
    }
    
    let sortedChars = Object.entries(charCounts)
        .sort((a, b) => b[1] - a[1]);
    
    let specialCount = 0;
    let letterCount = 0;
    let otherCount = 0;
    
    for (let char of allChars) {
        if (spec_Alpabet.includes(char)) {
            specialCount++;
        } else if (alpabet.includes(char.toUpperCase())) {
            letterCount++;
        } else {
            otherCount++;
        }
    }
    
    return {
        totalPasswords: passwords.length,
        totalChars: totalChars,
        uniqueChars: sortedChars.length,
        sortedChars: sortedChars,
        specialCount: specialCount,
        letterCount: letterCount,
        otherCount: otherCount
    };
}

function updateStatistics() {
    let stats = analyzeStatistics();
    if (!stats) return;
    
    totalPasswordsElement.textContent = stats.totalPasswords;
    totalCharsElement.textContent = stats.totalChars;
    uniqueCharsElement.textContent = stats.uniqueChars;
    
    typeDistributionElement.innerHTML = `
        Специальные символы: ${stats.specialCount} (${(stats.specialCount/stats.totalChars*100).toFixed(1)}%)<br>
        Английские буквы: ${stats.letterCount} (${(stats.letterCount/stats.totalChars*100).toFixed(1)}%)<br>
        Прочие символы: ${stats.otherCount} (${(stats.otherCount/stats.totalChars*100).toFixed(1)}%)
    `;
    
    topSymbolsElement.innerHTML = '';
    let top10 = stats.sortedChars.slice(0, 10);
    
    top10.forEach(([char, count], index) => {
        let percentage = (count / stats.totalChars * 100).toFixed(2);
        let type = spec_Alpabet.includes(char) ? 'спец' : 
                   alpabet.includes(char.toUpperCase()) ? 'буква' : 'другой';
        
        topSymbolsElement.innerHTML += `
            ${index+1}. '${char}' (${type}): ${count} (${percentage}%)<br>
        `;
    });
    
    updateChart(stats);
}

function updateChart(stats) {
    let ctx = document.getElementById('passwordChart').getContext('2d');
    
    let labels = [];
    let frequencies = [];
    let colors = [];
    
    let top15 = stats.sortedChars.slice(0, 15);
    
    top15.forEach(([char, count]) => {
        labels.push(char);
        frequencies.push(count);
        
        if (spec_Alpabet.includes(char)) {
            colors.push('#ff6b6b'); 
        } else if (alpabet.includes(char.toUpperCase())) {
            colors.push('#4ecdc4'); 
        } else {
            colors.push('#ffe66d'); 
        }
    });
    
    if (passwordChart) {
        passwordChart.destroy();
    }
    
    passwordChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Частота символов',
                data: frequencies,
                backgroundColor: colors,
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'РАСПРЕДЕЛЕНИЕ СИМВОЛОВ'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Количество'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Символы'
                    }
                }
            }
        }
    });
}

document.getElementById("generate").addEventListener("click", () => {
   login = username.value;
   if (login.length < 3) {
      alert("Логин должен быть длинее 2 символов")
      return
   }
   loginUser = login
   let password = ""
   password =
     randomm(login) +
     randomm(login) +
     randomm(alpabet) +
     randomm(alpabet) +
     randomm(alpabet) +
     randomm(spec_Alpabet) +
     randomm(spec_Alpabet) + 
     randomm(spec_Alpabet);
   
   passwords.push(password)
   password_otobragenie.textContent = `Ваш пароль: ${password}`
   document.getElementById("generate100Pass").style.display = "block"; 
   document.getElementById("generateOtchet").style.display = "block";
   otchet.textContent = `Вы сгенерировали ${passwords.length} паролей`
   console.log(passwords);
});

document.getElementById("generate100Pass").addEventListener("click", () => {
   for (let i = 0; i < 100; i++){
      let password = "";
      password =
        randomm(loginUser) +
        randomm(loginUser) +
        randomm(alpabet) +
        randomm(alpabet) +
        randomm(alpabet) +
        randomm(spec_Alpabet) +
        randomm(spec_Alpabet) +
        randomm(spec_Alpabet);

      passwords.push(password);
   }
   otchet.textContent = `Вы сгенерировали ${passwords.length} паролей`;
   
   if (statisticsContainer.style.display !== "none") {
       updateStatistics();
   }
   
   console.log(passwords)
});

document.getElementById("generateOtchet").addEventListener("click", () => {
   if (passwords.length === 0) {
       alert("Сначала сгенерируйте хотя бы один пароль!");
       return;
   }
   
   statisticsContainer.style.display = "block";
   updateStatistics();
});