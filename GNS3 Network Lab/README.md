![Network diagram](Diagram.png)

**Core Objective:** Practice Windows and Linux VM management, essential networking commands, VLAN segmentation and packet analysis on a simulated GNS3 network.

## 🎯 Project Goal
Build a mini-corporate network in GNS3 with three segments: **Users (VLAN 10)**, **Management (VLAN 99)** and **Servers (VLAN 20)**. A Cisco c7200 router sits at the edge. The design goal is **outbound-only** Internet access.

## 🛠️ Free Tooling
- **Router (inter-VLAN routing and DHCP):** Cisco c7200
- **VLAN Switch:** Open vSwitch
- **Virtualization:** VMware, running Ubuntu VMs for Users, Management and Servers
- **Quick Troubleshooting:** One VPCS (VPC) in each VLAN
- **Security & Analysis:** Kali Linux (Nmap, Wireshark, tcpdump)
- **Windows Workstations:** Local Windows host or free Windows Evaluation VM

## 📐 Network Topology
```
          Internet (GNS3 NAT, 192.168.122.0/24)
                          |
               [ Cisco c7200 Router ]
                          |
                          |  (VLANs 10, 20, 99)
                 [ Open vSwitch ]
           /              |              \
       VLAN 10         VLAN 99         VLAN 20
       (Users)      (Management)      (Servers)
```

## 🗂️ IP / VLAN Table
| VLAN | Role | Subnet | Gateway (c7200) | Switch Access Ports | DHCP Pool |
|---|---|---|---|---|---|
| 10 | Users | 192.168.10.0/24 | 192.168.10.1 (Fa0/0.10) | eth1, eth2 | VLAN10_POOL |
| 20 | Servers | 192.168.20.0/24 | 192.168.20.1 (Fa0/0.20) | eth11, eth12 | VLAN20_POOL |
| 99 | Management | 192.168.99.0/24 | 192.168.99.1 (Fa0/0.99) | eth8, eth9 | VLAN99_POOL |

## 🔐 Planned Traffic Policy
| Source → Destination | Policy |
|---|---|
| Users → Servers | **Allow** web only (TCP 80/443) |
| Users → Management | **Deny** |
| Management → Servers | **Allow** SSH and admin traffic |
| Servers → Users / Management | **Deny** new connections |
| Users / Management → Internet | **Allow** outbound only |
| Servers → Internet | **Deny** |
| Internet → anything | **Deny** |

## 🦈 Wireshark Capture Simulation (In Progress)
- DHCP DORA exchange (Discover, Offer, Request, Acknowledge)
- ARP requests and replies
- TCP 3-way handshake
- ICMP (ping and traceroute)
- 802.1Q VLAN tags on the trunk link
- SSH (encrypted) compared with HTTP (cleartext)

## 🔑 SSH Keys (In Progress)
- Generate key pairs with `ssh-keygen`
- Add public keys to `authorized_keys` on the Linux servers
- Disable password authentication
- Restrict SSH access to the Management VLAN (99)

## 🖼️ Screenshot Explanations

### DHCP_CONFIG.png: Router Interfaces
![Router interfaces](screenshots/DHCP_CONFIG.png)

Interface list from `show ip int brief`, with each interface's IP address, method, status and protocol.

### DHCP_POOLS.png: DHCP Pools
![DHCP pools](screenshots/DHCP_POOLS.png)

Output of `show ip dhcp pool`, with each pool's total addresses, leased addresses and IP range.

### ROUTE_TABLES.png: Routing Table
![Routing table](screenshots/ROUTE_TABLES.png)

Output of `show ip route`, with the connected, local and default routes.

### Swtich_Config.png: Switch Configuration
![Switch configuration](screenshots/Swtich_Config.png)

Output of `ovs-vsctl show`, with the bridges, ports, VLAN tags and trunk.

## 🎥 Videos
- **DHCP & VLAN ISOLATION.mp4:** Shows DHCP across VLANs and isolation between VLANs.
- **Vist Web Server.mp4:** Shows visiting the web server while on another VLAN.

## 📚 What I'm Learning
- **Architecture:** Mapping OSI and TCP/IP layers to captured frames.
- **Switching & Routing:** VLAN segmentation, 802.1Q trunking, subnetting, and router-on-a-stick.
- **Core Services:** DHCP, ARP, and DNS behavior.
- **Network Security:** Least-privilege segmentation 
- **System Administration:** Windows and Linux CLI tools, SSH key management, and hardening.
- **Troubleshooting:** Wireshark display filters and handshake inspection.
