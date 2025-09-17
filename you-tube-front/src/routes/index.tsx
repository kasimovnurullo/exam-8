import { createBrowserRouter } from "react-router-dom";
import YouTubePage from "../pages/YouTubePage";
import VideoRoute from "../pages/VideoRoute";
import ShortsPage from "../pages/Shorts";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <YouTubePage />,
  },
  {
    path: "/video/:videoId/:id",
    element: <VideoRoute />,
  },
  {
    path: "/shorts",
    element: <ShortsPage />,
  },
]);

