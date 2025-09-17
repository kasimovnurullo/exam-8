import { useEffect, useState } from "react";
import VideoPoster from "../components/VideoPoster";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import useGetVideos from "../hooks/requests/useGetVideos";

const HomePage = () => {
  const [page, setPage] = useState(1);
  const [videos, setVideos] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState("all");

  const { data, isSuccess } = useGetVideos(page, activeCategory, 12);

  const buttons = [
    "all",
    "music",
    "news",
    "chilloutmusic",
    "gaming",
    "gameshows",
    "comedy",
    "movie",
  ];

  useEffect(() => {
    if (isSuccess && data) {
      if (page === 1) {
        setVideos(data.data);
      } else {
        setVideos((prev) => [...prev, ...data.data]);
      }
    }
  }, [data, isSuccess, page]);

  useEffect(() => {
    const onScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 200
      ) {
        if (data?.pagination?.hasNextPage) {
          setPage((prev) => prev + 1);
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [data]);

  const handleCategory = (cat: string) => {
    setActiveCategory(cat);
    setPage(1);
  };

  const formatDuration = (seconds: number): string => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return [hrs, mins, secs].map((v) => String(v).padStart(2, "0")).join(":");
  };

  return (
    <section className="pt-5">
      <div className="flex items-start gap-3 h-[56px] sticky top-[91px] z-50 bg-white">
        {buttons.map((btn) => (
          <Button
            key={btn}
            value={btn}
            variant={activeCategory === btn ? "black" : "white"}
            onClick={() => handleCategory(btn)}
          >
            {btn}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-y-[40px] w-[1128px]">
        {videos.map((video) => (
          <VideoPoster
            variant="column"
            ago={video.createdAt}
            channelName={video.author.username}
            channelIage_url={
              video.author.channelBanner ? video.author.channelBanner : null
            }
            poster_url={video.posterUrl}
            time={formatDuration(video.duration)}
            title={video.title}
            views={video.viewsCount.toString()}
            videoId={video.videoUrl}
            videoDataId={video.id}
          />
        ))}
      </div>
    </section>
  );
};

export default HomePage;
