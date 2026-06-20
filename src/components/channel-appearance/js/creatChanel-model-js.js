
        // دکمه باز و بسته شدن طراحی و داشبورد
        const drawChanelBtn = document.getElementById('draw-chanel-btn');
        drawChanelBtn.addEventListener('click', () => {
            document.getElementById('draw-chanel-dashboard').style.display = 'flex';
        });
        // رنگ پشضمینه بخش ها
        const inputColor = document.getElementById("color");
        const card = document.getElementById("card");
        const playListCard = document.getElementById("playList");
        const newsCard = document.getElementById("newsPage");
        inputColor.addEventListener("input", () => {
            card.style.backgroundColor = inputColor.value;
            playListCard.style.backgroundColor = inputColor.value;
            newsCard.style.backgroundColor = inputColor.value;
        });


        // مقدار گرد بودن لبه ها:
        const inputRange = document.getElementById("number");
        inputRange.addEventListener("input", () => {
            card.style.borderRadius = inputRange.value;
            console.log(card.style.borderRadius);
        });
        // پیشنمایش بدون خطوط دور
        const checkbox = document.getElementById("noneBorder");
        checkbox.addEventListener("input", () => {
            card.style.border = 0;
        });
        // رنگ پس ضمینه دکمه فاللو
        const inputColorFallowBtn = document.getElementById("background-fallow-btn-input");
        const fallowBtn = document.getElementById("fallow-btn");
        inputColorFallowBtn.addEventListener("input", () => {
            fallowBtn.style.backgroundColor = inputColorFallowBtn.value;
        });
        // رنگ دکمه نوتیفیکیشن

        const inputColorNotufBtn = document.getElementById("background-notif-btn-input");
        const notifBtn = document.getElementById("notif");
        inputColorNotufBtn.addEventListener("input", () => {
            notifBtn.style.backgroundColor = inputColorNotufBtn.value;
        });
        // متن روی دمکه دنبال کردن
        const c = document.getElementById("textFallowBtn-input");
        const v = document.getElementById("fallow-btn");
        c.addEventListener("input", () => {
            v.innerText = c.value;
        });
        // c
        const borderColorInput = document.getElementById("color-border");
        const borderD = document.getElementById("discription");
        const borderPL = document.getElementById("playList");
        const borderN = document.getElementById("newsPage");


        borderColorInput.addEventListener("input", () => {
            borderD.style.borderColor = borderColorInput.value;
            borderPL.style.borderColor = borderColorInput.value;
            borderN.style.borderColor = borderColorInput.value;

        });
        const borderWidthInput = document.getElementById("width-border");
        borderWidthInput.addEventListener("input", () => {
            let x = borderColorInput.value;
            borderD.style.borderWidth = x;
        });