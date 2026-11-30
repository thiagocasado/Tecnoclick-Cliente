const pedido = JSON.parse(sessionStorage.getItem("pedido"))
const pedidoId = document.querySelector("#pedido-id")
const cliente = document.querySelector("#cliente")
const fecha = document.querySelector("#fecha")
const productosTicket = document.querySelector("#productos-ticket")
const total = document.querySelector("#total")
const botonImprimir = document.querySelector("#boton-imprimir")
console.log(pedido)

pedidoId.textContent = pedido.pedidoId
cliente.textContent = pedido.cliente
fecha.textContent = new Date(pedido.fecha).toLocaleString("es-AR")

pedido.productos.forEach(function(producto){
    const fila = document.createElement("p")

    fila.textContent = `${producto.nombre} - ${producto.cantidad} x $${producto.precioUnitario}`;
    productosTicket.appendChild(fila);

})
total.textContent = `$${pedido.total.toLocaleString("es-AR")}`

function imprimirTicket(){
    const {jsPDF} = window.jspdf;
    const doc = new jsPDF()
    /*distancia de arriba de 20px */ 
    let y = 20;

    doc.setFontSize(20);
    doc.text("Tecnoclick - Ticket de compra", 20 , y)
    
    /* aumento para evitar la superposicion */
    y += 15
    doc.setFontSize(12)
    doc.text(`Pedido N° ${pedido.pedidoId}`,20, y)
    
    y+=10
    doc.text(`Cliente: ${pedido.cliente}`, 20, y);
    
    y += 10;
    doc.text(`Fecha: ${new Date(pedido.fecha).toLocaleString("es-AR")}`, 20, y);

    y += 15;
    doc.text("Productos:", 20, y);
    
    y += 10;
    pedido.productos.forEach(function(producto){
        doc.text(`${producto.nombre} - ${producto.cantidad} x $${producto.precioUnitario}`, 20 ,y)
        y +=20;
    })

    y += 10;
    doc.setFontSize(16)
    doc.text(`TOTAL: $${pedido.total.toLocaleString("es-AR")}`,20,y)
    doc.save(`ticket_${pedido.pedidoId}.pdf`)
}
botonImprimir.addEventListener("click", imprimirTicket)
const botonVolver = document.querySelector("#boton-volver")

botonVolver.addEventListener("click", function(){
    sessionStorage.removeItem("pedido")
    sessionStorage.removeItem("nombreCliente")
    window.location.href = "index.html"
})