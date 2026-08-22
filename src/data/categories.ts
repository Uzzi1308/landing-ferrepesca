export type Category = {
  id: string;
  name: string;
  icon: "Fish" | "Warehouse" | "Wheat" | "Hammer" | "Zap" | "Leaf" | "Droplets" | "Brush" | "House";
  color: string;
};

export const categories: Category[] = [
  { id: "pesca", name: "Pesca", icon: "Fish", color: "#1874D2" },
  { id: "ferreteria", name: "Ferreteria", icon: "Warehouse", color: "#004AAD" },
  { id: "campo", name: "Campo", icon: "Wheat", color: "#6F8A2D" },
  { id: "herramientas", name: "Herramientas", icon: "Hammer", color: "#F4B400" },
  { id: "electricidad", name: "Electricidad", icon: "Zap", color: "#D99A00" },
  { id: "jardineria", name: "Jardineria", icon: "Leaf", color: "#2F855A" },
  { id: "plomeria", name: "Plomeria", icon: "Droplets", color: "#0EA5E9" },
  { id: "jarceria", name: "Jarceria", icon: "Brush", color: "#7C3AED" },
  { id: "del-hogar", name: "Del hogar", icon: "House", color: "#64748B" },
];
