import { FileText, FolderCode, House, Mail } from "lucide-react";
import { FloatingDock } from "@/components/ui/floating-dock";

const links = [
  { title: "Home", icon: <House className="size-full" />, href: "/" },
  { title: "About", icon: <FileText className="size-full" />, href: "/about" },
  { title: "Projects", icon: <FolderCode className="size-full" />, href: "/#projects" },
  { title: "Contact", icon: <Mail className="size-full" />, href: "/#contact" },
];

export default function FloatingDockDemo() {
  return <FloatingDock items={links} />;
}
