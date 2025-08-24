import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { OrderItemType } from "@/types/order.type";
import Image from "next/image";

export const OrderItemList = ({ items }: { items: OrderItemType[] }) => {
  return (
    <div className="mx-auto space-b-4">
      <h2 className="text-lg font-semibold">Order Items</h2>

      {items?.map((item) => {
        const isProduct = !!item.product;
        const itemData = isProduct ? item.product : item.sample;

        return (
          <Card key={item.id} className={cn("p-1 m-0 lg:p-3 gap-2 mt-4")}>
            <CardContent>
              <div className="flex gap-4">
                {itemData?.images?.[0] && (
                  <div className="flex-shrink-0">
                    <Image
                      src={itemData.images[0].imageUrl || "/placeholder.svg"}
                      alt={itemData.title}
                      width={80}
                      height={80}
                      className="rounded-lg object-cover"
                    />
                  </div>
                )}

                <div className="flex-1 space-y-2">
                  <h3 className="font-medium text-sm leading-tight line-clamp-1">
                    {itemData?.title}
                  </h3>

                  <div className="space-y-1 text-sm text-muted-foreground">
                    {isProduct && item.product && (
                      <>
                        <div>Purchase Price: ৳{item.priceAtPurchase}</div>
                      </>
                    )}

                    {!isProduct && item.sample && (
                      <>
                        <div className="flex items-center gap-2">
                          Purchase Price:
                          <Badge className="bg-red-100 text-red-600">
                            {item.priceAtPurchase > 0
                              ? `৳ ${item.sample.price}`
                              : "Free"}
                          </Badge>
                        </div>
                      </>
                    )}

                    <Badge variant={isProduct ? "default" : "destructive"}>
                      {isProduct ? "Product" : "Sample"}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};
