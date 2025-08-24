import { Card, CardContent } from "@/components/ui/card";
import { Search } from "lucide-react";
import { useTranslations } from "next-intl";
export const NoSearchProductsFound = ({
  searchQuery,
}: {
  searchQuery: string;
}) => {
  const t = useTranslations("NoDataFound");

  return (
    <Card className="w-full bg-background/50 backdrop-blur-sm border">
      <CardContent className="flex flex-col items-center p-6 text-center">
        <div className="bg-primary/10 p-4 rounded-full mb-4">
          <Search className="h-8 w-8 text-primary" strokeWidth={1.5} />
        </div>

        <h2 className="text-2xl font-bold tracking-tight mb-2">
          {t("no_products_title")}
        </h2>

        <p className="text-muted-foreground mb-4">
          {t("no_products_description")}
          <span className="font-semibold ml-3 text-foreground">
            {searchQuery}
          </span>
        </p>

        <div className="w-full border-t border-border my-4" />

        <p className="text-sm text-muted-foreground mb-6">
          {t("search_suggestion")}
        </p>
      </CardContent>
    </Card>
  );
};
