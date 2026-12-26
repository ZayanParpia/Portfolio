Oct 12, 2026
Today I set up the GNS3 Project, started playing around with GNS3 And learning how to configure the routers and ips of the VPCS.

Steps for Oct 13, 2026
Today I will learn how to get Ubuntu and Window VMS on GNS3

Tmr

Oct 14, 2026
Today I was learning how to set up switches and get ips from the router via dhcp

Tmr
follow
https://www.youtube.com/watch?v=a7syAbkoAT0
For Switches and VLANS

Today I got my configured my switch to have two vlans and saw that devices on different vlans cant connect to one another. 

oct 16, 2026
Today I downloaded OPN firewall 

oct 17, 2026
Today I got OPNsense firewall to get into the terminal and next session 

NEXT STEPS FOR Oct 18, 2026
learn to configure the firewall and for all learn layers of operation

Oct 18, 2026
Today I learned about switch conf and now I will start the main GNS3 project

Then Learn to configure the switch 

Then learn to configure for VLANS 



Steps for Oct 21, 2026
Attach Router to switch and learn about 802.1Q tagging and assign look at use case for router here

Oct 22, 2026
Configured trunk ports for VLANS

Configured Tags for each vlan

Configured ips for each vlan

next steps

configure ips for the vpcs

Oct 23, 2026
Configured SUBNETS for vlans 

Had trouble getting vlan 10 nodes to ping eachother, finally fixed that after moving vlan 10 to eth11 & eth12

Create problems faced doc and edit README

Next Steps

Set up DHCP server on VLANS 

Oct 24, 2026
Configured DHCP server for vlans
- Created DHCP Pools

NEXT STEPS
See why dhcp pool isn't assigning ips 

today I tried to Fix the DHCP not assigning ips

try to watch tutorial about it 

Figured out why dhcp pool wasn't working 

later on add to document about how switch wasn't working and you tried by putting a default switch and then dhcp and all

oct 27, 2026
Today I finally fixed the DHCP pool configurations,
I just needed the trunk ports and dot1q configured to eat interface from the DHCP server

oct 28, 2026
Configured IP for ubuntu cli
Attached Firewall to NAT and got interface up and running

make Problems Encounterd doc

Firewall rules

Oct 29, 2026
Today I configured the rules for the firewall to allow port 80 and 443
next Session

Try to get NAT working for pinging

Nov 1, 2026
I can ping 8.8.8.8 now 

For how I did it do configured pipeline on notes 


Set up web server on ubuntu 

At end try to list commands and rebuild it with instructions

Problem ran into : NAT not working
How I tested it
 
NEXT STEPS
Try to get apt update working, set up DNS and look at it 

Try to get APT install working

Work with

Error reading from server, renote end closed cconnection 


USE WIP

read this full docs for scouting out what i learned and all 

ping 8.8.8.8 not working on vlan 10

Fixed pinging 8.8.8.8 not working 

Try to get vm ubuntu on it

Try to get internet working ubuntu vm

Tried to get ubuntu to access internet and dhcp on vlan 10

Remake ubuntu vm
 
Use doc in history 

Got IP dhcp on Ubuntu
Try to get ping working next period

Got ping 8.8.8.8 working on ubuntu

it can ping other devices on vpc, default gateway

Got Ping and DHCP working on ubuntu by chaning netplan file to just have dhcp and put host only on VMNET2 with dhcp and subnet ip something else 

i learned i must on router then on ubuntu

NEXT STEPS

Set up sudo apt 

Set up firewall

Next Steps

Get Web Gui Working

set up port forwarding and firewall to allow pinging from external 

Next Steps
Try to get LAN and WAN working

Try to see if you can allow private networks


Got OPNSENSE GUI working

Got Simple Web Server Running on  ubuntu
next steps

Fix dhcp ip on ubuntu 
then 

Get Port Fowardingworking on it

Next session try to get public ip on OPNsense

Right 

Tried to get ping 8.8.8.8 working ubuntu

Its ubuntu vm ware 100%
check for gemini 

Fixed pinging 8.8.8.8 not working
had to do with VMware and changing dns settings and vtnet check that

Next session check configuration of vm and add snapshot 

Connect it to firewall

Try to get website working on lan

GNS3 having issues again, 
Try to get ping 8.8.8.8 working and then write rules for LAN

Ip conflicts?

Fixed Ping 8.8.8.8

Try to get web server working for port forwarding 

Created VLANS from OPNSENSE and next session get all of vlans and see if internet can ping inside 

I think i need to redo the infrastructure so that the traffic goes to firewall and not router 

Try to switch vlan tagging on openvswitch

Trying to create multiple VLANS 

WIP: VLANS 

DEC 14, 2026
After taking a pause i came back with a new approach

Today I learned about how it works on vtnet0

NEXT STEPS

Dec 15, 2026
Created Management Server on VLAN 99 and can ssh into servers
CREATE RULES FOR MANAGEMENT 

INSTALLED WAZUH

NEXT STEPS
SET UP WAZUH
MAKE SURE RULES ARE PROPER
ADD FIREWALL TO BLOCK TRAFFIC INSIDE

Dec 21, 2026 

Today i got wazuh agent on server

NEXT STEPS FOR DEC 22, 2026

Make sure agent is sending traffic to server

NEXT STEPS FOR DEC 23, 2026
 
Collect Screenshots of
Router Config ✅
Switch Config ✅

______________
  
Video Demo
DHCP DEMO ✅
SIEM DEMO
VLAN ISOLATION  ✅

Next Session for Dec 25, 2026

SSH Keys setup ✅

VLAN USER TO SERVER NO SSH & SSH DEMO ✅
Make sure ssh is only allowed from management ✅

Management to server ✅
 
User to Server  ✅


Wazuh  ✅

Next Session Dec 26, 2026

Remake Diagram ✅


THEN WHAT I LEARNED DOC

REFINE README.md
Change repo 

Then Wireshark Capture Three times a week

Then put things in GitHub repo like files

AFTER ROUTING LOOK AT STEPS FOR TESTING AND THEN CREATE SIEM COOERLATION ON MANAGEMENT 

AT END WRITE OUT PROBLEMS FACED AND SOLUTIONS DOC AND UPLOAD GNS3 FILES 