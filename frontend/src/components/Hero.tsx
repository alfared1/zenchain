import { useState, FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { useCreateEntry } from '../hooks/useQueries';
import { Calendar, TrendingUp, Heart } from 'lucide-react';

export default function Hero() {
  const [productivity, setProductivity] = useState('');
  const [healthActivity, setHealthActivity] = useState('');
  const [errors, setErrors] = useState<{ productivity?: string; healthActivity?: string }>({});
  const createEntry = useCreateEntry();

  const validateForm = (): boolean => {
    const newErrors: { productivity?: string; healthActivity?: string } = {};

    if (!productivity.trim()) {
      newErrors.productivity = 'Pencapaian produktif tidak boleh kosong';
    } else if (productivity.length > 200) {
      newErrors.productivity = 'Maksimal 200 karakter';
    }

    if (!healthActivity.trim()) {
      newErrors.healthActivity = 'Aktivitas sehat tidak boleh kosong';
    } else if (healthActivity.length > 200) {
      newErrors.healthActivity = 'Maksimal 200 karakter';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      await createEntry.mutateAsync({
        productivity: productivity.trim(),
        healthActivity: healthActivity.trim(),
      });
      toast.success('Catatan berhasil disimpan!', {
        description: 'Pencapaian Anda telah tersimpan di blockchain.',
      });
      setProductivity('');
      setHealthActivity('');
      setErrors({});
    } catch (error) {
      toast.error('Gagal menyimpan catatan', {
        description: error instanceof Error ? error.message : 'Terjadi kesalahan',
      });
    }
  };

  const today = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <Calendar className="h-4 w-4" />
            {today}
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Catatan Harian Anda
          </h2>
          <p className="mt-2 text-muted-foreground">
            Dokumentasikan pencapaian dan kesehatan Anda hari ini
          </p>
        </div>

        <Card className="border-2 shadow-lg">
          <CardHeader>
            <CardTitle className="text-center text-xl">
              Apa yang Anda capai hari ini?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="productivity" className="flex items-center gap-2 text-base">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  Apa pencapaian produktif Anda hari ini?
                </Label>
                <Input
                  id="productivity"
                  placeholder="Contoh: Menyelesaikan laporan proyek, belajar skill baru..."
                  value={productivity}
                  onChange={(e) => {
                    setProductivity(e.target.value);
                    if (errors.productivity) {
                      setErrors({ ...errors, productivity: undefined });
                    }
                  }}
                  className="h-12"
                  maxLength={200}
                />
                <div className="flex items-center justify-between text-xs">
                  <span className="text-destructive">
                    {errors.productivity || ''}
                  </span>
                  <span className={productivity.length > 180 ? 'text-destructive' : 'text-muted-foreground'}>
                    {productivity.length}/200
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="healthActivity" className="flex items-center gap-2 text-base">
                  <Heart className="h-4 w-4 text-primary" />
                  Apa aktivitas sehat Anda hari ini?
                </Label>
                <Input
                  id="healthActivity"
                  placeholder="Contoh: Olahraga 30 menit, makan sayur, tidur cukup..."
                  value={healthActivity}
                  onChange={(e) => {
                    setHealthActivity(e.target.value);
                    if (errors.healthActivity) {
                      setErrors({ ...errors, healthActivity: undefined });
                    }
                  }}
                  className="h-12"
                  maxLength={200}
                />
                <div className="flex items-center justify-between text-xs">
                  <span className="text-destructive">
                    {errors.healthActivity || ''}
                  </span>
                  <span className={healthActivity.length > 180 ? 'text-destructive' : 'text-muted-foreground'}>
                    {healthActivity.length}/200
                  </span>
                </div>
              </div>

              <Button
                type="submit"
                disabled={createEntry.isPending}
                className="h-14 w-full text-lg font-semibold shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl"
              >
                {createEntry.isPending ? (
                  <>
                    <div className="mr-2 h-5 w-5 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    Menyimpan...
                  </>
                ) : (
                  'Simpan Catatan Harian Saya'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
