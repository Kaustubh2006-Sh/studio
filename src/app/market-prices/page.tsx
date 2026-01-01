import MarketPrices from "@/components/MarketPrices";

export default function MarketPricesPage() {
    return (
        <div className="container mx-auto px-4 py-8 sm:py-16">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl">Market Prices</h1>
                <p className="mt-4 text-lg leading-8 text-foreground/80">
                    Live market prices for agricultural commodities. (Example data)
                </p>
            </div>
            <MarketPrices />
        </div>
    )
}
