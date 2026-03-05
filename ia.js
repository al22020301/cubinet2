document.getElementById("analizar").onclick=function(){
const consulta=document.getElementById("consulta").value;

document.getElementById("resultado").value=
"Consulta: "+consulta+"\n\n"+
"Resultado del análisis IA:\n"+
"- Riesgo medio\n"+
"- Revisar progreso del proyecto";
};