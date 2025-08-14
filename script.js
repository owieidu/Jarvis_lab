function sendCommand(){
    let cmd = document.getElementById("commandInput").value;
    let output = document.getElementById("output");
    output.innerHTML += "<p><b>Você:</b> " + cmd + "</p>";
    output.innerHTML += "<p><b>Jarvis:</b> Comando '" + cmd + "' recebido e processado.</p>";
    document.getElementById("commandInput").value = "";
}