import { Product } from "@/types/product";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface ProductCardProps {
  product: Product;
  onDetails: (product: Product) => void;
  onOrder: (product: Product) => void;
}

export function ProductCard({ product, onDetails, onOrder }: ProductCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full">
      <div className="relative overflow-hidden bg-secondary aspect-[3/4] ">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-semibold text-lg mb-2 text-foreground line-clamp-2">
          {product.name}
        </h3>
        <p className="text-primary font-bold text-xl mb-4">
          {product.price.toLocaleString("ru-RU")} ₽
        </p>
        <div className="flex gap-2 mt-auto">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => onDetails(product)}
          >
            Подробнее
          </Button>
          <Button
            className="flex-1 bg-primary hover:bg-primary/90"
            onClick={() => onOrder(product)}
          >
            Заказать
          </Button>
        </div>
      </div>
    </Card>
  );
}
