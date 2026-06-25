import { WebSocket } from "ws";


function sendJson(socket, payload) {
    if (socket.readState != WebSocket.OPEN) return;

    try {
        socket.send(JSON.stringify(payload));
    } catch (err) {
        console.error("Failed to send JSON", err);
    }
};


function braodcast(wss, payload) {
    for (const client of wss.clients) {
        if (client.readState != WebSocket.OPEN) return;

        client.send(JSON.stringify(payload));
    }
}


export function attachWebSocketServer(server) {
    const wss = new WebSocket.Server({ server, path: '/ws', maxPayload: 1024 * 1024 });

    wss.on('connection', (socket) => {
        sendJson(socket, 'welcome');
        socket.on('error', console.error);
    });

    function broadcastMatchCreated(match) {
        braodcast(wss, { type: 'match_created', data: match });
    }

    return { broadcastMatchCreated };
}


