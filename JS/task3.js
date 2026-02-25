var mapUA = {
    'а': 'a', 'б': 'b', 'в': 'v', 'г': 'h', 'ґ': 'g', 'д': 'd', 'е': 'e', 'є': 'ie',
    'ж': 'zh', 'з': 'z', 'и': 'y', 'і': 'i', 'ї': 'i', 'й': 'i', 'к': 'k', 'л': 'l',
    'м': 'm', 'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u',
    'ф': 'f', 'х': 'kh', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': "shch", "ь": "", "ю": "iu", "я": "ia" 
}

function translit(s) {
    var res = '';
    for (var i = 0; i < s.length; i++) {
        var ch = s[i];
        if (mapUA[ch]) res+= mapUA[ch];
        else res+= ch; 
    }
    return res;
}

function digits3(){
    var d ="";
    d+= Math.floor(Math.random() * 10);
    d+= Math.floor(Math.random() * 10);
    d+= Math.floor(Math.random() * 10);
    return d;
}

function cleanText(s) {
    s = s.toLowerCase();
    s = s.replace(/\s+/g, ' ');  // убраем пробелы
    s = translit(s);

    s = s.replace(/[^a-z0-9\s]/g, '');  // оставляем только a-z, 0-9 и точку
    return s;
}

function gen() {
    var name = document.getElementById('name').value;
    var surname = document.getElementById('surname').value;
   
    name = cleanText(name);
    surname = cleanText(surname);

    if (name.length == 0 || surname.length == 0) {
        document.getElementById('out').innerText = 'Помилка: введи ім’я та прізвище.';
        return;
    }

    var login = name + '.' + surname + digits3();
    document.getElementById('out').innerText = 'Згенерований логін: ' + login;
}