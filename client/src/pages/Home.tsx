import { useState, useMemo } from "react";
import { Navigation } from "@/components/Navigation";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetailsModal } from "@/components/ProductDetailsModal";
import { Footer } from "@/components/Footer";
import { products } from "@/data/products";
import { Product } from "@/types/product";
import { toast } from "sonner";

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return products;
    const query = searchQuery.toLowerCase();
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleOrder = (product: Product) => {
    // Create order message
    const message = `Привет! Я хочу заказать: ${product.name} (${product.price} ₽)`;
    
    // Open messenger selection dialog or redirect to default messenger
    // For now, we'll redirect to WhatsApp
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
    
    toast.success(`Открыт мессенджер для оформления заказа`);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation onSearch={handleSearch} />

      <main className="flex-1 container py-8">
        {/* Search Results Info */}
        {searchQuery && (
          <div className="mb-6">
            <p className="text-muted-foreground">
              Результаты поиска по запросу: <span className="font-semibold text-foreground">"{searchQuery}"</span>
              <span className="ml-2">({filteredProducts.length} товаров)</span>
            </p>
          </div>
        )}

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onDetails={setSelectedProduct}
                onOrder={handleOrder}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12">
            <p className="text-lg text-muted-foreground mb-4">
              Товары не найдены
            </p>
            <button
              onClick={() => setSearchQuery("")}
              className="text-primary hover:underline"
            >
              Очистить поиск
            </button>
          </div>
        )}
      </main>

      {/* Product Details Modal */}
      <ProductDetailsModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onOrder={handleOrder}
      />

      <Footer />
    </div>
  );
}
