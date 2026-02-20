import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, ReceiptText, ArrowDown } from "lucide-react";
import { ReceiptUpload } from "@/components/ReceiptUpload";
import { ComparisonTable } from "@/components/ComparisonTable";
import { Button } from "@/components/ui/button";

const Index = () => {
  const [hasScanned, setHasScanned] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-primary p-1.5">
              <ReceiptText className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground">GrocerySaver</span>
            <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">.ie</span>
          </div>
          <nav className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="text-muted-foreground">
              How it works
            </Button>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {!hasScanned ? (
          <div className="space-y-12">
            {/* Hero */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-2xl mx-auto pt-8"
            >
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium mb-4">
                <ShoppingCart className="h-4 w-4" />
                Compare Irish grocery prices
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight">
                Stop overpaying for
                <br />
                <span className="text-primary">your weekly shop</span>
              </h1>
              <p className="mt-4 text-lg text-muted-foreground max-w-md mx-auto">
                Scan any receipt from Tesco, Dunnes, Aldi, Lidl or SuperValu and
                instantly see where you could save.
              </p>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="mt-6"
              >
                <ArrowDown className="h-5 w-5 text-muted-foreground mx-auto" />
              </motion.div>
            </motion.div>

            {/* Upload */}
            <ReceiptUpload onScanComplete={() => setHasScanned(true)} />

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap justify-center gap-6 text-muted-foreground text-sm"
            >
              {["🔵 Tesco", "🟢 Dunnes", "🟡 Aldi", "🔴 Lidl", "🟠 SuperValu"].map(
                (store) => (
                  <span key={store} className="flex items-center gap-1 opacity-70">
                    {store}
                  </span>
                )
              )}
            </motion.div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Your Results</h2>
                <p className="text-sm text-muted-foreground">
                  Based on your Tesco receipt
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setHasScanned(false)}
              >
                Scan another
              </Button>
            </div>
            <ComparisonTable />
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
