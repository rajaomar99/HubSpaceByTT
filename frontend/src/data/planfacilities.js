import { FaWifi, FaCoffee, FaPrint, FaLock, FaChair, FaUsers, FaVideo, FaMicrophone, FaGamepad, FaProjectDiagram } from "react-icons/fa";
import { MdOutlineCleaningServices, MdOutlineKitchen } from "react-icons/md";
import { LuPackage } from "react-icons/lu";

export const commonAmenities = [
  { label: "High-speed internet", icon: FaWifi },
  { label: "Complimentary tea & coffee", icon: FaCoffee },
  { label: "Printing & scanning", icon: FaPrint },
  { label: "Cleaning & janitorial services", icon: MdOutlineCleaningServices },
  { label: "Access to shared kitchen & lounge", icon: MdOutlineKitchen },
];

export const planAmenities = {
  "dedicated-desk": [
    { label: "24/7 secure access", icon: FaLock },
    { label: "Ergonomic chair & personal desk", icon: FaChair },
    { label: "Lockable storage cabinet", icon: FaLock },
    { label: "Mail & package handling", icon: LuPackage },
  ],
  "flexible-desk": [
    { label: "Hot-desking in open workspace", icon: FaChair },
    { label: "Networking events & activities", icon: FaUsers },
  ],
  "cabin": [
    { label: "Private enclosed space", icon: FaLock },
  ],
  "private-office": [
    { label: "Lockable private office", icon: FaLock },
    { label: "Customizable team layout", icon: FaUsers },
    { label: "Business address & mail handling", icon: LuPackage },
  ],
  "conference&meeting-room": [
    { label: "Large table for 6-8 people", icon: FaUsers },
    { label: "Projector / display screen", icon: FaProjectDiagram },
    { label: "Equipped for presentations", icon: FaVideo },
  ],
  "studio-room": [
    { label: "Soundproof recording space", icon: FaMicrophone },
    { label: "Professional lighting setup", icon: FaVideo },
    { label: "Green screen / backdrop options", icon: FaVideo },
  ],
  "gaming-room": [
    { label: "Latest gaming consoles", icon: FaGamepad },
    { label: "Low-latency network", icon: FaWifi },
    { label: "Large Quality Display", icon: FaVideo },
  ]
};
