const proyectos=[
{nombre:"Proyecto A",objetivo:"Lanzar producto",responsable:"Juan",inicio:"01/01/2024",fin:"01/04/2024",progreso:30,estado:"Activo"},
{nombre:"Proyecto B",objetivo:"Mejorar sistema",responsable:"Ana",inicio:"02/02/2024",fin:"06/06/2024",progreso:70,estado:"En Progreso"}
];

function pintarTabla(lista){
const tabla=document.getElementById("tablaProyectos");
tabla.innerHTML="";
lista.forEach(p=>{
tabla.innerHTML+=`
<tr>
<td>${p.nombre}</td>
<td>${p.objetivo}</td>
<td>${p.responsable}</td>
<td>${p.inicio}</td>
<td>${p.fin}</td>
<td><div class="barra"><div class="relleno" style="width:${p.progreso}%"></div></div></td>
<td>${p.estado}</td>
<td><button onclick="ver('${p.nombre}')">Ver</button></td>
</tr>`;
});
}

function ver(nombre){
alert("Proyecto: "+nombre);
}

pintarTabla(proyectos);