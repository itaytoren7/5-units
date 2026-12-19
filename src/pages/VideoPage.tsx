import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button, Notice, PageHeader } from '../components/ui';
import { neighbours, videoAssetUrl } from '../videos/catalog';
import { useTimeline, useVideos } from '../videos/useVideos';
import { VideoPlayer } from '../videos/VideoPlayer';

/** One video: the player, and the way to the videos before and after it. */
export function VideoPage() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const [search] = useSearchParams();
  const start = Number(search.get('t')) || undefined;
  const videos = useVideos(search.has('preview'));
  const list = videos.status === 'ready' ? videos.value : [];
  const entry = list.find((v) => v.id === id);
  const timeline = useTimeline(entry);
  const { prev, next } = neighbours(list, id);
  const ofSub = list.filter((v) => v.subchapter === entry?.subchapter).length;

  if (videos.status === 'ready' && !entry)
    return (
      <Notice tone="red">
        אין סרטון כזה. <Link to="/videos">לכל הסרטונים</Link>
      </Notice>
    );

  return (
    <>
      <PageHeader
        eyebrow={
          <Link to="/videos" className="hover:underline">
            סרטונים{entry ? ` · ${entry.subchapter} ${entry.subchapterTitle}` : ''}
          </Link>
        }
        title={entry ? entry.title : 'טוען…'}
        description={entry ? `סרטון ${entry.index} מתוך ${ofSub} · פרק ${entry.chapter}: ${entry.chapterTitle}` : undefined}
      />
      {timeline.status === 'error' && <Notice tone="red">לא הצלחנו לטעון את הסרטון. כדאי לנסות שוב בעוד רגע.</Notice>}
      {entry && timeline.status === 'ready' && (
        <VideoPlayer key={entry.id} entry={entry} timeline={timeline.value} audioUrl={videoAssetUrl(entry.audio)} next={next} onNext={next ? () => navigate(`/videos/${next.id}`) : undefined} start={start} />
      )}
      {entry && (
        <nav className="mt-8 flex flex-wrap justify-between gap-3" aria-label="סרטונים סמוכים">
          {prev ? (
            <Button to={`/videos/${prev.id}`} icon={<ChevronRight size={16} aria-hidden="true" />}>
              {prev.title}
            </Button>
          ) : (
            <span />
          )}
          {next && (
            <Button to={`/videos/${next.id}`} variant="soft">
              {next.title}
              <ChevronLeft size={16} aria-hidden="true" />
            </Button>
          )}
        </nav>
      )}
    </>
  );
}
