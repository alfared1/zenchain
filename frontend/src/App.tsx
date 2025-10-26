import { useInternetIdentity } from './hooks/useInternetIdentity';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import Header from './components/Header';
import Hero from './components/Hero';
import History from './components/History';
import Footer from './components/Footer';

export default function App() {
  const { identity, isInitializing } = useInternetIdentity();

  if (isInitializing) {
    return (
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <div className="flex min-h-screen items-center justify-center">
          <div className="text-center">
            <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
            <p className="text-muted-foreground">Memuat...</p>
          </div>
        </div>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div className="flex min-h-screen flex-col bg-background">
        <Header />
        <main className="flex-1">
          {identity ? (
            <>
              <Hero />
              <History />
            </>
          ) : (
            <div className="container mx-auto px-4 py-16 text-center">
              <div className="mx-auto max-w-2xl space-y-6">
                <img
                  src="/assets/generated/zenchain-logo-transparent.dim_200x200.png"
                  alt="ZenChain"
                  className="mx-auto h-32 w-32 opacity-80"
                />
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                  Selamat Datang di ZenChain
                </h1>
                <p className="text-lg text-muted-foreground">
                  Catat pencapaian produktif dan aktivitas sehat Anda setiap hari. Semua data tersimpan aman di blockchain Internet Computer.
                </p>
                <div className="pt-4">
                  <p className="text-sm text-muted-foreground">
                    Silakan masuk untuk memulai perjalanan Anda
                  </p>
                </div>
              </div>
            </div>
          )}
        </main>
        <Footer />
        <Toaster />
      </div>
    </ThemeProvider>
  );
}
