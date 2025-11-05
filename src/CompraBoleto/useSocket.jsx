import { useEffect, useState } from "react";
import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";

export const useSocket = () => {
    const [stompClient, setStompClient] = useState(null);
    const [asientos, setAsientos] = useState({});

    useEffect(() => {
        const socket = new SockJS("http://localhost:8080/ws");
        const client = new Client({
            webSocketFactory: () => socket,
            reconnectDelay: 5000,
            onConnect: () => {
                client.subscribe("/topic/actualizarAsientos", (mensaje) => {
                    setAsientos(JSON.parse(mensaje.body));
                });

                client.publish({
                    destination: "/app/estadoInicial",
                    body: "{}",
                });
            },
        });

        client.activate();
        setStompClient(client);

        return () => client.deactivate();
    }, []);

    return { stompClient, asientos };
};