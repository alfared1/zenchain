import { useGetEntries } from '../hooks/useQueries';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Calendar, TrendingUp, Heart, BookOpen } from 'lucide-react';

export default function History() {
  const { data: entries, isLoading, isError } = useGetEntries();

  if (isLoading) {
    return (
      <section className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-3xl font-bold tracking-tight">
            Rantai Saya
          </h2>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <Skeleton className="mb-4 h-6 w-32" />
                  <Skeleton className="mb-2 h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-destructive">Gagal memuat riwayat catatan</p>
        </div>
      </section>
    );
  }

  if (!entries || entries.length === 0) {
    return (
      <section className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-3xl font-bold tracking-tight">
            Rantai Saya
          </h2>
          <div className="text-center">
            <img
              src="/assets/generated/empty-state-illustration.dim_400x300.png"
              alt="Belum ada catatan"
              className="mx-auto mb-6 h-48 w-auto opacity-60"
            />
            <h3 className="mb-2 text-xl font-semibold">Belum Ada Catatan</h3>
            <p className="text-muted-foreground">
              Mulai catat pencapaian dan aktivitas sehat Anda hari ini!
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <BookOpen className="h-4 w-4" />
            {entries.length} Catatan
          </div>
          <h2 className="text-3xl font-bold tracking-tight">Rantai Saya</h2>
          <p className="mt-2 text-muted-foreground">
            Perjalanan produktivitas dan kesehatan Anda
          </p>
        </div>

        <div className="space-y-4">
          {entries.map((entry, index) => {
            const date = new Date(Number(entry.date) / 1000000);
            const formattedDate = date.toLocaleDateString('id-ID', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            });

            return (
              <div key={index} className="animate-in fade-in slide-in-from-left-4" style={{ animationDelay: `${index * 100}ms` }}>
                <Card className="overflow-hidden border-l-4 border-l-primary transition-all hover:shadow-md">
                  <CardContent className="p-6">
                    <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {formattedDate}
                    </div>

                    <div className="space-y-3">
                      <div className="flex gap-3">
                        <div className="mt-1 flex-shrink-0">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                            <TrendingUp className="h-4 w-4 text-primary" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-muted-foreground">
                            Pencapaian Produktif
                          </p>
                          <p className="mt-1 text-base leading-relaxed">
                            {entry.productivity}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <div className="mt-1 flex-shrink-0">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                            <Heart className="h-4 w-4 text-primary" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-muted-foreground">
                            Aktivitas Sehat
                          </p>
                          <p className="mt-1 text-base leading-relaxed">
                            {entry.healthActivity}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
