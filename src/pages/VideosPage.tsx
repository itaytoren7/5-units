import { Link } from 'react-router-dom';
import { Clapperboard, Play } from 'lucide-react';
import { Card, EmptyState, Notice, PageHeader } from '../components/ui';
import { formatClock } from '../podcast/catalog';
import { groupVideos } from '../videos/catalog';
import { useVideos } from '../videos/useVideos';

/** The videos: by chapter and sub-chapter, each sub-chapter's videos in watching order. */
export function VideosPage() {
  const videos = useVideos();
  const groups = videos.status === 'ready' ? groupVideos(videos.value) : [];
  return (
    <>
      <PageHeader
        title="סרטונים"
        description="יעל ועומר מסבירים ליד לוח: הנוסחאות נבנות תוך כדי דיבור, ובכל דוגמה יש רגע לעצור ולנסות לבד. סרטונים קצרים, שניים-שלושה לכל תת-פרק."
      />
      {videos.status === 'error' && <Notice tone="red">לא הצלחנו לטעון את רשימת הסרטונים. כדאי לנסות שוב בעוד רגע.</Notice>}
      {videos.status === 'ready' && !groups.length && <EmptyState icon={<Clapperboard size={26} />} title="עוד אין סרטונים" description="הסרטונים הראשונים בדרך." />}
      <div className="flex flex-col gap-8">
        {groups.map((chapter) => (
          <section key={chapter.chapter} aria-labelledby={`vc-${chapter.chapter}`}>
            <h2 id={`vc-${chapter.chapter}`} className="mb-3 text-lg font-bold">
              פרק {chapter.chapter}: {chapter.title}
            </h2>
            <div className="flex flex-col gap-4">
              {chapter.subchapters.map((sub) => (
                <Card key={sub.id} className="p-4 sm:p-5">
                  <h3 className="mb-3 font-bold">
                    <span className="text-primary">{sub.id}</span> · {sub.title}
                  </h3>
                  <ol className="grid gap-2 sm:grid-cols-3">
                    {sub.videos.map((v) => (
                      <li key={v.id}>
                        <Link to={`/videos/${v.id}`} className="card-hover flex h-full items-start gap-3 rounded-xl border border-border bg-surface-2 p-3">
                          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-white" aria-hidden="true">
                            <Play size={16} fill="currentColor" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-xs text-muted">
                              סרטון {v.index} · <span dir="ltr">{formatClock(v.duration)}</span>
                            </span>
                            <span className="block font-semibold leading-snug">{v.title}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ol>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
