import { LayoutDashboard, Package, Settings, ShoppingCart, User, Users } from "lucide-react";

export const navigation = [
  {
    title: "Main Menu",
    items: [
      {
        id:"1",
        label: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard
      },
      {
         id:"2",
        label: "Users",
        path: "/users",
        icon: Users
      },
      {
         id:"3",
        label: "Products",
        path: "/products",
        icon: Package
      },
      {
         id:"4",
        label: "Orders",
        path: "/orders",
        icon: ShoppingCart
      },
      {
         id:"5",
        label: "Settings",
        path: "/settings",
        icon: Settings
      },
    ]
  },
  {
    title: "Account",
    items: [
      {
         id:"6",
        label: "Profile",
        path: "/profile",
        icon: User
      },
    ]
  }
]


export const pageTitles = {
  "/dashboard": "Dashboard",
  "/users": "Users",
  "/products": "Products",
  "/orders": "Orders",
  "/settings": "Settings",
  "/profile": "Profile",
}
