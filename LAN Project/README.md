![Project diagram](Diagram.png)

# 💬 LAN Terminal Chat

A text-based chat application that uses TCP sockets for group messages and direct peer-to-peer messages. The server listens for group-chat clients on port `5512`. Direct messages use a separate connection on port `2009`.

## 🗂️ Project files

| File or folder | Purpose |
|---|---|
| `Server.py` | Accepts group-chat connections, handles `!LIST` and DM requests, broadcasts messages, and exports server messages. |
| `Client.py` | Connects to the server, sends commands and messages, receives server messages, and starts the DM flow. |
| `DM.py` | Listens for a direct connection and sends and receives DM messages. |
| `DM_RECEIVE.py` | Connects to the other user’s DM listener and sends and receives DM messages. |
| `EXPORT/` | Created automatically for exported chat messages. The path is relative to the directory the script is run from. |
| `README.md` | Project documentation. |
| `Diagram.png` | Project architecture diagram. |

The scripts use Python standard-library modules. `Server.py` imports `tkinter`, but does not create a GUI. No third-party packages are used by the current chat code.

## 🔄 How the project flows

### 1. Start the server

Run `Server.py`. It asks for an IP address to bind to and listens on port `5512`. For each client that connects, the server stores its socket and IP address and starts a handler thread. A separate background thread reads queued messages, writes them to the export file, and broadcasts them to connected clients.

### 2. Connect clients

Run `Client.py`. It asks the user to choose a terminal text color, then asks for the server IP address and port. The client starts a receiver thread while the main thread waits for keyboard input.

### 3. Send group messages

The client encodes entered messages as UTF-8 and sends them to the server. The server queues the received text, sender IP address, and receive time. The broadcast thread formats a line with the sender IP and timestamp, appends it to the server export, and sends it to connected clients.

The client also appends received server data to its own export file.

### 4. Request a direct message

Use `!LIST` to ask the server for the connected IP addresses and their current indexes. The client prints instructions for sending a DM request when `!DM` is entered. To request a DM, send `!DM:INDEX`, replacing `INDEX` with the target’s current list index.

The server sends a DM request to the selected client. That client is prompted to enter `y` or `n`:

- If accepted, the receiving client closes its group-chat connection and starts `DM.py` as a listener on port `2009`.
- The server sends the requester a message in the form `SERVER: DM |<target IP>`. The requesting client closes its group-chat connection and calls `DM_RECEIVE.py` to connect to that IP on port `2009`.
- If declined, the server sends a rejection message to the requester.

### How the DM process uses the three DM-related modules

The request starts in `Client.py`, but `DM.py` and `DM_RECEIVE.py` act as the two ends of a separate direct TCP connection:

1. The requester and target first remain connected to `Server.py` on port `5512`.
2. The requester enters `!LIST`, then `!DM:<index>`.
3. `Server.py` looks up the requested index in `ip_addresses` and sends the target a `DM REQUEST` message.
4. If the target accepts, `Client.py` closes the group-chat socket and calls `DM.DM_START()`.
5. `DM.py` binds to `0.0.0.0:2009`, listens, accepts the connection, and starts its receiver thread.
6. `Server.py` also sends `SERVER: DM |<target IP>` to the requester.
7. The requester’s `Client.py` closes its group-chat socket and calls `DM_RECEIVE.start(dm_ip)`.
8. `DM_RECEIVE.py` connects to the target on port `2009`. It has a sending loop and a separate daemon receiver thread. It does not contact the group-chat server while this DM connection is active.

Both DM programs can therefore exchange and log messages directly with the peer. The original server is no longer part of the message path after the two DM sockets connect.

### How the list works

`Server.py` keeps two parallel lists:

- `connections` contains the connected client sockets.
- `ip_addresses` contains the IP address reported for each socket.

The position of a client in both lists is its DM index. `!LIST` enumerates `ip_addresses`, so the client receives lines such as `[0]: 192.168.1.10`. `!DM:INDEX` uses that same position to select a socket and IP address. Because entries are removed when a client disconnects or is kicked, indexes are not permanent IDs and can change after a removal.

### 5. Exchange direct messages

`DM.py` binds to `0.0.0.0:2009`, accepts one connection, sends a `HELLO!` greeting, and starts a receiver thread. `DM_RECEIVE.py` connects to the target IP on port `2009` and starts its own receiver thread.

Each side can enter messages in the terminal. The sender writes its message to the export, and the receiver writes the received message with a timestamp and sender label. Direct messages travel over the peer connection, not through the group-chat broadcast thread.

## ⌨️ Commands

| Input | Current behavior |
|---|---|
| `!LIST` | Asks the server to send the connected IP addresses with indexes. |
| `!DM` | Sends the text `!DM` and prints instructions for the DM request process. |
| `!DM:INDEX` | Asks the server to send a DM request to the client at that index. |
| `y` | Accepts a DM request when prompted. |
| `n` | Declines a DM request when prompted. |
| `!CLOSE` | Closes the group-chat connection. In the DM scripts, it sends the text and then exits the process. |

The server uses the indexes from its current connection list. Those indexes can change when clients disconnect.

## 📤 Message exports

The scripts create the `EXPORT/` folder if it does not exist. They append messages to files in that folder.

