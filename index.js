const { Client, GatewayIntentBits } = require('discord.js');
const express = require('express');

// 1. إعداد سيرفر الويب المخصص لموقع Render ليبقى البوت شغالاً 24 ساعة
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('🚀 بوت الفعاليات شغال أونلاين 24 ساعة بنجاح!');
});

app.listen(port, () => {
    console.log(`سيرفر الويب يعمل على المنفذ ${port}`);
});

// 2. إعداد كود البوت الأساسي
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.once('ready', () => {
    console.log(`✅ تم تشغيل البوت بنجاح باسم: ${client.user.tag}`);
});

// 3. فكرة الفعاليات والألعاب البسيطة
client.on('messageCreate', (message) => {
    // تجاهل رسائل البوتات الأخرى
    if (message.author.bot) return;

    // أمر 1: لعبة حجرة ورقة مقص
    if (message.content === 'فعالية مقص') {
        const choices = ['💎 حجر', '📜 ورقة', '✂️ مقص'];
        const botChoice = choices[Math.floor(Math.random() * choices.length)];
        message.reply(`أنا اخترت: **${botChoice}**! وش اخترت أنت؟ 😎`);
    }

    // أمر 2: لعبة رقم الحظ
    if (message.content === 'رقم الحظ') {
        const luckyNumber = Math.floor(Math.random() * 10) + 1;
        message.reply(`🎰 رقم حظك اليوم هو: **${luckyNumber}** من 10!`);
    }

    // أمر 3: فعاليات الأسئلة (سؤال عشوائي)
    if (message.content === 'سؤال') {
        const questions = [
            '🤔 لو خيروك: تلعب بـ 30 فريم طول حياتك أو تترك الألعاب الموبايل نهائياً؟',
            '🔥 وش أفضل سكن عندك في فورتنايت أو فري فاير؟',
            '🎮 وش أطلق ماب لعبته في روبلوكس حتى الآن?'
        ];
        const randomQuestion = questions[Math.floor(Math.random() * questions.length)];
        message.reply(randomQuestion);
    }
});

// 4. تشغيل البوت بالتوكن المباشر الّذي تعودت عليه
// امسح الجملة العربية بالكامل وحط التوكن حقك داخل علامتين التنصيص كذا: "TOKEN_HERE"
client.login("MTUxMzA0MzQzNjgxNzYxMjg4MA.GXQHpE.JsAfzqf0My0ZWxHzM2Z_lA0y8T04amHNh1fjF4");
