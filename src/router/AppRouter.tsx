import { Navigate, Route, Routes } from "react-router-dom";
import Home from "../pages/home/Home";
import Auth from "../pages/auth/Auth";
import MainLayout from "../components/layout/MainLayout";
import Notifications from "../pages/notifications/Notifications";
import Follow from "../pages/follow/Follow";
import TopUser from "../pages/follow/page/TopUser";
import NetWork from "../pages/follow/page/NetWork";
import Calls from "../pages/calls/Calls";
import Grok from "../pages/grok/Grok";
import History from "../pages/history/History";
import Foryou from "../pages/home/pages/foryou/Foryou";
import Following from "../pages/home/pages/following/Following";
import Explore from "../pages/Explore/Explore";
import DefaultExplore from "../pages/Explore/pages/DefaultExplore";
import Trending from "../pages/Explore/pages/Trending";
import HashtagPosts from "../pages/hashtag/HashtagPosts";
import News from "../pages/Explore/pages/News";
import Sports from "../pages/Explore/pages/Sports";
import Entertainment from "../pages/Explore/pages/Entertainment";
import Login from "../pages/auth/login/Login";
import CreateUser from "../pages/auth/register/CreateUser";
import NotFound from "../pages/notFound/NotFound";
import Posts from "../pages/user/page/Posts";
import Reposts from "../pages/user/page/Reposts";
import ProfileOutlet from "../pages/profile/ProfileOutlet";
import User from "../pages/user/User";
import MeProfile from "../pages/profile/MeProfile";
import Followers from "../pages/user/Followers";
import UserFollowing from "../pages/user/Following";
import PostDetail from "../pages/postDetail/PostDetail ";
import ChatWrapper from "../pages/chat/ChatWrapper";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="*" element={<NotFound />} />
      <Route element={<MainLayout />}>
        <Route path="/user/:id" element={<User />}>
          <Route index element={<Navigate to="posts" replace />} />
          <Route path="posts" element={<Posts />} />
          <Route path="reposts" element={<Reposts />} />
        </Route>
        <Route path="/user/:id/followers" element={<Followers />} />
        <Route path="/user/:id/following" element={<UserFollowing />} />
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />}>
          <Route index element={<Navigate to="foryou" replace />} />
          <Route path="foryou" element={<Foryou />} />
          <Route path="following" element={<Following />} />
        </Route>
        <Route path="/explore" element={<Explore />}>
          <Route index element={<Navigate to="explore" replace />} />
          <Route path="explore" element={<DefaultExplore />} />
          <Route path="trending" element={<Trending />} />
          <Route path="trending/:tag" element={<HashtagPosts />} />
          <Route path="news" element={<News />} />
          <Route path="sports" element={<Sports />} />
          <Route path="entertainment" element={<Entertainment />} />
        </Route>
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/follow" element={<Follow />}>
          <Route index element={<Navigate to="recommendation" replace />} />
          <Route path="recommendation" element={<TopUser />} />
          <Route path="networking" element={<NetWork />} />
        </Route>
        <Route path="/history" element={<History />} />
        <Route path="/profile" element={<ProfileOutlet />}>
          <Route index element={<Navigate to="main" replace />} />
          <Route path="main" element={<MeProfile />}>
            <Route index element={<Navigate to="posts" replace />} />
            <Route path="posts" element={<Posts />} />
            <Route path="reposts" element={<Reposts />} />
          </Route>
        </Route>
        <Route path="/posts/:postId" element={<PostDetail />} />
      </Route>
      <Route element={<MainLayout showRightSidebar={false} />}>
        <Route path="/chat/:id?" element={<ChatWrapper/>}/>
        <Route path="/calls" element={<Calls />} />
        <Route path="/grok" element={<Grok />} />
      </Route>
      <Route path="/auth" element={<Auth />}>
        <Route index element={<Navigate to="login" replace />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<CreateUser />} />
      </Route>
    </Routes>
  );
}