- `Server.py` exports received group-chat payloads with the sender IP and timestamp.
- `Client.py` exports received server data.
- `DM.py` exports sent messages as `YOU` and received messages with the peer IP.
- `DM_RECEIVE.py` exports sent messages as `YOU` and received messages as `DM USER`. Its DM entries include a timestamp and message.

The server and DM scripts use `EXPORT.md` when it does not exist. If it already exists when a script starts, they select a date-named export file instead. `Client.py` uses a date-and-time name when `EXPORT.md` already exists.

## ⏱️ Client rate limit

`Client.py` starts a daemon thread that increments `rate_timer` once per second and resets it at `10`. The normal-message path checks whether `rate_limit > 10` and `rate_timer < 10`. When that condition is true, the client displays a wait message instead of sending the message. It resets `rate_limit` when `rate_timer` is `0` in that blocked path.

The name `timer_seconds` is used both for a module-level value and for a function. Defining the function replaces the value bound to that name. The counter used by the rate check is `rate_timer`.

## ⚠️ Error handling

### Removing clients and disconnects

- `Client.py` sends `!CLOSE` before closing its group-chat socket, allowing `Server.py` to find and remove that client through the same close path as an empty payload.
- `Server.py` removes a client by finding the socket’s index in `connections`, removing that socket, and removing the same index from `ip_addresses`. It then closes the socket and prints a disconnect message.
- The server also handles `ConnectionResetError` in the receiving loop and performs the same list removal. Its exception clause is written as `except ConnectionResetError or ConnectionAbortedError`; in Python this means `ConnectionResetError` is caught, while `ConnectionAbortedError` is not caught by that specific clause.
- The client receiver returns on `ConnectionAbortedError`. The main client sender suppresses `OSError` so a send failure does not print an error, but it does not necessarily reconnect the client.
- In `DM.py`, an empty receive payload ends that receive loop. Pressing `Ctrl+C` raises `KeyboardInterrupt` and calls `os._exit(0)`. In `DM_RECEIVE.py`, an empty receive payload returns from the receiver thread, while `OSError` in the send loop is ignored.

These handlers contain normal, expected disconnect cases and prevent disconnected socket operations from remaining active. File, socket, input, or conversion errors outside these handlers can still terminate the relevant script or thread.

### Invalid DM indexes

The server converts the text after `!DM:` to an integer and checks whether the integer is in the range `0 <= index < len(connections)`. If the conversion fails, it sends `Invalid DM Input` to the requesting client.

If the integer is valid but outside the list range, it will send as a normal message, and the function for DM will not fire. 
In `Client.py`, entering the exact text `!DM:` prints a reminder instead of sending it. Entering `!DM:abc` sends the payload to the server, where the server’s `ValueError` handler returns `Invalid DM Input`.

### Invalid DM input and input validation

`Client.py` blocks the exact normal-message inputs `"SERVER: DM |"` and `"DM REQUEST"` because those are server-generated notification formats. It does not block every message containing the letters “server”; the validation is a check for these exact reserved strings. `SERVER:KICK` is handled when received as a server notification rather than in the normal client-send branch.

This is input validation on the client side, but it is only a UI-level restriction. The server also parses commands and validates DM input separately. Reserved prefixes and command formats do not make the system secure because the code uses plain text and has no authentication or cryptographic validation.

### Other input and socket errors

- `Client.py` retries the server-address prompt when `socket.gaierror` occurs while resolving or connecting to the entered server.
- The port prompt converts the entered value with `int()`; a non-integer port may raise `ValueError` without a dedicated handler.
- The sender loops in `DM.py` and `DM_RECEIVE.py` catch or avoid selected send/interrupt cases, but malformed socket state or unhandled conversion errors can still stop a process.

## 🧵 Why the project uses multithreading

Each script uses threads to keep network receiving separate from terminal input:

- `Server.py` starts one handler thread per client, one broadcast thread, and a server-command thread.
- `Client.py` runs `receive()` separately while the main thread waits for input.
- `DM.py` starts a receiver thread while its main thread waits for typed direct messages.
- `DM_RECEIVE.py` starts a receiver thread in the same way.

Without separate receive threads, each terminal could block on `recv()` or `input()` and miss messages from the opposite direction. Threads allow sending and receiving to occur concurrently. The server needs them as well so that it can accept and handle multiple clients instead of blocking on a single client’s socket.

## 🔌 Network and message details

- The group-chat server port is `5512`.
- The direct-message listener port is `2009`.
- Messages are encoded as UTF-8 text.
- The scripts call `recv(1024)`, which reads up to 1024 bytes per call. They do not explicitly reject longer messages or use a length-prefixed message format.
- The current code sends plain text over TCP. It does not implement encryption, session keys, HMAC verification, or authentication.
- Group-chat and DM connections are separate. Accepting a DM closes the client’s group-chat socket before the direct connection begins.

## ▶️ Run the project

## 🎬 Demo

[DEMO.mp4](file:///c%3A/Users/ikepa/OneDrive/Pictures/Python_LAN_CHAT/Video%20Demo/DEMO.mp4)

Open separate terminals in the project folder.

**Terminal 1, start the server:**

```text
python Server.py
```

Enter the IP address the server should bind to.

**Terminal 2 and later, start clients:**

```text
python Client.py
```

Choose a color, enter the server IP address, and enter port `5512`. The machines must be able to reach each other over the required ports.