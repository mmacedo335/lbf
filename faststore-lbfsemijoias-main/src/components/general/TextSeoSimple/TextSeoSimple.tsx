import styles from "./TextSeoSimple.module.scss";
import type { TextSeoSimpleProps } from "./types";

// Função para converter URL do YouTube em URL de embed
const getYouTubeEmbedUrl = (url: string): string => {
  if (!url) return '';

  // Extrair ID do vídeo de diferentes formatos de URL do YouTube
  const patterns = [
    /(?:youtube\.com\/shorts\/|youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/,
    /youtube\.com\/embed\/([^&\n?#]+)/
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) {
      return `https://www.youtube.com/embed/${match[1]}`;
    }
  }

  return url; // Retorna a URL original se não conseguir extrair o ID
};

export default function TextSeoSimple({ contentText, youtubeUrl }: TextSeoSimpleProps) {
  const hasVideo = youtubeUrl && youtubeUrl.trim() !== '';
  const embedUrl = hasVideo ? getYouTubeEmbedUrl(youtubeUrl) : '';
  const patch = typeof window !== "undefined" ? window.location.pathname : ""; 

  if (patch === '/Institucional/quem-somos') {
    return (
      <> 
        <div className={styles.bread}>
          <ul>
            <li className={styles.link}><a href="/">Home</a></li>
            <li><span>Quem Somos</span></li>
          </ul>
        </div>
        <section className={styles.container} data-text-seo-simple="">
          <div className={styles.wrapper}>
            <div
              className={styles.content}
              dangerouslySetInnerHTML={{ __html: contentText || '' }}
            />
            <div className={styles.bread_mobile}>
              <ul>
                <li className={styles.link}><a href="/">Home</a></li>
                <li><span>Quem Somos</span></li>
              </ul>
            </div>
            {hasVideo && (
              <div className={styles.videoContainer}>
                <iframe
                  src={embedUrl}
                  title="YouTube video"
                  width="307"
                  height="540"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}

          </div>
        </section>
      </>
    );
  } else {
    return (
      <section className={styles.container} data-text-seo-simple="">
        <div className={styles.wrapper}>
          <div
            className={styles.content}
            dangerouslySetInnerHTML={{ __html: contentText || '' }}
          />
          {hasVideo && (
            <div className={styles.videoContainer}>
              <iframe
                src={embedUrl}
                title="YouTube video"
                width="307"
                height="540"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}
        </div>
      </section>
    );
  } 

}
