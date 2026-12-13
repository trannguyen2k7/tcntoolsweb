const canvas = document.querySelector("#wheelCanvas")
const input = document.querySelector("#options")
const confirmButton = document.querySelector("#confirmButton");
const spinButton = document.querySelector("#spinButton");
const resultBox = document.querySelector("#resultBox");
const winner = document.querySelector("#winner");
const ctx = canvas.getContext("2d");



function drawDefaultWheel() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const angle = (Math.PI * 2) / 7;

    for (let i = 0; i < 7; i++) {
        const startAngle = i * angle;
        const endAngle = startAngle + angle;

        const x = centerX + radius * Math.cos(startAngle);
        const y = centerY + radius * Math.sin(startAngle);

        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(x, y);
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.lineTo(centerX, centerY);

        ctx.fillStyle = colors[i];
        ctx.fill();
        ctx.stroke();

    }
}






const centerX = 200;
const centerY = 200;
const radius = 180;
const textRadius = radius * 0.65;
const colors = ["red", "orange", "yellow", "green", "blue", "indigo", "violet"];

let options = [];
let rotation = 0;


confirmButton.addEventListener("click", function () {
    options = input.value.split("\n")
        .map(item => item.trim())
        .filter(item => item !== "");

    if (options.length === 0) return;
    rotation = 0;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const angle = (Math.PI * 2) / options.length;

    for (let i = 0; i < options.length; i++) {
        const startAngle = i * angle;
        const endAngle = startAngle + angle
        const midAngle = startAngle + angle / 2;


        const x = centerX + radius * Math.cos(startAngle);
        const y = centerY + radius * Math.sin(startAngle);
        const textX = centerX + textRadius * Math.cos(midAngle);
        const textY = centerY + textRadius * Math.sin(midAngle)

        ctx.beginPath();

        ctx.moveTo(centerX, centerY);

        ctx.lineTo(x, y);

        ctx.arc(
            centerX,
            centerY,
            radius,
            startAngle,
            endAngle
        );

        ctx.lineTo(centerX, centerY);


        ctx.fillStyle = colors[i % colors.length];
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#222";
        ctx.font = "16px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillText(options[i], textX, textY);

    }
});



function drawWheel() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();

    ctx.translate(centerX, centerY);
    ctx.rotate(rotation);
    ctx.translate(-centerX, -centerY);

    const angle = (Math.PI * 2) / options.length;

    for (let i = 0; i < options.length; i++) {
        const startAngle = i * angle;
        const endAngle = startAngle + angle
        const midAngle = startAngle + angle / 2;


        const x = centerX + radius * Math.cos(startAngle);
        const y = centerY + radius * Math.sin(startAngle);
        const textX = centerX + textRadius * Math.cos(midAngle);
        const textY = centerY + textRadius * Math.sin(midAngle)

        ctx.beginPath();

        ctx.moveTo(centerX, centerY);

        ctx.lineTo(x, y);

        ctx.arc(
            centerX,
            centerY,
            radius,
            startAngle,
            endAngle
        );

        ctx.lineTo(centerX, centerY);


        ctx.fillStyle = colors[i % colors.length];
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#222";
        ctx.font = "16px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillText(options[i], textX, textY);

    }
    ctx.restore();
}

spinButton.addEventListener("click", function () {
    if (options.length === 0) return;

    const startRotation = rotation;
    const extraRotation = Math.PI * 2 * 6 + Math.random() * Math.PI * 2;

    const targetRotation = startRotation + extraRotation;

    const duration = 4000;
    const startTime = performance.now();

    function animate(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const easeOut = 1 - Math.pow(1 - progress, 3);


        rotation = startRotation + (targetRotation - startRotation) * easeOut;

        drawWheel();
        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            setTimeout(function () {
                const angle = (Math.PI * 2) / options.length;

                const pointerAngle = -Math.PI / 2;
                const relativeAngle = ((pointerAngle - rotation) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);

                const winnerIndex = Math.floor(relativeAngle / angle);

                winner.textContent = options[winnerIndex];
                resultBox.hidden = false;

            }, 1000);
        }
    }
    requestAnimationFrame(animate);
});


drawDefaultWheel();




























