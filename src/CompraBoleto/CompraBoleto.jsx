import { useState } from "react";
import "./CompraBoleto.css";
import Asiento from "./Asiento";
import BotonCompra from "./BotonCompra.jsx";
import { useSocket } from "./useSocket";

const CompraBoleto = () => {
    const { stompClient, asientos } = useSocket();
    const [asientosSeleccionados, setAsientosSeleccionados] = useState([]);

    const toggleAsiento = (asiento) => {
        if (!asientos[`CineMacon-${asiento}`]) return;
        setAsientosSeleccionados((prev) =>
            prev.includes(asiento)
                ? prev.filter((a) => a !== asiento)
                : [...prev, asiento]
        );
    };

    const aceptarCompra = () => {
        if (stompClient && stompClient.connected && asientosSeleccionados.length > 0) {
            asientosSeleccionados.forEach((asiento) => {
                stompClient.publish({
                    destination: "/app/comprarBoleto",
                    body: JSON.stringify({ asientoId: asiento }),
                });
            });
            setAsientosSeleccionados([]);
        }
    };

    return (
        <div className="compra-boleto-container">
            {/* Llamada al componente hijo Asiento */}
            {[...Array(100)].map((_, i) => {
                const id = i + 1;
                return (
                    <Asiento
                        key={id}
                        id={id}
                        disponible={asientos[`CineMacon-${id}`]}
                        seleccionado={asientosSeleccionados.includes(id)}
                        onClick={toggleAsiento}
                    />
                );
            })}

            {/* Llamada al componente hijo BotonCompra */}
            <BotonCompra
                cantidad={asientosSeleccionados.length}
                onClick={aceptarCompra}
            />
        </div>
    );
};

export default CompraBoleto;