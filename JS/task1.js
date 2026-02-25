var Unit = {
    B:1,
    KB:1024,
    MB:1024*1024,
    GB:1024*1024*1024,
    TB:1024*1024*1024*1024
}
function run(){
    var value = parseFloat(document.getElementById("v").value);
    var fromUnit = document.getElementById("from").value;
    var toUnit = document.getElementById("to").value;
    if(isNaN(value)){
        alert("Будь ласка, введіть числове значення.");
        return;
    }
    var bytes = value * Unit[fromUnit];
    var res = bytes / Unit[toUnit];
    var pretty = res.toFixed(2);
    document.getElementById("out").textContent = value + " " + fromUnit + " = " + pretty + " " + toUnit;
}