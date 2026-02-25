function inRange0_100(x) {
    return !isNaN(x) && x >= 0 && x <= 100;
}

function calcGrade() {
    var h=parseFloat(document.getElementById("h").value);
    var k=parseFloat(document.getElementById("k").value);
    var e=parseFloat(document.getElementById("e").value);

    var wh=parseFloat(document.getElementById("wh").value);
    var wk=parseFloat(document.getElementById("wk").value);
    var we=parseFloat(document.getElementById("we").value);

    if (!inRange0_100(h) || !inRange0_100(k) || !inRange0_100(e)) {
        document.getElementById("out").textContent = "Помилка: Введіть числа від 0 до 100 для оцінок.";
        return;
    }

    
  if (isNaN(wh) || isNaN(wk) || isNaN(we) || wh < 0 || wk < 0 || we < 0) {
    document.getElementById("out").textContent = "Помилка: ваги мають бути числами (>=0).";
    return;
  }

  var sumW = wh + wk + we;
  if (sumW !== 100) {
    document.getElementById("out").textContent =
      "Помилка: сума ваг повинна бути 100. Зараз: " + sumW;
    return;
  }

  var result = h * (wh/100) + k * (wk/100) + e * (we/100);
  result = Math.round(result * 100) / 100;

  var level = "";
  if (result >= 90) level = "Відмінно";
  else if (result >= 75) level = "Добре";
  else if (result >= 60) level = "Задовільно";
  else level = "Незадовільно";

  document.getElementById("out").textContent =
    "Підсумкова оцінка: " + result + "\n" +
    "Рівень: " + level;
}