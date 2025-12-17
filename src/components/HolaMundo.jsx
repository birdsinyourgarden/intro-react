export default function HolaMundo({ mensaje = "hola mundo", color = "black", tamaño="24px" }) {
    return <h1 style={{ color: color, fontSize: tamaño}}>{mensaje}</h1>
}