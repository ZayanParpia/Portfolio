\## Challenges, Troubleshooting, and Lessons Learned



Throughout the development of this project, I encountered several technical challenges that required troubleshooting, research, and adjustments to my original design.



\### 1. DHCP Configuration and IP Address Management



One of my initial goals was to implement DHCP to make IP address management easier. I wanted devices to automatically receive IP addresses instead of having to manually retrieve and configure a new IP address every time I used them. To accomplish this, I configured a DHCP server directly on the router.



\### 2. Internet Connectivity and VLAN Configuration



Initially, I had difficulty getting internet connectivity working within GNS3. I learned that I needed to use a NAT node to provide internet access to the simulated network, as well as a switch to distribute connectivity to the appropriate devices.



However, I encountered another issue: devices across different VLANs were receiving DHCP leases from the same IP address range. Through troubleshooting, I learned about \*\*802.1Q VLAN tagging\*\*, which allows different VLANs to be identified using separate tags.



I also learned how to configure router subinterfaces to handle DHCP requests for specific VLANs, ensuring that devices receive IP addresses from their corresponding subnets.



\### 3. OPNsense Firewall Configuration



The OPNsense firewall was by far the most challenging part of this project. I spent several weeks attempting to get it working correctly.



Initially, I could access the OPNsense web configuration portal locally and from another computer. However, when I attempted to assign it a private IP address to integrate it into my simulated VLAN network, I could no longer access the web interface as expected.



After extensive troubleshooting, I realized that OPNsense was effectively operating within its own isolated network configuration. I needed to understand how its interfaces, network assignments, and routing interacted with the rest of my topology.



To access the web interface, I added Ubuntu virtual machines with graphical desktop environments. This allowed me to access and configure the firewall from within the GNS3 simulation.



However, this introduced another problem: \*\*performance\*\*. The virtual machines were extremely slow, making even basic tasks such as updating packages and configuring firewall rules take an unreasonable amount of time.



\### 4. Revising the Firewall Implementation



After evaluating the time and performance limitations, I decided to remove the dedicated OPNsense firewall from the project and instead use the router to implement basic firewall-like traffic restrictions through access control lists (ACLs).



I also created a dedicated Users VLAN to simulate regular employee traffic within a corporate network.



This was a trade-off between implementation complexity and the learning value of the project. I already understood the general purpose and functionality of a dedicated firewall, so spending another month or two troubleshooting virtualization performance would have provided relatively little additional learning value.



Additionally, GNS3 occasionally introduced its own performance and stability issues, which further increased development time.



Ultimately, I decided that focusing on VLAN segmentation, routing, DHCP, and traffic control would provide a more productive learning experience within the project's limitations.



\### 5. Ubuntu Internet Connectivity and Routing



Another challenge involved getting internet connectivity working on the Ubuntu virtual machines.



I learned that I could configure Ubuntu's network configuration file directly to enable DHCP and allow the virtual machines to obtain their IP addresses automatically.



However, obtaining an IP address did not automatically provide internet connectivity. I also needed to configure the appropriate routes in the router's routing table so that traffic could reach external networks.



This taught me an important networking concept: \*\*IP addressing and routing are two separate requirements for network connectivity.\*\* A device can have a valid IP address and still be unable to reach the internet if the necessary routes are missing.



\### 6. Learning to Research Instead of Memorize



One of my biggest takeaways from this project was learning how to approach unfamiliar technical problems.



I realized that I do not need to memorize every command, configuration syntax, or networking procedure. Most of the information I need is freely available online through documentation, technical forums, and tutorials.



Instead, I need to understand the underlying concepts, recognize what I am trying to accomplish, and know how to find reliable information when I encounter something unfamiliar.



\*\*The goal is not to memorize every command. It is to understand what the command does, why it is needed, and where to find the correct syntax when necessary.\*\*

