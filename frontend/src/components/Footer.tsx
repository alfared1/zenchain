import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p className="mb-4 text-sm font-medium text-muted-foreground">
            Data Anda tersimpan aman di ICP
          </p>
          <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            © 2025. Built with{' '}
            <Heart className="h-4 w-4 fill-primary text-primary" /> using{' '}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
