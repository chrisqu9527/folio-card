import { Heart, MessageCircle, Share2, Play } from "lucide-react";

interface FeedMockupProps {
  /** 成品封面图片地址（Data URL 或图床地址） */
  imageSrc: string;
  /** 1:1 方图地址（公众号专用，缺省时用主图居中裁切） */
  squareSrc?: string | null;
  /** 平台 ID：wechat / xhs / bili / douyin / channels / yt */
  platformId: string;
  /** 平台名称 */
  platformName: string;
  /** 完整标题（展示在信息流卡片正文位） */
  title: string;
  /** 封面大字（若没填完整标题则降级显示） */
  coverTitle: string;
  /** 作者/公众号署名 */
  author?: string;
}

/**
 * 真机信息流实测模拟器：
 * 让创作者在下载前，一键把刚生成的 2K 成品封面放进真实 App 的信息流里，
 * 瞬间看清“在别人手机里刷到时到底抓不抓眼球、字清不清楚、1:1 方图裁切有没有断头”。
 */
export function FeedMockup({ imageSrc, squareSrc, platformId, platformName, title, coverTitle, author }: FeedMockupProps) {
  const displayTitle = title.trim() || coverTitle.trim() || "你的爆款内容标题将显示在这里";
  const account = author?.trim() || "你的创作账号";

  if (platformId === "wechat") {
    return (
      <div className="mockup-grid is-wechat" aria-label="微信公众号真机信息流预览">
        {/* 订阅号消息流：2.35:1 头条大图卡片 */}
        <div className="mockup-wx-card">
          <div className="mockup-wx-head">
            <span className="mockup-wx-avatar">{account.slice(0, 1)}</span>
            <strong>{account}</strong>
            <small>刚刚 · 订阅号消息</small>
          </div>
          <div className="mockup-wx-hero">
            <img src={imageSrc} alt="公众号 2.35:1 头条封面真机预览" />
            <div className="mockup-wx-hero-mask">
              <p>{displayTitle}</p>
            </div>
          </div>
          <div className="mockup-wx-sub">
            <span>次条消息示例 · 点赞在看一眼看清视觉落差</span>
            <div className="mockup-wx-sub-thumb" />
          </div>
        </div>

        {/* 微信好友转发 & 朋友圈：1:1 方图卡片 */}
        <div className="mockup-wx-share-wrap">
          <div className="mockup-wx-share">
            <div className="mockup-wx-share-body">
              <strong>{displayTitle}</strong>
              <p>转发给微信好友或分享到朋友圈时，系统会自动截取中间 1:1 方图区域展示。</p>
            </div>
            <div className="mockup-wx-share-thumb">
              <img src={squareSrc || imageSrc} alt="公众号 1:1 转发方图真机预览" />
            </div>
          </div>
          <p className="mockup-tip">已自动按中心安全区裁剪 1:1 方图，导出时两张尺寸会一起打包下载。</p>
        </div>
      </div>
    );
  }

  if (platformId === "xhs") {
    return (
      <div className="mockup-xhs-shell" aria-label="小红书双列瀑布流真机预览">
        <div className="mockup-xhs-col">
          {/* 你的成品笔记（高亮） */}
          <article className="mockup-xhs-card is-mine">
            <div className="mockup-xhs-media">
              <img src={imageSrc} alt="小红书 3:4 封面真机预览" />
              <span className="mockup-mine-pill">你的封面</span>
            </div>
            <div className="mockup-xhs-body">
              <strong>{displayTitle}</strong>
              <div className="mockup-xhs-foot">
                <span>{account}</span>
                <em>
                  <Heart /> 1.8万
                </em>
              </div>
            </div>
          </article>
        </div>
        <div className="mockup-xhs-col is-muted" aria-hidden="true">
          <article className="mockup-xhs-card">
            <div className="mockup-xhs-media is-ghost" />
            <div className="mockup-xhs-body">
              <div className="mockup-skel is-lg" />
              <div className="mockup-skel is-sm" />
            </div>
          </article>
          <article className="mockup-xhs-card">
            <div className="mockup-xhs-media is-ghost is-short" />
            <div className="mockup-xhs-body">
              <div className="mockup-skel is-lg" />
            </div>
          </article>
        </div>
      </div>
    );
  }

  // B站 / YouTube / 抖音 / 视频号统一视频推荐流真机卡
  return (
    <div className="mockup-video-shell" aria-label={`${platformName} 手机推荐流真机预览`}>
      <article className="mockup-video-card is-mine">
        <div className="mockup-video-media">
          <img src={imageSrc} alt={`${platformName} 封面真机预览`} />
          <span className="mockup-mine-pill">你的封面</span>
          <span className="mockup-video-dur">
            <Play /> 12:34
          </span>
        </div>
        <div className="mockup-video-body">
          <strong>{displayTitle}</strong>
          <div className="mockup-video-meta">
            <span>{account}</span>
            <span>· 28.6万次观看 · 2小时前</span>
          </div>
          <div className="mockup-video-actions">
            <span>
              <Heart /> 1.4万
            </span>
            <span>
              <MessageCircle /> 892
            </span>
            <span>
              <Share2 /> 3.2千
            </span>
          </div>
        </div>
      </article>
    </div>
  );
}
