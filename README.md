<div align="center">
  <table style="width:100%; border:none; background-color:transparent;">
    <tr>
      <td style="width:20%; text-align:left; border:none;">
        <img src="img/iz.png" alt="Logo SEP/TecNM" width="120">
      </td>
      <td style="width:60%; text-align:center; border:none;">
        <h2>TECNOLÓGICO NACIONAL DE MÉXICO</h2>
        <h3>INSTITUTO TECNOLÓGICO DE OAXACA</h3>
      </td>
      <td style="width:20%; text-align:right; border:none;">
        <img src="img/de.png" alt="Logo ITO" width="100">
      </td>
    </tr>
  </table>
<br>
<p><b>CARRERA:</b></p>
  <p>INGENIERÍA EN SISTEMAS COMPUTACIONALES</p>
<br>
<p><b>MATERIA:</b> PROGRAMACIÓN WEB</p>
<br>
<p><b>PRESENTA:</b></p>
  <p><b>MEIXUEIRO CRUZ ARTURO DANIEL</b></p>
<br>
<p><b>NOMBRE DEL CATEDRÁTICO:</b> MARTINEZ NIETO ADELINA</p>
<br>
<p><b>ACTIVIDAD:</b> Actividad 5 - Introducción a React</p>
<br><br>
</div>
<div align="right">
  <p>10 DE JULIO DEL 2026</p>
</div>

# Introducción a React - Mini Aplicación con Componentes Dinámicos

**Descripción:**
Desarrolle una aplicacion pequeña que funciona como un contador interactivo que permita al usuario aumentar, disminuir o reiniciar el contador en la pantalla, ademas guarda los valores dentro de un historial registrando la hora exacta

La aplicación cumple con todos los requerimientos técnicos de React solicitados:

Componente funcional simple: El titulo de contador insano es rendirizado por el header simple

Componente con Props: Usamos infodrops para que tome el valor del contador y los conteos guardados mostrandolos en tiempo real.

Estado (useState): Es el que maneja el valor numerico del contador y guarda en un arreglo los registros capturados

Lista dinámica (.map()): Va generando el historial en orden

## Preguntas de la Actividad

**a) ¿Qué diferencia hay entre props y state en React?**
Los props son datos que se pasan de un componente principal a uno secundario, no se pueden cambiar dentro del que los recibe y sirve para configurar o personalizar componentes, mientras que un state es un dato interno tambien inmodificable que maneja el propio componente.

**b) ¿Por qué es importante usar una key al renderizar una lista de elementos?**
La key ayuda a react a identificar cada elemento en una lista, esto le permite a react no sufra en el renderizado y acutaliza solo los elementos que cambiaron en lugar de estar renderizando a cada rato.

**c) Explica con tus propias palabras qué hace la función useState y da un ejemplo de dónde la usaste en tu mini aplicación.**
Usestate es un hook que permite agregarle estados a componentes que funcionen, nos da un array con 2 elementos el valor actual del estado y su funcion para actualizarlo, cada vez que llamamos a la funcion para actualizar react renderiza otra vez el componenete con el nuevo valor.

La uso 2 veces, primero para que el contador inicie en 0 y los valores vallan cambiando, y para guardar los registros de numeros contados ya que el arreglo aumenta poco a poco

**d) Enlace github
https://github.com/meixueirocruzarturodaniel/-t3_act5_react

**e) Enlace gitpages
https://meixueirocruzarturodaniel.github.io/-t3_act5_react/
