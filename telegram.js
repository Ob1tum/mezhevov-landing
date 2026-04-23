document.addEventListener('DOMContentLoaded', () => {
    const tgForm = document.getElementById('tg-form');
    const tgName = document.getElementById('tg-name');
    const tgContact = document.getElementById('tg-contact');
    const tgSuccess = document.getElementById('tg-success');
    const tgError = document.getElementById('tg-error');
    
    if (tgForm) {
        const submitBtn = tgForm.querySelector('button[type="submit"]');
        
        tgForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // ВАЖНО: Замените эти данные на ваши!
            // 1. Создайте бота через @BotFather в Telegram и скопируйте токен.
            // 2. Узнайте свой ID через бота @userinfobot (напишите ему /start).
            const BOT_TOKEN = '8669918039:AAFuTc-jgCRhZL7L6zFJuofGBvJ48SlH2i8'; // Вставьте новый токен от BotFather
            const CHAT_ID = '-5141357694'; // Вставьте ВАШ личный ID от @userinfobot

            if (BOT_TOKEN === 'ВАШ_НОВЫЙ_ТОКЕН' || CHAT_ID === 'ВАШ_ЛИЧНЫЙ_CHAT_ID') {
                alert('Для работы формы нужно указать токен бота и ВАШ личный chat_id в файле telegram.js');
                return;
            }

            const name = tgName.value.trim();
            const contact = tgContact.value.trim();
            const pageTitle = document.title;

            const message = `🚀 <b>Новая заявка с сайта!</b>\n\n<b>Имя:</b> ${name}\n<b>Контакт:</b> ${contact}\n<b>Страница:</b> ${pageTitle}`;

            const originalBtnText = submitBtn.innerText;
            submitBtn.innerText = 'Отправка...';
            submitBtn.disabled = true;
            tgSuccess.classList.add('hidden');
            tgError.classList.add('hidden');

            try {
                const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ chat_id: CHAT_ID, text: message, parse_mode: 'HTML' })
                });

                if (!response.ok) throw new Error('Ошибка сети');
                
                tgSuccess.classList.remove('hidden');
                tgForm.reset();
            } catch (error) {
                tgError.classList.remove('hidden');
                console.error('Ошибка:', error);
            } finally {
                submitBtn.innerText = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }
});