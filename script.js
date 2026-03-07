const WEBHOOK_URL = "https://discord.com/api/webhooks/1477265111226908716/dzgfyrzqDeKQwgii3R6WoZpmL_9ej1lYCBkR6iITL4FNY1dJWyyGLy0RnVn914rpewu1";

let timeLeft = 900; 
let timerInterval;

const startBtn = document.getElementById('start-btn');
const startScreen = document.getElementById('start-screen');
const examForm = document.getElementById('exam-form');
const timerDisplay = document.getElementById('timer');
const discordNick = document.getElementById('discord-nick');

startBtn.addEventListener('click', () => {
    if(discordNick.value.length < 3) {
        alert("Podaj swój nick z Discorda!");
        return;
    }

    startScreen.classList.add('hidden');
    examForm.classList.remove('hidden');
    timerDisplay.style.display = 'block';

    timerInterval = setInterval(() => {
        timeLeft--;
        let min = Math.floor(timeLeft / 60);
        let sec = timeLeft % 60;
        timerDisplay.textContent = `${min}:${sec < 10 ? '0' : ''}${sec}`;

        if(timeLeft <= 0) {
            clearInterval(timerInterval);
            alert("Czas minął! Arkusz wysyła się automatycznie.");
            submitExam();
        }
    }, 1000);
});

examForm.addEventListener('submit', (e) => {
    e.preventDefault();
    submitExam();
});

function submitExam() {
    clearInterval(timerInterval);
    
    let results = "";
    const answers = examForm.querySelectorAll('textarea');
    answers.forEach((area, index) => {
        results += `**Pytanie ${index+1}:**\n${area.value}\n\n`;
    });

    const payload = {
        username: "CPD ACADEMY SYSTEM",
        embeds: [{
            title: "🔵 NOWY EGZAMIN TEORETYCZNY",
            color: 23295,
            fields: [
                { name: "Kandydat", value: `\`${discordNick.value}\``, inline: true },
                { name: "Wynik", value: "Przesłano do oceny FTO", inline: true },
                { name: "Treść odpowiedzi", value: results.substring(0, 1000) }
            ],
            timestamp: new Date()
        }]
    };

    fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    }).then(() => {
        alert("Egzamin wysłany! Możesz zamknąć stronę.");
        
        // Próba zamknięcia okna
        window.close();
        
        // Ekran zastępczy na wypadek blokady window.close() przez przeglądarkę
        document.body.innerHTML = `
            <div style="display: flex; justify-content: center; align-items: center; height: 100vh; background-color: #0b0f19; color: #e2e8f0; font-family: sans-serif; text-align: center;">
                <div style="background: #161b22; padding: 40px; border-radius: 12px; border-top: 6px solid #10b981; box-shadow: 0 15px 35px rgba(0,0,0,0.8);">
                    <h1 style="color: #10b981; margin-top: 0;">✔️ WYSŁANO POMYŚLNIE</h1>
                    <p style="font-size: 18px; color: #cbd5e1; margin-top: 20px;">
                        Twój arkusz został przekazany do FTO.<br><br>
                        <strong>Możesz teraz bezpiecznie zamknąć tę kartę.</strong>
                    </p>
                </div>
            </div>
        `;
    }).catch(() => {
        alert("Błąd podczas wysyłania! Sprawdź czy Webhook URL jest poprawny.");
    });
}
