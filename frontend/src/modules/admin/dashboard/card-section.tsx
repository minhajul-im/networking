import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CardDataType } from "@/types/dashboard.type";

import {
  TrendingUp,
  TrendingDown,
  Users,
  Package,
  ShoppingCart,
  DollarSign,
} from "lucide-react";

export function CardSection({ cardData }: { cardData: CardDataType }) {
  const cards = [
    {
      title: "Total Revenue",
      value: `৳ ${cardData.totalRevenue.toLocaleString()}`,
      icon: <DollarSign className="h-4 w-4" />,
      trend: "up",
      change: "12.5%",
      description: "All-time revenue generated",
      footerText: "Includes all completed orders",
    },
    {
      title: "Total Orders",
      value: cardData.orders,
      icon: <ShoppingCart className="h-4 w-4" />,
      trend: cardData.orders > 10 ? "up" : "down",
      change: cardData.orders > 10 ? "8.2%" : "3.5%",
      description: "Orders placed",
      footerText: `Average ${Math.round(cardData.orders / 3)} orders/month`,
    },
    {
      title: "Products Available",
      value: cardData.products,
      icon: <Package className="h-4 w-4" />,
      trend: "steady",
      description: "Products in inventory",
      footerText: `${
        cardData.products > 10 ? "Well-stocked" : "Needs restocking"
      } inventory`,
    },
    {
      title: "Registered Users",
      value: cardData.users,
      icon: <Users className="h-4 w-4" />,
      trend: cardData.users > 5 ? "up" : "down",
      change: cardData.users > 5 ? "15%" : "5%",
      description: "Active customer accounts",
      footerText: `${cardData.users > 5 ? "Growing" : "Small"} user base`,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
      {cards.map((card, index) => (
        <Card key={index} className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription className="text-sm font-medium">
              {card.title}
            </CardDescription>
            <div className="h-4 w-4 text-muted-foreground">{card.icon}</div>
          </CardHeader>
          <CardContent>
            <CardTitle className="text-2xl font-bold">{card.value}</CardTitle>
            <p className="text-xs text-muted-foreground mt-1">
              {card.description}
            </p>
          </CardContent>
          <CardFooter className="flex items-center justify-between">
            <div className="text-xs text-muted-foreground">
              {card.footerText}
            </div>
            {card.trend && (
              <Badge variant={card.trend === "up" ? "default" : "destructive"}>
                <div className="flex items-center gap-1">
                  {card.trend === "up" ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingDown className="h-3 w-3" />
                  )}
                  {card.change || "Steady"}
                </div>
              </Badge>
            )}
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
