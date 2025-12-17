export default function Card({
    nombre = "Paloma",
    email = "paloma@email.com",
    avatar = "https://www.anicura.es/cdn-cgi/image/f=auto,fit=cover,w=520,h=520,g=auto,sharpen=1/AdaptiveImages/powerinit/52437/_SNI2031.jpg?stamp=a2efc90c9d13cd9fdc0f5f7a2e3b2231238dc8cf"
}) {
    return (
        <div className="card" style={{ width: "18rem" }}>
            <img src={avatar} className="card-img-top" alt={nombre} />
                <div className="card-body">
                    <h5 className="card-title">{nombre}</h5>
                    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                    <a href={email} class="btn btn-primary">Enviar email</a>
                </div>
        </div>
    );
}